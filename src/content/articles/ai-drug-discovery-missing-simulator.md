---
title: 186个AI设计进T细胞，最短45个氨基酸：AI制药缺的不是分子，是活细胞模拟器
description: >-
  Cyrus 12月26日长文拆解AI制药：模态从分子到活细胞越往上越难预测。Generate:Biomedicines用Claude
  Code提出186个CAR信号域，Happy
  Stoat仅45个氨基酸、体外优于BBζ；Insilico三期计划中国47家中心入组320人，即便顺利也需3–4年获监管批准。
slug: ai-drug-discovery-missing-simulator
publishedAtCST: '2026-12-28T08:44:32+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/ai-drug-discovery-missing-simulator.webp
draft: false
---


一管工程化 T 细胞里，装着 186 个由 AI 提出的 CAR 信号域设计。团队要给每个设计打分：有靶抗原时够不够强，没有靶抗原时会不会“自燃”。

AI 能把设计分子的速度拉满；真正卡住新药的，是湿实验与活细胞组成的反馈环。

反直觉的细节在后面。又经过两轮设计筛选，Generate:Biomedicines 团队挑出的最佳版本只有 45 个氨基酸，比最常用的第二代设计 BBζ 短 70%；在体外，它的表面表达更高、细胞因子释放更强，在更低的效靶比下也能杀伤。它叫 Happy Stoat。

## 为什么 AI 设计的新药还没一款上市

Cyrus 是 Decagon 的研究负责人。这篇 12 月 26 日在 X 发布的长文，是他用一周假期补课后的个人综述，不是同行评议论文，也不是公司公告。

他的出发点是 2022 年一篇综述里的数字：进入临床开发的药物，约 90% 会失败。[那篇综述](https://doi.org/10.1016/j.apsb.2022.02.002)统计的是整个药物开发领域，不是 AI 药物的专属数据。

从这个基线看，AI 药物并没有变差，只是还没证明自己能改写胜率。目前跑在最前面的是两个候选。

Insilico 2026 年 9 月 10 日的新闻稿显示，rentosertib 的三期试验 GENESIS-IPF-3 已给首名患者用药，计划在中国 47 个中心入组 320 人，疗程 52 周，主要终点是用力肺活量年下降率。[新闻稿](https://insilico.com/news/isn1009261-insilico-medicine-doses-first-patient-genesis-ipf-3)同时写明：药物仍是研究性药物，尚未获得任何监管机构批准。

Generate 的 GB-0895 针对重症哮喘。公司在 2025 年 12 月 1 日宣布启动两项全球三期研究，计划入组约 1,600 人；此前 1 期数据来自 96 名轻中度哮喘患者，半衰期约 89 天。[公司公告](https://generatebiomedicines.com/news-releases/generatebiomedicines-to-initiate-global-phase-3-studies-of-gb-0895-a-long-acting-anti-tslp-antibody-for-severe-asthma-engineered-with-ai/)也没有说它已获批。

所以 Cyrus 的追问是：AI 能生成候选物，已经不算问题；问题变成了它到底在哪里有用，真正的堵点又在哪里。

## 越往上走，为什么越算不准

他把治疗药物分成五级台阶：小分子、多肽、抗体与生物制品、mRNA 与基因编辑、活细胞。

![五种药物模态的阶梯示意图](/article-images/ai-drug-discovery-missing-simulator/fig2-modality-ladder.webp)

*图 1：Cyrus 文中的“模态阶梯”。从下往上看，离活细胞越近，运动部件越多、可用数据越少、越难模拟；计算机里预测的结合能力，与真实生物行为之间的差距也越大。依据 Cyrus 原文自绘，药物名称来自原文。*

小分子是 AI 最成熟的战场。预测一个分子与靶点结合得紧不紧，比预测它进入人体后会发生什么容易得多。脱靶和毒性，往往到很晚才出现。

多肽介于小分子和蛋白之间。AI 能帮着优化稳定性、预测哪些肽段会被免疫系统呈递；但这些分子在体内很容易被蛋白酶切碎，半衰期和递送才是硬仗。

抗体和生物制品再往上。生成式蛋白设计能一次提出成千上万个结合候选，把早期发现时间压短；但结合只是上半场，可制造性、稳定性、免疫原性都更难预测。

mRNA 和基因编辑高度依赖序列，很适合 Transformer 类模型。可计算设计跑得比体内递送快，把货物送进正确的细胞仍是瓶颈。

最上面是活细胞。CAR-T 像“表面猎手”，直接认癌细胞表面的蛋白；TCR-T 像“由内向外扫描”，读取细胞表面呈递的内部蛋白片段。

TCR-T 能打开实体瘤靶点，也最危险。2013 年《Science Translational Medicine》记录过一例：一款针对 MAGE-A3 的工程化 TCR 与心肌里的 titin 肽段交叉反应，导致两名患者死亡。[论文](https://doi.org/10.1126/scitranslmed.3006034)

对小分子，算准结合能已经走了很远；对活 T 细胞，静态的三维结合预测没法告诉你它会不会激活、能不能在实体瘤微环境里活下来、会不会攻击健康组织。

## AI 管设计，湿实验管算数

Cyrus 认为，多数 AI 制药管线正在收敛成两层。

第一层是分子层：蛋白语言模型（如 ESM）给序列打分、筛选变体；生成式设计模型（如 RFdiffusion、BindCraft）从零生成蛋白骨架或结合物；共折叠模型（如 AlphaFold 3、OpenFold3、Boltz-2）预测候选与靶点怎么对接。

Boltz-2 还能直接预测结合亲和力；实验室还可以用自己测得的实验数据训练轻量“代理模型”，充当最便宜的过滤器。

第二层是推理与调度：前沿大模型读文献、写分析代码、调用专门的生物分子工具、规划实验。

大模型并不直接替物理定律算账。它们像编程智能体一样依赖工具，只是这里的“测试”是近似的，有时还会错。

Anthropic 在 2026 年 12 月 17 日公开的 Claude Conjectures 是一个例子：成群的 Claude 智能体扫描公开基因组和蛋白数据，提出数万条候选发现，经科学家筛选后公开了数百条猜想，并设立最高 1 亿美元资助。[官方介绍](https://www.anthropic.com/conjectures)

官方页面写明：其中 4 项已有初步湿实验证据，包括一个新的 RNA 引导 DNA 切割酶家族，相关结果发布在预印本中。Cyrus 也提醒，这些仍是猜想，还没有一项在活生物体内得到确认。

Google 的 Gemini 4 in Medicine 预印本（2026 年 12 月 23 日）给出类似画面：模型套上合适的工作框架后成功率提高，但事后审计仍能发现事实和规划上的缺口。[arXiv](https://arxiv.org/abs/2612.38225)

原因在数据。公开文献几乎只发表成功案例，失败的实验大多不会发表。

Cyrus 提到，在 TCR 与 pMHC 结合这类难题里，用公共数据库训练的模型，一遇到没见过的癌症靶点，表现可能跌到接近随机。

所以 Cyrus 把前沿定义为“实验室在环内”的主动学习：提出一批兼顾高分预测与高不确定性的变体；送进湿实验测真实生物功能；把成功和失败一起喂回模型，再重复。

Generate 那 186 个设计就是例子。团队用 Claude Code 搭了智能体流程，科学家可以质疑、调整、查看每个设计背后的证据；第一轮选出 186 个设计，在人 T 细胞系 Jurkat 里测 NFAT 激活和背景激活。[研究博客](https://generatebiomedicines.com/blog-posts/less-is-more-refactoring-the-car-signaling-domain/)

几十个重设计在靶向激活上超过 BBζ，背景激活更低。团队挑出最好的 10 个，送进供体来源的原代 T 细胞验证；54 个氨基酸的 Stoat 杀伤与 BBζ 相当；后续的 Happy Stoat 只有 45 个氨基酸，在 mRNA 剂量、效靶比和时间跨度上都显示出优势。

![186 个 CAR 信号域设计在 Jurkat 细胞中的初筛散点图](/article-images/ai-drug-discovery-missing-simulator/fig1-car-screen.webp)

*图 2：186 个候选在 Jurkat 细胞里的第一轮初筛。横轴是背景激活（越低越好），纵轴是靶向 NFAT 激活（越高越好），颜色代表信号域长度；不少短设计落在高靶向、低背景的区域。图源：Generate:Biomedicines*

这条结果需要边界：它是预印本，实验停在细胞系、原代 T 细胞和供体血液样本，没有动物体内结果，更没有人体临床结果。

团队用靶向脂质纳米颗粒把 mRNA 送进五名供体的外周血单核细胞，Happy Stoat 在更低的 mRNA 剂量下做到与 BBζ 相当的 B 细胞清除。这仍是体外递送模型。

Cyrus 还提到一个商业判断：生物科技不像赢家通吃的平台生意，更像资产生意。就算一家前沿实验室建出最强的通用生物学 AI，也拿不下所有抗原和自身免疫通路；专利对生物分子的保护，也不像代码那样弱。

## 没有 Blender 的活细胞

Cyrus 列出的第一个结构性瓶颈是反馈周期太长。在编程和数学里，验证几乎瞬间完成；药物的真正验证器是“它能不能安全治好一个人”，需要几年和数亿美元。

没法直接对着一个 5 年的反馈环做优化，模型只能学更便宜的代理指标：计算机里的结合分数、培养皿实验、小鼠模型。

这像强化学习策略钻评分标准的空子：生成模型可以过拟合代理指标，设计出一个在皿里结合很紧、进人体却失效或产生毒性的分子。

第二个瓶颈更直白：没有“活细胞的 Blender”。

在原子尺度，我们有工具——PyMOL、Rosetta、OpenFold3、Boltz-2——能让智能体查看对接的三维复合物、发现空间冲突、再迭代。对小分子设计，这相当于有一个能渲染、能检查的“Blender”。

离开原子几何，墙就出现了：T 细胞怎么决定激活、实体瘤怎么压制它、人体器官怎么反应，都没有可靠的物理引擎可以模拟。AlphaFold 更像一台静态三维相机，不是模拟器；经典分子动力学又太慢。

“AI 虚拟细胞”想补上这一层：输入细胞初始状态和扰动（药物、基因敲低），预测细胞如何反应。可它同样只跟训练它的扰动数据一样诚实，短期内替代不了临床试验。

11 月我们写过伊利诺伊大学团队的最小细菌全细胞模型：493 个基因，模拟约 105 分钟的生命周期要算 4–6 天。[旧稿](https://ai.concitech.org/articles/claude-cell-visualization-virtual-cell/)那是机制仿真路线，与 Cyrus 说的数据驱动“虚拟细胞”不同，但受同样的数据与尺度约束。

Cyrus 的结论是：未来几年突围的团队，不一定拥有最好的模型权重，而是能把混乱的生物学变成紧凑、诚实的反馈环，再让模型和智能体沿它爬坡。

这句话落到患者身上，就是具体的时间表。Insilico 新闻稿里，领衔主要研究者 Zuojun Xu 说：即便一切顺利，从启动三期到拿到最终监管批准，也要 3 到 4 年。

对 AI 制药来说，难的不再是再造一个漂亮分子，而是让它在人体里被证实。下一款新药，很可能不是从聊天窗口里直接跳出来的，而是在一个又一个实验闭环里熬出来的。

## 参考资料

- [Cyrus：AI in drug discovery: lab-in-the-loop & the missing simulator](https://x.com/cyrusasg/status/2136898139197985198)
- [Insilico Medicine：GENESIS-IPF-3 首例患者用药新闻稿](https://insilico.com/news/isn1009261-insilico-medicine-doses-first-patient-genesis-ipf-3)
- [Generate:Biomedicines：GB-0895 全球三期研究公告](https://generatebiomedicines.com/news-releases/generatebiomedicines-to-initiate-global-phase-3-studies-of-gb-0895-a-long-acting-anti-tslp-antibody-for-severe-asthma-engineered-with-ai/)
- [Generate:Biomedicines：Less is More—Refactoring the CAR Signaling Domain](https://generatebiomedicines.com/blog-posts/less-is-more-refactoring-the-car-signaling-domain/) · [预印本](https://www.biorxiv.org/content/10.64898/2026.10.28.762481v1)
- [Anthropic：Introducing Claude Conjectures](https://www.anthropic.com/conjectures)
- [Schmidgall 等：Capabilities of Gemini 4 in Medicine（arXiv）](https://arxiv.org/abs/2612.38225)
- [Sun 等：Why 90% of clinical drug development fails and how to improve it?（2022）](https://doi.org/10.1016/j.apsb.2022.02.002)
- [Cameron 等：Titin 交叉反应与 MAGE A3 TCR（Science Translational Medicine，2013）](https://doi.org/10.1126/scitranslmed.3006034)
- [MIT Jameel Clinic：Boltz-2](https://jclinic.mit.edu/boltz-2-towards-accurate-and-efficient-binding-affinity-prediction/)
- [旧稿：Claude 生成 3D 细胞模型与 493 个基因的最小细菌仿真](https://ai.concitech.org/articles/claude-cell-visualization-virtual-cell/)
cell-visualization-virtual-cell/)


延伸阅读 · [Claude 的药研提速实验](https://ai.concitech.org/articles/claude-drug-development-time-barriers/) · [AI 药物撞上衰老时钟](https://ai.concitech.org/articles/ai-drug-proteomic-aging-clock/)
