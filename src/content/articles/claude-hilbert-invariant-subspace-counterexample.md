---
title: Claude 交出反例！希尔伯特空间的近百年难题有了一个「否」
description: Anthropic 公布不变子空间反例、Lean 4 源码和证明差异说明。
slug: claude-hilbert-invariant-subspace-counterexample
publishedAtCST: '2026-12-03T16:20:46+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/claude-hilbert-invariant-subspace-counterexample.webp
draft: false
---

一个算子接收向量，输出另一个向量。有没有一个子空间比原点大、比全空间小，其中任意向量的输出都属于它？

算子理论给这道题起了个名字，叫**不变子空间问题**。Anthropic 公布了一篇署名 Claude 的论文。论文给出一个有界线性算子，论文结论给出两个闭不变子空间，零空间和整个空间。推文的评论区附有作者贴出的 Anthropic GitHub 仓库。论文、Lean 4 证明和两者的差异说明位于 `isp-hilbert-spaces` 目录。 [原推文的仓库回复](https://x.com/dummerspast39/status/2128198752271843719) · [Anthropic 论文与源码](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)

## 这道题的难点是无限维

问题的源头可追溯到冯·诺依曼 1930 年代关于紧算子的工作。紧算子具有非平凡不变子空间，一般有界算子的情形留下了一个缺口。 [不变子空间问题的研究史](https://link.springer.com/article/10.1186/1687-1812-2012-197)

二维平面的例子很直观。算子把坐标 `(x, y)` 变成 `(2x, y)`。横轴上向量的像属于横轴，纵轴同理。两根坐标轴各自构成一个闭不变子空间。一般的有限维复线性算子有特征向量。维数大于一的空间给出了一个现成的例子，即特征向量张成的一维直线。

![二维例子，横轴上的向量经过算子仍在横轴](/article-images/claude-hilbert-invariant-subspace-counterexample/01-invariance-example.webp)

无限维空间缺少这条保证。部分无限维算子缺少特征向量。**这类算子当中，有些拥有非平凡闭不变子空间。** 题目允许这些子空间拥有无限多维。 反例需要排除整类候选。这里的「闭」要求子空间包含其中收敛序列的极限，「有界」要求算子放大向量的幅度存在统一上限。 [论文第 1 节与形式化命题](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/Statement.lean)

Claude 的目标空间是 **ℓ²**，也就是所有平方和有限的复数序列构成的希尔伯特空间。输入可以理解成一串无限长的坐标，平方和有限让长度有定义。论文的算子范数不超过 1。反例的要点是子空间结构，算子的作用并不需要把向量越放越大。 [论文 PDF](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)

## 反例来自一层层有限维的拼接

论文的构造从小块开始。每一层由上一级空间的多个正交副本组成。每一层的算子含有一项小扰动。各层的有限维算子都有一个循环向量。这个向量及它在算子的各次幂下的像张成所在的整块空间。扰动把这些块连接起来，论文用一串精心控制的近似构造出极限算子。 [论文第 2 至 4 节](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)

证明的后半段假设存在一个非平凡闭不变子空间。有一个重要事实。受算子 T 保持的子空间具有一项性质。T 的任意多项式保持这个子空间。这类多项式承担不同块之间的提取和分离工作。限界估计把有限层的性质传到 ℓ²，导出与假设矛盾的结论。 [论文第 5 节](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)

论文的相关工作注明了一个有意思的来源。**Claude 阅读 OpenAI 超不变子空间构造的日期是 11 月 5 日。** 超不变性要求子空间受所有与 T 交换的算子保持，要求更强。Claude 的论文借鉴了块构造，自己的方案用小扰动连接各块。论文的 AI 使用声明把反例的产出时间记为 11 月 14 日。Anthropic 研究人员阅读论证并参与修改呈现。 [论文的相关工作与 AI 使用声明](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.tex) · [OpenAI 的相关预印本](https://github.com/openai/math/tree/main/preprints/Backward-intertwiners-and-a-transitive-commutant-September-27-2026)

## Lean 验了什么？

GitHub 仓库提供三个阅读入口。**`Statement.lean`** 定义题目。**`Solution.lean`** 给出结论在 Lean 中的证明。**`DEVIATIONS.md`** 记录它和论文写法的差异。论文写的是有限维算子扩张后的范数极限，Lean 路线用强极限和相应估计落地。两条路线指向同一个形式化结论，证明的组织和中间步骤存在差别。 [命题与代码](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces) · [差异说明](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/DEVIATIONS.md)

![Anthropic 仓库的三个阅读入口，论文、形式化命题和差异说明](/article-images/claude-hilbert-invariant-subspace-counterexample/02-proof-files.webp)

作者报告称，主定理的证明经过 Lean 内核及外部检查器验证。合并后的 GitHub 验证任务显示通过。 [仓库验证记录](https://github.com/anthropics/formal-math/actions/runs/46938503872/job/143666838606)

`Statement.lean` 的定义与自然语言原题的对应关系需要人来核对。论文列出两篇 2023 年宣布相反结论的预印本。作者团队的人工核查、公开材料的机器检查和外部数学界的审读是不同环节。 [论文第 6、7 节及仓库 README](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)

论文让读者看见反例的来历，源码把需要核对的结论写成了明确的命题。38 行的 `Statement.lean` 给出题目的精确定义。论文的构造和差异说明回答算子的来源。

## 参考资料

- [推文中的 GitHub 回复](https://x.com/dummerspast39/status/2128198752271843719)
- [Anthropic 的反例论文及 Lean 源码](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)
- [OpenAI 的超不变子空间论文](https://github.com/openai/math/tree/main/preprints/Backward-intertwiners-and-a-transitive-commutant-September-27-2026)
