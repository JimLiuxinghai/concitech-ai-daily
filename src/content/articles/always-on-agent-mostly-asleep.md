---
title: Anthropic 官方指南：全天候 Agent 大部分时间在睡觉，靠 5 个组件按事件醒来
description: >-
  Anthropic 的 William Hu 11 月 13 日发文拆解常驻智能体的 5
  个基础组件：事件收件箱、定时器、记忆、权限和发件箱。等待人工批准的工具调用会结束本轮运行，答复回到收件箱后再接上。
slug: always-on-agent-mostly-asleep
publishedAtCST: '2026-12-21T19:26:23+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/always-on-agent-mostly-asleep.webp
draft: false
---


所谓“24 小时在线”的 AI 助手，大部分时间在睡觉。它只在有事时醒来，跑一段短任务，存好状态，再睡回去。

不用人发消息，它怎么知道何时醒来、记得什么、什么不许做？答案在模型外面。Anthropic 把常驻 Agent 拆成五个组件：它在事件进收件箱时醒来跑一次短任务，存好状态，然后睡回去。

原文《Building always-on agents》由 Anthropic 平台的 William Hu 在 11 月 13 日发布，阅读时长标注 14 分钟。文章讲模型外面这层架构，不是新模型。[原文](https://claude.com/resources/articles/building-always-on-agents)

Hu 先解释这波常驻 Agent 为什么可行：模型判断力变强，知道何时该主动过问；智能变便宜，长程任务受益最多。

数字来自 Anthropic 的一项长程编程基准测试：Opus 5.5 每个已解决任务的成本比 Opus 5 低 78%，典型负载上的差距是 40%。原文没有列出基准名称、测试设置和样本，这两个百分比只能当量级参考。

![五个组件的循环：事件收件箱叫醒工作进程，一次短运行读写记忆并穿过权限边界，结果写入发件箱，随后回到休眠](/article-images/always-on-agent-mostly-asleep/fig-1.webp)

*图看中间那排方块：一次运行前后都是长段休眠；下方五格是让循环转起来的五个组件。图为编辑根据原文绘制，图源：William Hu / Anthropic《Building always-on agents》。*

## 一次醒来算一轮，聊天记录跨好多轮

Hu 把一次工作叫运行（run）：接到事件、做完任务、写下发生了什么，然后回到休眠。运行发生在会话（session）里，会话保存消息与工具调用记录。一句话接续旧事，就恢复旧会话；一件新事，就开新会话。

常驻 Agent 的“常驻”描述的是体验，不是机器上的状态。它按循环工作：短运行，长休眠，再短运行。

官方示意图把两次运行之间的间隔标成 no tokens spent：长段休眠不花 token。正文没有给出具体 token 数。

## 谁叫醒它，怎么不把活干重

触发来源不只有用户消息。Webhook、定时任务、后台作业都能叫醒 Agent。Hu 的做法是让所有来源先写进事件收件箱：一张持久表，通常就是数据库表；一个 HTTP 入口负责写入；一个后台工作进程负责取件。

入口收到事件先落表，再叫醒工作进程。工作进程读完待处理事件，启动运行，结束后把事件标为完成。

同一收件箱同一时间只留一个活跃工作进程，目的是不让两次运行重复干活或互相覆盖。原文没有给出并发冲突的实测数据，这是 Hu 写下的最佳实践。

直接让每个来源调 Agent 会出两种事故：两件事同时到，两个运行抢同一份活；进程崩在中间，事件丢失。收件箱还能按来源的唯一标识去重、把连续几条消息合进同一次运行，崩溃后由接手的工作进程重试。

## 定下下次什么时候见，也让它自己约

定时器分两类。后续提醒（follow-up）是 Agent 给自己设的期限，比如过一阵回来看看有没有回复。日程（schedule）是按固定节奏重复的任务，比如每天发一份简报。

定时器住在自己的持久表里，和收件箱分开。收件箱只放马上能处理的事件。

调度服务扫描到期定时器，把周期任务的下次到期时间推到下一次，把一次性提醒标记完成，再把事件写进收件箱并叫醒工作进程。

## 它记得什么，什么东西不该记

记忆有自己的存储，通常是一个文件目录，落在数据库或对象存储上，活得比某一个工作进程久。Hu 的经验法则是：只存查不到的信息。工单系统里已有的内容，留一个指针。

原文列了四类：用户指令，每次运行开始都加载；用户笔记，记下角色、偏好与纠正；已发消息，防止把话说两遍；任务进度，记下做了什么、还差什么。笔记和进度可以只加载索引，需要细节再取对应文件。

一次运行开始前，系统提示、工具定义和记忆文件先装进上下文窗口。Hu 建议保持精简，并用提示缓存压成本。会话太长时可以压缩旧消息或开新会话，两种做法都会丢细节，要留下的东西得先写进记忆。

Anthropic 还给记忆配了一个叫 dreaming 的机制，回顾过去的会话、整理旧条目，目前是研究预览版。原文另有专文讲 agent memory，这里不展开。

## 最危险的一步：让它自己动手

权限是常驻 Agent 风险最高的地方。运行拿着用户的访问权限，又按设计无人盯着。每次工具调用，系统要决定三件事：自己执行、拦下，还是等人批准。

凭证不交给 Agent。Hu 推荐的做法是让代理（proxy）待在运行环境外面，给外发请求补上真实凭据。Agent 发出的请求不带秘密，代理转发前注入。

自动模式用分类器审查风险较高的动作，拦下它认为危险的那一步，让模型另找更安全的做法。最重要的决定仍要人来审。

遇到需要澄清或批准的动作，系统可以挂起这次调用。延迟工具调用会保存会话并结束本轮运行，用户的答复作为事件进入收件箱，再启动新的运行接上原会话。等待期间，工作进程能去处理别的事件。

## 干完活，先别急着说话

发件箱存的是做完的活，等人来取。聊天机器人边想边把过程流给用户看；常驻 Agent 在后台干活，用户收到的是结果和少量细节，不是每一步。

一次运行有三种收尾：往发件箱发一条消息；判断没有要说的；发起延迟工具调用，等人批准或补充。多数产品用一个发送工具就够。想让 Agent 控制消息节奏、在出错后重试，再上一张发件箱表和调度器。

发得太多会吵，发得太少会漏事。Hu 建议用评测找平衡，顺序是先安静，再一点点赢得用户的注意力。

## 参考资料

- [Building always-on agents — William Hu, Anthropic](https://claude.com/resources/articles/building-always-on-agents)
- [Claude Code auto memory](https://code.claude.com/docs/en/memory)
- [Components of agent memory — Anthropic](https://www.anthropic.com/research/components-of-agent-memory)
- [Claude Managed Agents](https://www.anthropic.com/research/managed-agents)
- [Claude Managed Agents 权限策略](https://platform.claude.com/docs/en/managed-agents/permission-policies)
