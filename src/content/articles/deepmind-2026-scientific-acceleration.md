---
title: 天然酶在 90°C 就失活，DeepMind 从头设计的酶却在那里分解增塑剂
description: >-
  Pushmeet Kohli 在年终文章里称 2026 年是“科学加速”的起点：从 90°C 下工作的设计酶，到覆盖 90
  亿个单碱基变异的基因图谱，再到被数学证明的 Signal 机器码。哪些有论文撑腰，哪些还只是自述？
slug: deepmind-2026-scientific-acceleration
publishedAtCST: '2026-12-23T08:24:21+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/deepmind-2026-scientific-acceleration.webp
draft: false
---


90°C 的水里，多数天然酶早就失去活性。Google DeepMind 说，他们从头设计的酶在这种温度下，还能分解增塑剂。

DeepMind 从头设计的酶，在 90°C 和 75% 有机溶剂里分解增塑剂，天然酶在这种条件下会失活。这些酶不是从自然界里挑出来的模板，而是按目标反应反向设计出来的。

写下这份总结的是 Pushmeet Kohli，Google DeepMind 科学副总裁、Google Cloud 首席科学家。12 月 21 日，他在 X 上发了一篇年终文章，标题是《2026: the Start of the Scientific Acceleration》。[X 帖文](https://x.com/pushmeet/status/2135022362072326608)

文章开头列了四件事：预测人类基因组里每个单字母变化的影响，设计在 90°C 分解污染物的酶，形式化验证广泛使用的加密通信协议代码，第一次合成出带水印又有功能的蛋白质。他说，任何一件放在几年前都够“定义职业生涯”；四件落在同一年，是科学本身开始加速的信号。

![图片：Pushmeet Kohli 年终文章的封面，顶部标题为 2026: The Start of the Scientific Acceleration，下方排列基因组、酶设计、算法、安全、内容溯源、科学家工具六组主题](/article-images/deepmind-2026-scientific-acceleration/fig-1.webp)

*看顶部的大标题和下方六栏小标题：作者把 2026 年的工作分成基因组与细胞、超越自然的设计、算法发现、数字安全、AI 内容溯源和科学家工具六块，正文就按这六块展开。图源：Pushmeet Kohli / Google DeepMind*

## 天然酶干不了的活

被分解的污染物叫 DEHP，学名邻苯二甲酸二(2-乙基己基)酯，一种常见的塑料增塑剂，也是环境里常见的污染物。它侧链大、不溶于水，多数天然水解酶拿它没办法。

DeepMind 这套设计系统叫 AlphaProtein Novo。按 10 月挂出的预印本，它用扩散模型给催化基序搭骨架，再用基于 AlphaFold 3 的筛选挑出候选，目标是催化自然界没进化过的反应。[预印本](https://www.biorxiv.org/content/10.64898/2026.10.01.756017v1)

关键不在室温。预印本里，设计酶 GDM_DEHP_376 在 90°C 下 4 小时达 47 TTN，室温下只有 3.3 TTN，活性不及天然 DEHP 降解酶。TTN 是总周转数，指每个酶分子能催化多少轮反应；它的长处是天然酶失效的条件里仍能开工：90°C 水浴、75% 乙腈，天然酯酶在这些条件下完全变性。

![示意图：三根横条对比同一枚设计酶 GDM_DEHP_376 在 23°C 四小时、90°C 四小时和 75% 乙腈二十四小时条件下的总周转数，分别是 3.3、47 和 40](/article-images/deepmind-2026-scientific-acceleration/fig-2.webp)

*只看蓝色条的长度：室温下只有 3.3，到了 90°C 跳到 47，在 75% 乙腈里 24 小时仍有 40；三组反应时长不同，不能直接按倍数比较。自绘示意图，图源：Concitech AI 编辑部据 bioRxiv 预印本数据绘制*

Kohli 在文章里的说法更直接：这些酶在 90°C 和 75% 有机溶剂里“持续工作”，而这样的条件会“几乎立刻”毁掉天然酶。他还提到，以前最好的酶要等自然界花数十亿年演化，现在开始能按需要设计全新的酶。

## 同样被称为“第一次”的几件事

基因组这边，9 月公开的 AlphaGenome Atlas 把预测铺满整条基因组：人类约 90 亿个单碱基变异，每一个的影响都能在免费网站查到。[AlphaGenome Atlas](https://deepmind.google/blog/alphagenome-atlas-a-predictive-map-of-every-possible-dna-letter-change-in-the-human-genome/) 随后是 AlphaGenome 2，能预测 DNA 序列和变异如何影响具体的人类细胞类型。

细胞这边有两个模型。CellGemma 是开放的基础模型，预测细胞在候选药物作用下的反应；合作者把它的预测搬进实验室，找到让原本耐药的肿瘤细胞对 CAR-T 免疫疗法有反应的候选药物。[CellGemma](https://deepmind.google/models/gemma/cellgemma/) AlphaFold Kinome 则去补激酶这块地图：激酶像细胞里的分子开关，超过 95% 还没被画出来。

算法这边，Gemini 和 AlphaEvolve 驱动的发现智能体在矩阵乘法上找到新结果，也在核聚变、光化学等问题上找到更高效的量子算法。[量子算法](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/)

安全这边是 11 月的 AlphaProof Code：AI 智能体在 Lean 证明助手的检查下，证明了 Signal 消息协议底层机器码的关键安全性质。验证对象不是设计文档，是设备上实际运行的编译后代码；整个过程花了约四周，官方说这类工作过去要专家团队做几年。[AlphaProof Code](https://deepmind.google/blog/introducing-alphaproof-code/)

为了确认系统分得清好坏，团队还把两个已经修好的真实漏洞放回隔离版本，两回都给出了“这版不安全”的机器核查证明。

溯源这边，9 月发在《自然》的 SynthID Bio 把水印直接写进 AI 设计的蛋白序列，同时不损害蛋白质功能；文中说团队还设计并合成了第一条带水印且有功能的蛋白质。[论文](https://www.nature.com/articles/s41586-026-10965-y) 不过论文自己也写明，这是零位水印，只能标记“有没有 AI 参与”，容不下更多信息，重新测序还可能把它洗掉。[Nature 报道](https://www.nature.com/articles/d41586-026-03033-y)

## 自述里的账怎么算

这是一位公司科学负责人的年终盘点，不是第三方评估。好在多数工作能顺着链接找到论文、预印本或技术报告，读者可以自己去核对范围。

“第一次”的说法得看限定词。Signal 那项写的是在这个深度上验证广泛部署协议生产代码的关键安全性质，不是把整份代码证明成没有漏洞；酶的工作还没走完同行评审，预印本里室温活性不如天然酶，优势集中在苛刻条件。

## 从预测走向设计

文章末尾给出 2027 年的目标：从“预测生物学”走到“设计生物学”，从“验证单个协议”走到让形式化验证成为关键软件构建的常规一步。Kohli 写道，科学加速已经开始，接下来的任务，是让它的好处落到每个人身上。

再回到开头那杯 90°C 的水：自然界花数十亿年才演化出的酶，现在可以从零设计，放进天然酶撑不住的环境里干活。它离走出实验室还有多远，要看接下来的实验、同行评审，以及这套“设计”的规矩由谁来定。

## 参考资料

- [Pushmeet Kohli 的 X 帖文与年终文章（2026-12-21）](https://x.com/pushmeet/status/2135022362072326608)
- [AlphaGenome Atlas：预测人类基因组全部 90 亿个单碱基变异（Google DeepMind，2026-09-08）](https://deepmind.google/blog/alphagenome-atlas-a-predictive-map-of-every-possible-dna-letter-change-in-the-human-genome/)
- [CellGemma 模型介绍（Google DeepMind）](https://deepmind.google/models/gemma/cellgemma/)
- [Designing enzymes for new-to-nature chemistry with AlphaProtein Novo（bioRxiv，2026-10-05）](https://www.biorxiv.org/content/10.64898/2026.10.01.756017v1)
- [Introducing AlphaProof Code（Google DeepMind，2026-11-10）](https://deepmind.google/blog/introducing-alphaproof-code/)
- [Function-preserving watermarking of AI-generated proteins（Nature，2026-09）](https://www.nature.com/articles/s41586-026-10965-y)
- [Secret watermark labels proteins as 'made by AI'（Nature News，2026-09-29）](https://www.nature.com/articles/d41586-026-03033-y)
- [Finding faster quantum algorithms with agents and formal verification（Google DeepMind）](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/)
- [Uncovering repurposed medicines to fight liver fibrosis（Google DeepMind）](https://deepmind.google/blog/uncovering-repurposed-medicines-to-fight-liver-fibrosis/)
