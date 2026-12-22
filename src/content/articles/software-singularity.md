---
title: Claude Code 负责人：Anthropic 近 100% 代码已由 AI 写，他一年多没手写一行
description: Boris Cherny 把这个节点叫「软件奇点」：软件已经比计划更快造出来。团队为此放弃了长期路线图，也遇到过一次所有人工和自动检查都漏掉的 bug。
slug: software-singularity
publishedAtCST: '2026-12-22T10:10:06+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/software-singularity.webp
draft: false
---


Boris Cherny 已经一年多没手写一行代码了。他是 Anthropic 的 Claude Code 负责人。

代码是谁写的？Claude。Boris 说，Anthropic 现在绝大多数代码都由它来写。这个变化只用了不到两年。

他在 12 月 21 日的博客里给这个阶段起了个名字：软件奇点。不是机器突然比人聪明，而是把想法变成能跑的程序，已经比决定下一步做什么还快。[原文](https://borischerny.com/ai/2026/12/21/software-singularity.html)

## 写程序，从打孔纸带走到一句提示词

Boris 把写程序分成三段：机器码和汇编（1948–1957）、高级语言（1957–2024），以及用提示词指挥 AI（2024 年至今）。

1948 年，程序靠往内存里装虚拟指令开始，之前用的是打孔卡和开关。后来高级语言一层层搭起来，从 COBOL 到 Python，编译器替人接住了底层的麻烦。

Boris 把人和机器之间的距离叫「摩擦」，经济学家可能叫「交易成本」：一个人想要什么，和机器真的做出来之间，还隔着多少麻烦。若把每种语言写同一个程序需要的字符数画出来，趋势一直往下走。

![从机器码到提示词，每种语言写一个程序所需字符数的变化图](/article-images/software-singularity/fig-1.webp)

*看横轴年份和纵轴每个程序要写的字符数（对数刻度）：从机器码、汇编走到 Python、Rust，最右边是 Prompting。图源：Boris Cherny 原文*

这张图只是一个粗略代理，不是精确测量。摩擦降下来，能写程序的人就多了。但很长一段时间，大多数能用软件解决的问题还是没人做：会写程序的人太少，成本划不来。

![能写软件的人从 1955 年的 1200 人涨到 2025 年的 4700 万人，提示词潜在覆盖全球 83 亿人](/article-images/software-singularity/fig-2.webp)

*看三个星球：1955 年能写机器码和汇编的约 1,200 人，2025 年能用高级语言的约 4,700 万人，以及提示词可能覆盖的全球 83 亿人。图源：Boris Cherny 原文*

## 代码写快了，瓶颈换了位置

现在，提示词把摩擦又降了一个数量级。Boris 引用 METR 的 50% 时间跨度指标：2025 年 3 月约 50 分钟，现在约 30 到 40 小时。METR 11 月更新给出的公开估计最高约 27 小时，和原文口径有差距。[METR 更新](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

Boris 给出的内部数字很直白：Claude Code 上线时，Claude 写的代码只占 Anthropic 合并代码的低个位数；15 个月后超过 80%，如今接近 100%。这是 Anthropic 内部合并代码口径，不是全行业统计。[原文](https://borischerny.com/ai/2026/12/21/software-singularity.html)

Google CEO Sundar Pichai 在 2026 年 4 月说，Google 新代码占比已有 75% 由 AI 生成。这是公开说法，非独立审计。[Semafor 报道](https://www.semafor.com/article/04/24/2026/google-ceo-says-75-of-companys-new-code-is-ai-generated)

效率的变化也落在人头上。Boris 写道，Anthropic 一位产品工程师的产出，相当于两年前 10 到 100 位工程师；与此同时，已发布缺陷大幅减少，可靠性和性能变好。他把这条限定在产品开发，不是模型研究本身。

代码写得快，不等于当天上线。Boris 说，加速来自一个个拆掉设计、编码、权限确认、代码审查、合并、安全审查这些卡点。基础设施本身也是代码，模型一边写产品，一边改基础设施，等于同时踩两只杠杆。

验证开始成为新的瓶颈。Anthropic 11 月把 Messages API 从 Python 迁到 Rust。Boris 拿它举例：过去要几百名工程师干几年的活，现在几个人几个月就能做。Anthropic 的工程文章写得更细：Claude 用大约一周写下第一版核心请求路径，难的是证明新版本和旧系统行为一致。

最后，Rust 版本每次请求少用约 70% CPU，首 token 中位时间缩短约 20%。[Anthropic 工程文章](https://www.anthropic.com/research/migrating-api-to-rust)

小团队也开始碰以前不敢想的项目。Boris 写道，一两个人就能起一个新编程语言、浏览器或操作系统——这些都是这个行业里最复杂的一类软件。

## 那次让 Claude 变健忘的 bug

这条曲线不是一条直线。Boris 在文中认了一个错：今年 3 月，他上线过一个改动，让 Claude 在两周里变得健忘。那个改动穿过了所有人工和自动检查。

事后，团队把所有代码摆在眼前重放审查。Opus 4.6 还是没看出来；十周后发布的 Opus 4.7 看出来了。[Anthropic 事后复盘](https://www.anthropic.com/research/april-23-postmortem)

Boris 说，从高级语言转向提示词的一路上，这类错误他遇到很多。每次失败都被他当成测试用例：检查、迭代、把修法自动化，确保不再犯。

也有慢的地方。大型基础设施项目仍可能拖几个月；牵涉很多用户、要跨团队协调的产品改动也快不了。Boris 说，大多数拖慢来自与非工程团队、其他组织或公司流程的协调。

有时把人脑中的要求喂给模型，让它产出正确且连贯的系统，本身也很费力。Boris 承认，他到现在还会卡在这里。

## 路线图从半年缩到一个月，然后没了

最直观的变化在排期。Boris 刚组建 Claude Code 团队时，团队做六个月路线图。第一份路线图花了 4 到 6 个月才完成，第二份 2 到 3 个月，后来缩到一个月，再后来，团队干脆放弃长期路线图。

他们改成定一个目标、约好方法，然后让个人和小团队自己决定怎么走。Boris 说，现在写软件的大部分工作不再是编码，而是说清楚要做什么：产品问题是什么，系统怎么设计，怎么验证假设。

说清楚了，就交给 Claude 去建，人接着想下一个大想法。他也发现，前方越来越难看清：过去限制软件的是代码，现在更像限制在想象力。等你想明白要做什么，软件已经能把它做出来。

他把「软件奇点」定义得很窄：不需要机器比人聪明，只需要机器把想法变成能工作的软件，比人决定下一步做什么更快。这比常说的技术奇点小得多；Boris 也只是猜，它可能是更大变化的第一点证据。

代码不再是瓶颈，接下来做什么，取决于我们所有人。

## 参考资料

- [Boris Cherny：We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)
- [METR：AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- [METR：Measuring AI Ability to Complete Long Tasks](https://arxiv.org/html/2503.14499v1)
- [Anthropic：An update on Claude Code quality reports](https://www.anthropic.com/research/april-23-postmortem)
- [Anthropic：Migrating our Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust)
- [Semafor：Google CEO says 75% of company’s new code is AI-generated](https://www.semafor.com/article/04/24/2026/google-ceo-says-75-of-companys-new-code-is-ai-generated)
- [claude.dev：How the Claude Code team does code review](https://claude.dev/blog/solving-code-review-at-anthropic/)
