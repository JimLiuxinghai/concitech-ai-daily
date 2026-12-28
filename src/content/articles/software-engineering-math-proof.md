---
title: arXiv 论文 Agentic Software 数学证明了软件工程终结吗？原文核查
description: >-
  网传推文用 6 月旧截图称中国研究者用第一性原理数学证明软件工程终结。核查 arXiv:2606.05608 原文发现：作者仅 6 天后就把标题改为
  Agentic Software，全文唯一命题是组件连接上限计数，并未证明行业终结。
slug: software-engineering-math-proof
publishedAtCST: '2026-12-28T20:50:08+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/software-engineering-math-proof.webp
draft: false
---


12 月 28 日，一条 X 推文贴出论文首页截图，称中国研究者用第一性原理数学证明：运行 58 年的软件工程已经作废。

推文发布当天晚间，这条推文有 50,238 次浏览、371 个赞、82 次转发。X 页面显示的是读取时点数字。截图里的论文只有一位作者，日期停在 6 月 5 日；arXiv 记录中，标题在 6 月 10 日已经改过。

## 截图里的论文只有一位作者

推文写的是“Chinese researchers published a paper”，但 arXiv 页面列出的作者只有 Zhenfeng Cao 一人，署名机构是 Lingxi Intelligent Investment (Shenzhen) Development Co., Ltd.。

论文 15 页，属于 cs.SE 与 cs.AI，页面上没有会议或期刊录用信息。

更关键的是日期。推文在 12 月 28 日说“published a paper”，附的却是 v1 首页，标题为 *The End of Software Engineering*。

arXiv 记录显示，v1 在 6 月 4 日提交；v2 在 6 月 10 日更新，标题改成 *Agentic Software: How AI Agents Are Restructuring the Software Paradigm*。

![推文附带的论文首页截图，标题为 The End of Software Engineering，作者为 Zhenfeng Cao，日期为 June 5, 2026](/article-images/software-engineering-math-proof/fig-1.webp)

*看标题下方的作者和日期：只有 Zhenfeng Cao 一人，页面写着 June 5, 2026。图源：X 帖文附图 / arXiv:2606.05608v1*

## 数学部分只有一个 Proposition

“first-principles mathematical proof”是推文里最响的词。把 15 页的 v2 PDF 全文做文本提取，全文只有一个 Proposition（Proposition 2.1），没有 Theorem 或 Proof；这是文本统计，不等于同行评审。

它数的是：n 个组件两两之间连或不连，最多有 2 的 C(n,2) 次方种连接拓扑。4 个组件有 6 对连接，最多 64 种；组件越多，这个上限涨得越快。论文用它说明软件系统的潜在交互上限超高，再提出一个前提：人的认知容量近似固定，模型能力会随训练算力上升。

从“组合数增长快”走到“Agent 必然取代静态软件”，中间靠的是这个前提和作者的推演，不是定理证明。

论文自己把它称作 first-principles analysis；结论也写明 fully autonomous systems remain a multi-year research challenge（全自主系统仍需数年研究）。

![推文说法与论文原文用词对照：数学证明对应第一性原理分析，研究者对应一位作者，作废对应不是终结](/article-images/software-engineering-math-proof/fig-2.webp)

*左边是推文的说法，右边是论文自己的用词。图源：根据 X 帖文与 arXiv 原文整理*

## 标题里的终结，作者 6 天后拿掉了

v1 的结论最后一句是：“旧的软件工程正在结束，新的已经开始。” v2 改成：“旧的软件工程没有结束，它正在长成更大的东西。” v2 正文还写：这是软件工程学科的自然发展，not its termination（不是它的终结）。

论文的论证对象也换了。v1 说 Agent 范式“消除静态软件工件作为必要中介”；v2 改成“软件被重新定义，而不是被替代”，并承认 Agent 本身就是一种新的软件。标题从 The End 退到 Agentic Software，结论从职业消亡退到学科扩展。

这不是措辞小修。按 v2 的说法，数据库内核、支付账本、飞控系统和长期维护的 API 仍需要可审计的代码；更可能被临时生成、用完即弃的，是边界清晰的脚本、报表和局部自动化。代码不会整体消失，只会分层。

## 论文引用的限制，恰好不支持作废

论文引用 EvoClaw 的评测：12 个前沿模型、4 种 Agent 框架在连续软件演进任务上的总体成绩，从超过 80% 降到 38.03%。基准在 7 月 21 日更新时改名为 SWE-Milestone。这组数据测的是跨提交、错误会累积的长期开发，和单次补丁能力不是一回事。

论文还引用 LangChain 博客上的一个企业试点：20 多个调试流程，根因定位时间比历史基线缩短 93%，一个月 512 次会话节省 200 多个工程小时。文章由两位 Cisco 工程负责人以 guest post 形式发表，对照用的是历史估算；公开页面没有给出完整原始数据，也没有独立复现实验。

论文第 4 节写明，Agentic Engineering 这个概念由 LangChain 在 2026 年 4 月正式提出；论文将自己定位为把这个概念扩展为软件工程的一部分，而不是首次发现一门新学科。推文把“扩张”说成“终结”，把“引用别人数据”说成“数学证明”，两处都跨过了原文。

9 月我们写过这轮讨论的上一版（[旧稿](https://ai.concitech.org/articles/software-engineering-end-deleted/)）。当时人们转的是 v1 的标题；这次的新变化，是“第一性原理分析”被升级成了“数学证明”。

## 真正该问的是哪些代码不能扔

对普通开发者，这篇论文仍值得读。它提醒团队重新区分“临时生成”和“长期维护”：一次性数据清洗、内部报表、运营脚本，可以交给 Agent 按需写；权限、回滚、审计、测试和跨版本一致性，不能跟着代码一起被丢掉。

推文说运行 58 年的软件工程已经作废。论文的 v2 说软件工程没有结束，只是在扩展。两份文本摆在一起，最需要警惕的不是观点不同，而是把一篇预印本的分析当成已经验证的数学结论，再拿它来决定团队怎么迁移、个人怎么转行。

## 参考资料

- [CrazyShyyt 的 X 帖文](https://x.com/CrazyShyyt/status/2137370917034709477)
- [Zhenfeng Cao, Agentic Software（v2）](https://arxiv.org/abs/2606.05608)
- [Zhenfeng Cao, The End of Software Engineering（v1 PDF）](https://arxiv.org/pdf/2606.05608v1)
- [Gangda Deng et al., SWE-Milestone / EvoClaw](https://arxiv.org/abs/2603.13428)
- [Renuka Kumar & Prashanth Ramagopal, Agentic Engineering（LangChain 博客）](https://www.langchain.com/blog/agentic-engineering-redefining-software-engineering)
- [Concitech AI 日报旧稿：软件工程终结论文火了](https://ai.concitech.org/articles/software-engineering-end-deleted/)


延伸阅读 · [AI Agent 专题](https://concitech.org/topics/agents)
