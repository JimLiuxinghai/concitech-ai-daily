---
title: 亚马逊放出 1.1 万亿参数 Ergo！Turbo 输出最高 2200 tokens/秒
description: >-
  Amazon Ergo 开放权重，Bedrock 全球标准推理每百万输入和输出 token 分别收费 1 美元和 3 美元。双芯片 Turbo
  处于限量预览。
slug: amazon-ergo-trainium3sr-open-weights
publishedAtCST: '2026-12-02T09:32:22+08:00'
language: zh
author: JimLiu
categories:
  - models
  - products
cover: /article-covers/amazon-ergo-trainium3sr-open-weights.webp
draft: false
---

亚马逊把一款 **1.1 万亿参数**的模型放上了 Hugging Face。它叫 Amazon Ergo，主攻软件工程和 Agent 工作流。亚马逊给出了两档速度。Bedrock 标准版的输出速度超过 **400 tokens/秒**，采用新芯片组合的 Turbo 最高达到 **2200 tokens/秒**。

两档的服务状态和价格各有口径。标准版已经上线 Bedrock，全球跨区域标准推理的报价是每百万输入 token **1 美元**、每百万输出 token **3 美元**。Turbo 处于限量预览，价格待公布。 [Amazon 发布原文](https://www.aboutamazon.com/amazon-ergo) · [AWS 定价](https://aws.amazon.com/products/ergo/pricing/)

## 1.1 万亿参数的模型，为什么只激活 550 亿？

Ergo 采用混合专家架构，也就是 MoE。模型的总参数量为 **1.1 万亿**，每个 token 的计算激活约 **550 亿**参数。路由器负责把当前 token 分派给一组专家。每一层的结构包括 256 个可路由专家和 1 个共享专家，单个 token 会选中 8 个可路由专家。模型卡列出的上下文窗口为 100 万 tokens，最大输出为 128K tokens。 [Hugging Face 官方模型卡](https://huggingface.co/Amazon-FMR/Ergo)

550 亿说的是单个 token 的计算规模。自建服务的资源预算还要给全部专家权重、缓存和并发请求留空间。Hugging Face 提供多种精度的权重。Amazon 自有许可允许使用、微调、再分发和商用，并要求遵守可接受使用政策。团队可以选自托管，也可以调用 Bedrock 的托管接口。 [官方权重](https://huggingface.co/Amazon-FMR/Ergo) · [权重许可](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html)

![Ergo 标准版与 Turbo 的速度、服务状态和定价](/article-images/amazon-ergo-trainium3sr-open-weights/01-speed-tiers.webp)

## 2200 tokens/秒，靠的是芯片分工

一次模型推理有两个阶段。**预填充（prefill）**处理提示词、代码和工具返回结果，建立后续生成需要的缓存。**解码（decode）**逐个生成新 token。长提示词的计算和持续输出的内存访问，对硬件的要求不同。

Trainium3SR 的方案给两个阶段安排了不同的硬件。Trainium3 承担预填充，专用的 SRAM 芯片承担解码。高速互联和软件栈负责衔接两段工作。AWS 报告的 2200 是解码阶段的峰值输出速度。Agent 完成整项任务的用时还包括读代码、运行工具、等待测试和处理失败重试。 [AWS 的 Trainium3SR 技术说明](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip)

![Trainium3 负责预填充，SRAM 芯片负责解码](/article-images/amazon-ergo-trainium3sr-open-weights/02-prefill-decode.webp)

## 74.2% 和 1.41 美元，各自说明什么？

亚马逊公布的 DeepSWE 评测里，Ergo 的单次通过率为 **74.2%**，Kimi K3.1 Pro 为 **77.9%**。FrontierSWE v2 的对照表给了另一种排序。Ergo 得 **31.5**，位居亚马逊表中的开放权重模型首位，闭源参考项里有模型得分更高。两个基准的任务和评分不同，排名体现的是各自场景里的表现。 [Amazon 评测对照表](https://www.aboutamazon.com/amazon-ergo)

亚马逊还给出了一组内部软件工程任务的平均数据。Ergo 每题 **14.3 分钟、1.41 美元**，同一张表里的 Kimi K3.1 Pro 是 **21.7 分钟、1.58 美元**。这组数字来自亚马逊的 FMR-Bench AI SWE。该项测试的单次通过率分别是 **65.4%** 和 **58.6%**。单次任务均价和通过率是两笔账。工程团队的实际交付成本还包含重试、测试和人工审查。 [Amazon 的耗时与成本测试](https://www.aboutamazon.com/amazon-ergo)

## AWS 想卖的是跑得起的编程 Agent

开放权重让工程团队有迁移和定制的选择。AWS 自家的芯片、推理服务和开发工具给了它另一项筹码。模型有了可用的分数，客户会继续问三个问题。一项任务多久跑完？失败重试要花多少钱？最后能合并多少改动？

Ergo 把这场竞争带到了任务账单上。每秒 2200 个 token 是硬件能力的展示。每个通过验收的改动花了多少时间和钱，才是工程团队最后要付的账单。

## 资料来源

- [Amazon 官方 X 长文](https://x.com/amazon/status/2127827093786407362)
- [Amazon Ergo 发布说明与评测](https://www.aboutamazon.com/amazon-ergo)
- [AWS 定价](https://aws.amazon.com/products/ergo/pricing/)
- [Hugging Face 模型卡与权重](https://huggingface.co/Amazon-FMR/Ergo)
