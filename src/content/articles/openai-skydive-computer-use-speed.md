---
title: OpenAI 上线 Skydive：同一模型 OSWorld 任务 11 分钟变 2 分钟，屏幕改用实时视频流
description: >-
  OpenAI 推出 ChatGPT macOS 桌面版电脑操作界面 Skydive。同一模型 GPT-6.1 Terra 的 OSWorld 2.1
  单任务平均耗时从约 11 分钟降到约 2 分钟，响应速度提升 17 倍，成功率与旧版相近。
slug: openai-skydive-computer-use-speed
publishedAtCST: '2026-12-16T08:15:08+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/openai-skydive-computer-use-speed.webp
draft: false
---


12 月 14 日，OpenAI 发布 Skydive，为 ChatGPT macOS 桌面应用增加电脑操作界面。用户说话或打字，Skydive 接管屏幕点击、输入与导航，屏幕浮层显示动作与标注。OpenAI 发布页给出 OSWorld 2.1 基准对比：旧版 ChatGPT 电脑操作使用 GPT-6.1 Terra，单任务平均耗时约 11 分钟；Skydive 同用该模型，单任务耗时约 2 分钟。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

Skydive 的速度提升来自实时视频流与音频流，OSWorld 2.1 任务耗时从约 11 分钟降到约 2 分钟，比较基准为同一模型 GPT-6.1 Terra。OpenAI 写明旧版电脑操作每一步请求截图，Skydive 改为连续传输整个桌面的实时视频流，模型看到动作执行期间的屏幕变化。电脑操作从「截图轮询」转向「连续观察」。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

## 11 分钟与 2 分钟的口径

OSWorld 2.1 为桌面软件任务基准，评分包含任务耗时与完成情况。OpenAI 在同一模型 GPT-6.1 Terra 的现有 ChatGPT 电脑操作功能与 Skydive 之间比较。OSWorld 2.1 单任务平均耗时从约 11 分钟降到约 2 分钟。OpenAI 未公布具体成功率数值，描述为与旧版相近；耗时为 OpenAI 自报的基准结果。[OpenAI 发布页](https://openai.com/index/meet-skydive/) · [OSWorld 2.1](https://osworld-v2.xlang.ai/)

OpenAI 引用的人类中位耗时为每项任务 1.6 小时。单步响应另有一组数字：模型看到屏幕新信息到发出点击的时间，Skydive Default 档相对旧版提升 17 倍，Fastest 档提升 26 倍。17 倍对应单步反应，5 倍对应整项任务完成，两组数字口径不同。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

一位 X 用户 12 月 15 日发帖引用这组数据：同一模型的任务成功率基本没变，耗时从 11 分钟缩短到 2 分钟，人类中位耗时 1.6 小时。三组数字与 OpenAI 发布页一致。「成功率基本没变」对应 OpenAI 的「与旧版相近」说法，具体百分点未披露。

![OSWorld 2.1 单任务平均耗时对比：人类中位 1.6 小时，旧版 ChatGPT 电脑操作约 11 分钟，Skydive 约 2 分钟](/article-images/openai-skydive-computer-use-speed/osworld-time.webp)

图据 OpenAI《Meet Skydive》绘制。人类耗时取自 OpenAI 引用的中位数，旧版与 Skydive 使用同一模型 GPT-6.1 Terra。[数据来源](https://openai.com/index/meet-skydive/)

## 截图轮询换成连续视频

旧版电脑操作的循环为：模型请求截图，收到截图，决定动作，再请求新截图确认结果。Skydive 改为持续发送整个桌面的实时视频流，动作执行期间模型继续看屏幕；用户语音作为音频 token 流直接进入模型。OpenAI 重建推理栈，音频与图像送入模型的速度成为优化目标，连接模型与电脑的软件同时重写。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

OpenAI 说明，连续视频流让模型获得时间流逝的感知，为实时音视频协作提供基础。用户同一会话内切换打字与语音；Skydive 执行第一步的时机提前到第一句需求描述期间。屏幕浮层支持文字、绘图与标注，例如修图软件里圈出应点击的位置。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

![旧版电脑操作在截图、模型动作、新截图之间循环；Skydive 连续传输整个桌面的实时视频与音频流](/article-images/openai-skydive-computer-use-speed/mechanism.webp)

图据 OpenAI《Meet Skydive》文字说明绘制。[原文](https://openai.com/index/meet-skydive/)

## 速度之外的限制

OpenAI 列出两项限制：Skydive 需要等待应用与网页响应，页面加载慢或应用渲染预览耗时会拖慢操作；部分应用对用户操作速度设有上限。速度提升没有带来准确率提升，OpenAI 对成功率的描述为与旧版相近。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

安全系统随速度重做。OpenAI 称，保障系统实时检查 Skydive 的下一步回复或动作，发现风险时拦截回复或终止动作。Skydive 应用使用期间的屏幕图像、视频与麦克风音频不入库；安全核查触发时，保留范围包括提示词或语音转写、屏幕文字摘要与动作记录。GPT-6.1 Terra 系统卡设有 Skydive 附录，记录对齐、可监控性与保障措施。[OpenAI 系统卡 Skydive 附录](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)

控制权方面，Skydive 优先处理用户输入，用户移动鼠标完成接管；发送消息、永久删除文件等动作执行前，Skydive 请求确认并暂停数秒。用户点击屏幕停止按钮、连按两次 Esc 键或使用同一快捷键，退出会话。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

## AGI 与速度的说法

发帖者给出自己的 AGI 定义：AI 完整接管人类电脑工作，构成 AGI 的标志。发帖者写道，过去一年 Computer Use 能力不错，看着 AI 操作电脑，有过抢回鼠标自己干的冲动；Skydive 的速度改变这一点，用户尚未描述完需求，它开始执行。发帖者提问，多数人每天坐在办公桌前 8 小时，多少任务需要这种级别的操作速度。发帖者判断，通向 AGI 的剩余一步在于速度。

这组判断属于发帖者观点，OpenAI 发布页没有给出 AGI 结论。OpenAI 数据支持的结论限于速度：单步响应 17 倍，OSWorld 2.1 任务耗时约 5 倍差距，成功率描述为与旧版相近。完整接管电脑工作取决于任务成功率、异常处理、权限边界与审计记录，这些指标需要独立评测。

同一成功率下，任务周期缩短，单位时间完成任务数与错误数随吞吐变化。OpenAI 未给出单位时间任务总数，错误数量随吞吐变化的结论需要独立测试。需要连续点击、快速试错的桌面任务，速度缩短单任务周期；需要准确判断的任务，速度改变作用于等待时间。

## 可用范围与额度

OpenAI 推出 ChatGPT macOS 桌面版 Skydive：Pro 用户覆盖欧洲经济区、英国与瑞士以外地区，Business Premium 用户覆盖全球。OpenAI 计划把 Skydive 带到上述地区 Pro 用户与 Windows 版本。Default 档面向获得 Skydive 访问权的用户；Pro 500 用户增加 Fastest 档，消耗额度高于 Default 档。[OpenAI 发布页](https://openai.com/index/meet-skydive/)

Skydive 扣减现有 ChatGPT 与 Codex 用量额度，各档位每周上限：

- Pro 100：5 小时
- Pro 200：10 小时
- Pro 500（Default）：25 小时
- Pro 500（Fastest）：2.7 小时
- Business Premium：5 小时

启动入口为 ChatGPT 桌面版左下角新图标，点击图标、macOS Dock 图标或快捷键开启会话。用户可以调整 Skydive 鼠标速度，放慢观察光标移动与点击，或加快鼠标移动。[OpenAI 发布页](https://openai.com/index/meet-skydive/) · [Help Center](https://help.openai.com/articles/20001745)

## 判断

Skydive 把电脑操作产品的竞争指标从「能否完成任务」推向「完成任务需要多久」。OSWorld 2.1 的 11 分钟与 2 分钟提供可核对的对比口径，成功率相近让速度成为主变量。桌面自动化产品的任务预算纳入延迟，截图循环与实时流两条架构路线分出成本差距。评估电脑操作能力需要分开核对速度、成功率、权限控制与异常恢复四项指标。

## 参考资料

- [OpenAI：Meet Skydive](https://openai.com/index/meet-skydive/)
- [OpenAI Deployment Safety Hub：GPT-6.1 Terra 系统卡 Skydive 附录](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)
- [OSWorld 2.1](https://osworld-v2.xlang.ai/)
- [OpenAI Help Center：Skydive](https://help.openai.com/articles/20001745)
