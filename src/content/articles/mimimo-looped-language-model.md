---
title: 小米 MiMiMo 循环 22 层，参数增 0.74%，DeepSWE 通过率达 44%
description: >-
  小米 MiMiMo 让约 7000 亿参数的 HySparse2 模型跑两遍同一个 22
  层块。两遍共享路由专家，注意力与路由器各有权重。论文用三项智能体评测检验了这种设计。
slug: mimimo-looped-language-model
publishedAtCST: '2026-12-10T08:01:27+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/mimimo-looped-language-model.webp
draft: false
---


罗福莉 12 月 9 日的 X 帖子介绍了小米的 MiMiMo。一套约 7000 亿参数的 HySparse2 模型多执行了 22 层，参数量增加 0.74%。DeepSWE 的单次尝试通过率由无循环基线的 23.0% 升至 44.0%。论文首版的 arXiv 提交日期是 2026 年 12 月 8 日，作者是 Boyi Zeng、Jianyu Wei、Bo Yang、Zekang Li、Shijie Cao、Zhouhan Lin 和 Fuli Luo。[罗福莉原帖](https://x.com/_LuoFuli/status/2130664768520528242) · [arXiv 论文](https://arxiv.org/abs/2612.13385v1)

MiMiMo 的参数效率来自两遍计算对路由专家权重的复用。无循环基线每个 token 执行 47 层，MiMiMo 每个 token 执行 69 层。第二遍计算需要多少新权重？一次智能体任务尝试会生成多少 token？论文用两组对照回答这两个问题。[论文实验设置](https://arxiv.org/html/2612.13385v1#S2) · [论文生成长度对比](https://arxiv.org/html/2612.13385v1#S5)

## 第 23 层的输出回到第 2 层

HySparse2 的自解码器由第 0 至第 23 层组成。MiMiMo 的循环块是第 2 至第 23 层。第一遍第 23 层的输出成为第二遍第 2 层的输入。两遍计算有各自的注意力键和值，后段的交叉解码器使用第二遍的信息。[论文图 2](https://arxiv.org/html/2612.13385v1#S2.F2) · [HySparse2 论文](https://arxiv.org/abs/2609.26368)

路由专家占循环层参数的约 98%，两遍计算共用这部分权重。每个 MoE 层有 384 个路由专家，路由器决定每个 token 使用哪 8 个。两遍的注意力、路由器和归一化各有一套权重，那个每个 token 都会调用的专家也各有一份。独立的路由器可以给两遍计算选出不同的专家组合。[论文实验设置](https://arxiv.org/html/2612.13385v1#S2) · [架构附录](https://arxiv.org/html/2612.13385v1#A1)

![MiMiMo 自解码器的第 2 至第 23 层执行两遍，相应层共用路由专家，注意力、路由器和归一化独立](/article-images/mimimo-looped-language-model/architecture.webp)

架构示意图为本文绘制。图中的连线代表对应层之间的权重共享。[图源为论文图 2](https://arxiv.org/html/2612.13385v1#S2.F2)

## 0.74% 和 38% 的分母是同一个底座

论文的深度扩增对照组给第二遍配了一套完整权重。它与 MiMiMo 每个 token 都执行 69 层，两种方案的 FLOPs 相同。深度扩增新增约 2710 亿参数，约占基线的 38%。MiMiMo 新增约 53 亿参数，占基线的 0.74%。两种模型的训练都使用相同的智能体轨迹、样本顺序和超参数。[论文实验设置](https://arxiv.org/html/2612.13385v1#S2) · [论文参数与效果对比](https://arxiv.org/html/2612.13385v1#S3)

这组对照的终点是 870 亿 token 的监督微调。MiMiMo 和深度扩增的三项评测通过率接近。DeepSWE 是 44.0% 对 45.1%，AutomationBench 是 44.3% 对 44.8%，内部功能需求评测是 49.7% 对 47.2%。两组的验证损失分别是 0.571 和 0.573，留出集损失分别是 1.699 和 1.702。另一组让两遍共享整块权重，新增参数为零，DeepSWE 的通过率是 37.2%。对应层共享哪些权重，影响了实验结果。[论文图 5](https://arxiv.org/html/2612.13385v1#S3.F5) · [完整结果表](https://arxiv.org/html/2612.13385v1#A5.T1)

## DeepSWE 每次尝试少生成约 3.9 万 token

这一组的对照是无循环基线。DeepSWE 有 113 道代码库级工程任务，每题运行三次，隐藏测试决定哪次尝试通过。MiMiMo 的平均生成量是每次尝试约 8.3 万 token，基线约 12.2 万。论文的三项评测中，每次尝试的平均生成量少了 11% 至 36%。生成量包含模型的推理 token，统计口径覆盖该评测的全部尝试。端到端耗时和推理账单还取决于每个 token 的计算开销和服务条件。[论文效率结果](https://arxiv.org/html/2612.13385v1#S5) · [评测附录](https://arxiv.org/html/2612.13385v1#A2)

![三项智能体评测中，无循环基线与 MiMiMo 的单次尝试通过率和平均生成 token 数](/article-images/mimimo-looped-language-model/benchmarks.webp)

图表为本文绘制，每一行的两组数字来自同一评测。[通过率与生成量来源](https://arxiv.org/html/2612.13385v1#S5)

DeepSWE 的 113 道题里，有 47 道题两组都至少通过一次。这 47 道题的成功尝试中，MiMiMo 平均生成 7 万 token，基线是 10.4 万。共同解出的题把两组的成功样本限定在同一批任务里。[论文图 9](https://arxiv.org/html/2612.13385v1#S5.F9) · [评测附录](https://arxiv.org/html/2612.13385v1#A2)

## 训练损失比基线高，验证损失低 11%

监督微调的部分训练轨迹出现了八次。MiMiMo 的最终训练损失比无循环基线高 0.014，验证损失比基线低 0.072，降幅约 11%。验证集来自训练数据的来源，收录的是训练没用过的轨迹。留出集则来自训练混合之外的数据源，MiMiMo 的损失降幅是 3.2%。[论文重复数据实验](https://arxiv.org/html/2612.13385v1#S4.SS1) · [数据附录](https://arxiv.org/html/2612.13385v1#A2)

论文还用一个约 240 亿参数的同系列模型检验了训练起点的影响。继续预训练实验的重复数据来源验证集损失是 1.357（共享路由专家）和 1.437（深度扩增）。从零训练实验的同类验证集损失是 1.402（整块共享）和 1.419（共享路由专家）。权重共享的最佳范围随实验设置而变。[论文继续预训练实验](https://arxiv.org/html/2612.13385v1#S4.SS2) · [两组小模型实验的结果表](https://arxiv.org/html/2612.13385v1#A5)

罗福莉把 MiMiMo 放在 MiMo-V3 开源前的基础研究中介绍。她的帖子没有给出开源日期。[罗福莉原帖](https://x.com/_LuoFuli/status/2130664768520528242)
