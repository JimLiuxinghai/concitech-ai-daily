---
title: anticancer-molecules-72 开源 72 个抗癌分子审计：47 个过线筛成 5 个
description: >-
  针对 Antony Shuravin 开源项目 anticancer-molecules-72 的独立代码审计：对齐仓库自带 2.60 kcal/mol
  重复实验误差后，47 个达标候选分子仅剩 5 个，444 条水动力学轨迹单条仅跑 128 飞秒，并梳理 PARP1/PARP2 最小证伪实验方案。
slug: shuravin-72-anticancer-molecules-audit
publishedAtCST: '2027-01-02T06:01:40+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/shuravin-72-anticancer-molecules-audit.webp
draft: false
---


跨年夜，Antony Shuravin 在 X 发出一条“Hello, Humanity.”，宣布公开 72 个抗癌候选分子，帖子获得超过 348 万次浏览。

开发者 Zephirx 下载整套代码重算数据，发现原定 47 个达标分子在对齐仓库自带实验误差后只剩 5 个，444 条分子动力学轨迹每条跑了 128 飞秒。

一边是科技评论员转发欢呼 AI 治癌、加密圈发行代币，一边是 AI 圈大V痛斥“角色扮演和精神病”，临床医生与普通读者关心一个问题：这批免费公开的分子能进实验室吗？

## 三百万人围观之后，主帖和仓库里究竟有什么？

主帖来自 [Antony Shuravin 于 2026 年 12 月 31 日在 X 发布的开源抗癌分子主帖](https://x.com/RealAntonShur/status/2138623466832015476)。该帖获得 3.4 万次点赞、6,700 余次转发，社交平台浏览与点赞反映传播热度，不代表化合物生物活性或临床疗效。

Shuravin 在 GitHub 简介写着“形式化验证 GPU 系统”，此前公开过 NVIDIA Blackwell 验证器 `sm100check`。2025 年发表的论文信息显示，他曾任捷克利贝雷茨技术大学博士生及研究助理。

这一次，他在 [GitHub 仓库](https://github.com/anton-shuravin/anticancer-molecules-72)、[CERN Zenodo 存档](https://zenodo.org/records/25833927) 和提交至 bioRxiv 的 20 页预印本中，放出覆盖 12 种耐药癌症突变的 72 个小分子结构、两步合成路线、372 个显式氢复合物结构、444 条水动力学轨迹和离线 3D 浏览器页面。

消息传开，X 平台出现两极反应。科技评论员 Robert Scoble 在[引用推文](https://x.com/Scobleizer/status/2138745842437898492)中写道，2027 年会出现医疗突破，这名开发者正尝试用 AI 攻克癌症。加密圈借他的名字发行同名代币。

质疑声紧随其后。AI 评论账号 `@teortaxesTex` 在[转帖评论](https://x.com/teortaxesTex/status/2138902521527841147)中称其为“LARP（真人角色扮演）/ AI 精神病”。

1 月 1 日，Shuravin 发表[回应长帖](https://x.com/RealAntonShur/status/2138998729315139666)，反驳“看都不看一个 PDB 文件就用一句话否定”。他提到自家九年抗癌经历，表示过去 24 小时已有药化专家和临床医生在私信检查文件。从事临床 AI 开源的 [Maziyar Panahi 发文](https://x.com/MaziyarPanahi/status/2139026709315772528)声援，讲述自己做生物模型六周受挫的经历。

口水战之外，开发者 Zephirx 写脚本检查仓库原始文件，把结论贴进 [GitHub Issue #2](https://github.com/anton-shuravin/anticancer-molecules-72/issues/2)，并建库 [anticancer-molecules-72-review](https://github.com/Zephirx/anticancer-molecules-72-review) 公开复现脚本。

## 真打开 PDB 文件后，哪些东西没有作假？

Zephirx 带着验证数据真伪的目的跑完审计，四项基础检查过关。

第一，受体蛋白属于真实晶体结构。仓库中 `P01_01_7RPZ.pdb` 与 RCSB 数据库 `7RPZ` 实测结构比对，168 个残基的碳α原子中位偏差为 `0.05 Å`，KRAS G12D 突变序列完整。

第二，配体分子位于真实结合口袋。`P01_01` 到 `P01_06` 六个候选分子的质心距离晶体结构里已知抑制剂 MRTX-1133 为 `0.86` 至 `1.84 Å`，坐标并非随机拼接。

第三，72 条 SMILES 分子式均可解析，分子量无一例偏差超过 `0.15 Da`，RDKit 复现得到 `0` 个 PAINS、BRENK 及 NIH 警示结构。Zephirx 重查 ChEMBL 活性数据库，确认 `0 / 72` 在 75% 相似度以上命中，结果与仓库一致。

第四，作者写出了反例。在“全配体留一法”验证中，模型把已知 KRAS G12D 抑制剂 MRTX1133 的野生型/突变型选择性符号算反，实测 `-1.100 kcal/mol`，模型算出 `+1.769 kcal/mol`。这段失误写进了 README 与论文局限章节。

这是一份真实计算产出的数据集。分歧集中在结论尺度与实验底线的落差。

## 四项硬伤如何把 47 个过线分子筛成 5 个？

Zephirx 从仓库自有数据中找出四项硬伤，改变了对这 72 个分子的评估。

第一项硬伤来自误差底线。[Issue #2](https://github.com/anton-shuravin/anticancer-molecules-72/issues/2) 指出，仓库自带重复实验表 replicates.csv 记录 7RPZ 与 MRTX1133 的不同测定法存在 2.60 kcal/mol 误差（等温滴定量热法 `32 nM` 对竞争法 `0.4 nM`）。

仓库主表将门槛定在模型留一交叉验证均方根误差 `0.7826 kcal/mol`，得出 47 / 72 过线。这一误差包含五个按家族拟合的截距偏置；去掉家族均值后，校准相关系数 `r` 从 `0.9388` 降至 `0.8596`。

对比仓库 replicates.csv 中 7RPZ 复合物与 MRTX1133 在不同实验测定方法间的亲和力差异 `2.60 kcal/mol`，过线数降至个位数。该误差底线来自校准集已知复合物的测定差异，若按此标准衡量，72 个候选中仅 5 个超出误差范围。

72 个分子中有 36 个把心脏 hERG 通道（`7CN1`）或肝脏 CYP3A4 酶（`5VCC`）作为限制性对照，而非野生型蛋白。一半分子的“选择性优势”只代表躲开脱靶毒性，不代表区分突变与正常细胞。

![重算误差底线与对照靶点后 72 个候选分子的实际留存量](/article-images/shuravin-72-anticancer-molecules-audit/fig-1.webp)

*看最底下一行红色短条：对齐仓库自有 2.60 kcal/mol 实验误差底线后，72 个候选中只剩 5 个过线，其中仅 P07_01 针对同源蛋白。图源：Concitech AI 编辑部依据公开仓库与独立复核数据绘制*

第二项硬伤在于分子动力学时长。仓库 444 条显式水分子动力学轨迹的单条采样窗口（步长 0.5 飞秒，共 256 步，含 64 飞秒热身）只有 `128 飞秒`，出自 [独立审计报告](https://github.com/Zephirx/anticancer-molecules-72-review) 披露的参数细节。

128 飞秒等于 `0.128` 皮秒，444 条轨迹加起来为 `56.8` 皮秒。该时长仅够观察初始几何松弛，不足以验证纳米级配体结合稳定性或水分子驻留时间。多配体共用受体中，`95.2%` 的蛋白原子坐标比特一致、骨架未动，“水桥保持率 100%”反映初始摆位。

作者提供的 OpenMM 8.6 验证笔记本默认运行 `1000` 步（2 皮秒），`results/openmm.json` 只保存了拓扑检查字段，没有附带完整能量与均方根偏差轨迹数据。

第三项硬伤出现在新颖性口径。仓库强调 `59 / 72` 在 PubChem（1.19 亿化合物）里找不到 95% 以上 2D 相似度的近邻；同一份审计 JSON 显示，把阈值放到 90% 相似度，有 `59 / 72` 存在已知近邻。

![两项核心宣传指标在代码与原始数据中的真实尺度](/article-images/shuravin-72-anticancer-molecules-audit/fig-2.webp)

*看左右两张对照图：左侧对比 128 飞秒采样与论文自列 100 纳秒实验门槛的 78 万倍落差，右侧显示同一份审计文件在 95% 与 90% 相似度下的结论翻转。图源：Concitech AI 编辑部依据公开仓库与独立复核数据绘制*

第四项硬伤来自临床描述。医生 `JENSPAH` 在 [GitHub Issue #1](https://github.com/anton-shuravin/anticancer-molecules-72/issues/1) 中指出，作者把 `IDH1 R132H` 对应到“继发性胶质母细胞瘤”，而世界卫生组织 2021 年中枢神经肿瘤分类（WHO CNS5）已将胶质母细胞瘤定义为 IDH 野生型并淘汰该旧称。

表中所列 `BRAF V600E`（已有达拉非尼联合曲美替尼方案）与 IDH 突变 2 级胶质瘤（已有获批药 vorasidenib）均有临床用药，主表没有交代现有疗法基线。

## 开源防专利协议，反而把药企挡在门外？

Shuravin 为仓库定制了 `LicenseRef-AS-HAM-1.0` 协议。条款向大学、医院和非营利肿瘤研究所免费开放湿实验合成与测试，把 72 个结构作为防御性现有技术公开以阻断第三方专利垄断，并禁止商业公司使用与 AI 模型训练。

这套防御机制在医药链条里产生反作用。新药从候选分子走向三期临床试验需要数亿美元资金与商业药企推进。禁止商业实体接触，等于把有能力将分子变成获批药物的工业通道堵死。

Zephirx 指出，如果目的是防止他人抢注专利，将分子信息放入公共领域或宽松开源协议、配合 Zenodo DOI 不可篡改时间戳就能达成防御效果。Shuravin 于 2026 年 12 月 31 日补齐了 Zenodo 存档与 DOI。

仓库中 `P02_05` 含有一个水溶液中易水解的 `N-(1,1-二氟乙基)吲哚` 基团，常规 PAINS 过滤器未拦截，所列两步反应也难装上该基团，这类合成细节有待药化人员排查。

## 只花一块实验板，怎么证伪这套打分？

面对 72 个分子，Zephirx 在 [EXPERIMENT_PLAN.md](https://github.com/Zephirx/anticancer-molecules-72-review/blob/main/EXPERIMENT_PLAN.md) 里给出最小验证方案：不测绝对自由能，只测同系列的相对排序。

绝对误差达 `2.60 kcal/mol`，单分子绝对亲和力会被误差吞没。比较同系列相对选择性，只要模型预测出数十倍差距，一块酶活测试板就能给出黑白分明的答案。

Zephirx 排查 12 个靶点后排除三类：`TP53 Y220C` 缺少酶活读数，`KRAS` 需要复杂核苷酸交换实验，过半候选依赖脱靶对照。

唯一满足高校准精度（家族 P 含 16 个结构，`r = 0.894`，`RMSE = 0.576 kcal/mol`）、有真同源对照（PARP2）且两步合成成熟的，是 `P07` 系列的 PARP1 抑制剂。

最关键的一组对照是 `P07_01` 与 `P07_03`：两者共享相同的异喹啉酮核心与 N-甲基哌嗪原料，只差一个硼酸片段，都用 Suzuki 偶联加酰胺缩合两步制得，外包合成加单板 11 梯度 PARP1/PARP2 测试总成本约在数千至一万余欧元。

模型算出 P07_01 与 P07_03 在 PARP1 相对 PARP2 通道上的预测选择性差距为 `157 倍与 7 倍`，相差 22 倍。两项数值均出自计算自由能模型排序，有待单板酶活实验合成与实测。

在同一块实验板上，只要 `P07_01` 的实测选择性高于 `P07_03`，哪怕绝对倍数缩水，也说明打分在最优靶点上抓住了信号；如果选择性倒挂或毫无活性，这 72 个结构作为筛选范例的说服力就会失去支撑。

在有人合成这两枚分子并交出酶活板数据前，这 72 个分子既不是“攻克癌症的免费解药”，也不是“空气角色扮演”，而是一份坐标扎实、等待湿实验宣判的计算草稿。

## 参考资料

- [Antony Shuravin X 主帖](https://x.com/RealAntonShur/status/2138623466832015476)
- [GitHub 仓库：anton-shuravin/anticancer-molecules-72](https://github.com/anton-shuravin/anticancer-molecules-72)
- [CERN Zenodo 预印本存档（DOI: 10.5281/zenodo.25833927）](https://zenodo.org/records/25833927)
- [GitHub Issue #2（Zephirx 校准与动力学复核）](https://github.com/anton-shuravin/anticancer-molecules-72/issues/2)
- [GitHub Issue #1（JENSPAH 肿瘤临床术语与现有疗法核对）](https://github.com/anton-shuravin/anticancer-molecules-72/issues/1)
- [独立复核仓库：Zephirx/anticancer-molecules-72-review](https://github.com/Zephirx/anticancer-molecules-72-review)
- [PARP1/PARP2 最小可证伪实验设计：EXPERIMENT_PLAN.md](https://github.com/Zephirx/anticancer-molecules-72-review/blob/main/EXPERIMENT_PLAN.md)
- [Antony Shuravin 1 月 1 日回应长帖](https://x.com/RealAntonShur/status/2138998729315139666)
- [Robert Scoble 引用推文](https://x.com/Scobleizer/status/2138745842437898492)
- [@teortaxesTex 质疑推文](https://x.com/teortaxesTex/status/2138902521527841147)
- [Maziyar Panahi 引用声援推文](https://x.com/MaziyarPanahi/status/2139026709315772528)
