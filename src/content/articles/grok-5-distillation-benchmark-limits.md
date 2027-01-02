---
title: Grok 5 蒸馏争议：GDPx 分项分数能证明什么，不能证明什么
description: >-
  Dylan Patel 用 GDPx 11 个领域对比反驳 Grok 5 蒸馏：网络安全领先 48.2 个百分点，等权总分却落后 Claude Opus
  5.6 3.8 分。逐条看分数差、体感与失效模式三层论据的边界，以及安全分类器与评测口径带来的偏差。
slug: grok-5-distillation-benchmark-limits
publishedAtCST: '2027-01-02T08:29:15+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/grok-5-distillation-benchmark-limits.webp
draft: false
---


1 月 1 日，SemiAnalysis 创始人 Dylan Patel 在 X 上贴出一张 11 个领域的 GDPx 对比图，说 Grok 5「显然不是」从 Anthropic 蒸馏来的。

图里最抢眼的一行是网络安全：Grok 5 得 59.3%，Claude Opus 5.6 只有 11.1%，差 48.2 个百分点。可同一张 GDPx 总榜上，Claude Opus 5.6 以 33.7% 领先 Grok 5 的 29.9%——分项赢 48 分，等权平均后输 3.8 分。

争论起于 12 月 30 日《纽约时报》的报道：SpaceX 团队一年多用 Claude 的回答训练 Grok（[12 月 30 日日报](https://ai.concitech.org/daily/2026-12-30/)）。两天后，据 IT之家和凤凰网科技报道，马斯克转发了 Patel 这张图，配文「完全正确」。这条反驳能证明到哪一步？

![SemiAnalysis 在 X 发布的 GDPx 领域对比图：Grok 5 与 Claude Opus 5.6 在 11 个领域的分值](/article-images/grok-5-distillation-benchmark-limits/fig-1.webp)

*看网络安全和芯片设计两行：Grok 5 在网络安全 59.3%、Claude Opus 5.6 只有 11.1%；芯片设计反过来，20.9% 对 61.0%。图下小字注明带星号的为部分分数，安全分类器会压低 Claude 的得分。图源：SemiAnalysis，Dylan Patel 在 [X 发布](https://x.com/dylan522p/status/2138797491889807412)，2027-01-01*

## 分数差能排除什么，排除不了什么

把 11 个领域排开，形状确实不像照着 Claude 抄的作业。Grok 5 在芯片设计、软件工程、硬件设计、生物学、材料科学、对齐、法律 7 项落后，最多差 40.1 个百分点；只在网络安全、金融、递归自我改进、量化交易 4 项领先。

如果只从 Claude 一家蒸馏、把它的强弱分布整块搬过来，很难得到这种反向的剖面。这是这条论据最有力的地方，也是那句「显然不是」的底气。

能排除的范围却很小。GDPx 的 206 道题分在 11 个领域，平均每个领域约 19 道，每题取 3 次尝试的平均；总分是 11 个领域等权，单科的一两次失手就能拽动整张雷达图。

跑分的工具也不同。GDPx 更新日志写着，Grok 5 是在 Grok Build 里以 Max 档加入的，Claude Opus 5.6 是在 Claude Code 里以 Max 档加入的，各自用自家的智能体环境。

还有一处只在图上小字里：安全分类器会压低 Claude 的得分。GDPx 作者在 11 月 26 日的复盘里写过，Fable 5.2、GPT-6.2 Astra 这类模型的总分被安全分类器压低；剔除网络攻击、生物学、对齐三项后，他们另发了一张榜，并说哪张才算「正确的 GDPx 榜」都可以争论。

换句话说，网络安全那 48.2 个百分点里，有一部分可能来自拒答怎么计分，而不是训练来源。同一篇复盘里，Patel 还把 Claude 在递归自我改进上的落后，归因于 Anthropic 明确削弱了公开模型的研究能力——这一项，Grok 5 正好领先 8.4 分。

软件工程单项还把口径的矛盾摆上了台面。GDPx 的软件工程一项，31.1% 对 60.0%，差 29 分；到了 Artificial Analysis 的 Terminal-Bench 4.1，两家是 68% 对 73.7%，只差约 6 分，Grok 5 还压过 GPT-6.3 Astra 的 66.2%。

同一项能力，换个基准，差距从 29 分缩到 6 分。这张图分不开哪部分来自模型的形状，哪部分来自考卷的形状。

而且 GDPx 是 SemiAnalysis 2026 年 11 月推出的自家基准，206 道题来自 14 家数据合作方。网站上只放出每家一道题的完整轨迹，其余题目和轨迹以防刷分为由保密，逐题分数外人也没法复算。

## 「手感不同」这条，连他自己都不当硬证据

帖文第二条理由是使用体验：「Vibes are also different using it.」这条最难反驳，因为每个人只能拿自己的感受去对；它也最难复现，截至 1 月 1 日 Grok 5 仍是申请制测试版。

更微妙的是，Patel 在 11 月那篇复盘里评价 GPT-6.2 Astra 时说，X 上的体感更多反映模型「用起来是否愉快」，而不是「原始模型智商」。

话是他说的，只是那次说的是别家模型。对手的反驳也走同一条路：据凤凰网科技报道，X 用户 Mo Bavarian 认为，与其看分数，不如观察模型有没有带出别家特有的行为习惯，这才更像蒸馏的痕迹。

## 失效模式：最有力的一条，材料还没给

第三条是失效模式分析。Patel 的原话是，他们做过的分析显示「不同的智能以非常不同的方式出错」。若真能找到 Grok 5 沿用 Claude 的某种独有怪癖，那会比分数更像指纹。

但目前公开的只有这一句话：怎么做的、样本多大、有没有对照、会不会顺带暴露自家模型的问题，都没有数据。SemiAnalysis 是收费研究机构，Patel 本人也是 GDPx 的作者之一。

而且「出错方式不同」是粗粒度的判断。两个同源模型在各自的强化学习里走上不同的路，本来就会以不同方式失败；反过来，学生也可能和老师在同一类题上翻车，只是没人去测这一项。

## 同一类分数对比，前一天刚用出相反结论

12 月 31 日，马斯克发帖称：Grok 5 帮人做 AI 研究没有被削弱，在这件事上排世界第一，并附上 FrontierRSI 的链接（[马斯克 X 帖](https://x.com/elonmusk/status/2138751939575746665)）。

这个榜叫 FrontierRSI v1.2，由 Abundant AI 发布，满分 150。SpaceXSI 官方博客的表格里，Grok 5 得 83.44，OpenAI 的 GPT-6.3 Astra 80.41，Claude Opus 5.6 只有 63.45。

Claude 为什么低？TNW 1 月 1 日的报道替它算了一笔账：FrontierRSI 有 4 个预训练类任务，Claude 对这 4 项的 16 次尝试全部拒答，每次拒答计 0 分；去掉这 4 项，TNW 重算是 Claude 76.1 对 Grok 5 的 86.4。

同篇报道还写到，4 个领域里 OpenAI 的模型领先 3 个，Grok 5 是靠第 4 个领域（给 AI 芯片写代码）拿下总分第一。排第三的 Claude，有一半差距被拒答吃掉。

两天里，同一种总分对比被用了两次：Grok 5 领先，解释是对手被限制；分项领先，解释是所以没蒸馏。本号 12 月 31 日写过 Grok 5 首测 60 分仍排第四（[12 月 31 日日报](https://ai.concitech.org/daily/2026-12-31/)），这次的新变化不是分数，而是有人拿分项分数来回应蒸馏指控。

就连 SpaceXSI 自己 12 月 31 日博客的表格里，GDPx 1.0 那一行写的也是 Claude Opus 5.6 34%、Grok 5 30%。

![三项总分榜对比：Grok 5 与 Claude Opus 5.6 在 AA 智能指数、GDPx 总榜和 FrontierRSI v1.2 上的分数](/article-images/grok-5-distillation-benchmark-limits/fig-2.webp)

*看三行右侧的差值：AA 智能指数和 GDPx 总榜都是 Claude Opus 5.6 领先，FrontierRSI v1.2 是 Grok 5 领先；三项满分与口径不同，不能直接换算。图源：Concitech 自绘，数据来自 Artificial Analysis、GDPx 榜、SpaceXSI 博客，TNW 的去项计算*

## 指控那一侧，也交不出训练数据

回到最初的问题。12 月 30 日《纽约时报》的报道靠的是十多名现任和前任员工与内部备忘录：SpaceX 团队一年多把 Grok 的回答和 Anthropic 的模型比照，有时直接把 Claude 的回答当训练数据。

按 The Decoder 对报道的转述，Anthropic 封掉访问后，工程师改用个人账号和第三方服务；Anthropic 高管交涉后项目停止，训练团队此后被长期锁在门外。

马斯克 12 月 30 日在 X 上回应：Grok 用约 130 万亿 token 训练，「少量 Anthropic 编程示例无关紧要」；切断访问的是他不是 Anthropic；纠纷几天内解决，特斯拉上周刚和 Anthropic 签了长期协议（[马斯克回应](https://x.com/elonmusk/status/2138338069463912780)）。

两边都没公开训练数据、访问日志或审计结果。蒸馏指控目前既无法证明也无法否证：分数不像，挡不住多源蒸馏；分数像，也说不清是蒸馏、撞题，还是同一批人在同一种工程文化里用出相似偏好。

Mo Bavarian 的反驳正落在这里：据 IT之家与凤凰网科技报道，他倾向于认同 Grok 5 并未蒸馏，但一个模型若同时从多个模型蒸馏、再掺进自家专有数据，成绩就不会贴合任何单一来源，蒸馏还可以按领域分开做。

## 下次看雷达图，先找这三处

对普通读者，实际后果是选模型时别拿单科当证据。同一天，Grok 5 在 GDPx 的网络安全领先 48.2 个百分点，在芯片设计、软件工程落后 29 到 40 个百分点；换到 Artificial Analysis 的榜，它是 60 分排第四。

再看一眼热度：2027-01-02 读取时的一手帖显示 2,679,074 次浏览、5,785 个赞；互动量只作热度旁证，不作证据。马斯克的转发是当事人的立场，也不是证据。

下次翻到一张雷达图，先找三处：满分和权重怎么写、拒答和分类器怎么计分、每个模型是不是跑在同一套工具里。这三处都写在图的小字和 GDPx 的说明里，只是没人放大。

真正能改变答案的，不会是下一张更漂亮的分项图，而是哪一天有人把训练日志和访问记录摊开来对账。

## 参考资料

- [Dylan Patel 的 X 帖（2027-01-01）](https://x.com/dylan522p/status/2138797491889807412)
- [SemiAnalysis：GDPx: Measuring Frontier Model Capabilities Across the Most Valuable Domains（2026-11-02）](https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities)
- [SemiAnalysis：Evaluating Recent Model Releases on GDPx（2026-11-26）](https://newsletter.semianalysis.com/p/evaluating-recent-model-releases)
- [GDPx 排行榜](https://gdpx.semianalysis.com/)
- [GDPx 更新日志](https://gdpx.semianalysis.com/changelog)
- [GDPx Rollouts 说明](https://gdpx.semianalysis.com/rollouts)
- [SpaceXSI：Introducing Grok 5（2026-12-31）](https://spacexsi.com/news/grok-5)
- [Artificial Analysis：Grok 5 scores 60 on the Artificial Analysis Intelligence Index（2026-12-31）](https://artificialanalysis.ai/articles/grok-5)
- [The Decoder：SpaceXSI launches Grok 5 in beta（2027-01-01）](https://the-decoder.com/spacexsi-launches-grok-5-in-beta-narrowing-the-gap-with-openai-and-anthropic/)
- [The Decoder：Elon Musk's SpaceXSI reportedly trained Grok on Claude's answers（2026-12-30）](https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/)
- [TNW：Musk says Grok 5 isn't limited for AI research, but its rules ban rivals（2027-01-01）](https://thenextweb.com/news/musk-grok-5-not-nerfed-ai-research-rules-ban-rivals)
- [IT之家：拒绝「偷师」标签：马斯克回应「Grok 蒸馏 Claude」（2027-01-01）](https://www.ithome.com/1/050/761.htm)
- [凤凰网科技（经济观察网转载）：马斯克转发雷达图自证 Grok 5 未蒸馏 Claude（2027-01-01）](http://www.eeo.com.cn/2027/0101/1149428.shtml)
- [马斯克 X 帖：Grok 5 在 FrontierRSI 排第一（2026-12-31）](https://x.com/elonmusk/status/2138751939575746665)
- [马斯克 X 帖：回应《纽约时报》报道（2026-12-30）](https://x.com/elonmusk/status/2138338069463912780)
- [12 月 30 日日报：用 Claude 的答案训练 Grok，被曝后马斯克回：是我先断的](https://ai.concitech.org/daily/2026-12-30/)
- [12 月 31 日日报：Grok 5 首测暴涨 25 分到 60，为何还落后 Claude Opus 5.6？](https://ai.concitech.org/daily/2026-12-31/)
.org/daily/2026-12-31/)
