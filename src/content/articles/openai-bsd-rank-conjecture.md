---
title: 说“计算机帮不上忙”的 BSD 猜想，OpenAI 内部模型交出了 896 页证明
description: >-
  OpenAI 12 月 19 日把四篇手稿并入 openai/math 仓库，其中一篇声称证明有理数域上所有椭圆曲线的 BSD 秩猜想，并给出 Lean
  定理。论文只证明秩等式，首系数仍未知；独立评审与外部形式化检查尚无结果。
slug: openai-bsd-rank-conjecture
publishedAtCST: '2026-12-20T12:05:18+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/openai-bsd-rank-conjecture.webp
draft: false
---


60 多年前靠剑桥一台早期计算机猜出来的规律，现在被 OpenAI 的计算机写成了证明。

12 月 19 日，OpenAI 把四篇手稿和配套 Lean 文件并入 GitHub 仓库 openai/math，作者署名 OpenAI。第二天，山姆·奥特曼在 X 上贴出其中一篇的链接。[帖文](https://x.com/sama/status/2134459705598894566)

论文首页的定理只证明秩等式：对有理数域上每条椭圆曲线，有理点群的秩等于 L 函数在 s=1 处的零点阶数；首系数没有给出。[论文 PDF](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf)

## 一条曲线，藏着一个计数规律

先看椭圆曲线。方程长这样：y² = x³ + ax + b。画在纸上，是一条左右两开的曲线；过它上面两点画一条直线，通常还会穿过第三个点，而且第三个点也是有理点。

把第三个点按横轴翻过去，就得到两点的“和”。反复相加，能从少数几个起点生出一串有理点；有的曲线只能生出有限个，有的能生出无穷多个。

1922 年，莫德尔证明了这些有理点总能由有限个起点生成。起点的个数叫秩。秩为 0，有理点只有限多个；秩大于 0，就有无穷多个。

上世纪五六十年代，伯奇和斯温纳顿-戴尔在剑桥用早期计算机 EDSAC，逐个素数数曲线上的点数，发现这些点数的增长方式，正好预示了秩。[克雷官方题面](https://www.claymath.org/wp-content/uploads/2022/05/birchswin.pdf)

他们把这个观察写成猜想：L 函数在 s=1 的零点阶数等于秩。2000 年，克雷数学研究所把它列入七大千禧年难题，每道悬赏 100 万美元，按 1 美元兑 6.71 元算约合 671 万元人民币。

![论文第 3 页原图：左侧是曲线 Y² = X³ − X + 1 和三条过 P=(1,1) 的直线，右侧是每个直线对应的 (u,v) 点，三点落在同一条直线上](/article-images/openai-bsd-rank-conjecture/fig-1.webp)

*看左右两图：每条过 P 的直线，在右边变成 (u,v) 平面上的一个点，三者在同一条直线上。论文用这个“直线束”把曲线上的点翻译成方程，再把方程变成能计数的条件，这是整篇证明的起点。图源：OpenAI 论文第 3 页，Figure 1*

## 他说：计算机帮不上忙

2008 年 5 月 12 日，斯温纳顿-戴尔接受访谈，谈起这个猜想。他说：“我认为它可解，但别指望在我有生之年发生，我倒希望别发生，因为我太老了，还得弄懂证明；计算机帮不上忙。”[访谈文字稿](https://alanmacfarlane.com/DO/filmshow/swinnerton-dyertx.htm)

同一次访谈里他也承认，猜想本是靠计算机上的数值实验才看出来的。他 2018 年去世，距猜想提出已过去 50 多年。[三一学院讣告](https://www.trin.cam.ac.uk/news/sir-peter-swinnerton-dyer-1927-2018/)

## 这次交上来的，是四篇手稿

这次不是一篇。仓库编号 family 386 的一组共四篇：BSD 秩猜想、数域上阿贝尔簇的 Tate–Shafarevich 群有限、有理数域椭圆曲线及其对称幂的黎曼假设、正特征下除子的 Tate 猜想。[仓库目录](https://github.com/openai/math/blob/main/CONTENTS.md)

论文从 893 页改到 896 页，约是一篇普通数学论文的三十倍。合并请求显示新增 23,624 个文件，其中 23,600 个是 Lean 源文件，代码增加约 376 万行，接近 5 部《红楼梦》的字数。[PR #10](https://github.com/openai/math/pull/10)

Lean 是数学家用来让计算机逐行核对证明的工具。这组结果给出的目标定理叫 `WeierstrassCurve.Affine.Rat.weakBSD`，允许的公理只有三条标准公理。[WeakBSD.lean](https://github.com/openai/math/blob/main/lean/OAI/NumberTheory/BSD/WeakBSD.lean)

合并请求里，提交者写道：他只核对了六个目标定理的题干与解答是否一致，“没有在本地跑过 Lean 或 Comparator”。截至发稿，没有看到独立第三方公开跑完检查。[形式化说明](https://github.com/openai/math/blob/main/lean/docs/386.md)

## 论文没说的那一半

BSD 猜想分两层。一层是秩等式：零点阶数等于秩，这是克雷题面的正式表述。另一层是更强的公式，要算出第一个非零系数，其中牵涉周期、调节子、玉河数、有理挠点和沙群。

论文自己写明：首系数 c 一般没有算出来，更强的公式另列为细化猜想。仓库目录同样标注，首系数一般仍未确定。

## 数学界现在能确认什么

目前能确认的只有三件事：论文和 Lean 文件已经公开；论文题面与克雷官方题面一致；作者和提交者都把裁定权交给数学界。

还没发生的事更多。论文没有经过期刊同行评审；克雷研究所仍把 BSD 列为未解决问题，按该所规则，获奖要在有世界声誉的期刊发表，并经数学界接受两年。[克雷千禧年难题](https://www.claymath.org/millennium-problems/)

仓库自己的说明也留了余地：这些手稿是内部模型产出的“原始研究数据”，处在不同验证阶段，部分未形式化的结果“可能存在问题”。[仓库说明](https://github.com/openai/math/blob/main/README.md)

仓库目前收录 756 篇手稿、381 个结果族，约 42% 的主要结果有形式化证明。这个比例说明，还有一大半结果只有人读的文本，没有机器核对的证明。

## 回到那句话

60 多年前，EDSAC 的数点让两位数学家相信一个规律；60 多年后，另一台计算机交出 896 页证明，还需要人类数学家逐段读懂、独立核对。

斯温纳顿-戴尔说“计算机帮不上忙”时，计算机只能做数值实验。这一次，计算机交出来的不是数点表，而是一份声称覆盖所有秩的论证。

答案还没有落定。但在数学界给出结论之前，那句话已经被改写了一半。

## 参考资料

- [Sam Altman 的 X 帖文（2026-12-20）](https://x.com/sama/status/2134459705598894566)
- [openai/math PR #10：Add December 19 mathematics manuscripts and Lean formalizations](https://github.com/openai/math/pull/10)
- [论文 PDF：On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf)
- [alphaXiv 论文页](https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture)
- [openai/math 仓库说明](https://github.com/openai/math/blob/main/README.md)
- [openai/math 目录（family 386）](https://github.com/openai/math/blob/main/CONTENTS.md)
- [Lean 形式化范围说明](https://github.com/openai/math/blob/main/lean/docs/386.md)
- [WeakBSD.lean](https://github.com/openai/math/blob/main/lean/OAI/NumberTheory/BSD/WeakBSD.lean)
- [Clay 官方题面：The Birch and Swinnerton-Dyer Conjecture（Andrew Wiles）](https://www.claymath.org/wp-content/uploads/2022/05/birchswin.pdf)
- [Clay Mathematics Institute：The Millennium Prize Problems](https://www.claymath.org/millennium-problems/)
- [Peter Swinnerton-Dyer 访谈文字稿（Alan Macfarlane，2008-05-12）](https://alanmacfarlane.com/DO/filmshow/swinnerton-dyertx.htm)
- [Trinity College：Sir Peter Swinnerton-Dyer (1927–2018)](https://www.trin.cam.ac.uk/news/sir-peter-swinnerton-dyer-1927-2018/)
