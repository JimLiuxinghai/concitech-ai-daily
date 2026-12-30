---
title: constantterm/gln 1800 万行 Lean 朗兰兹证明：MIT 核验 8 项过 5 项，哪些尚未过关
description: >-
  MIT 数学家 Andrew Sutherland 核验 constantterm/gln 的 1800 万行 Lean v4.34.1 证明：8
  项检查已过 5 项，comparator 仍在验证标准公理与同句性，con-ron 仅测完前 69% 声明。自定义 Challenge.lean
  定义是否等价经典朗兰兹互反仍待人工数学审查。
slug: gln-langlands-lean-verification
publishedAtCST: '2026-12-30T09:39:12+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/gln-langlands-lean-verification.webp
draft: false
---


一份 1800 万行的 Lean 证明在 X 上刷屏。帖文说，匿名作者上传了“史上最大的数学结果”，MIT 数学家 Andrew Sutherland 已经验证了 8 项里的 4 项。

打开 [Sutherland 的核验页](https://math.mit.edu/~drew/gln/)，状态已经变成 8 项检查 5 项通过、1 项在跑、2 项没有结论。这些检查只核对匿名仓库的证明与其自带的 3,858 条定理陈述是否对得上，并不回答这些定义是否就是数学家所说的朗兰兹互反。

对普通读者，最该追问的不是“数学大一统是否完成”，而是这 8 项检查分别验了什么、哪一步还没跑完。答案藏在核验页的两张表里：一张数证明库有多大，一张列出检查状态。

## 8 项检查，不是 8 个定理

MIT 的独立核验页显示，检查对象是 constantterm/gln 仓库在 commit 2e2c0bfdd88e 的 Lean 源文件：129,496 个 Lean 文件、18,164,373 行，使用 Lean v4.34.1 和同版本 Mathlib。

8 项检查各自跑不同的内核和比对程序，不是 8 条定理的“通过/失败”。行数包含库内全部源文件和辅助定义，并不等于人类可读的原创论证篇幅。

通过的 5 项包括挑战文件导出、con-leche 及其 --compare、nanoda、Lean paranoid。

con-ron 和它的 --compare 面对的 2026-12-28 导出的 Results.All 证明数据约 99.7 GB、17.1 亿行；con-ron 因表达式数量超出内部容量没有给出结论，退出码 2。它只验证了前约 69% 的声明，这不是证明被驳回。

![MIT 核验页的 8 项检查状态图](/article-images/gln-langlands-lean-verification/fig-2.webp)

*这是 Sutherland 核验页 2026-12-29 15:31 UTC 的状态：8 项里 5 项通过、1 项在跑、2 项没有结论。这是检查项计数，不是 29 条结果定理的通过比例。自制示意图，数据来源：MIT 核验页*

真正还没跑完的是 comparator。它负责核对每个定理是否与挑战文件完全同句，以及证明是否只依赖 propext、Classical.choice 和 Quot.sound 这三条标准公理。

核验页写到，12 月 29 日 15:25 UTC 时它已经跑了约 20 小时，内核占用 105 GB，paranoid 内核 132 GB，机器还有 1153 GB 空闲。

## 37,779 行定义，谁来审

Sutherland 特意写明：检查的是作者挑战文件里的陈述，这些陈述“是否像名字暗示的那样”是另一个问题，检查不回答。Challenge.lean 共 37,779 行，句子里用到的概念由作者在 Mathlib 之上自行定义。也就是说，检查不回答自定义定义是否符合数学家熟悉的朗兰兹互反。

打个比方，一个人出卷时自己规定了“黎曼猜想”四个字指什么，再用机器证明这张卷子全对。机器能核对证明没作弊，却看不出他定义的那个词和数论学家沿用的词是不是一回事。

这也是推文里最容易滑过去的一句。推文说这次结果让黎曼猜想和“其他千禧年难题的解法”相形见绌，还称 Andrew Wiles 证明费马大定理只算其中一小块。Sutherland 的页面没有为这些比较背书，只列出检查状态。

![匿名仓库 README 的截图，落款为 anonymous，日期为 12/25/66–12/25/26](/article-images/gln-langlands-lean-verification/fig-1.webp)

*看截图中间：仓库 README 只有 393 字节，没有作者姓名，日期从 1966 年圣诞节写到 2026 年圣诞节。图源：X @singularity_bly 原帖配图*

## 29 条结果，3,858 条义务

仓库的 Challenge.lean 列出 29 条 Results 定理，声称覆盖数域上 GL_n 的朗兰兹互反、Ramanujan 与 Selberg 猜想、大黎曼猜想、动机的黎曼猜想和自守性、阿贝尔簇的 Fontaine–Mazur 等。

comparator.json 把 29 条 Results 定理与 3,829 条辅助定理一起记成 3,858 条义务，要求证明库 Results.All 逐条原样证明。3,829 条里有 3,337 条是 Lean 在定义内部自动生成的证明义务。义务数量统计的是需要证明的声明，不是 3,858 个独立数学猜想。

## 匿名不等于没有线索

推文作者 Sahibzada Allahyar 猜匿名者是 Anthropic 数学家 Levent Alpöge，理由是文风、影响力和算力。这个判断没有署名确认。

仓库 AdelicModel 定义上方留了一行注释：

```lean
Alpöge–Anonymous–Claude's cheekily-named Nov. 2026 "Number Theory of Everything"
```

这行字提到 Alpöge 和 Claude，却还是代码里的线索，不是作者声明。

《科学美国人》[12 月 29 日的报道](https://www.scientificamerican.com/article/was-maths-grand-unified-theory-just-solved-by-ai/) 也说，社交平台上广泛猜测 Alpöge 在幕后；报道还提到，此前同等规模的证明都出自 OpenAI 或 Anthropic 的内部模型。Alpöge 和 Anthropic 都没有出面认领。

## 上次是命题，这次是证明库

这和 [12 月 8 日的 Alpöge 相关报道](https://ai.concitech.org/articles/alpoge-claude-abc-lean-statements/) 不同。当时他公开 41 个 Lean 文件，顶层定理的证明位置全是 sorry 占位；这次匿名仓库给出完整证明库、导出文件和多内核检查记录。进展在证明侧，仍未过“定义是否忠实”这一关。

Sutherland 的检查方法分两台机器：一台断网编译并导出证明，另一台全新实例只接收导出数据重新跑内核，不接触源码。他写明检查用了 Claude Code，经费来自 Renaissance Philanthropy AI for Math Fund 和 DARPA expMath。

可以确定的：匿名仓库确实有 129,496 个 Lean 文件、18,164,373 行，证明构建最后以 0 个 sorry 结束，多个内核检查已通过，没有任何检查判负。

还不能确定的：这 37,779 行自定义定义是否忠实表达经典朗兰兹互反；comparator 的常量与公理检查还没结束；con-ron 对全部导出没有结论；匿名作者身份、是否用了 AI、同行评审都未确认。

## 参考资料

- [X 原帖：@singularity_bly](https://x.com/singularity_bly/status/2137879075347673222)
- [Andrew V. Sutherland：MIT 独立核验页](https://math.mit.edu/~drew/gln/)
- [GitHub：constantterm/gln](https://github.com/constantterm/gln)
- [constantterm/gln 的 README](https://github.com/constantterm/gln/blob/main/README.md)
- [constantterm/gln 的 Challenge.lean](https://github.com/constantterm/gln/blob/main/Challenge.lean)
- [AdelicModel 定义所在的 Defs.lean](https://github.com/constantterm/gln/blob/main/GaussianModel/AbcAndZeta/Model/Adelic/Defs.lean)
- [Scientific American：Math’s ‘grand unified theory’ may be partly solved thanks to AI](https://www.scientificamerican.com/article/was-maths-grand-unified-theory-just-solved-by-ai/)


延伸阅读 · [OpenAI 比尔猜想 Lean 证明与形式核验边界](https://ai.concitech.org/articles/openai-beal-conjecture-lean-proof/) · [扩展黎曼猜想 Lean 核验与形式定义审查](https://ai.concitech.org/daily/2026-12-13/)
