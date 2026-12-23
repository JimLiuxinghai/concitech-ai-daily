---
title: 预填充和解码分家，GLM-5.3-Flash 在谷歌 TPU 上每块芯片多跑 62%
description: >-
  谷歌开发者博客公布 GLM-5.3-Flash 在 Ironwood TPU 上的推理实测：1 台主机预填充、2 台主机解码共 12 块芯片，1M
  上下文下每块芯片每秒 45,481 token，九成请求的单用户速度 71.6 token/秒。
slug: glm-5-3-flash-ironwood-tpu-pd-serving
publishedAtCST: '2026-12-23T20:22:56+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/glm-5-3-flash-ironwood-tpu-pd-serving.webp
draft: false
---


12 块 Ironwood TPU 上，GLM-5.3-Flash 每块每秒吐出 45,481 个 token，九成请求的单个用户仍有 71.6 token/秒。

谷歌把预填充和解码拆到不同主机，GLM-5.3-Flash 每块 TPU 的吞吐最高多出 62%。这份[工程报告](https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/) 12 月 22 日发在谷歌开发者博客，作者有两位来自 RadixArk。

8 月它开源时，我们写过 320B 总参、18B 激活和国产推理栈（[旧稿](https://ai.concitech.org/articles/glm-5-3-flash-domestic-ai-inference-stack/)）。这次谷歌回答的是另一半：同一份权重在自家 TPU 上怎么摆机器、怎么改内核。

## 能照着摆的配置

配置能直接照抄：预填充用 4 块芯片做 8 级流水线并行（PP8），解码用 4 块芯片做 TP8/EP1 加 8 路 DCP。解码主机数，等于一台预填充主机的固定吞吐除以一台解码主机在目标交互性下的吞吐。

一台 PP8 预填充主机的天花板是 545K 到 603K token/秒，几乎不随交互性变化；一台解码主机越追求单用户速度，总产出越低。低交互性区间配 2 台解码，高交互性区间配 3 台。

1P2D 的 12 块芯片跑出 45,481 tok/s/chip、71.6 p90 交互性，比同机部署的 TP8/EP1 每芯片高 15% 到 62%，精度不变。1P、2D 指一台预填充主机、两台解码主机。

![每块芯片吞吐与 p90 交互性的散点对比](/article-images/glm-5-3-flash-ironwood-tpu-pd-serving/fig-1.webp)

*横轴是 p90 交互性，即每个用户每秒拿到的 token 数；纵轴是每块芯片每秒的 token 数。最上方 1P2D 的点标着 45.5K @ 71.6，右上角标注在同机部署面前最多快 62%。图源：Google Developers Blog*

## 混合注意力把瓶颈劈成两半

GLM-5.3-Flash 有 45 层：34 层 KDA 线性注意力、11 层 DSA 稀疏全注意力、42 层 FP8 混合专家，外加多 token 预测头；总参数 320B，每次激活 18B。

两种注意力吃的资源不同。预填充要把新 token 算完，拼的是算力；解码要反复读权重和 KV 缓存。报告里，批大小低于 96 时，解码有 74% 到 80% 的时间卡在权重读取上。

## 内核里省下的毫秒

解码每步要碰很多专家，每个专家只有几行输入。旧的两段式分组矩阵乘把中间结果写回 HBM 再读出来。谷歌换成 4 槽 VMEM 环形流水：3 个专家在后台预取，1 个在算，累加值留在片上。

这套内核比 gmm_v2 快 1.8 到 2.0 倍，64 token 时从 454 微秒降到 240 微秒，输出逐位相同。槽数由启动时的显存预算自动选：EP1 摆 4 槽，EP8 只能摆 2 槽。

页表遍历也改了。100 万上下文上限下，原实现每个 8-token 块都要走完 64 个块；按请求实际用到的块截断后，短请求的 DSA 层每次调用从 2.13 毫秒降到 0.49 毫秒，快 4.3 倍。

最隐蔽的一笔在主机侧。批大小每变一次，同步读回、重复页表拷贝和 13 个 eager 算子会插进 15.7 到 20.4 毫秒的 TPU 空泡，占解码空闲时间约 60%。

把槽位映射镜像到 CPU、共用页表缓存、把批变更算子预先编译，空泡消失，首 token 延迟降了约 38%，交互性升 14%。

## 解码为什么不复制一份注意力

既然解码缺带宽，把注意力权重复制到多组芯片并行读行不行？报告算的账是：DP4xTP2 每步每核多读 3.73 GiB，DP8 多读 8.70 GiB，活跃批要超过 96 到 128 才摊得平。

编程代理的真实批大小只有 2 到 29。按 Little 定律，46% 到 81% 的会话停在工具调用或思考，另有 30% 到 53% 的请求卡在预填充和 KV 传输，凑不出大 batch。实测 attention-DP2 吞吐还低 26%，交互性差 2.4 倍。

![不同并发下解码步耗时随活批大小的变化](/article-images/glm-5-3-flash-ironwood-tpu-pd-serving/fig-2.webp)

*横轴是每台 4 芯片主机上真实活跃的解码批大小（对数刻度），纵轴是生成 1 个 token 的解码步耗时。真实负载落在左侧 2 到 29，注意力 DP 要到 96 到 128 以上才划算。图源：Google Developers Blog*

8 路 DCP 同样必须开着。关掉它，每核要多读 8 倍的 KV 和索引，吞吐掉 8.7%，p90 交互性掉 37%。解码批上限要设到平均并发的 1.25 倍，否则多轮请求会堵在准入边界。

## 多插一台预填充反而更慢

把预填充从 1 台扩到 2 台，是整份报告里最难的一段。两台独立 PP8 主机各存一份前缀缓存，共享前缀被复制，命中率掉约 1 个百分点，每台预填充的产出被压到 443K token/秒。

算下来，2P3D 用 20 块芯片跑到 44,302 tok/s/chip、69.0 交互性，仍低于 1P2D。换路由也补不回来：原生 cache-aware 路由把命中率从 95.0% 打到 81.3%，吞吐掉 55%。

把 2 台主机拼成一台跨机 PP16 更快吗？短上下文预填充有 2.3 倍算力，接进 P/D 只有 22,023 tok/s/chip，比 2xPP8 慢 1.78 倍。16 级流水锁步、16 GiB 单张量上限、单个 Python 调度器，三道墙一起挡着。

![四种 P/D 配比与一台预填充主机的吞吐匹配](/article-images/glm-5-3-flash-ironwood-tpu-pd-serving/fig-3.webp)

*从上到下是 1P3D、1P2D、1P1D 和 2P3D 四种配比。中间 1P2D 用两台解码主机正好接满 545K 到 603K 的预填充吞吐，1P1D 的预填充约有 40% 空闲。图源：Google Developers Blog*

结论是横向扩展：再加一台独立的 PP8 主机，而不是把一台预填充引擎拉长到两台机器。

测试来自谷歌和 RadixArk 的工程师，负载是 1M 上下文的编程代理，按约 97% 理论前缀缓存命中率构造，跑 1 小时稳态。结果已提交 InferenceX，还没经过第三方复现。

他们列出的下一步，包括跨主机共享前缀缓存、L3 闪存 KV 卸载，以及抬高 16 GiB 的单张量 HBM 上限。

同一批芯片换成 1P1D，预填充主机约 40% 的时间空着；换成 1P2D，它被填满。45,481 这个数字，是每个用户每秒 71.6 token 的速度下拿到的。

## 参考资料

- [Disaggregated Serving for Hybrid MoE Models: Scaling GLM-5.3-Flash on Ironwood TPU with SGLang-TorchTPU（Google Developers Blog）](https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/)
- [GLM-5.3-Flash 模型权重（Hugging Face）](https://huggingface.co/zai-org/GLM-5.3-Flash)
- [SGLang-TorchTPU 仓库](https://github.com/sgl-project/sglang-torchtpu)
- [InferenceX 上的 GLM-5.3-Flash 榜单](https://inferencex.semianalysis.com/infx/inference?g_model=GLM-5.3-Flash&g_rundate=2026-12-18&i_prec=fp8)
- [旧稿：GLM-5.3-Flash 开源：0.4 元背后的国产推理栈](https://ai.concitech.org/articles/glm-5-3-flash-domestic-ai-inference-stack/)
