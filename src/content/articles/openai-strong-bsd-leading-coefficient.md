---
title: OpenAI 强 BSD 猜想预印本：从椭圆曲线的秩到首系数
description: OpenAI 新手稿宣称证明强 BSD 猜想。以论文中的 389A1 为例，介绍首系数与秩的区别、形式化核查的范围和仍待同行评审的结论。
slug: openai-strong-bsd-leading-coefficient
publishedAtCST: '2026-12-28T08:45:20+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/openai-strong-bsd-leading-coefficient.webp
draft: false
---


论文第 9 页只用两行，就把沙群的大小夹死了：5 个点给出上界 1.290，沙群不平凡给出下界 1.2936。

openai/math 仓库 12 月 25 日的条目里，编号 family 387 新增 8 篇手稿。其中 192 页的一篇声称：有理数上每条椭圆曲线，L 函数在 s=1 的首个非零系数，等于周期、调节子、沙群、挠点与各素数处局部因子的乘积。

12 月 20 日本号写过上一批：896 页，只证到零点阶数等于秩，首系数这一格空着（[旧稿](https://ai.concitech.org/articles/openai-bsd-rank-conjecture/)）。这批手稿 12 月 27 日才合并进仓库，6 天是仓库标的 12 月 19 日与 12 月 25 日之差。

## 最难的那一项，只在特殊情形证过

把公式（1.1）抄开，右边有周期、调节子、挠点个数的平方、每个素数处的局部因子，还有 #Ш(E/ℚ)——沙群的阶。一般情形下它是否有限，此前一直是开放的。

论文的定理 1.1 把沙群有限直接引成参考文献 [60] 的定理 1.1，不在本文里证。§1.7 列了此前的进展：Coates–Wiles 与 Rubin 管复乘，Gross–Zagier 与 Kolyvagin 管解析秩不超过 1，Skinner–Urban 给 L(E,1)≠0 时的 p 部。

## 三条曲线相除，零点先消掉

论文第 2 页的 389A1：E: y²+y=x³+x²−2x 与按 −2、−1 扭曲的 F0、F1 组成 Euler 商 U(s)=L(E)L(F0)/L(F1)²，好素数 3 上点数 6、6、2 使 U 在 1 处的局部因子为 1/9。

三个首系数分别是：L*(E) 是 L″(E,1) 的一半，L*(F0)=L(F0,1)，L*(F1)=L′(F1,1)。E 的秩 2，F0、F1 的秩 0 和 1（引理 20.1）。直接取 E 的二阶导数不好办，先做除法。

分子 L(E)L(F0) 在 s=1 的零点数是 2+0，分母 L(F1)² 是 2×1，正好抵掉。论文把它写成 U(s)=L(E×F0,s)/L(F1²,s)：两个曲面秩相同，零点在商里消失。

论文说，选这一对还有第二个理由：两个曲面同构，又等秩，周期和调节子能逐项比。于是要证的只剩两个等号：U(1)=L*(E)L*(F0)/L*(F1)²，再接 B(E)B(F0)/B(F1)²。

论文自己的话是：取首系数给出第一个等号，比较的重点在第二个。第二个等号靠 F0、F1 各自和一条复乘曲线比较，单独证出 L*(Fj)=B(Fj)（推论 20.2），代回去解出 L*(E)=B(E)。

## 远端能算，中心点要靠证明

![论文第 8 页 Figure 1：一条标着 z 的水平轴上，z=0 处是空心圆，z=2 到 8 处是七个实心点，背景是一块标着 O 的浅色区域](/article-images/openai-strong-bsd-leading-coefficient/fig-1.webp)

*横轴是 z=s−1。空心圆在 z=0，标“中心值”，写的是 log(B(E)B(F0)/B(F1)²)；实心圆在 z=2 到 8，是级数收敛、能直接算的七个点；图注写明纵向距离被压缩。图源：OpenAI，The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over ℚ，第 8 页 Figure 1*

图 1 把难处摆在明面上：中心那一点，欧拉乘积不收敛，不能直接算；能直接算的是远处那七个点。

论文 §1.2 定义一个函数 f：在半平面 ℜz>1/2 上，f(z)=log|U(1+z)|；在中心，f(0)=log(B(E)B(F0)/B(F1)²) 由构造给出。两边要接上，得靠调和中延。

论文还提了一个技术麻烦：最初的比较只在平面密度意义下给极限，一个不断缩小的圆盘里，例外集可以占比趋于 0 却仍包住圆心。中心那一点，得另外钉住。

摘要给的路线是：用高整数点上的精确样本，把中心值认成合成算术上同调里的一个相对体积。这套上同调来自同一批的配套手稿（Synthetic arithmetic cohomology I–IV）；读者只需记住一件事：证的是两边相等，不是把中心算出来。

## 回到第 9 页那两行

引理 20.1 的 2-下降给出 389A1 的秩为 2，并排除沙群的 2-主部非平凡。若 #Ш(E/ℚ)≥2，公式（1.1）里的算术因子推出 L″(E,1)/2 > 1.2936；而 #E(F₂)=5 够当好素数数据，给出 L″(E,1)/2 < 1.290。

![同一数轴上，左侧上界 1.290 与右侧下界 1.2936 之间留着 0.0036 的空档](/article-images/openai-strong-bsd-leading-coefficient/fig-2.webp)

*左边是 #E(F₂)=5 给出的上界 1.290，右边是沙群阶至少 2 时要求的下界 1.2936；中间 0.0036 的空档说明两者不能同时成立。图源：Concitech 自绘，数据出自论文 §1.8*

两个界只差 0.0036，不可能同时成立，于是 Ш(E/ℚ)=0。论文说这个估计相当粗，够用就行；不靠数点的话，用四个矩也能给出上界。

## 没人独立核对过

手稿署名 OpenAI。仓库说它们出自一个未具名的内部模型，把这些文本叫“原始研究数据”，不建议当定稿论文引用。192 页没有经过同行评审。

上一批有人核过：MIT 的 Andrew Sutherland 在独立机器上跑了 48 条检查，12 月 24 日按更严的规程重跑，仍是 48/48；那一页只覆盖上一批，这一批到 12 月 28 日没有第三方公开复核。

Lean 说明列了 11 条 Comparator，管的是陈述。有理数上椭圆曲线那一版对任意全局极小 Weierstrass 方程成立；另一版把有理点有限生成当假设；Artin 扭曲只给零点阶数；认 Kato 类用到 Lean 之外的比较结果。

配套的主论文 README 写着：一般情形下，全局亚纯延拓与函数方程仍未解决。这批手稿钉住的是 1 这一点的首系数，不是整条 L 函数。

§1.7 还夹了一条对已发表结果的更正：被引定理列的 16 个 Cremona 标号里，11 个不满足假设里的 a3=0，例子是 77c1 在 F3 上只有 2 个点。这条也只算作者单方面的说法。

389A1 这条曲线本身不重要。它把“首系数等于一串算术量”拆成了能一步步核的东西：两个曲面相除消掉零点，一个能手算的局部因子 1/9，再一个上界、一个下界，把最难的那一项定下来。

接下来值得等的，是有人把这一批也放上独立机器跑一遍。

## 参考资料

- [论文 PDF：The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over ℚ（192 页）](https://github.com/openai/math/blob/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026/paper.pdf)
- [主论文 PDF：The Birch and Swinnerton-Dyer conjecture for abelian varieties over number fields（99 页）](https://github.com/openai/math/blob/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026/paper.pdf)
- [openai/math 仓库历史（December 25, 2026）](https://github.com/openai/math/blob/main/history.md#december-25-2026)
- [PR #11：Add December 25 mathematics manuscripts and Lean formalizations](https://github.com/openai/math/pull/11)
- [Lean 说明 387（11 条 Comparator 与范围）](https://github.com/openai/math/blob/main/lean/docs/387.md)
- [Andrew Sutherland 的独立核验页（只覆盖上一批）](https://math.mit.edu/~drew/openai-bsd/)
- [本号 12 月 20 日旧稿：896 页手稿只证到秩等式](https://ai.concitech.org/articles/openai-bsd-rank-conjecture/)
