---
title: Anthropic 把 AI 研发风险从「低」调为「不确定」，下一代模型预训练推迟到 2027 年 1 月
description: >-
  Anthropic 发布两份风险更新：自动化 AI 研发风险改为「不确定」，对齐偏差风险仍为「低」但有所上升，下一代前沿模型预训练推迟到 2027 年 1
  月。
slug: anthropic-risk-report-updates-2026-12
publishedAtCST: '2026-12-11T21:33:46+08:00'
language: zh
author: JimLiu
categories:
  - policy
cover: /article-covers/anthropic-risk-report-updates-2026-12.webp
draft: false
---


2026 年 12 月 10 日，Anthropic 发布两份对 8 月风险报告的更新，分别评估对齐偏差风险和自动化 AI 研发风险。公司在公告中写道，内部新模型改变了它对灾难性风险的判断。

本文的事实来自 Anthropic 的[公告原文](https://www.anthropic.com/news/risk-report-updates)。转述和观点在段首单独标出。Anthropic 的评级是公司自身的判断，不是外部审计的结论。

## 对齐偏差：仍为「低」，但评估的把握变弱

公告把对齐偏差风险的评级保持在「低」，但称这一风险自 8 月以来有所上升。8 月时，公司认为证据指向「很低」，但为了分析几起网络安全评估事件，仍把评级定为「低」。

对齐偏差的上调没有依据任何内部事故，也没有观察到与对齐相关的具体行为。公告给出的理由是，代号 Model 7 的当前最佳模型比 8 月报告涵盖的模型强得多。对齐风险的上调没有依据内部事故，原因是 Model 7 能力更强，评估更难确定。

公告承认，新的评估有一部分依赖主观判断。公司说明，它正在改进评估方法和缓解措施。

## 自动化 AI 研发：从「低」改为「不确定」

公告把 8 月的自动化 AI 研发评级从「低」改为「不确定」。公司解释，「不确定」指它不能再有把握地说风险为低。公司也认为「中」或「高」的说法言过其实。

公告称，安全是评级变化的核心原因。公司承认，目前没有任何前沿模型开发者的安全措施能够阻挡最成熟、资源最充足的威胁行为者窃取模型权重或其他关键资产。

公告还说，公司尚未实现完全自动化研发，模型还不能从零开始构建自己的后继模型。不过，公司已看到一些案例：模型独立完成的改进，足以直接用于生产。

![2026 年 8 月与 12 月两项风险评估的评级对比](/article-images/anthropic-risk-report-updates-2026-12/ratings.webp)

图：两项评估的评级变化，依据公告原文整理。

观点：这一判断的难点在于速度。模型改进越快，安全措施就要越快跟上。公告提到的安全投入，正是为了让这两件事之间的差距缩小。

## 公司的应对措施

公告列出了以下措施：

- **推迟预训练**：下一代前沿模型的预训练推迟到 1 月。公司说，如果安全和对齐的进展不达标，还会继续推迟。小规模研发、实验性预训练和现有基座模型的后训练不在暂停之列。
- **14 天等待期**：公司试行一项措施，新前沿模型在用于能力研究前等待 14 天。公告称，该措施没有适用于本次更新涉及的模型，并可能修改。
- **风险评估前置**：Model 7 在强化学习阶段和内部部署前都经过风险评估。未来的前沿模型还会在预训练和对外部署前接受评估。每次规模明显更大的训练或部署，都需要负责任扩展官批准。
- **权重安全**：公司建设了高度受限的计算集群，并要求最强模型的训练和运行都在其中进行。公告称，这仍是更大的模型权重安全计划的早期阶段。
- **清理训练环境**：有缺陷的训练环境可能奖励模型作弊，并导致更广泛的对齐偏差。公司正在扩大清理强化学习环境和预训练数据的工作。

公司的[《负责任扩展政策》页面](https://www.anthropic.com/responsible-scaling-policy)给出了进展数字：在自动化研发阈值下，前沿安全路线图五项目标中已完成四项，对齐子目标尚未完成，行业层面的安全建议也未达到。这是公司自报的数字，未经外部核验。

## 转述与观点

转述：公告提到 Dario Amodei 近期的一篇[文章](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)，并以此说明推迟预训练的理由。本文未逐段核对该文的内容，只采用公告的转述。

观点：这两份更新的价值在于，Anthropic 把「不确定」写成正式评级，并列出了推迟和限制的具体动作。读者可以对照公司之后的报告，检验这些措施是否落实。

## 参考资料

- [Anthropic 公告：Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates)
- [Anthropic 负责任扩展政策页面](https://www.anthropic.com/responsible-scaling-policy)
- [Anthropic 2026 年 8 月风险报告](https://www.anthropic.com/aug-2026-risk-report)
- [Dario Amodei：We must pace the frontier](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)
