---
title: OpenAI内部模型证明比尔猜想：费马大定理获新证，Lean检查通过但奖金未颁
description: >-
  OpenAI内部模型在45页预印本中证明比尔猜想，并由等指数情形得到费马大定理新证明。Lean形式化与论文证明路线不同；MIT独立检查通过，百万美元奖金仍待同行评审与规则评审。
slug: openai-beal-conjecture-lean-proof
publishedAtCST: '2026-12-16T07:25:01+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/openai-beal-conjecture-lean-proof.webp
draft: false
---


2026年12月14日，OpenAI 在 `openai/math` 仓库新增四篇手稿，列入第 385 号结果族。首篇论文《Beal's conjecture and primes of order three》给出 Theorem 1.1：正整数 \(x,y,z\) 满足 \(x^i+y^j=z^k\)，且 \(i,j,k\ge 3\)，则 \(x,y,z\) 有共同素因子。论文摘要写明，等指数情形给出费马大定理的新证明，论文还求解正整数的 Nagell–Ljunggren 方程与有理数上的带符号 Catalan 方程。[论文 PDF](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf)

可核实的成果是内部模型产出获得独立 Lean 检查；论文尚未同行评审，奖金也未颁发。这三项状态分别属于论文、形式化证明与奖项评审，不能互相替代。

12月15日，OpenAI 研究员 Dan Roberts 在 X 发帖“We made a marginal update to our math repo”，链接到仓库 `history.md`。[Dan Roberts 帖文](https://x.com/danintheory/status/2132744117432033454) 仓库提交记录显示，这次更新由 Dan Roberts 提交，PR #9 合并后的提交为 `d8a83e95f278`；仓库将结果列入第 385 号结果族，Lean 范围文档注明形式化证明与论文证明不同。[Lean 范围文档](https://github.com/openai/math/blob/main/lean/docs/385.md)

## 比尔猜想是什么

比尔猜想讨论三个正整数幂之和。若 \(x^i+y^j=z^k\)，指数 \(i,j,k\) 都至少为 3，猜想的结论是底数 \(x,y,z\) 有一个共同的素因子。

方程可以有解。\(2^3+2^3=2^4\) 满足指数条件，三个底数的共同素因子是 2。猜想排除的是底数互素的解。

费马大定理对应 \(i=j=k=n\) 的等指数情形。假设 \(x^n+y^n=z^n\) 有一组正整数解，两边除以三者的最大公因子，得到底数互素的解；比尔猜想要求共同素因子，互素条件与之冲突。由比尔猜想可以推出费马大定理在这类指数下无正整数解。

论文引言引述 Mauldin 的记载，把 Andrew Beal 提出猜想的时间记为 1993 年夏，问题于 1997 年公开。论文把比尔猜想列在 Theorem 1.1，把费马大定理作为等指数推论。

## 三类证据，三种结论边界

![论文、Lean形式化与MIT独立检查的核验边界](/article-images/openai-beal-conjecture-lean-proof/evidence.webp)

*图 1：论文、Lean 形式化与独立检查分别覆盖不同对象。本文据公开材料整理。*

**论文手稿提供数学论证。** 首篇论文共 45 页，四篇手稿共同构成第 385 号结果族。仓库 README 说明，这些手稿由未公开的内部模型生成，处于不同验证阶段，定位是原始研究数据，而非完成同行评审的论文。openai/math 仓库总目录列出 752 份手稿、380 个结果族。仓库把结果称为原始研究数据，并说明部分未形式化结果可能有问题。[仓库 README](https://github.com/openai/math/blob/main/README.md)

**Lean 形式化提供机器检查对象。** 第 385 号结果族的 Lean 范围文档给出两项形式化目标：比尔猜想与费马大定理。文档写明，Lean 证明与论文中的证明不同，形式化未覆盖其余三篇论文的主要结果。Lean 中的比尔命题写成正整数底数与指数均至少为 3 时的共同素因子结论；等指数情形经过互素化归约得到费马大定理。[Lean 范围文档](https://github.com/openai/math/blob/main/lean/docs/385.md)

**MIT 的独立检查提供第三方构建与内核重放结果。** MIT 的 Andrew Sutherland 对提交 d8a83e95f278 的检查覆盖 925 个模块、176,218 行 Lean。核验页更新时间为 2026-12-15 15:21 UTC，状态为全部通过。检查包括无网络沙箱中的构建、925 个模块的 Lean 内核重放、925 个模块的 lean4lean 重放，以及 Comparator 与公理检查。两项定理依赖的公理为 `propext`、`Classical.choice`、`Quot.sound`。核验页写明，检查针对 OpenAI 挑战文件中的命题，不能判定这些命题是否等同论文陈述。Beal 挑战文件与 DeepMind Formal Conjectures 的声明文本一致，Fermat 挑战文件使用 Mathlib 定义。[MIT 核验页](https://math.mit.edu/~drew/beal/)

## 百万美元奖金为何仍待评审

美国数学会 Beal 奖规则规定，候选工作发表后至少经过 2 年等待期，再由委员会决定是否进入详细评估。规则允许委员会自行决定其他发表形式，当前没有获奖公告。

规则文本列出两道门槛。候选证明需要发表在经同行评审并受认可的数学出版物，或者发表在 Beal 奖委员会全权认定可以接受的其他形式。发表之后，工作需要在至少两年等待期内获得数学界广泛接受，委员会再判断是否值得详细评估。进入详细评估后，委员会挑选至少两名非委员会成员的外部专家，专家名单需要 AMS 执行委员会与董事会批准。[AMS Beal 奖规则](https://www.ams.org/profession/prizes-awards/ams-supported/beal-prize-rules)

按规则文本，仓库公开与 Lean 检查不属于已完成的获奖程序。本文检索 AMS 公开规则页与 OpenAI 数学仓库，未发现比尔猜想的获奖公告。论文进入同行评审期刊、发表时间、数学界接受程度与委员会评审结果，四项信息都待确认。

## 20 天里的理论接力

![张量欧氏几何、算术张量几何与比尔猜想的仓库时间线](/article-images/openai-beal-conjecture-lean-proof/timeline.webp)

*图 2：`openai/math` 仓库 `history.md` 记录的三次更新。本文整理。*

仓库 `history.md` 记录了三批更新。[history.md](https://github.com/openai/math/blob/main/history.md)

11月24日，仓库新增九篇手稿，分属两个结果族。其中七篇发展张量的欧氏几何理论，并把该理论应用于矩阵乘法、整数乘法、有限傅里叶变换与组合学。

12月12日，仓库新增十二篇手稿。历史记录说明，超越数方向的十二篇手稿建立在 11 月 24 日的张量欧氏几何上，并发展为算术张量几何；该理论被用于研究超越数问题。算术张量几何论文的封面日期为 12 月 11 日，仓库更新日期为 12 月 12 日。

12月14日，仓库新增四篇手稿。第 385 号结果族继续发展算术张量几何，用来研究幂和与 powerful integers 之间的间隔。这批手稿证明比尔猜想，给出费马大定理的新证明，解决关于三个连续 powerful integers 的 Erdős–Mollin–Walsh 猜想，并把结果应用到正整数 Nagell–Ljunggren 方程与有理数上的带符号 Catalan 方程。

这组记录支持一个较窄的判断：后续模型手稿沿用了前序模型产出的理论工具。仓库 README 写明“Some outputs build upon earlier results produced by the models.” 记录没有说明模型如何选择研究问题，也没有给出工具复用由模型自主决策的证据。把这条时间线称为 AI 自主研究，超出公开材料能够支持的范围。

仓库 README 还说明，绝大多数结果由同一个未公开内部模型生成，单个结果平均使用 3 小时 ChatGPT Pro thinking 算力，整个评估阶段向模型提出约 4,000 个问题。这个平均值覆盖整个仓库，不能直接套到比尔猜想单篇论文。

## 怎样理解这次证明

这次发布把三个容易混在一起的问题分开：比尔猜想的数学陈述是否有可机器检查的证明；45 页论文的论证是否经过数学家审稿；奖项规则是否已经完成。

Lean 检查为第一项提供强证据，覆盖对象是挑战文件中的命题。论文审稿没有公开的同行评审结果。AMS 规则页没有比尔奖获奖记录。

论文与 Lean 证明采用不同路线，这一点影响核验结论。MIT 检查不能替代对论文的同行评审，论文的定理陈述也不能替代 Lean 检查。两条证据指向同一组数学结论，验证对象不同。

仓库此前出现过撤回。`history.md` 记录，2026 年 10 月 7 日，一篇关于 split abelian eightfolds 的论文因符号错误撤回，两篇依赖其构造的论文一并撤回。这段记录对应仓库 README 对“部分未形式化结果可能有问题”的说明，也解释了仓库为何持续补充 Lean 形式化。[history.md](https://github.com/openai/math/blob/main/history.md)

本文没有重跑 Lean 编译，也没有独立审读 45 页论文。对检查过程和论文内容的描述，来自公开仓库、论文 PDF 与 MIT 核验页。

## 参考资料

- [OpenAI：Beal's conjecture and primes of order three（PDF）](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf)
- [openai/math 仓库 README](https://github.com/openai/math/blob/main/README.md)
- [openai/math 更新历史](https://github.com/openai/math/blob/main/history.md)
- [第 385 号结果族 Lean 范围文档](https://github.com/openai/math/blob/main/lean/docs/385.md)
- [Andrew Sutherland：Beal 猜想与费马大定理核验状态](https://math.mit.edu/~drew/beal/)
- [美国数学会：Beal 奖规则与程序](https://www.ams.org/profession/prizes-awards/ams-supported/beal-prize-rules)
- [Dan Roberts：仓库更新帖文](https://x.com/danintheory/status/2132744117432033454)
