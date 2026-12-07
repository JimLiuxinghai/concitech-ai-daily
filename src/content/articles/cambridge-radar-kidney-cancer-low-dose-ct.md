---
title: 剑桥 AI 筛查肾癌！3999 人外部验证，13 例确诊癌症零漏检
description: 剑桥团队的 RADAR 读取低剂量腹部平扫 CT。约克郡队列的 13 例确诊癌症实现零漏检。另一处肾肿块处于随访阶段，成本与辐射降幅来自筛查流程模拟。
slug: cambridge-radar-kidney-cancer-low-dose-ct
publishedAtCST: '2026-12-07T08:02:51+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/cambridge-radar-kidney-cancer-low-dose-ct.webp
draft: false
---

约克郡的一项筛查研究包含一套低剂量腹部 CT 影像。剑桥大学团队发布的 AI 模型 **RADAR** 读了这批影像，标记了外部验证队列的 **13 例病理确诊癌症**。这项研究发表于 2026 年 12 月 4 日的《Nature Health》，验证队列包含 **3,999 名无症状参与者**。 [《Nature Health》论文](https://www.nature.com/articles/s44360-026-00223-w)

模型的另一项结果是一处 **2.3 厘米的肾肿块**。原试验的常规报告漏掉了它，论文中的病例状态是随访。肿块的恶性状态未定。 [剑桥大学研究通报](https://www.medschl.cam.ac.uk/news/ai-tool-detects-all-confirmed-kidney-cancers-real-world-uk-screening-trial)

## 一次肺癌筛查预约，两种扫描范围

约克郡肾癌筛查试验（YKST）招募了参加肺癌筛查的 55 至 80 岁、具有吸烟史的人。肺癌筛查使用胸部低剂量 CT。这个试验的附加项目是**覆盖肾脏的低剂量腹部平扫 CT**。平扫是非增强 CT。两项检查共用一次就诊，扫描范围分别是胸部和腹部。原试验有 4,019 人接受腹部检查，RADAR 论文的外部验证纳入 3,999 人的 4,001 次扫描。 [约克郡试验论文](https://pubmed.ncbi.nlm.nih.gov/39271419/) · [RADAR 外部验证](https://www.nature.com/articles/s44360-026-00223-w#Sec8)

这项 AI 研究用已有影像做外部验证。它考察模型能否找回临床流程中确认的病例，以及它会为医生增加多少复核工作。癌症病例包括 12 例肾细胞癌和 1 例累及肾脏的尿路上皮癌。

## 13 例零漏检，复核名单有多长？

研究者设了不同的判定阈值。确诊癌症终点的分母是 13 例。模型检出 13 例，论文报告的最高特异度为 **93.4%**。特异度指非病例中被判为阴性的比例。模型的另一套阈值称为「高准确度」工作点。这个工作点的结果包括 13 例癌症零漏检。特异度为 **80.8%**，标记名单有 **778 人**。名单包含良性发现、未分类肿块和其他结果。 [论文图 5 与筛查结果](https://www.nature.com/articles/s44360-026-00223-w#Fig5)

13 例是这个队列里的阳性样本数。它决定了「零漏检」这句话的适用范围。模型的工作是标记可疑肾肿块。肿块的性质需要医生评估。后续评估的依据包括影像和病理结果。 [研究讨论](https://www.nature.com/articles/s44360-026-00223-w#Sec11)

![RADAR 的外部验证结果与阈值口径](/article-images/cambridge-radar-kidney-cancer-low-dose-ct/01-external-validation.webp)

## 平扫的病灶标记从哪里来？

研究团队有一批同一患者的增强 CT 和平扫 CT。增强 CT 提供较清楚的病灶边界。研究人员对齐两类图像里的组织，把增强图像上的病灶标记用作平扫模型的训练信号。模型处理的顺序是定位肾脏、寻找可疑肿块。外部验证的模型输入是低剂量腹部平扫。 [论文的方法与模型设计](https://www.nature.com/articles/s44360-026-00223-w)

低剂量内部阅片实验有 5 位放射科医生参加，包括 2 位资深医生和 3 位受训医生。论文报告模型表现超过多数参与医生。模型与资深医生组的差异缺乏统计显著性。实验阅片的环境与日常临床不同。日常判读的依据包含病史、旧片和复核意见。模型训练数据偏向术前影像，小病灶和难判定病灶的检出表现需要更多数据。 [阅片比较与研究局限](https://www.nature.com/articles/s44360-026-00223-w)

## 成本降 44%，模拟了哪条流程？

论文模拟了 **10 万名 55 至 75 岁的人、20 年随访、每 4 年一轮**的筛查路径。医生全量阅片的模拟成本是 **910 万英镑**。AI 初筛、医生复核的成本是 **510 万英镑**，平均辐射暴露降低 **29%**。同一模型对 AI 单独阅片路径的成本估算为 **1,390 万英镑**。 [论文图 6 与卫生经济模拟](https://www.nature.com/articles/s44360-026-00223-w#Fig6)

510 万英镑这组结果有一个条件。模拟中的低风险人群跳过一轮筛查，医生的复核对象由高准确度阈值选出。成本取决于谁需要阅片和追加检查，辐射取决于扫描次数。44% 与 29% 是这套流程的模拟结果，真实医院的成本与患者暴露需要前瞻性验证。 [论文模拟方法](https://www.nature.com/articles/s44360-026-00223-w)

![三种筛查路径的模拟成本](/article-images/cambridge-radar-kidney-cancer-low-dose-ct/02-triage-model-costs.webp)

## 下一场试验要回答什么？

美国癌症协会的资料显示，一般风险人群的肾癌筛查项目缺少指南推荐。约克郡的 TACTICAL1 随机试点把腹部平扫加入肺癌筛查，考察预约参与率、扫描通量和流程接受度。这个试点的任务是为未来更大规模的试验提供设计依据。 [美国癌症协会资料](https://www.cancer.org/cancer/types/kidney-cancer/detection-diagnosis-staging.html) · [TACTICAL1 试点方案](https://pubmed.ncbi.nlm.nih.gov/42919785/)

RADAR 的结果给了这个研究方向一组真实影像证据。这套筛查流程的临床收益需要验证。新增发现能否带来更早的治疗？可疑肿块会带来多少复查和不必要的干预？一套值得推广的方案，需要这些答案和患者结局。

## 参考资料

- [RADAR 原始论文，Nature Health](https://www.nature.com/articles/s44360-026-00223-w)
- [约克郡肾癌筛查试验](https://pubmed.ncbi.nlm.nih.gov/39271419/)
- [TACTICAL1 随机试点方案](https://pubmed.ncbi.nlm.nih.gov/42919785/)
- [美国癌症协会的肾癌筛查资料](https://www.cancer.org/cancer/types/kidney-cancer/detection-diagnosis-staging.html)
- [讨论这项研究的 X 原帖](https://x.com/kimmonismus/status/2129476639499182108)
