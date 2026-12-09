---
title: Claude 的 5 小时搜索！一颗矮行星候选，藏在 2010 年的旧照片里
description: Claude Fable 5.2 的任务是搜寻第九行星。它找到矮行星候选 TESS TNO-2。昴星望远镜的独立影像和 MIT 团队的搜寻指向同一个天体。
slug: claude-tess-tno-2-dwarf-planet-candidate
publishedAtCST: '2026-12-09T08:22:34+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/claude-tess-tno-2-dwarf-planet-candidate.webp
draft: false
---


诺兰给 Claude 布置了一道题。找第九行星。

五小时的搜索给了天文学家一个能去查证的位置。Claude Fable 5.2 找到一个矮行星候选，耗时不到 5 小时。第一条线索来自 2019 年的 TESS 影像，最早的档案观测可追溯到 2010 年。第九行星仍是一个假说。这颗天体有了论文里的代号，叫 TESS TNO-2。[诺兰的发现记录](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [MIT 预印本](https://arxiv.org/abs/2611.18452)

## 1. 一片天区，2.5 万条可能的路径

诺兰·科布利施克（Nolan Koblischke）是多伦多大学的天体物理博士生，研究方向是星系。他给 Claude 的任务还有一个备选目标。备选目标是一颗绝对星等亮过 4.5 的矮行星候选。星等数字越小，天体越亮。服务器的空间上限是 100 GB。[任务原文与脚注](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

海王星外的暗弱天体，单张照片中的信号可能埋在噪声里。未经对齐的成像叠加会把移动天体拉成一道浅痕。天文学家的办法叫「平移叠加」。步骤包括扣除恒星光、按假定轨迹平移各张照片、叠加对齐的照片。轨迹的准确匹配会把天体的光叠到同一位置。

问题是，没人知道那个光点朝哪儿走、走多快。Claude 写了自己的搜索程序，选了银河亮带北部的天区。这里的恒星太密，残留星光可能在叠加图里伪装成天体。它给真实影像植入模拟目标，测试星光扣除方案。诺兰给出的试算上限是**每片天区 25,000 条候选轨迹**。[搜索过程](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

![平移叠加原理示意：多张照片反映出光点的移动，按同一轨迹平移后，光点信号落到同一位置](/article-images/claude-tess-tno-2-dwarf-planet-candidate/01-shift-stack.webp)

## 2. 望远镜拍到的那个点，落在预测位置上

一张叠加图里的亮点不足以定案。试过这么多路径，噪声存在凑成一个像样信号的风险。一个天体的多日观测位置需要符合一条受引力支配的轨道。

第一处信号出自 TESS 的 2019 年 12 月影像。2022 年和 2023 年的 TESS 数据给出了另外两次检测。ZTF 巡天图像有它的踪迹，Pan-STARRS 的 2010 至 2014 年档案有更早的记录。[诺兰的回溯过程](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [MIT 论文附表](https://arxiv.org/pdf/2611.18452)

诺兰请来两位专家。Mario Jurić 建议查一份 Claude 没用过的档案。夏威夷昴星望远镜的 2019 年 12 月 3 日影像里，那个点落在轨道的预测位置。**这张照片没有参加此前的轨道拟合。** 它给的是一条独立的影像证据。诺兰把观测结果提交给了小行星中心。[昴星影像与验证过程](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

![TESS TNO-2 的观测线索：2010 至 2014 年的 Pan-STARRS 档案、2019 年的 TESS 线索及昴星独立影像、2022 至 2023 年的 TESS 复现](/article-images/claude-tess-tno-2-dwarf-planet-candidate/02-observation-record.webp)

> 直径估计是 700 至 900 公里，约为冥王星直径的三分之一。结果取决于表面反射率。
>
> MIT 首版轨道参数对应约 91 天文单位的远日点。冥王星的远日点是 49.3 天文单位。一个天文单位约等于地球与太阳的平均距离。

尺寸对应亮度和距离的估算。天体的存在有多批影像支持，矮行星分类还要看后续证据。[尺寸估算](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [MIT 轨道参数](https://arxiv.org/pdf/2611.18452) · [NASA 冥王星数据](https://science.nasa.gov/dwarf-planets/pluto/facts/)

## 3. 七天后，他在 MIT 的论文里看见了同一个点

11 月 16 日，诺兰读到 MIT 团队的预印本。论文搜索了约八年的 TESS 影像，报告 11 个新发现的海王星外天体，另列 8 个缺少独立地面影像确认的候选。TESS TNO-2 位于前一组。诺兰认出了自己和 Claude 找到的那个目标。[MIT 论文](https://arxiv.org/abs/2611.18452)

两边的搜索相互独立，起点有联系。诺兰参考了 MIT 团队更早的一篇文章，双方各自开展搜索。MIT 的论文披露，团队使用 Claude 和 Codex 辅助分析代码、作图及稿件准备。诺兰说，MIT 的搜索本身由研究团队主导。[MIT 论文致谢](https://arxiv.org/pdf/2611.18452) · [诺兰的说明](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

诺兰带来来自昴星望远镜和艾萨克·牛顿望远镜的五项额外观测。他说，合并数据后的轨道拟合精度约为 MIT 原结果的四倍，团队邀请他成为共同作者。arXiv 首版的提交记录是 11 月 13 日，作者表没有列出诺兰。11 月 16 日是他自述看到论文的日期。[arXiv 版本记录](https://arxiv.org/abs/2611.18452) · [合并观测的后续说明](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

太阳系的正式矮行星名单有五颗，包括冥王星。诺兰列出了一组亮天体发现数，口径是海王星外、绝对星等亮过 4 的天体。2000 年代至少 18 个，2010 年代 8 个，2020 至 2025 年 1 个。最后一段跨度为六年。数字覆盖的是这类亮天体，名单还有大量更暗的对象。[NASA 矮行星名单](https://science.nasa.gov/dwarf-planets/) · [亮度口径与计数](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data#footnotes)

最让人忍不住回头看一眼的，是 Pan-STARRS 的那张旧照片。镜头拍下这个天体的年份是 2010 年。它进入这篇论文的年份是 2026 年。

## 参考资料

- [Anthropic 发布推文](https://x.com/AnthropicAI/status/2130380794904317956)
- [诺兰·科布利施克的发现记录](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)
- [Te Han 等人的 TESS 搜索预印本](https://arxiv.org/abs/2611.18452)
- [NASA 的冥王星与矮行星资料](https://science.nasa.gov/dwarf-planets/)
