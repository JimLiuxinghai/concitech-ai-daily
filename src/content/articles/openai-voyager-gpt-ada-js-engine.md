---
title: '工程师只写 2,130 个词，OpenAI 约 70 个 AI 两天写出 37.5 万行代码'
description: >-
  OpenAI 启动面向少数公司和研究机构的 Voyager 计划，首批模型叫 GPT-Ada，名字取自数学家 Ada Lovelace。它参与搭建的
  jillclimb 引擎用两天通过 98% 的测试，首批演示还覆盖芯片、机器人和动画。
slug: openai-voyager-gpt-ada-js-engine
publishedAtCST: '2026-12-22T05:59:44+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - models
cover: /article-covers/openai-voyager-gpt-ada-js-engine.webp
draft: false
---


一名 OpenAI 工程师只写了 2,130 个英文词，约 70 个智能体用两天交出一套 JavaScript 引擎，代码和测试超过 37.5 万行。

这套引擎叫 jillclimb。OpenAI 说，它要解决的是自己工具链里的两个麻烦：让 JavaScript 在进程内安全执行，并在任意暂停点保存和恢复运行时状态。引擎已经在内部使用，正为生产环境做准备。

OpenAI 给模型配了“程序化工具调用”（Programmatic Tool Calling，也叫 Code Mode）：模型写一段 JavaScript 去调用工具。

这个功能 3 月上线，从 GPT-5.6 起成为默认方式。现有引擎不能随时保存和恢复程序，维护时只能让模型重写。

OpenAI 说，每执行一个程序，基础设施里通常还有约 100 个等待中的程序。安全也是压力：团队关闭 V8 的即时编译（JIT）后，前沿模型仍能找到有意义的漏洞。

工程师给出初始设计、选定测试，要求引擎只用安全 Rust，不带标准库和外部依赖。GPT-Ada 智能体拆开工作、写引擎、跑测试。

OpenAI 说，约 70 个 GPT-Ada 智能体同时在线的团队，用两天构建 jillclimb JavaScript 引擎，产出超过 37.5 万行非空代码和测试。

工程师用 88 条消息、2,130 个英文词，把引擎的一致性测试通过率推到 98% 以上。

网页上的交互图追踪了 99,162 个测试：57 分钟时通过 8%，2.5 小时到 41%，3 小时到 59%，9.5 小时到 97%，45.5 小时到 98%。

页面中的交互图备注写明，最终结果也包含其他几个模型的工作，早期分数为估计值。

让工程师意外的是智能体在软件变化时维持架构决策的能力。OpenAI 说，团队没有看到架构被侵蚀，也没看到脆弱的软件分层。

## 模型不直接开放，先给一小批伙伴

GPT-Ada 是 OpenAI Voyager 计划里的第一个模型。Voyager 先和一小批公司、研究机构合作，访问按具体问题和所需能力开放。

有些项目里，伙伴直接使用模型；有些项目里，OpenAI 研究员代伙伴用仍在开发的模型做实验。

GPT-Ada 可以在 Codex、OpenAI API 和伙伴平台里使用。OpenAI 说，许多能力会放进面向所有人的模型，但没有给出时间表。

Voyager 延续“迭代部署”的思路：研究往前推进一步，就把新模型和能力带给伙伴，再把合作里学到的东西用于更广泛发布的模型。

名字来自 19 世纪数学家 Ada Lovelace。OpenAI 写，她设想过一台做算术的机器有朝一日能作曲。

## 芯片、内核、动画和机器人，都是演示

**芯片设计。** OpenAI 把题目设成从零设计一个 64 位 RISC-V CPU 核心，要在固定面积限制下跑过参考核心。最高推理强度下，90% 的设计满足全部三项标准。

GPT-Ada 从零设计 64 位 RISC-V CPU 核心，在固定面积限制下测试，平均估计吞吐达到参考核心的 5.0 倍；GPT-6.3 Astra 是 2.1 倍，GPT-6.2 Astra 是 1.6 倍。

数据来自 OpenAI 自己的评估与仿真，并非流片实测。GDPx 芯片设计测试里，GPT-Ada 得 37.1，Claude Fable 5.2 得 15.6；OpenAI 注明两边用了不同推理模式。

**内核优化。** 一队 GPT-Ada 智能体把 GPT-6.3 Astra 在 Codex 里的吞吐量提高 30% 以上，延迟大致不变。OpenAI 把这套流程用到 Moonshot AI 的 Kimi K3.1-Pro，跑在 NVIDIA GB300 NVL72 和 AMD Instinct MI355X 上。

它引用 SemiAnalysis 验证的数据说，同样的流量，1 亿美元的硬件账单可以压到 2800 万美元，具体取决于目标生成速度。

**动画和游戏。** 一个候选模型用 Blender 从文字描述做出雨林公路上的拉力赛车场景。为了做对镜头抖动，它写了一个物理仿真，每秒检查每个轮胎下方的路面 480 次。

12 条音轨全部由代码生成；雨刷扫开的雨滴，和打在挡风玻璃上的雨声，来自同一批水滴。

![雨林公路上的拉力赛车驾驶舱渲染图](/article-images/openai-voyager-gpt-ada-js-engine/fig-1.webp)

*看挡风玻璃上的雨滴和雨刷：OpenAI 说，这个场景的雨滴和雨声来自同一批水滴，12 条音轨都由代码生成。图源：OpenAI*

OpenAI 还和 CRITTERZ 团队把 CRITTERZ Island 做成 Unreal Engine 里的可玩游戏。除了音乐，演示里的角色、动画、环境和游戏机制都由模型生成。

**机器人。** 内部测试用同一组 50 个任务，从用钥匙开挂锁到在移动传送带上分拣方块。GPT-Ada 在真实机器人和 3D 物理仿真里都超过 OpenAI 早先的模型。

一次测试里，机器人打开 3D 打印机，取出刚打印的花瓶，再关门。它发现花瓶歪了，抬起空闲的手，用腕上的摄像头从侧面看，再扶正花瓶。

![双臂机器人把绿色花瓶从 3D 打印机里取出](/article-images/openai-voyager-gpt-ada-js-engine/fig-2.webp)

*看机器人抬起的空闲手臂：OpenAI 说，机器人用腕上的摄像头从侧面发现花瓶歪了，再把花瓶扶正。图源：OpenAI*

另一段视频里，机器人练柴可夫斯基的《糖梅仙子之舞》。模型在两次尝试之间，先在仿真里试不同的手部动作。

OpenAI 说，有一段乐句，机器人从 59 个音漏掉 12 个，到 59 个音全弹对，用了不到 20 分钟。视频把约 73 分钟、4 次会话压成 58 秒，时间里还包括连接中断。

**实体工程。** 在 Mazda CX-5 的空气动力学设计上，候选模型把模拟风阻降低了 9.3%。这是模拟结果，不是实车道路测试。

Diode 的 PCB Gym 基准上，GPT-Ada 拿下最高分，超过对手前沿模型的两倍。另一个演示里，GPT-Ada 从零设计一台笔记本，把主板、电池、散热系统和外壳放进同一套 3D 设计。

![笔记本电脑爆炸视图，彩色气流线穿过主板和风扇](/article-images/openai-voyager-gpt-ada-js-engine/fig-3.webp)

*看主板、风扇和穿过机身的彩色气流线：OpenAI 说，GPT-Ada 从零把主板、电池、散热系统和外壳放进同一套 3D 设计。图源：OpenAI*

**预测。** 在 ForecastBench 的 824 个问题上，候选模型把预测误差比预测市场和预测社区的共识降低了 14.5%。

这些问题来自 9 轮 ForecastBench，都在 5 个模型的知识截止之后；回测时，网页搜索被限制在预测截止日前存档的页面。

## 安全门槛和未公开的部分

OpenAI 说，GPT-Ada 过了完整的安全、安保和对齐测试，也接受第三方评估。在 Preparedness Framework 下，它和 GPT-6.3 Astra 一样，达到网络安全能力的“关键”阈值。

同一套框架里，GPT-Ada 在生物、化学和 AI 自我改进能力上达到“高”阈值。Voyager 会按具体用例授予访问权限，边合作边评估风险和改防护。

这篇文章里的数字都来自 OpenAI 的发布页和合作方引语。jillclimb 是 OpenAI 内部项目，外部团队还没独立复验它的测试通过率或工程表现。

芯片吞吐、风阻和预测误差也还是评估或仿真结果。OpenAI 说，更多能力会进入广泛发布的模型，但没有给出时间表。

Ada Lovelace 设想的机器作曲，在 GPT-Ada 的演示里变成了 12 条代码生成的音轨；另一头，2,130 个词的输入换来 37.5 万行引擎代码。

jillclimb 已经进入 OpenAI 内部，下一步是生产环境；访问范围暂时只开放给 Voyager 的一小批伙伴。

## 参考资料

- [OpenAI 在 X 的发布帖](https://x.com/OpenAI/status/2135014448427565210)
- [OpenAI：Introducing OpenAI Voyager](https://openai.com/index/voyager/)
- [OpenAI：GPT-Ada System Card](https://deploymentsafety.openai.com/gpt-ada)
- [GitHub：openai/jillclimb](https://github.com/openai/jillclimb)
