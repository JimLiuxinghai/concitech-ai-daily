---
title: Anthropic 公开 Claude 预训练曲线！AI 限速该看哪些指标？
description: Anthropic 用 GPT-4o、o1 和 o3 说明预训练损失的盲区，并提出结合训练后能力、监督评估和人工审计。
slug: anthropic-pacing-frontier-pretraining-loss
publishedAtCST: '2026-12-05T06:19:21+08:00'
language: zh
author: JimLiu
categories:
  - models
  - research
cover: /article-covers/anthropic-pacing-frontier-pretraining-loss.webp
draft: false
---

GPT-4o 和 o1 在 OpenAI 的预训练损失图上共用一个点，约为 **0.904**。Anthropic 给两者的综合能力评分却是 **127** 和 **142.5**。同一个预训练读数，对应了两个有明显差距的成品模型。

Anthropic 联合创始人兼首席科学家 Jared Kaplan 公布了 Claude 的预训练损失趋势，并用这组数据回应 OpenAI 首席科学家 Jakub Pachocki 的提议。两人都希望实验室能约束前沿研发的节奏。争论在于，什么指标能告诉人们模型离需要暂停评估的门槛还有多远。 [Kaplan 原文](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) · [Pachocki 原文](https://openai.com/index/perplexity-and-intelligence/)

## 预训练损失测的是什么？

预训练损失衡量基础模型预测下一个 token 的误差。模型对实际出现的 token 给出的概率越高，交叉熵损失越低。困惑度是同一指标的另一种表达。损失可以在强化学习开始前测量，因此适合帮助实验室追踪预训练进展和预估后续能力。

Kaplan 放出的两条曲线分别使用 Anthropic 和 OpenAI 各自的代码数据集，单位也不同。它们可以说明各自的变化趋势。曲线高度的差异缺乏统一口径，不能用来给两家公司排座次。 [Anthropic 图 1](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier#loss-and-eci-trends-over-time)

## 共用一个点，为什么评分能差 15.5？

Kaplan 使用 **AECI**，即 Anthropic 版的 Epoch Capabilities Index。它把多项任务评测合成一个能力指数。OpenAI 的图把 GPT-4o 和 o1 放在同一点。o3 的读数是约 **0.902**，只比这个点少 **0.002**，其 AECI 却到了 **149**。GPT-4.5 的损失约为 **0.876**，低于 o3，AECI 却是 **137**。Claude 3.5、3.6、3.7 Sonnet 也有类似现象，三者的预训练损失接近，AECI 是 **130、133 和 140**。 [Anthropic 的比较及图 2、图 3](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

![同一预训练损失点对应 GPT-4o 和 o1 的两种能力评分](/article-images/anthropic-pacing-frontier-pretraining-loss/01-loss-and-capability.webp)

强化学习和其他后训练手段能改变成品模型解题的表现，预训练损失测的是更早的阶段。Kaplan 的例子说明，设置一条统一的损失门槛，触发顺序可能与成品能力的排序不同。METR 对 OpenAI 数据的复算还发现，2026 年初以来，特定测试集上的损失下降速度约为此前的 **4 至 10 倍**，范围取决于拟合方法。能力指数的增长速度没有呈现同等幅度的变化。 [METR 对预训练损失的分析](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/) · [Anthropic 原文](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

## 单项指标会改变实验室的选择

一项指标挂上硬限制，团队会调整训练方案。Kaplan 举例说，训练目标和测试数据格式都可能改变损失读数。团队也可能把更多预算投入强化学习，拿到更强的成品，预训练曲线却看不到相同幅度的变化。算力也有局限。Kaplan 称 Anthropic 今年发布的大多数 Claude 模型训练计算量低于 **10²⁶ FLOPs**，算法进步会改变同样算力能换来的能力。 [Kaplan 关于衡量方式的讨论](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

能力指数有自己的误差来源。题目可能过时，评测内容可能进入训练数据。内部模型的成绩还涉及外部评估者能否接触模型、独立出题和复跑。Anthropic 图 2 的口径也有差别，Claude 使用内部最佳设置，OpenAI 模型使用公开设置。文章用这些数据说明指标之间的关系，精确的跨公司分差受评测条件限制。 [Anthropic 图 2 与评估讨论](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

## Anthropic 还想测什么？

Kaplan 建议保留预训练损失，再考察三件事。成品模型能完成哪些任务？监督系统能否识别模型的不当行为？AI 承担了多少 AI 研发工作，关键决策有多少由人掌握？第三项尤其难测，因为研发进度、任务难度和人的参与程度都要纳入统计。 [Anthropic 的多指标提议](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier#our-proposal)

![预训练损失、成品能力、监督有效性和研发参与度](/article-images/anthropic-pacing-frontier-pretraining-loss/02-what-to-measure.webp)

独立评估者的权限决定这些数字能否复验。Kaplan 支持有权接触内部模型、独立运行评测的驻场评估者。Dario Amodei 提出的 **14 天试行安排**则提供一段时间窗口。Anthropic 承诺，推动能力边界的新模型在训练完成后的前 14 天内，暂停把它用于提升下一代 AI 能力的研发。安排针对特定用途，安全和对齐工作适用原文列出的条件。 [Anthropic 关于独立评估者的公告](https://www.anthropic.com/news/an-update-on-independent-evaluators) · [Amodei 的 14 天安排](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)

这篇文章把争议落到一个具体的研发决定。新模型训练完成后，团队需要知道它多强、监督是否跟得上、谁能复核结论，才能决定何时让它参与下一代模型的研发。

## 参考资料

- [Jared Kaplan 的 Anthropic 原文](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)
- [Jakub Pachocki 的 OpenAI 原文](https://openai.com/index/perplexity-and-intelligence/)
- [METR 对预训练损失变化的分析](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/)
- [Dario Amodei 关于研发节奏的文章](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)
