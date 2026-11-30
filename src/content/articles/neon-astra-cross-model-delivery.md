---
title: Gemini Neon 调度 GPT-6.2 Astra！子线程 10.72，交卷 13.20
description: >-
  Zane Chee 的双模型分工把任务协调交给 Neon，把可量化的优化交给 Astra。另一份实测的最佳子线程达到 10.72，正式评分文件保留
  13.20 的基线。文章附跨模型交付提示词。
slug: neon-astra-cross-model-delivery
publishedAtCST: '2026-11-30T08:45:33+08:00'
language: zh
author: JimLiu
categories:
  - devtools
  - models
cover: /article-covers/neon-astra-cross-model-delivery.webp
draft: false
---

一场路线优化测试出现了两份成绩。Astra 子线程把平均路线长度降到了 **10.72**。评测读取的 `solve.py` 给出了 **13.20**。这项任务的目标是缩短路线，数值越低越好。候选解留在子线程的工作副本里，交卷文件保留了原版。

这个案例来自 JP Caparas 对 Zane Chee 方法的公开测试。Zane 的用法是，Gemini 4 Neon 负责与人沟通，GPT-6.2 Astra 负责可量化的任务。这个分工减少了阅读多条线程的负担。交卷成绩提出了另一个问题。**谁负责把最好的候选变成验收对象？** [Zane Chee 原文](https://x.com/injaneity/status/2126915383877865667) · [Caparas 的实测](https://news.sulat.com/2026/11/29/neon-steering-astra/)

## 人与 Neon 确定评测，Astra 负责试方案

Zane 的分工依托 T3 Code。主线程负责定义目标、检查评价标准和汇报进度。Astra 子线程拿到明确的任务与评测条件，试验方案分属不同线程。人工调整要求的入口是 Neon 主线程。

Zane 的参赛回顾提到一场 48 小时的编程挑战。他的投入时间是 7 小时，自述排名是 500 多支队伍中的第 20 名。原文截图的赛道名称与 Builders Buildathon 官网一致。官网按赛道列成绩，原文的第 20 名缺少对应时点和赛道的独立核验。这个名次属于作者的参赛回顾。 [赛事官网](https://www.joinbuilders.org/buildathon) · [公开排行榜](https://www.joinbuilders.org/buildathon/leaderboard)

T3 Code 的跨供应商委派支持指定子线程的模型和独立的 Git 工作副本。Google 自家 Antigravity 的发布演示采用 Neon 规划、Hydrogen 执行。Zane 的案例采用 T3 Code 的协调方式，执行模型是 OpenAI 的 Astra。 [T3 Code 子线程文档](https://github.com/pingdotgg/t3code/blob/main/docs/user/subagents.md) · [Google 的 Neon 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) · [OpenAI 的 Astra 公告](https://openai.com/index/introducing-gpt-6-2-astra-sol/)

![跨供应商分工与交付流程](/article-images/neon-astra-cross-model-delivery/01-cross-provider-roles.webp)

## 进度报告有好结果，评分文件没有

Caparas 的测试平台是 OpenCode，题目是给定一组点，缩短经过所有点的路线。单模型的试验时间是 12 分钟，组队的试验时间是 20 分钟。Astra 单模型组与 Neon 单模型组的公开样本均值是 10.72。两次组队试验的最佳子线程结果是 10.72，精度为两位小数。评测的输入是顶层的 `solve.py`。两次组队试验的顶层文件维持 13.20 的基线。

这个测试对单模型和组队配置安排了不同的时间，样本是一道题。失败发生在交付环节。协调者收到改进成果，安排了新一轮试验。**20 分钟的截止时刻，评分文件保留原版，改进成果留在工作副本。** [测试设计与成绩](https://news.sulat.com/2026/11/29/neon-steering-astra/)

![最佳子线程文件为 10.72，实际评分文件为 13.20](/article-images/neon-astra-cross-model-delivery/02-scored-artifact.webp)

软件开发中的类似问题是，进度报告有基准结果，CI 验收的提交缺少对应的改动。任务单需要记录评测对象、交付人、交付位置和复测时刻。探路的子线程和可交付版本各有一套状态。

## 给主线程一段交付指令

假设任务是缩短自己项目的文档索引构建时间。固定输入目录、运行环境与评测命令，验收条件包括输出一致性。一个工作线程尝试减少重复读取。另一个线程承担有预算上限的探索任务，测试不同的索引组织。Zane 将这类线程叫作 Moonshot，意思是尝试常规路线之外的方案。它的候选结果需要同一项评测的验证。下面是一份改写后的任务单。

```text
你是 Neon 主线程。先记录基线提交、构建耗时和输出校验结果。
目标是缩短文档索引构建时间。评测脚本、输入数据和索引格式保持原样。

委派两个 GPT-6.2 Astra 子线程，使用独立工作副本。
A 测试减少重复文件读取。B 探索其他实现，每轮给出一种假设。
子线程报告提交哈希、评测命令、耗时和输出校验结果。

每 10 分钟汇报已验收候选、交付路径和剩余时间。
最后 5 分钟停止派发新任务，把最佳候选放入指定交付目录。
在交付目录复测。最终报告标明实际评分文件及其提交哈希。
```

任务单中的 10 分钟和 5 分钟是示例。实际项目的预算和截止时间决定汇报频率与交付时段。对照试验的对象是单模型与多模型的交付成本。单模型和多模型使用相同的测试集、墙钟时间与预算，试验记录包含交付版本的分数、花费与人工干预次数。

组队方案的判断依据是交卷版本。**主线程的最后一条消息包含验收对象的路径、提交编号和复测结果。**
