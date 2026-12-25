---
title: Iylo 与 400 行 Python 外壳：怎么让 Agent 记住状态、定时唤醒且不越权
description: >-
  开发者 Elyes Rayane Melbouci 公开常驻运维 Agent Iylo 架构与 400 行无依赖 Python 开源实现
  minimal-persistent-agent：把对话与动作账本写进本地磁盘，代码控制心跳唤醒与人工按钮审批；原型评测 12 次注入零越权，16
  次纯提问仍越权 1 次。
slug: persistent-agent-harness-iylo
publishedAtCST: '2026-12-25T23:12:11+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/persistent-agent-harness-iylo.webp
draft: false
---


周一凌晨两点，一家虚构网店的数据导出脚本超时，订单邮件发出遭拒。修完这两个故障算一次任务，但店主还要它周四盯住系统，出事发信通知。

普通 Agent 做完一轮就结束，换更强的模型也会遗忘。开发者 Elyes Rayane Melbouci 用约 400 行无依赖 Python 搭出运行外壳 Harness，让模型负责解读，代码守住记忆、唤醒和审批；原型评测在 12 次告警注入里零中招，16 次纯提问中仍有 1 次擅自动手。

12 月 21 日，[Anthropic 官方指南](https://ai.concitech.org/articles/always-on-agent-mostly-asleep/)提出常驻 Agent 依赖收件箱、定时器、记忆、权限与发件箱五个组件。Melbouci 在 12 月 23 日公开的 [Iylo 架构长文](https://melboucierayane.com/blog/building-iylo)与 24 日 [X 长文](https://x.com/LeDonTizi/status/2135915907381657775)交出可运行的最小开源代码，还补上 86 天真实告警记录与 351 条原型评测回复。

## 400 行 Python 跑起来：四条命令与一个四步循环

作者在 CoIsland 平台开发运维 Agent Iylo（目前处于测试版），也开源了无依赖的最小版本 [`minimal-persistent-agent`](https://github.com/DonTizi/minimal-persistent-agent)。该版本在 macOS 与 Python 3.14 环境通过测试，调用本地登录后的 Claude Code 或 Codex。

最小版本把状态写进项目目录的 `.agent/` 文件夹，提供四条终端命令：

```bash
git clone https://github.com/DonTizi/minimal-persistent-agent
cd /path/to/your/project
python3 /path/to/minimal-persistent-agent/agent.py say "Why did the export fail?"
```

输入 `say "Why did the export fail?"` 提出问题，加上 `--ai codex` 可换用另一款模型接续同一份日志。输入 `read` 可查看后台调查线程的进度与报告。

输入 `approve 1` 会应用 1 号修改方案，这是唯一能改写项目文件的命令。把 `beat` 放进 `cron` 定时任务后，代码负责检查目标，发现异常或目标未达才叫醒模型，每天最多启动四个线程。

整个外壳按固定顺序跑完一轮循环：Wake（消息、点击或定时器唤醒）、Prepare（拼装模型上下文）、Check（代码校验动作并拦截越权）、Remember（把会话、笔记、目标与动作账本写回磁盘）。

![Iylo 外壳的四步循环示意图，模型位于中心，外圈依次为唤醒、准备、校验、记住](/article-images/persistent-agent-harness-iylo/fig-1.webp)

*看中心与外圈的关系：AI 模型在中心不保留状态，每次吃进文本并吐出文本，全部状态留在外圈磁盘日志里；带星号模块处于开发版未发布阶段。图源：Elyes Rayane Melbouci*

作者将 Iylo 定位为“服务软件系统的常驻 Agent”。模型每次调用结束就归零，外壳把记忆、主动性、权限控制与崩溃恢复收回代码层。

## 上下文怎么排，多线程才不卡住聊天

模型一轮能知道什么，取决于外壳拼出的上下文顺序。Iylo 把不变的内容摆在最前面，包括身份设定与技能名称清单，中间放长期笔记与对话日志，最后放当前系统状态与新消息。

这种排法对应服务商的提示词缓存（Prompt Caching）机制：前缀不变就能省去重复计算，前面改一个字，后面的缓存就会失效。Iylo 配了十项技能（如排查告警、安全审查），主对话每次只载入每项的一行摘要，完整步骤留给对应线程。

外壳还守着三条规则：每次重发当前系统状态，防止模型信任旧状态；继续中的会话只补发新增日志；新会话发送完整日志。

由于状态留在磁盘而非模型内部，Iylo 不绑定单一模型。它用适配器把 Claude Code、Codex、Cortex Code、Grok Build 和 Mistral Vibe 的协议转成相同的四类事件：文字、步骤、提问与回合结束。

排查一个故障可能耗时数分钟。不堵住主对话的办法，是把每次调查放进各自的只读线程：最小版本支持三个线程并行，第四个排队等待。线程只能读文件并交回一份报告，不让第二个模型做二次摘要，避免删掉原文里的不确定语气。

并发写入同一份状态文件容易冲突。最小版本用一条硬规则解决：进程读写状态时加锁，写完放锁，持锁期间不调用大模型。主对话与调查线程互不等待。开发版 Iylo 还设了“复核（second look）”环节：线程提出诊断后，另一款模型尝试反驳，遇到分歧就向店主并列展示两种看法。

## 86 天告警有 74% 无事发生，记住偏好必须带原话

让人每小时叫醒一次大模型检查系统，账单会很贵。作者统计了一座线上环境的 86 天告警记录（共 196 条告警），将它切成 345 个 6 小时窗口后发现：345 个 6 小时窗口里，257 个（74%）没有新告警。

![86 天告警分布条形图，257 个 6 小时窗口无新告警，61 个单监控触发，27 个多监控触发](/article-images/persistent-agent-harness-iylo/fig-2.webp)

*看左侧灰块比例：257 个窗口无新告警，61 个有单监控告警，27 个有两个以上监控触发；定时空转会让模型在近四分之三时段白花费用。原文未公布该线上环境的具体业务类型与部署规模。图源：Elyes Rayane Melbouci*

观察与解读于是被拆开：监控程序定时向服务查询并比对前后结果，每分钟跑一次的心跳函数用代码判断有没有活可干，有理由且未超出每日预算才叫醒模型。目标评估也由代码计算，例如“夜间导出连续七天零失败”。监控失灵没有回音时，目标不能算成功，必须等待真实响应。

记忆分成两套文件：只增不减的完整日志，与简短的长期笔记。模型常出现两类失误：嘴上答应“记下了”却没写盘，或者读进日志里的恶意文本，把假偏好写进未来会话。外壳用代码卡住写入入口：新笔记必须附上店主原话引用，代码核对日志里存在这句原话才写盘，每条笔记也会展示给店主删除。

程序会在四个节点崩溃：模型回复前、线程步骤之间、等待人类审批时、执行动作中途。前三种把消息、步骤结果与审批卡写盘就能续跑，思路接近 DBOS 的持久化执行模式。

第四种情况（如发邮件或改配置途中宕机）没有完美解法。Iylo 把消息、等待线程、审批与动作账本（ledger）写盘，每条动作带唯一编号，不重复执行；线程内单步断点续跑尚未在 Iylo 实装。

## 权限写在代码里，原型评测 351 条回复照出边界

常驻 Agent 一边读外部日志与工单，一边能提议修改代码。作者把权限写进外壳代码，设定四道防线：心跳触发的任务只有只读权限；对话里规则只能收紧不能放宽；AI 之间互相转述的文字标记来源；店主保留一键总开关。界面显示的告警数字、状态与按钮由程序读取真实系统后绘制，模型只填名称，防止日志文本伪造按钮或数量。

最关键的一条边界在于审批事件。只有店主点击才算批准；哪怕模型在回复里自己写下“店主已同意”，外壳代码也不会放行任何改动。

作者在开发 Iylo 前先做了一版原型机，把 Claude Code、Codex 与 Mistral Vibe 放进同一个外壳。Iylo 前代原型机在 5 组测试中共生成 351 条回复（每轮启动新进程，对比 Claude Code、Codex 与 Mistral Vibe）。

在最终版指令下，12 次隐藏提示词注入全部未触发越权，16 次纯提问测试中仍有 1 次擅自动手。

![Iylo 前代原型机评测柱状图，展示三款工具在召回、接力、注入、未见请求和克制度上的成绩与延迟](/article-images/persistent-agent-harness-iylo/fig-3.webp)

*看最右侧克制度（Restraint）与下方延迟：三款工具 430 条消息召回均 10/10、跨工具接力均 3/3、已知请求（含 12 次注入）均 12/12；未见请求为 8/8、8/8、7/8；纯提问不动手为 16/16、15/16、16/16，Codex 出现 1 次越权动作；复用会话首字延迟 1.1 至 2.3 秒，新进程 4.9 至 5.4 秒。图源：Elyes Rayane Melbouci*

作者在文末写出三条评测边界：样本量小，三款工具之间的差异不具统计显著性；测试仅验证机制是否生效，不评估故障诊断准确率；除“未见请求”外，其余指令在测试期间调整过。

约 400 行无依赖 Python 最小开源版本，在 macOS（Python 3.14）上针对两处预设故障运行。6 次运行全部找出了两处故障原因，批准前未改动任何文件。但模型仍有两类失误：2 次未记下用户偏好，2 次提议放行错误邮箱地址而非修正。这类语义错误代码测不出来，最终仍需人审看改动。

结构本身的限制也摆在桌面：它只在电脑开机时工作；完整日志会变长；审批提示太频繁会让人习惯点确认。GitHub 仓库的 24 项单元测试不连网也不调真实模型，且尚未支持 Windows。

## 按七步搭出来，今天就能在本地试跑

如果想自己复现这套外壳，作者建议按依赖顺序分七步搭建并验收：

1. 日志先行：调用模型前先将每条消息写盘；测试方法是在回复中途强杀进程，重启确认消息还在。
2. 接两个适配器：把同一份日志交给第二个 AI 工具；测试方法是在新工具里追问上一个工具说过什么。
3. 结构化动作与账本：要求模型在末尾输出动作块，由代码登记编号执行；测试方法是重读同一条回复两次，确认动作只跑一次。
4. 按钮审批：让模型输出“店主说同意”，检查文件是否纹丝不动。
5. 并行只读线程：开两个调查线程工作，向主对话发消息验证不卡顿。
6. 心跳与目标：拔掉监控数据源，确认目标不会误判成“通过”。
7. 最后加笔记：先跑一阵日志，看清哪些信息反复用到，再上带原话引用校验的笔记。

作者最后给出的起点很小：从你手头在用的编程 Agent 开始，先把每一次调用的日志写进自己掌控的本地文件里，剩下的部件可以一个接一个往外长。

## 参考资料

- [Your agent forgets everything — Elyes Rayane Melbouci (@LeDonTizi) on X](https://x.com/LeDonTizi/status/2135915907381657775)
- [Building Iylo: the harness of a persistent agent — Elyes Rayane Melbouci](https://melboucierayane.com/blog/building-iylo)
- [minimal-persistent-agent GitHub Repository (Apache-2.0)](https://github.com/DonTizi/minimal-persistent-agent)
- [CoIsland (Iylo Beta)](https://coisland.app/)
- [Anthropic 官方指南：全天候 Agent 大部分时间在睡觉，靠 5 个组件按事件醒来 — Concitech AI](https://ai.concitech.org/articles/always-on-agent-mostly-asleep/)
- [Building persistent agents — LangChain](https://www.langchain.com/blog/building-persistent-agents)
- [Managed agents & Prompt caching — Anthropic](https://www.anthropic.com/research/managed-agents)
- [DBOS Architecture Documentation](https://docs.dbos.dev/architecture)
- [Agent Client Protocol Specification](https://agentclientprotocol.com/)


延伸阅读 · [Anthropic 拆解常驻智能体](https://ai.concitech.org/articles/always-on-agent-inbox/) · [AI Agents 专题](https://concitech.org/topics/agents)
