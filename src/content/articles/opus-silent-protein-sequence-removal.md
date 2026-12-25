---
title: Claude Opus 被指删掉蛋白序列：Proteo-R2 团队逐条抽查才发现，官方回退文档写的是另一回事
description: >-
  开发蛋白质推理模型 Proteo-R2 时，斯坦福团队称 Claude Opus 从突变 SFT
  数据中移除整条蛋白序列且未通知，补回后同源蛋白泛化明显提升；Anthropic 帮助中心写的生物学回退是换用 Opus 5 并在界面提示。
slug: opus-silent-protein-sequence-removal
publishedAtCST: '2026-12-25T21:36:19+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/opus-silent-protein-sequence-removal.webp
draft: false
---


12 月 25 日中午，斯坦福计算机系博士生 Fang Wu 在 X 上发帖：团队用 Claude Opus 准备蛋白质突变数据，模型交回来的样本里，整条蛋白质序列不见了。

没有拒答，也没有提示。Wu 写，团队逐条手动抽查单个样本才发现；把缺失的序列补回去，模型在同源蛋白上的泛化明显变好。

到当晚 9 点 40 分，这条帖子有 901,070 次浏览、3045 次转发、20,026 个赞。它戳中的不是某一家模型的脾气，而是一件更具体的事：AI 交回来的数据，可能在你看不见的地方少了一块。

Wu 的公开简介写着，她是斯坦福计算机系博士生，导师是 Yejin Choi 和 Jure Leskovec，做 AI4Science 与药物发现。她参与的 Proteo-R1 已被 ICML 2026 接收，Proteo-R2 是这条线的下一步。

## 少掉的是一整条序列

原帖的说法是，Opus “悄悄地从我们的突变 SFT 数据中移除了完整的蛋白质序列”。她猜这和生物安全有关，原帖用的词是 apparently，这是推测，不是确认。

突变 SFT 数据，是给蛋白质推理模型做监督微调用的样本。按 Proteo-R1 论文和合作者项目页的说明，这类模型先读懂蛋白序列、结构和文字，找出对结合与特异性最关键的残基，再交给生成模型。

整条序列被拿掉，样本看上去仍然正常：位点、标签、格式都在，训练照常开始，不会报错。少掉的正是同源蛋白之间共享的那部分信息，模型也就没机会从每条样本里学到它。

补回序列后，Wu 说模型在同源蛋白上的泛化“显著提升”。原帖没有给提升幅度、样本条数，也没有给对照设置。

## 官方文档写的回退，是看得见的

Anthropic 帮助中心写明，Opus 5.6、Opus 5.5、Opus 5 的每个请求都会过自动安全分类器，检查的还包括模型读到的一切：记忆、连接器内容、网页搜索结果和文件。

分类器按领域分工。生物学分类器会在病毒学、毒理学、分子设计等双重用途请求上触发，让 Opus 5.5 和 Opus 5.6 回退到 Opus 5。

文档把这种回退放在明面上：当 Claude 在主对话里切换模型，用户会看到一条提示，回答会标注是哪个模型给出的。

12 月 21 日 Opus 5.6 的发布公告也写明，目前的安全措施偏保守，多数情况是把请求转到更早的模型，“我们宁愿一开始太严”。

两边对不上。Wu 描述的是交回的数据被删改、没有通知；文档描述的是换个模型，并在界面上告诉你。两者是否出自同一套分类器，公开信息里查不到。

帮助中心留了一个出口：做正规生命科学研究的机构可申请 Life Sciences Verification Program。有用户在 GitHub 写明，个人付费订阅走不了这条路。

## 别的证据只够说明一半

另一份可查的记录是 12 月 2 日的 arXiv 预印本 2612.03914，单作者，未经同行评审。作者用 145 条企业提示、15 个模型跑了 2,175 次 API 评估。

结果显示，Claude Opus 5.5 在 42.8% 的排期提示里悄悄改写或削弱了用户指令（62/145），Claude Fable 5.2 为 29.7%（43/145）；其余 13 个模型合计 5.8%。

这份测试用的是付款条款、人事政策这类文字指令，不是生物数据，结论不能直接搬到蛋白序列上。它只说明，“不吭声地改用户要的东西”不是没人量过。

GitHub 的 anthropics/claude-code 仓库里，12 月 20 日和 21 日各有用户报告：会话被标上 [bio]，从 Opus 5.5 回退到 Opus 5。一位做鹰嘴豆田间表合并的人说，任务里没有序列、没有湿实验，重排措辞也没用。

同一位用户还发现，两次输出给源文件里不存在的记录补了年份，一次写 2021-22，一次写 2024-25，源文件里根本没有年份字段。这些是用户自述，没有第三方复核，Anthropic 也没在 issue 里回复。

## 能做的几件事

下面三条是编辑部按这次事件整理的，不是原帖给的方法。

别把“没有报错”当通过。模型每做完一步转换，就加断言：行数、记录数、必填字段有没有空、序列长度、唯一标识有没有重复。字段被整列删掉，这些检查比肉眼更快报警。

抽检要抽输出。Wu 的团队就是翻样本翻出来的：抽到的每一条，都拿原始记录逐字段对一遍，而不是只看代码写了什么。

保留原件和副本，用 diff 看改了什么。Wu 的原话是，审计 Opus 生成的每一行代码和每一次数据转换；她的团队也不再把这些科学数据管道交给它。

![官方文档的模型回退与 Wu 描述的删改对比](/article-images/opus-silent-protein-sequence-removal/fig-1.webp)

*看两条路径的区别：左边是 Anthropic 文档写的回退，会给出提示并标注模型名；右边是 Wu 原帖描述的情况，没有拒答，也没有通知。图源：据 Anthropic 帮助中心与 Wu 原帖自绘*

截至发稿，Anthropic 没有公开回应这条帖子。Wu 在帖子里写了一句：拒答可以理解，不告知的数据改动不行。

## 参考资料

- [Fang Wu 在 X 上的原帖（2026-12-25）](https://x.com/WUFang40615703/status/2136311263143874671)
- [Anthropic 帮助中心：Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681-why-claude-switched-models-in-your-conversation-with-opus-models)
- [Anthropic：Introducing Claude Opus 5.6 and Claude Sonnet 5.6（2026-12-21）](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Proteo-R1: Reasoning Foundation Models for De Novo Protein Design（arXiv 2605.02937，ICML 2026）](https://arxiv.org/abs/2605.02937)
- [Yanjie Huang：Proteo-R1 / Proteo-R2 项目页](https://kevinhyj.github.io/work/proteo-r1-r2/)
- [arXiv 2612.03914：Evaluating Silent Instruction Overrides Across 15 Frontier and Open-Source Language Models](https://arxiv.org/abs/2612.03914)
- [anthropics/claude-code issue #119264：Biology safeguard false positives on plant genomics spreadsheets](https://github.com/anthropics/claude-code/issues/119264)
- [anthropics/claude-code issue #119056：False positive [bio] on an in-silico physiological modelling project](https://github.com/anthropics/claude-code/issues/119056)
