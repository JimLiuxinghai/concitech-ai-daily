---
title: Claude 参与数论攻关！ABC 猜想在列，41 份 Lean 文件写了什么？
description: >-
  Levent Alpöge 称他和一名合作者借助 Claude 得到一批数论结果。公开压缩包包含 41 个 Lean 文件，顶层证明使用 sorry
  占位。文章解释 ABC 与有效 Mordell 的意义，以及这批材料的验证进度。
slug: alpoge-claude-abc-lean-statements
publishedAtCST: '2026-12-08T08:53:32+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/alpoge-claude-abc-lean-statements.webp
draft: false
---

数学家 Levent Alpöge 的 12 月 8 日（北京时间）推文列出一批数论结果。清单包含 ABC 猜想、有效 Roth、有效 Mordell、Vojta 猜想和 Zilber–Pink 猜想。他说，这些工作来自他和一名身份未公开的合作者，Claude 参与了研究。 [Alpöge 原帖](https://x.com/__alpoge__/status/2130080183470411888)

他附了一个名为 `statements_only.tar.gz` 的压缩包。压缩包里有 **41 个 Lean 文件**。我核对了每个文件的顶层定理声明。**41 个文件的证明位置都是 `sorry`。** 这批文件公开了命题的定义、适用范围和具体上界。推导过程有待作者公开。 [作者公开的命题文件](https://alpo.ge/statements_only.tar.gz)

## 41 个文件公开了什么？

ABC 的整数版本放在 `AbcInequalityRationals.lean`。数域版本有独立文件，有效 Roth、有效 Mordell、Vojta 和 Skolem 问题各有对应文件。文件数包含同一问题的不同版本。部分文件的总命题包含多个断言。 [作者公开的命题文件](https://alpo.ge/statements_only.tar.gz)

这些文件的顶层声明采用同一形式。

```lean
theorem statement : Statement := sorry
```

`Statement` 放的是要证明的命题，`sorry` 是留空的证明位置。Lean 的草稿机制允许引用 `sorryAx`。检查一项结果需要两步。第一步是核对形式化命题的含义，第二步是核对证明项及其公理依赖。这批文件提供了命题核对的材料。 [Lean 官方文档](https://lean-lang.org/doc/reference/latest/Axioms/)

![公开材料包括 41 个 Lean 命题文件，证明位置使用 sorry](/article-images/alpoge-claude-abc-lean-statements/01-archive-status.webp)

## 清单里的问题为什么重要？

**ABC 与 Szpiro。** ABC 猜想研究一个关系。互素正整数满足 `a + b = c`，`abc` 的不同质因子怎样限制 `c` 的大小？等式 `1 + 8 = 9` 的乘积是 72。它的不同质因子是 2 和 3，乘积是 6。ABC 不等式使用的是不同质因子的乘积。常见表述的上界是这个乘积的 `1 + ε` 次幂与一个依赖于 `ε` 的常数相乘的结果。`ε` 是任意正数。作者的清单包括数域上的统一版本和与椭圆曲线有关的 Szpiro 猜想。 [作者公开的 ABC 命题](https://alpo.ge/statements_only.tar.gz)

**有效 Roth、有效 Mordell 和 Shafarevich。** Roth 的问题关乎有理数能把代数无理数逼近到什么程度。有效版本要求给出可计算的界。Mordell–Faltings 定理告诉我们，数域上的属至少为 2 的光滑射影曲线具有有限多个有理点，定理要求曲线几何不可约。有效版本追问，这些点的坐标大小能否给出可计算的上界。上界把搜索限制在有限范围，实际计算量取决于界有多大。Alpöge 和 Brian Lawrence 的既有研究给出过依赖其他猜想的算法。 [Alpöge 和 Lawrence 的论文](https://arxiv.org/abs/2408.11653) · [有效 Mordell 的早期工作](https://arxiv.org/abs/2109.07917)

**Vojta、Bombieri–Lang 和 Zilber–Pink。** 这些问题研究代数方程的点如何分布，以及几何结构怎样限制满足特殊条件的交点。Alpöge 的清单涉及 Vojta 的高度不等式和混合 Shimura 簇上的有效 Zilber–Pink。绝对 shtuka（原帖写作 absolute shtuki）是一项候选概念。新定义的具体内容与前述命题之间的依赖关系，有待完整材料说明。 [Alpöge 原帖](https://x.com/__alpoge__/status/2130080183470411888)

**L 函数与递推序列。** 清单列出扩展黎曼假设、Artin 全纯性猜想和 Dedekind 猜想的新证明路线。他把动机的黎曼假设描述为后续研究方向，椭圆曲线情形属于他的初步判断。Skolem 问题的可判定性属于帖中所称的推论。Skolem 问题有一个容易理解的问法。算法能否根据初始值和线性递推规则，判定一个序列是否存在零项？压缩包把其中的主张写成了形式化命题。 [作者公开的命题文件](https://alpo.ge/statements_only.tar.gz)

## 11 月的黎曼猜想进展到了哪一步？

11 月 20 日那次公开包含完整的 Lean 证明库。Lean FRO 与 Mathlib Initiative 的 11 月 21 日联合说明确认经典黎曼猜想的陈述和形式化证明通过了核验。MIT 数学家 Andrew Sutherland 的报告记录了独立构建和多套证明内核检查，核验对象涵盖经典黎曼猜想及狄利克雷 L 函数相关的广义黎曼假设结果。11 月 25 日公开的短版本有独立核验记录。 [Lean 社区说明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) · [MIT 原版核验](https://math.mit.edu/~drew/grh/) · [短版核验](https://math.mit.edu/~drew/shortgrh/)

Alpöge 表示，他希望用新路线讲解广义黎曼假设。这个判断和 ABC 等新结果属于这次披露。11 月的核验报告覆盖的是当时提交的明确命题和对应证明。 [Alpöge 原帖](https://x.com/__alpoge__/status/2130080183470411888)

![11 月公开的黎曼猜想形式化证明与 12 月公开的数论命题](/article-images/alpoge-claude-abc-lean-statements/02-evidence-timeline.webp)

## 这批结果的共同线索是什么？

Alpöge 强调，他和合作者寻找的是一个合适的定义。数论问题的表达方式决定了哪些工具和已有定理能派上用场。共同定义的价值是揭示几个结论共享的结构。原帖提供了这条研究线索，完整证明需要说明哪些结论共享同一套推导，哪些结论依赖额外假设。

完整材料的核验对象包括命题、证明和依赖。一个有用的定义应当支持其他研究者解释现有结论、提出新的命题。

## 参考资料

- [Alpöge 发布的数论清单](https://x.com/__alpoge__/status/2130080183470411888)
- [作者公开的 Lean 命题压缩包](https://alpo.ge/statements_only.tar.gz)
- [Lean 对 sorry 与公理依赖的说明](https://lean-lang.org/doc/reference/latest/Axioms/)
- [Lean 社区对 11 月黎曼猜想证明的核验](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
- [MIT 的独立核验记录](https://math.mit.edu/~drew/grh/)
