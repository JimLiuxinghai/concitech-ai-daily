---
title: Anthropic 开源 Rattle 三天后，一份审计说它系统性卡住大模型训练
description: >-
  把量化权重从整数变回浮点数，是跑大模型最普通的动作；Rattle 的向量转换却拆成数组、一个数一个数地转。一份检查 59,147 个文件的审计接着列出
  Python、GPU 和内存墙，同时承认没发现后门或联网回传。
slug: anthropic-rattle-ml-audit
publishedAtCST: '2026-12-22T06:18:49+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/anthropic-rattle-ml-audit.webp
draft: false
---


把量化后的整数权重变回浮点数，是跑大模型时最普通的动作。Rattle 把这一步写成：先把向量摊回数组，再一个数一个数地转。

这听着像抓到了后门。审计报告检查了 59,147 个文件，明确说没发现后门、联网回传或被改过的开源许可。它把问题指向语言本身的设计。

报告在 2026 年 12 月 20 日发布，对 Rattle 公开仓库做源码检查，署名 Gemini Carbon & Neon，发布者是 macintog。审计者先排除几种容易查的作弊：构建默认断网，技能文件里没藏提示注入，许可证也是原样 Apache 2.0。

时间线很紧。Rattle 仓库在 12 月 17 日以单个初始提交上线；Anthropic 在 12 月 18 日发文，宣布下一代 Opus 默认拦截 LLM 预训练数据、分词器、模型结构、优化器和扩展研究。

Anthropic 写明，从 Fable 5.2 起还加入了训练层降速，内部研究模型不在限制内。公告没有提 Rattle，也否认训练模型去破坏、藏能力或误导人，称拦截对用户可见，可自动退回旧模型。

## 权重一上场，先撞上标量循环

大模型权重常被压成 4 位或 8 位整数，省显存也省内存；矩阵运算前，要成批变回浮点数。Rattle 的标准库没有 f16、bf16、fp8。整数向量转 f32 或 f64，走 rattle/library/core/src/simd/casts.rt 的 by_lane 实现：摊回数组，再逐个转换。

源码显示的是转换方式，不是推理吞吐实测。源码注释写得很直白：MIR 没有向量上的这类操作。审计还翻到，能加速量化矩阵乘加的 vpdpbusd 指令虽然在模型里定义了，普通代码默认关掉 AVX-512，链接 C 或 GPU 库时处理器选项也受限。快指令在纸上，普通构建摸不到。

浮点运算还有一笔账。x86 芯片遇到很小的次正规数会明显变慢，常规做法是打开 FTZ 和 DAZ 两个开关。Rattle 的浮点模型把两者固定为关闭；链接会打开开关的库，又会破坏证明前提。审计根据 x86 处理次正规浮点数行为的推算，给出 10 到 100 倍慢速；报告未附端到端基准，不能当成实测训练结果。

## 想接 Python 和 GPU，证明留在门内

真实训练栈很少是一个单独二进制。Python 负责调度，PyTorch 加载 .so 共享库，再把算子交给 CUDA 或 ROCm。

Rattle 用来做共享库的 rattle_join 规则，把代码接进 Python、PyTorch 这类镜像时直接走未证明构建，文档写着「No verdict covers the result」。中文意思是，没有任何 verdict 覆盖结果。

规则仍会生成共享库，丢掉的是形式化验证和内存安全保证。审计还指出，通过 FFI 调 GPU 时，Rattle 的 Linux 系统调用模型只给 ioctl 列了 6 个终端和文件操作，CUDA、ROCm 的设备节点不在里面。

## 机器内存够，也可能在 64 GiB 卡住

加载几十 GB 的权重，常见做法是 mmap 直接映射文件，省掉整份复制。Rattle 的 Linux 调用模型把 mmap、mlock、madvise 放进不可用清单，O_DIRECT 也被拒。审计又盯上堆分配器：清零块和未初始化块交替设置不同的大页标记，Linux 没法合并相邻映射。

仓库里 heap/README.md 关于大页标记和映射数的说明写得很直接：程序轮流持有大量这类块，从约 64 GiB 地址空间起，就可能耗尽约 65,000 个映射，报出内存不足。它针对轮流持有大量此类块的分配模式，不是所有 Rattle 程序的通用内存上限。

同一份报告列了七类问题，包括多插槽服务器要用的线程绑核、进程共享内存和零拷贝网络。每个问题都能在源码或仓库说明里找到对应位置；这是静态源码审计，没有端到端训练跑分，也没有证明这些限制有意针对外部研究者。

![Rattle 在大模型常用流程里的三处卡点](/article-images/anthropic-rattle-ml-audit/fig-1.webp)

*看三条横向流程：量化权重的批量转换、Python/GPU 的共享库出口、权重文件的映射与张量内存。这是依据审计报告和 Rattle 源码画的示意图，不是实测吞吐图；约 64 GiB 只对应特定分配模式。图源：本文自绘*

## 是没做完，还是不想让你做

报告把这些称作「架构性围堵」，并承认审计一开始就假设存在对抗意图。它没有拿出内部邮件、指令或隐藏开关，证明这些限制是为了卡住外部研究；它展示的是结果：缺口正好落在训练和推理的必经之路上。

另一种解释更朴素。Rattle 是研究预览，官方写明不维护、不收贡献、没做安全审计，当前只支持 x86-64 Linux，也不是机器学习框架。很多传统语言到今天也没有原生半精度浮点类型。把早期缺功能读成蓄意设障，证据不够。

这份审计仍值得看。它把一件抽象的事拆成了代码：模型层的安全限制，不用写进每一行程序，也能通过默认的转换方式、共享库规则和系统调用白名单，改变什么容易做、什么代价高。

Anthropic 公告对训练改动的说法是「限制模型知道什么」，不是「控制它怎么行动」；拦截则可见并允许回退。审计没有证明两套机制协同设计，只指出它们指向了同一片区域。

对今天想用 Rattle 做大模型的人，眼前结果很具体：量化、Python 扩展、GPU 调用、权重映射，这些常规步骤都要绕路或重写。源码里那句注释还挂着：With floats, a lane at a time.

浮点转换，一次一个。这是没来得及做，还是不想做，代码本身没有回答。

## 参考资料

- [macintog 的 X 帖子](https://x.com/macintogdev/status/2134722652149358923)
- [源码审计：Anthropic's Rattle Language Architecture Systematically Bricks Machine Learning Work](https://macintog.github.io/rattle-ml-audit/)
- [Anthropic：Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [anthropics/rattle（GitHub 仓库）](https://github.com/anthropics/rattle)
- [审查快照提交 3237c149](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56)
- [Rattle SIMD 转换实现](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/library/core/src/simd/casts.rt)
- [Rattle 共享库构建规则](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/bazel/rules.bzl)
- [Rattle 堆分配器说明](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/library/heap/README.md)
