---
title: 52 年前的「数学公司」！迪杰斯特拉笔下的黎曼证明生意
description: 迪杰斯特拉笔下的董事长想靠黎曼证明收许可费。Claude 参与的真实证明公开了 1700 多万行 Lean 源码。数学家面对的是另一种难题。
slug: dijkstra-mathematics-inc-claude-riemann
publishedAtCST: '2026-12-02T09:32:22+08:00'
language: zh
author: JimLiu
categories:
  - research
  - business
cover: /article-covers/dijkstra-mathematics-inc-claude-riemann.webp
draft: false
---

一家数学公司声称证明了黎曼猜想。董事长盘算起一笔生意。那些把猜想当作前提写论文的数学家，是否都该付一笔许可费？

这桩生意有个难题。学界需要一份可以检验的证明，公司想保住证明里的解题方法。那个方法关系到下一道题，也关系到下一笔收入。

这是计算机科学家迪杰斯特拉虚构的情节。1974 年的周年演讲稿让「数学公司」登场。1975 年的董事长来信让黎曼猜想成了产品。2026 年的一份真实证明给这组讽刺随笔找到了新读者。数学家 Levent Alpöge 和 Claude 合作完成的 Lean 证明库，包含约 **1737 万行源文件**。 [迪杰斯特拉档案 EWD 475](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD475.html) · [MIT 复核记录](https://math.mit.edu/~drew/grh/)

## 数学公司卖什么？

公司的第一单生意是四色问题。地图上相邻的区域需要涂成不同颜色，四种颜色够用吗？创始人做市场调查。制图师和飞行员有自己的诉求，油墨商有另一套算盘。数学命题的商业价值取决于客户想要哪种结果。

公司获得军方和民间客户的合同，四色证明变成需要组织、交付和维护的工程。公司的周年演讲还谈起下一批项目。费马大定理、哥德巴赫猜想和黎曼猜想都是候选题，市场调查认为前两道更能吸引公众。决定立项的那张表，既有数学难度，也有知名度和潜在买家。 [迪杰斯特拉档案 EWD 427](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD427.html)

![数学公司故事线，1974 年四色问题与 1975 年黎曼证明](/article-images/dijkstra-mathematics-inc-claude-riemann/01-fiction-timeline.webp)

1975 年的另一封虚构来信写起售后。竞争对手给公司带来压力，董事长决定发布黎曼证明。市场负责人担心维护量，客户的故障报告多到能拿来烧炉子。**50 名数学家从生产部调往现场支持。** 公司的绩效指标也改回每周产出多少行证明。熟悉软件项目的人，对这种工单和绩效指标会觉得熟悉。 [迪杰斯特拉档案 EWD 539](https://www.cs.utexas.edu/~EWD/transcriptions/EWD05xx/EWD539.html)

## 1737 万行 Lean，谁来验？

现实里的黎曼猜想涉及黎曼 ζ 函数的零点。它关系到数学家能把素数分布估得多准。Alpöge 公开的说明将发现归于他与 Claude 的合作。他描述了自己选择的数学方向，也写下 Claude 在证明推进中的贡献。 [Alpöge 的证明说明](https://alpo.ge/remark.pdf) · [克莱数学研究所的题目介绍](https://www.claymath.org/millennium/riemann-hypothesis/)

公开的 Lean 源码给外部研究者提供了验证入口。Lean FRO 和 Mathlib Initiative 核对了形式化的命题与数学库里的黎曼猜想是否相符，并检查证明依赖的公理。MIT 的 Andrew Sutherland 公布了另一份复核记录，涵盖完整库的重放和独立实现的检查器。两份记录都给出了正面结果。 [Lean 社区联合声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) · [MIT 复核记录](https://math.mit.edu/~drew/grh/)

形式验证的力量在于，检查者可以核对**证明的是哪句话、证明用了什么公理、每一步是否符合规则**。外部研究者可以取得同一份材料，重跑核验。

## 机器验得过，人读得懂吗？

Luke Sernau 与同事和 Claude 公布了基于原证明的两个精简版本。便于阅读的版本约 **30 万行**，紧凑版约 **7.6 万行**。仓库注明了这批材料的状态。机器检查已经通过，数学家尚未通读，也没有配套论文。克莱千禧年奖有独立的评议流程，规则包括在合格出版渠道发表、至少两年等待期及数学界的普遍认可。 [精简版证明仓库](https://github.com/lsernau/grh-lean) · [克莱千禧年奖规则](https://www.claymath.org/millennium-problems/rules/)

![黎曼证明的机器核验和数学解释](/article-images/dijkstra-mathematics-inc-claude-riemann/02-proof-layers.webp)

机器核验给数学家一项可靠的起点。接下来的阅读工作关心的是另一组问题。哪个引理打开了局面？哪段推导碰巧适用？这个方法能迁移到哪些数论问题？一个能复用的想法，需要能读懂它的人指出结构、解释选择、写出别人可以引用的版本。

迪杰斯特拉笔下的董事长怕客户看懂，怕的是收费的理由消失。真实证明的公开给每个人提供了检查的机会，也把理解的成本摆上了桌。一份归档的证明可以接受反复检验。一套讲得清的证明方法，才会进入研究者的日常工作。

## 资料来源

- [引发讨论的 X 帖子](https://x.com/ZSS_HK/status/2127730343239467468)
- [德州大学奥斯汀分校迪杰斯特拉档案](https://www.cs.utexas.edu/~EWD/)
- [Lean FRO 与 Mathlib Initiative 的复核声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
- [Alpöge 的原始说明](https://alpo.ge/remark.pdf)
