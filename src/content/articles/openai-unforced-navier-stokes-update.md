---
title: OpenAI openai/math 更新：无外力三维 Navier-Stokes 爆破解与 55 份手稿核查
description: >-
  OpenAI 在 openai/math 仓库 12 月 31 日更新中发布 55 份数学手稿，涵盖无外力三维 Navier-Stokes
  爆破解、牛顿多体引力、真空宇宙监督失效与算术张量曲线。其中第 388 族 5 篇手稿给出任意正黏度下的有限时间奇点与开球稳定性结论，各族附有 Lean
  形式化范围文档，但截至发稿尚无公开第三方独立复核。
slug: openai-unforced-navier-stokes-update
publishedAtCST: '2027-01-01T08:00:33+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/openai-unforced-navier-stokes-update.webp
draft: false
---


OpenAI 研究员 Dan Roberts 的帖子只有 9 个英文单词：我们给数学仓库做了一次“奇点”更新。12 月 31 日这一次，仓库里多了 55 份手稿。

openai/math 仓库 12 月 31 日的更新里，编号 388 的 5 篇手稿称：三维流体在无外力、任意正黏度下也会在有限时间内爆掉。

9 月那份 Navier–Stokes 证明里，流体上还施加着一个光滑外力，OpenAI 当时宣布解决的是 C、D 两问。去掉外力这一版瞄准 A、B 两问：黏度要抹平流动，流动偏要把速度推向无穷大。读者的第一反应会是同一句话：凭什么？

同一批更新不止这一组。四组结果加起来 55 份手稿：流体 5 篇、牛顿引力 5 篇、真空引力 6 篇、算术张量曲线 39 篇。

## 一次更新，四组结果

仓库的 [history.md](https://github.com/openai/math/blob/main/history.md#december-31-2026) 把四组结果列在 12 月 31 日条目下。四组分别有 5、39、6、5 篇，最大的一组是“算术张量曲线”。

![这一批更新的四组结果：无外力三维 Navier–Stokes 5 篇、算术张量曲线 39 篇、真空宇宙监督失效 6 篇、牛顿引力与半经典极限 5 篇](/article-images/openai-unforced-navier-stokes-update/fig-1.webp)

*四组结果按 history.md 的条目顺序排列，右侧标明各自的 Lean 范围文档。39 篇里含 29 篇编号论文和 10 篇带字母的配套论文。资料：openai/math history.md、lean/docs｜Concitech 自绘*

## 去掉外力，难在哪一步

黏度会消耗能量，直觉上应该拦住奇点。能量不等式管不到这个场景：半径为 ℓ 的球上，速度约 1/ℓ 的流动只花 ℓ 量级的能量，梯度 1/ℓ² 在 ℓ² 时间里耗散约 ν·ℓ。

这两笔开销在越缩越小的尺度上可以一直加下去，加不出矛盾。有外力时，每个尺度缺的那份速度可以由外力来补；外力为零，只能由流动自己交给下一个尺度。

第四篇的[定理](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-IV-Stability-of-a-self-sustaining-cascade-December-28-2026/paper.pdf)把结论写成：对每个正黏度，ℝ³ 上存在光滑紧支撑的初速度，围绕它的 H³ 与 L∞ 开球里，每个初速度对应的解的最大存在时间都是有限的 T，奇点只有一个 z。

奇点附近的典型速度按 (T−t)^−1/2 往上冲，爆破时间和奇点位置随初速度 Hölder 连续。初速度小幅改动，流动仍然会爆。

这篇还说，无外力爆破解本身不需要微调：在 H³ 拓扑的光滑无散初速度空间里，只要一个概率分布在每处都给出正的概率，它抽到会爆的初速度的概率就是正的。

五篇手稿的分工：一准备涡量，二用涡量层生成势场，三在黏性剪切流里靠压力反馈压住扰动，四把前三步接成能自我维持的级联，五造出无穷多个重标度后只差旋转的稳定剖面。

第四篇还点了 Alpöge 和 Buckmaster 的名字：那套无外力路线用周期剖面，这篇说自己的论证独立于它，也不主张优先权。9 月那次公告的说法和署名争议，本号写过（[2026 年 9 月 8 日日报](https://ai.concitech.org/daily/2026-09-08/)）。

## 六个质点就会飞散到无穷远

牛顿引力那一族从最古老的问题入手：几个互相吸引的质点在什么初态下能一直运动下去？西蒙猜想说，几乎处处永远运动。这一族的第一篇说，答案要按质点个数分。

两到五个质点，任意正质量、平面或空间，几乎所有初态都永远演化。六个起反过来：系统直径在有限时间内冲向无穷，这样的初态占正的相体积，任何正时间区间里都有。五体起还出现超线性逃逸；四体以内，每个质点的平均速度收敛。

第一篇的 README 写了一个不起眼的依赖：三体问题那段证明用了四项计算机检查。

第四篇像一个段子，其实是个定理。六个质量各 1/6 的质点，初始位置和速度各自独立、服从标准高斯分布，这个系统活到 1 秒的概率，等于一台通用前缀无关机的停机概率。

从 1 秒时某个位置坐标还能解码出那台机器的输出；它没有停机，就没有输出。停机概率是算法随机性理论里的不可计算数，所以“六个高斯质点能活多久”带着同一种不可计算性。

第五篇把它推到量子版本：六个等质量粒子，取经典极限为上述高斯分布的纯态族，可以是互不纠缠的直积态；每个固定正时刻，任意把粒子分成两组，纠缠熵都随 ℏ→0 发散。

同一篇还给出一个观测难题：每个有界有理窗口里的极限概率都可计算，但要把窗口取得足够大、以任意精度逼近存活概率，就得解决停机问题。

## 宇宙监督失效，和 39 篇“算术张量曲线”

真空引力那一族针对宇宙监督。弱宇宙监督说，奇点总藏在黑洞视界后面；强宇宙监督说，给定合理的初始数据，时空的未来被方程唯一决定。

六篇手稿的第一篇说，两者在同一个开集上一起失效：四个时空维、光滑、渐近平坦的真空初始数据，存在一整片开集，最大柯西发展里不形成黑洞，来自任意大曲率处的光仍在有限的最末邦迪时间前到达未来零无穷的每个方向。

几乎每个自由落体观测者都会收到这些信号，并穿过柯西视界的光滑部分；同一个初值还允许一整个连续的、彼此保角不等价的真空延拓族。

第六篇补了中间地带：黑洞能形成，弱宇宙监督仍然失效。在形成和隐藏两个阈值之间，视界面积长到没有上界。到了第二个阈值，未来零无穷完备了，来自任意大曲率处的光仍能照到整片天空。

第三族最大：39 篇，编号 I 到 XXIX，再加 10 篇带字母的配套论文。它的[导读](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide/guide.pdf)从有限域里的曲线讲起：闭点的计数，加上 Frobenius 在上同调上的作用，给出两种计算同一个 zeta 函数的办法。

数域上没有这样一条曲线。这组手稿造了一个栈，名字就叫“算术张量曲线”，导读特意注明它不是通常意义上的代数曲线；范数为 q 的每个素点给出一条周期为 log q 的闭轨道，无穷位给一个不动点。

导读说，构造的 Hilbert 空间内积来自高度配对，他们在上面做 Hilbert–Pólya：时间流的生成元若是 1/2+iD、D 自伴，零点就都落在实部 1/2 上。

[导读](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide/README.md)列出的结论包括：数域上 GL_n 酉尖点表示的大黎曼假设与广义拉马努金猜想、整体 Langlands 群与互反性，以及强 Artin、Hasse–Weil、权重 0 和 1 的 Fontaine–Mazur 与 Bloch–Kato。

系列末尾附了一句声明：有些结果的证明也在别处出现过，对这些结果不主张优先权。导读表格里还有一篇自己留了余地：第 XXIV 篇说，对任意拟分裂群的 Langlands 转移，等价于分裂 E₈ 的两个存在性断言；原文写“这两个断言都没有在这里解决”。

## 这些结论现在走到哪一步

[仓库 README](https://github.com/openai/math/blob/main/README.md)写明，这些手稿由一个没有公开名字的内部模型产出，属于模型在开放研究问题上的评测输出；成果处于不同验证阶段，没有 Lean 形式化的结果可能有问题。

README 给这批材料的定位是“原始研究数据”，不是打磨好的学术论文；功劳、优先权和并行工作，完全交给数学界判断。仓库还留着一笔旧账：10 月 7 日，一个符号错误让三篇手稿撤回，14 篇修订。

[形式化目录](https://github.com/openai/math/blob/main/lean/formalization.yaml)和四份范围文档（[388](https://github.com/openai/math/blob/main/lean/docs/388.md)、[389](https://github.com/openai/math/blob/main/lean/docs/389.md)、[390](https://github.com/openai/math/blob/main/lean/docs/390.md)、[391](https://github.com/openai/math/blob/main/lean/docs/391.md)）列出 Comparator 命题，配置文件允许的公理只有 propext、Quot.sound 与 Classical.choice 三项。README 说，仓库约 42% 的顶层结果已形式化。

形式化覆盖的是命题，不是“论文写的就是这个命题”，更不是同行评审。上一批（12 月 25 日，强 BSD）有 MIT 的 Andrew Sutherland 在独立机器上跑了 48 条检查，全部通过；这一批到发稿没有搜到公开的第三方复核。

![这一批证据的三个层次：55 份手稿、4 份 Lean 范围文档、独立复核到发稿未见公开记录](/article-images/openai-unforced-navier-stokes-update/fig-2.webp)

*左：仓库对材料的自我定位；中：四组各有一份 Lean 范围文档和 Comparator 命题；右：独立复核进度，上一批 BSD 有 48 条检查，本批尚无公开记录。资料：openai/math README、lean/docs、MIT Sutherland 核验页｜Concitech 整理*

这批手稿现在的状态是：55 份 PDF 挂在 GitHub，四组各有一份 Lean 范围文档。接下来最值钱的东西，是一份别人跑出来的检查记录。

## 参考资料

- [Dan Roberts 的 X 帖子（2026-12-31）](https://x.com/danintheory/status/2138766014485864878)
- [openai/math 更新历史（December 31, 2026）](https://github.com/openai/math/blob/main/history.md#december-31-2026)
- [openai/math 仓库说明 README](https://github.com/openai/math/blob/main/README.md)
- [无外力三维 Navier–Stokes 第四篇：Stability of a self-sustaining cascade（PDF）](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-IV-Stability-of-a-self-sustaining-cascade-December-28-2026/paper.pdf)
- [第 388 族 Lean 范围文档](https://github.com/openai/math/blob/main/lean/docs/388.md)；[第 389 族](https://github.com/openai/math/blob/main/lean/docs/389.md)；[第 390 族](https://github.com/openai/math/blob/main/lean/docs/390.md)；[第 391 族](https://github.com/openai/math/blob/main/lean/docs/391.md)
- [算术张量曲线导读（PDF）与论文表](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide/README.md)
- [PR #12：Add December 31 mathematics manuscripts and Lean formalizations](https://github.com/openai/math/pull/12)
- [OpenAI：On the Navier–Stokes Millennium Prize Problem（2026-09-08）](https://openai.com/index/navier-stokes-solution/)
- [Andrew Sutherland 的独立核验页（覆盖上一批 BSD 手稿）](https://math.mit.edu/~drew/openai-bsd/)
- [本号旧稿：OpenAI 用下一代内部模型给出 Navier-Stokes 解答（2026-09-09）](https://ai.concitech.org/daily/2026-09-08/)


延伸阅读 · [OpenAI 扩展黎曼猜想 Lean 核验与形式化边界](https://ai.concitech.org/daily/2026-12-13/) · [OpenAI 内部模型 BSD 猜想 896 页证明](https://ai.concitech.org/articles/openai-bsd-rank-conjecture/)
