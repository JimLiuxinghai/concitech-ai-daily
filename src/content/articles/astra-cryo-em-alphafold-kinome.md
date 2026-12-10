---
title: Astra 3.5 小时重建蛋白密度图，AlphaFold Kinome 发布 1.547 亿条激酶预测
description: >-
  OpenAI 的 GPT-6.2 Astra 用冷冻电镜原始数据重建了一张 2.03 Å 的密度图。DeepMind 的 AlphaFold Kinome
  把已知激酶的排名中位数从第 33 名提到第 12 名。两项研究交付了两类证据，一张图和一份候选名单。
slug: astra-cryo-em-alphafold-kinome
publishedAtCST: '2026-12-11T07:45:11+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/astra-cryo-em-alphafold-kinome.webp
draft: false
---


OpenAI 和 Ligo Biosciences 的 12 月 10 日预印本记录了一次冷冻电镜数据分析。GPT-6.2 Astra 重建一张 20S 蛋白酶体三维密度图耗时 3.5 小时。模型的半图分辨率是 2.03 Å，专家使用同一批原始数据得到的半图分辨率是 2.10 Å。这组数字来自一个标准样品，耗时的统计范围是数据分析。 [OpenAI 预印本](https://cdn.openai.com/pdf/cryoanalysisbench.pdf#page=3) · [OpenAI 的 X 原帖](https://x.com/OpenAI/status/2131129311134650805)

Google DeepMind 和 EMBL-EBI 的同日公告介绍了 AlphaFold Kinome。预印本记录了 1.547 亿条激酶与磷酸化位点的配对预测。Astra 交付的是实验数据支持的结构图，Kinome 交付的是等待实验检验的激酶候选名单。 [DeepMind 研究原文](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) · [Kinome 预印本](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf)

## Astra 的 3.5 小时交付了什么

冷冻电镜记录的是大量带噪的二维图像。图像里的分子朝向各异，密度图呈现的是样品的三维结构信息。原子模型回答蛋白链和原子的位置能否解释图里的密度。同一张图的分辨率与原子模型的可靠性需要各自的检验。 [OpenAI 研究原文](https://openai.com/index/reconstructing-molecular-structures-with-ai/)

Astra 的角色是数据分析者。20S 蛋白酶体案例的输入是显微镜采集的原始数据，模型编写了自己的分析代码，交付物是三维密度图。半图分辨率衡量两张半图的一致性所达到的尺度，数值越小，图里的可辨细节越细。专家结果给这次重建提供了同一数据集上的参照。 [OpenAI 预印本](https://cdn.openai.com/pdf/cryoanalysisbench.pdf#page=3)

CryoAnalysisBench 包含 100 项任务。任务类型包括密度图重建、原子模型构建、局部分辨率改善，以及从原始图像到原子模型的全流程。预印本把小型复合物和不对称复合物列为评测中的薄弱项。OpenAI 所说的数周，是这类分析可能需要的时间。3.5 小时对应单个样品的重建记录。 [OpenAI 研究原文](https://openai.com/index/reconstructing-molecular-structures-with-ai/) · [OpenAI 预印本](https://cdn.openai.com/pdf/cryoanalysisbench.pdf#page=1)

## Kinome 把已知激酶从第 33 名提到第 12 名

激酶能给特定蛋白位点加上磷酸基团。这种修饰能改变蛋白的活性、位置或相互作用。实验记录可以标出哪个位点有磷酸基团。相应激酶的身份是这些记录留下的空白。EMBL-EBI 指出，人类和模式生物中，超过 95% 的已观测丝氨酸、苏氨酸磷酸化位点缺少已知的上游激酶。 [EMBL-EBI 公告](https://www.embl.org/news/science-technology/alphafold-database-to-integrate-kinase-data/)

AlphaFold Kinome 源于 AlphaFold 3。候选激酶排序的依据包括激酶与全长底物的三维关系。肽筛选基线反映激酶对磷酸化位点附近短片段的偏好。部分已知的结合界面包含远离磷酸化位点的片段，全长蛋白能提供这类线索。 [DeepMind 研究原文](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)

预印本的留出测试集包含 617 个人类位点，每个位点面对 372 种候选激酶。已知激酶的排名中位数是第 12 名，肽筛选基线是第 33 名。这个指标衡量已知答案在名单上的位置，活细胞里的调控关系有待实验验证。两种方法共有 310 种可比较的激酶，这组对照的排名中位数是第 12 名和第 31 名。候选排序可以缩小实验的搜索范围。 [Kinome 预印本，图 1](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf)

![排名中位数对比，AlphaFold Kinome 为第 12 名，肽筛选基线为第 33 名](/article-images/astra-cryo-em-alphafold-kinome/kinase-rank.webp)

*图为原创绘制，数据来自 Kinome 预印本图 1。封面为原创概念插画。* [图表数据来源](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf)

## 1.547 亿条预测的证据边界

数据库收录了人类、小鼠、果蝇、线虫、出芽酵母和裂殖酵母六个物种的配对预测。条目提供候选排名和置信度，数据采用 CC BY-NC 4.0 许可，供非商业用途使用。三维结构支持的配对还受细胞环境约束。蛋白的所在区室和活动时间影响预测的调控关系能否发生。 [AlphaFold Database 发布说明](https://alphafold.ebi.ac.uk/#news) · [DeepMind 研究原文](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)

论文里的裂殖酵母案例体现了预测和实验的分工。DeepMind 与弗朗西斯·克里克研究所合作，发现细胞分裂激酶 Ark1 的活性受到抑制后，若干预测靶点的磷酸化水平下降。变化为这些候选关系提供了活细胞证据。它的证据范围是实验所测的位点。 [DeepMind 研究原文](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)

我的判断是，两项工作的价值落在科研的两个具体环节。Astra 缩短的是部分样品从实验数据到可检查密度图的时间。Kinome 改变的是研究者拿到一个磷酸化位点之后，激酶候选的求证顺序是什么。前者的进展可以查同一批图像重建出的细节，后者的进展可以查候选是否经得住活细胞实验。 [OpenAI 研究原文](https://openai.com/index/reconstructing-molecular-structures-with-ai/) · [DeepMind 研究原文](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)
