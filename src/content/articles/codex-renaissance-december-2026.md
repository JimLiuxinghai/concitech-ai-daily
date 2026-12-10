---
title: Codex 团队复盘「制造烂摊子也更快了」，同日合入终端、云端技能和手机遥控改动
description: Andrew Ambrosino 谈 Codex 团队的工作方式。四条官方合并记录交代了终端会话恢复、云端技能与连接器引用，以及手机遥控的通知调整。
slug: codex-renaissance-december-2026
publishedAtCST: '2026-12-10T22:04:07+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/codex-renaissance-december-2026.webp
draft: false
---


OpenAI Codex 团队成员 Andrew Ambrosino 的 12 月 10 日帖文回顾了这一年的产品开发。他说，团队的速度上去了，「制造烂摊子也更快了」。Curing 的转帖把这段话解读为一次大重构的预告，并列出 Codex 仓库的终端、云端和移动端改动。Ambrosino 的原帖谈的是团队的工作方式。「Codex 文艺复兴」出现在帖文末尾，原句带有「如果是真的」。[Ambrosino 原帖](https://x.com/ajambrosino/status/2130943335804404163) · [Curing 转帖](https://x.com/Curingieul/status/2130958576890097756)

会话状态是这批 Codex 改动的焦点，终端和云端的修复让用户能接着处理任务。终端保留子智能体输出和侧聊草稿，云端保留提示词引用，移动端调整一项状态通知。用户可用的功能范围取决于版本和发布渠道。[终端 PR](https://github.com/openai/codex/pull/66789) · [云端 PR](https://github.com/openai/codex/pull/66796) · [移动端 PR](https://github.com/openai/codex/pull/66782)

## Ambrosino 说了什么

Ambrosino 给出的时间是「大概一个月前」，说的是混乱感消退的时间。他说团队的工作方式变了，做产品的乐趣回来了。他想写一篇文章讲这段经历，也提到团队已经组建起来，准备做些新东西。他希望接下来分享的内容能反映团队工作方式的变化。[Ambrosino 原帖](https://x.com/ajambrosino/status/2130943335804404163)

![Codex 发布记录与 12 月 10 日合并记录对照，涵盖终端、云端和手机遥控](/article-images/codex-renaissance-december-2026/release-records.webp)

图为原创整理。资料来自 [Codex CLI 0.174.0](https://github.com/openai/codex/releases/tag/rust-v0.174.0)、[OpenAI 手机端公告](https://openai.com/index/work-with-codex-from-anywhere/)、[PR #66789](https://github.com/openai/codex/pull/66789)、[PR #66826](https://github.com/openai/codex/pull/66826)、[PR #66796](https://github.com/openai/codex/pull/66796) 和 [PR #66782](https://github.com/openai/codex/pull/66782)。封面为原创示意图。

## 终端切换会话，草稿和运行中的输出能接上

Agent Command Center 已见于 12 月 4 日发布的 Codex CLI 0.174.0。发布说明写的是本地任务和已连接的云端任务共用一个列表。终端宽度足够、工作区功能开启的用户可以把列表固定在对话旁边。12 月 10 日的 PR #66794 是这个界面的导航更新，`g` 和 `G` 用于跳到列表首尾。[0.174.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.174.0) · [PR #66794](https://github.com/openai/codex/pull/66794)

会话状态的修复来自 PR #66789。切换会话后，Codex 会保留符合条件的子智能体视图和旁路对话的编辑状态。旧行为会丢掉子智能体的实时视图，用户切回来，保存的历史记录可能缺一段还没写入的输出。新代码会保留符合条件的事件订阅，恢复待处理的审批请求。PR 也规定了回收空闲订阅的条件，正在执行的轮次、草稿和待处理请求受保护。[PR #66789](https://github.com/openai/codex/pull/66789)

## 云端终端能选用账户里的技能，插件引用能跟着草稿走

Cloud TUI 是 Codex 终端界面里的云端会话。PR #66826 支持选择 ChatGPT 账户中已上传技能。改动涉及账户技能目录的读取、选择与引用。技能选择器会列出技能 ID，同名技能有了区分依据。带有云端技能引用的提示词如果被提交到本地会话，输入框会保留原文，用户可以修改。[PR #66826](https://github.com/openai/codex/pull/66826)

PR #66796 处理桌面端和终端之间的引用格式。桌面端发出的插件或连接器引用是内联链接。终端会把链接显示成引用，恢复历史提示词时保留原来的引用目标，用户编辑文字后也能保住关联。一个团队空间的插件名称可能带空格，单靠文本匹配容易认错对象，这项改动保留的是引用指向的对象。[PR #66796](https://github.com/openai/codex/pull/66796)

## 手机遥控省去一项通知

OpenAI 的 5 月 14 日公告介绍了 ChatGPT 手机端的 Codex 遥控预览。公告列出的操作包括查看进度、审阅输出和处理审批。文件、凭据和权限配置留在运行 Codex 的机器上，手机显示任务状态。[OpenAI 公告](https://openai.com/index/work-with-codex-from-anywhere/)

12 月 10 日合入的 PR #66782 调整的是 MCP 服务器的启动通知。ChatGPT 的 iOS 和 Android 遥控连接会跳过这项推送，客户端仍可主动查询 MCP 服务器状态。测试覆盖的桌面遥控连接仍会收到通知。这条 PR 的范围是手机遥控连接中的一项启动状态通知。[PR #66782](https://github.com/openai/codex/pull/66782)

一个任务有子智能体在跑，主会话有审批等人处理，旁路对话留着一段草稿。会话切换的成本取决于这些状态能否恢复。用户回到原任务，能否接上实时输出、找回审批和草稿，是终端修复处理的具体问题。这是本文对「制造烂摊子也更快了」的理解。并行任务越多，丢失一段输出或一个引用造成的返工就越显眼。[PR #66789](https://github.com/openai/codex/pull/66789) · [Ambrosino 原帖](https://x.com/ajambrosino/status/2130943335804404163)

## 哪个版本包含这些改动

GitHub 的 CLI 0.177.0-alpha.7 标签包含本文讨论的四条核心 PR 对应的提交。该版本是 12 月 10 日的预发布版。标签记录能核实这些提交进入的构建，功能可用性还取决于账号与客户端。[预发布页](https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.7) · [标签提交对比](https://github.com/openai/codex/compare/6d3784784267aee5b517ddc570041b24e2e7788d...rust-v0.177.0-alpha.7)

## Andrew Ambrosino 原帖译文

[Andrew Ambrosino，2026 年 12 月 10 日](https://x.com/ajambrosino/status/2130943335804404163)

> 这一年做产品有收获，也让人困惑。每个问题的规模都有变化，有些问题变了好几次。大家还在适应。
>
> 起码一开始，速度没有让我们走到预想的地方。我们制造烂摊子也更快了，很多时候是无意的。我们没有能理清乱局的工具，连怎么谈论眼前发生的事都不知道。
>
> 我今天意识到，那种感觉已经消失一阵子了。我说不准变化是什么时候发生的。大概一个月前？我们的工作方式变了，做产品这件事也变得有意思了。
>
> 我希望接下来分享的几样东西能让你们感受到这一点。
>
> 我会把这些事写下来，希望不用等太久。眼下我们拉起了一支强得离谱的团队，要用这一年学到的东西做些新东西。
>
> 「Codex 文艺复兴」的传闻嘛，如果是真的，那可就大了。
