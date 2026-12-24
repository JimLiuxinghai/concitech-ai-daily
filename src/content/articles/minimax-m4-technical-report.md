---
title: "MiniMax M4 技术报告解读：百万 token 上下文如何用 SSD 存储 KV 缓存"
description: "MiniMax M4 的 MSA2 稀疏注意力减少了哪些缓存？MFlashKV 如何在 SSD 和 HBM 之间分配数据？从 2.74 万亿总参数到每个 token 激活 660 亿参数，拆解长上下文推理成本。"
slug: minimax-m4-technical-report
publishedAtCST: '2026-12-04T09:08:48+08:00'
language: zh
author: JimLiu
categories:
  - models
  - research
cover: /article-covers/minimax-m4-technical-report.webp
draft: false
---

MiniMax M4 如何容纳 100 万 token 的上下文？MSA2 先减少需要保留的 KV 缓存，MFlashKV 再把大部分缓存放进 SSD，把高速显存留给热点数据和索引。

M4 有 **2.74 万亿总参数**，每个 token 激活 **660 亿参数**。这两个数字衡量模型规模和单次计算涉及的参数量。长对话还要计算另一笔开销。 [MiniMax M4 技术报告](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

API 和 MiniMax Code 已提供 M4。GitHub 仓库的发布状态写着权重即将推出。模型权重的下载地址与许可条款以官方后续发布为准。 [官方发布说明](https://www.minimax.io/blog/m4) · [GitHub 仓库](https://github.com/MiniMax-AI/MiniMax-M4)

## MSA2 和 MFlashKV 如何分担显存压力？

长对话、代码库和工具返回结果进入上下文后，模型需要保留注意力计算产生的 KV 缓存。上下文越长、并发请求越多，缓存消耗的高速显存 HBM 就越多。显存装不下，昂贵的计算芯片就难以发挥吞吐能力。

M4 给出的方案分成两部分。**MSA2** 是新的稀疏注意力机制，68 层注意力使用该机制。它利用 KV 共享和细粒度块选择，减少每个 token 的缓存需求。**MFlashKV** 是与之配套的推理系统，它把大部分 KV 缓存放到 SSD，HBM 保留热点数据和索引。 [技术报告](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

![MSA2 与 MFlashKV 的缓存分工](/article-images/minimax-m4-technical-report/01-kv-cache.webp)

SSD 的容量和价格有优势，读取延迟却高于 HBM。报告介绍了提前预测所需数据块、提前读取的机制。论文报告的 4.48 倍预填充和 8 倍解码吞吐提升来自 MSA2 与前一代 MSA 的**注意力算子对比**，统计排除了索引计算和 TopK 选择。这个数字描述特定测试条件下的算子表现。 [技术报告第 3.1 节](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

MiniMax 称，M4 支持华为昇腾 950DT 和平头哥真武 M890 SuperNode。其官网给出的吞吐对比涉及 M4、Kimi K3.1 和不同芯片及部署条件，结论适用于该组测试设置。 [官方硬件说明](https://www.minimax.io/blog/m4)

## 28 个专家，最后汇成一个模型

M4 的后训练采用「先扩展、再汇集」路线。团队训练了 **28 个领域强化学习专家**，覆盖代码、计算机操作、设计和科学等方向。多个训练任务分布在不同集群，领域专家参与任务和评估设计。

下一步是多教师在策略蒸馏，英文简称 **MOPD**。通用模型生成轨迹，相关领域的教师模型对轨迹提供训练信号。目标是把多个专家的能力汇入一个模型。报告给出的强化学习算力预算约为预训练算力的 **21%**。 [技术报告第 5 节](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

![28 个领域专家与 MOPD 能力汇集](/article-images/minimax-m4-technical-report/02-expert-training.webp)

MiniMax 称，M4 早期版本还参与了强化学习数据构建、基础设施优化和训练监控。这些工作是模型辅助研发的实例，研发过程仍涉及团队设计、运行和评估。 [MiniMax 发布说明](https://www.minimax.io/blog/m4)

## 编程成绩与安全研究

技术报告列出了多项模型评测。**FrontierCode-AA 2.0** 的表格给 M4 记 **33.0**，Kimi K3.1 Pro 为 **25.5**，Claude Opus 5.5 为 **46.9**。**Terminal Bench 4.1** 的表格给 M4 记 **56.6**，Kimi K3.1 Pro 为 **68.2**。两项结果表明任务类型和评测条件会影响排序。数据来自 MiniMax 报告及其引用的评测来源。 [技术报告第 6.5 节](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

安全部分使用的是**内部网络安全检查点**。报告称该版本参与了密码分析和开源项目漏洞审计。MiniMax 表示，公开通用版本对部分网络安全能力作了调整，面向合规安全研究机构的 Cyber 版本将另行提供。技术报告指出，列出的密码研究目标属于未标准化方案、简化轮数方案或公开挑战，研究结果不影响标准化或生产密码系统。 [技术报告第 6.6 节](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)

## 开发者怎样用？

MiniMax 国际站公布的 API 价格是每百万输入 token **0.80 美元**、输出 **3.10 美元**、缓存输入 **0.05 美元**。不同平台和套餐的实际结算以对应价格页面为准。 [官方定价说明](https://www.minimax.io/blog/m4)

M4 的技术报告展示了模型规模之外的一套工程选择。注意力机制决定哪些历史信息值得读取，缓存系统决定数据放在哪层存储，蒸馏决定多个专家的能力如何进入同一个模型。权重发布后的本地部署表现，还要看实际权重格式、推理框架和硬件配置。

延伸阅读 · [Kimi Linear 减少 KV 缓存的另一条路线](https://ai.concitech.org/articles/kimi-linear-attention-kv-cache/)

## 参考资料

- [MiniMax M4 技术报告](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)
- [MiniMax M4 官方介绍](https://www.minimax.io/blog/m4)
- [MiniMax M4 GitHub 仓库](https://github.com/MiniMax-AI/MiniMax-M4)
