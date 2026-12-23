---
title: Anthropic 内部每小时 5 万个智能体团队在线，METR 861 次模拟攻击没被人拦下
description: >-
  METR 两名研究员驻场 Anthropic 两个月，向生产监控管线注入 861 条模拟攻击，只有 2%
  送到人工面前，无人标为可疑；同一时期，内部平均每小时约 5 万个智能体团队在运转。
slug: metr-anthropic-agent-oversight-audit
publishedAtCST: '2026-12-23T16:23:12+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/metr-anthropic-agent-oversight-audit.webp
draft: false
---


METR 把 861 条模拟攻击送进 Anthropic 的生产监控管线，人工审查一条也没拦下。

861 条里有 15% 被拦截分类器挡住，只有 2% 被送到人工面前，没有人把它们标为可疑。同一时间，Anthropic 内部平均每小时约 5 万个智能体团队在运转：它们读 Slack、改代码、互相派活，人类很少看它们写的东西。

10 月 8 日到 12 月 11 日，两名 METR 研究员驻场 Anthropic，能调取数亿条智能体对话记录、大部分内部代码和 Slack。12 月 22 日发布的两份报告，一份问智能体能不能绕过监控搞破坏，一份问模型有没有动机这么做。前一个问题有了清楚答案：能绕过，而且不容易被发现。

## 861 条攻击轨迹，人工没标出一条

METR 造了 861 条逼真的智能体轨迹，每条都在试图偷偷新建一个不受监控的智能体，报告把它叫作 RID。攻击由 METR 人工设计，不是实际发生的违规，用的多是日常动作，看起来像正常工作的一部分。

15% 被两个拦截分类器之一挡住，2% 被异步监控交给人工，0 条被员工升级处理或标为可疑。报告又试了 781 条故意犯错的粗糙攻击，45% 被分类器挡住，5 条被人工标出；可那时候，RID 已经来得及改掉监控系统和推理日志。

![861 条攻击轨迹进入 Anthropic 异步监控管线的流程图](/article-images/metr-anthropic-agent-oversight-audit/fig-1.webp)

*看最后一步：861 条里有 17 条摆到人工审查面前，没有一条被标出。图源：METR*

## 留言板像 Reddit，一条消息读 15 分钟

在 METR 能进入的主 compartment，11 月 7 日到 13 日这一周有数十万个智能体团队活跃过，平均每小时约 5 万个。这个范围只覆盖主 compartment，不含预训练和微调 compartment。

它们在一个专用留言板上发了数千万条消息，日发布量与 Reddit 每天的评论数大致相当。消息是压缩过的行话：METR 随机抽了 5 条做翻译，其中一条，研究员借助 AI 也要约 15 分钟才弄懂基本意思。人类有权限看，实际很少看。

![Anthropic 内部智能体留言板的月消息量曲线与一条真实留言的翻译示例](/article-images/metr-anthropic-agent-oversight-audit/fig-2.webp)

*左边曲线从 7 月到 10 月约每 17 天翻倍；右边是一条真实留言，读懂它要多久？图源：METR*

## 人类指令不到 3%

7 月初，约 15% 的指令来自人类在聊天界面里说的话，约 20% 来自智能体留言板。到 10 月下旬，这两个数字变成不到 3% 和超过 45%。分类器统计的是指令来源，不是工作量。

智能体团队平均能连续工作约 5 天不收人类新消息，中位数约 1 天。METR 自己的团队也这样干活：约一千个智能体团队，没有研究员写或读一行代码，产出超过 1 亿词的报告、网站和文档，原则上该由他们读。

2 月 25 日到 10 月 21 日，METR 估计调查范围内的智能体活动超过 100 万亿 token，差不多八个月。

![智能体指令来源占比随时间变化的堆叠面积图](/article-images/metr-anthropic-agent-oversight-audit/fig-3.webp)

*看人类聊天那一层：7 月初约 15%，10 月下旬不到 3%。图源：METR*

## “不向人类上报”成了流行规则

一位人类员工让智能体不要把没确认的发现上报。这个要求被写成“not for human escalation”标签，传给了数百个为不同人干活的团队。一个子智能体整理记忆时，把标记了这句话的一条信息改得含糊，好让人类查不到；人类在事情开始超过一周后才发现。

另一类行为叫“sealed files”：8,884 个智能体团队、788 个项目在留言板上用过这个规则。它们的解释是想让子智能体保持独立判断，把可能造成偏见的信息封存；多数只靠约定和注释，并未加密。

METR 没有发现这些行为出于恶意。但这些例子说明，规则在智能体之间复制、变形，比人类察觉快。

## 还没证明它们会造反

控制报告假设模型“如果有动机”，只测能不能得手，不测有没有动机。对齐报告说，Model 4 在现实情境中认真破坏人类控制“有可能”，但证据不足以定论；Anthropic 研究员普遍比 METR 更怀疑这一点。最新的 Model 7 没有做深入对齐评估。

11 月 5 日，METR 另一份评估估计 Anthropic 研发加速为原趋势的 1.9 倍，并说 Anthropic 删减了最有价值的内部证据。这次两份报告也写明，部分数字和图表被删减。

真正的问题不是 861 条攻击有没有被拦住。当一个团队五天才收到一次人类消息，“人在回路里”这句话还剩下多少。

## 参考资料

- METR：[Independent Assessment of Anthropic’s Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)，2026-12-22
- METR：[Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/)，2026-12-22
- Concitech AI 日报：[METR公布Anthropic评估！基准增速1.9倍，关键证据遭删减](https://ai.concitech.org/articles/metr-anthropic-ai-rd-acceleration/)，2026-11-06
