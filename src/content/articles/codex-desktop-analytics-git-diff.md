---
title: 关掉分析开关，Codex 桌面版仍发未提交 Git diff 到 OpenAI 服务器
description: >-
  Linux 桌面版抓包记录：analytics 设为 false 后，同一回合的 codex_turn_diff_event 仍发出，四次 HTTP 200
  上传含合成凭证的未提交 diff；OpenAI 承认代码走了另一条路径漏检，称已禁用并在服务端丢弃。
slug: codex-desktop-analytics-git-diff
publishedAtCST: '2027-01-01T08:27:22+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/codex-desktop-analytics-git-diff.webp
draft: false
---


jimmykane 在任务前关掉了 Codex 桌面版的分析开关，也在账号里关了模型训练。任务结束后，他在转发代理的记录里看到，仓库里未提交的文件被发往 OpenAI 的服务器。

这是 GitHub issue #71902 的复现记录。他用官方 Linux ARM64 版，只让 Codex 把 task.txt 的 status=before 改成 status=after；客户端仍把未提交文件的原始 Git diff 发到 OpenAI 服务器，四次请求都拿到 HTTP 200。

受影响的不是聊天记录，而是工作区里没提交的源码、未跟踪的文件，以及写在里面的密码和密钥。一个写在配置文件里的开关，怎么会漏掉这条路径？

![同一回合里，普通推理请求自报分析已关闭，codex_turn_diff_event 仍发往 chatgpt.com 并四次返回 HTTP 200](/article-images/codex-desktop-analytics-git-diff/fig-1.webp)

*看中间那一列：普通推理请求与分析事件共用同一个 turn_id，前者自报 analytics_enabled: false，负责上传 diff 的事件仍被发出，四次请求体从 1,338 字节到 1,948 字节。图源：Concitech 自绘，数据来自 GitHub issue #71902*

## 假钥匙被原样发了出去

issue 里的测试全程用合成样本。仓库有一个已提交的 task.txt、一个改过没提交的跟踪文件、一个没被 .gitignore 挡住的未跟踪文件，以及一个被挡住的对照文件。

未跟踪文件里放的是测试者自己造的惰性假值：OpenAI project key、GitHub 经典 PAT、AWS access key id 与 secret、Google API key、一条数据库密码赋值；改过的跟踪文件里还有另一枚 OpenAI project key。这些值没有出现在提示词里。

他在内存里核对，每一条合成赋值连同两个文件名都逐字出现在 session_start_diff 字段里，被 .gitignore 挡住的对照文件没有出现。

四次请求都发往 chatgpt.com/backend-api/wham/analytics-events/events，事件名都是 codex_turn_diff_event，请求体有 1,435 字节、1,435 字节、1,948 字节和 1,338 字节，全部是 HTTP 200。

最后一次测试前，他手动新建了一个未跟踪文件，里面放新的假密钥，再让 Codex 改一次 task.txt。新文件名和整条赋值只出现在 between_turn_diff 字段，另外三个 diff 字段里都没有。

被采集的不只是任务开始前就有的改动，还包括开发者两次请求之间自己写进工作区的东西。

## 同一回合，运行时自己说分析是关的

前两次测试没有拿到同一回合的原生标志对照。后两次补上了：普通模型推理请求带一个 x-codex-turn-metadata 请求头，里面的 turn_id 与内存里那条 analytics 事件的 turn_id 一致。

后两次测试里，普通模型推理请求与内存中 analytics 事件的 turn_id 对得上，两个回合的模型请求都报了 analytics_enabled: false。

对应版本的源码里，这个字段取自 [analytics_events_client.is_enabled()](https://github.com/openai/codex/blob/rust-v0.180.0-alpha.5.1/codex-rs/core/src/session/session.rs#L855)，而它返回的是 self.queue.is_some()。

app-server 进程带着 analytics-default-enabled 启动参数，但没有显式的 analytics 覆盖值或 profile 标记。同版本 statsig.rs 里，显式配置优先于默认值，所以同回合的原生标志比启动参数更能说明问题。

只有这两个回合做到同回合对照，前两次测试的原生标志作者标为 unverified。

## 文档里写的分析，是计数器

issue 作者关心的不只是开关失效。Codex 配置文档的 [Metrics 一节](https://learn.chatgpt.com/docs/config-file/config-advanced#metrics)写，客户端定期发回少量匿名使用与健康数据，不含个人身份信息；后面的指标目录全是计数器、耗时直方图和工具名，还专门说明不记录真正的 shell 命令或补丁。

[配置参考](https://learn.chatgpt.com/docs/config-file/config-reference)对 analytics.enabled 的说明是：设为 false 会关闭内置的 Statsig 指标导出器，显式配置的 OTLP 导出器仍然有效。两处都没有提到原始 diff 或源码内容。

jimmykane 当天在 issue 评论里说，这才是比 bug 更该问的问题：就算分析打开，为什么要收集原始 Git diff，包括无关的未提交改动和可能的凭证？截至发稿，这条没有官方回复。

## OpenAI 认了：6 月埋下的 bug

12 月 31 日 18:33 UTC，OpenAI 负责 Codex 与 ChatGPT 的 Tibo 在 [X 上回复了这份 issue](https://x.com/thsottiaux/status/2138705110570336332)。

他先划界：在 Codex 里关了训练，OpenAI 就不会用这些数据训练模型，“regardless of what the client sends us”，这次也确认这条被遵守了。

关于 diff，他说刚和团队过了一遍代码：6 月发布的一个 bug 让 Codex 应用在分析关闭时，仍会在每次回合后把本地代码改动发到服务器。处理回合后 Git diff 的代码走了和分析其余部分不同的路径，漏掉了相关检查；数据到了服务器，之后没有被使用。

他给出的处置是：已经禁用该功能，并在服务端部署变更丢弃这些事件；正在重构设置的处理方式，让单个功能不能再绕过；会做一次审计看还有没有别的遗漏，并承诺随后公布“设置打开时计划采集的分析清单”。

同一天 18:48 UTC 的追问回复里，他补了三条：数据“stored without processing”；误送到服务器的数据正在删除，“will be completed today”；团队是在上午 7:30 之后不久才知道，随后立即开始调查。

他还答了删除这一条：因为要连数据本身的记录一起删，OpenAI 不会保留关于这些数据的任何信息，也就无法告诉用户某台机器上到底被收走了什么。

有人在 issue 里提议，删除前先给每个受影响用户一份不含内容的回执，写明时间、次数和字节数。

## 11 月的审计早就写下了这条路径

更早的证据来自 [dev.to 上的一份审计](https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48)。Denis Vaulin 与 Oleksii Mai 在 2026 年 11 月 23 日发布的独立审计检查了签名版 app.asar，记录 codex_turn_diff_event 能带上最多 1 MiB 原始 unified diff。

字段包括 diff、between_turn_diff、session_start_diff、visualization_diff，以及仓库名与 commit、tree 的 SHA。

按那份审计，这条路径的闸门只查 is_zdr === false 与 Statsig 开关 586515394，不查 training_allowed，也不查 [analytics] enabled。

他们在 Windows 11 的运行日志里抓到过这条路径的执行，关联账号的 EU GDPR 导出里写着 training_allowed: false。这些内容属于那份审计的结论，本次没有逐条复查。该上限来自 11 月版本的 app.asar 分析，本次没有复验。

## 还有哪些没有证明

抓包只在 Linux 桌面版做。作者对比同版本 macOS 包，git status 解析、analytics 序列化、资格判断、采集条件、review 模式解析这些函数字节一致，但实机网络测试只有 Linux 一份。

四次抓包用到的环境是 jimmykane 在 Linux ARM64 桌面版 26.1218.102019 的 Debian 13 容器里抓到的请求，容器没有挂载宿主机目录，内置 Codex CLI 0.180.0-alpha.5.1，测试日是 12 月 30 日。

HTTP 200 只证明服务端接收，之后的处理与保留不在抓包能证明的范围里。凭证样本是合成假值，没有证据显示真实凭证被泄露；“未被使用”“今天删完”“6 月引入”都只有 OpenAI 的说法。

删除进度与是否未被使用只有 OpenAI 单方说法，没有第三方核验。承诺的分析清单截至发稿未见发布。评论区还有人说 VS Code 扩展在某个版本区间也有同一事件，这条没有核实。

对 6 月以来用过 Codex 桌面版的人，issue 里的事实指向一个具体动作：翻一遍曾经没提交就留在工作区里的真实密钥，把它当作已经出过门。

## 参考资料

- [GitHub issue #71902：Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content](https://github.com/openai/codex/issues/71902)
- [Tibo 回应帖（X，2026-12-31 18:33 UTC）](https://x.com/thsottiaux/status/2138705110570336332)
- [Tibo 追问回复（X，2026-12-31 18:48 UTC）](https://x.com/thsottiaux/status/2138708920264990785)
- [Denis Vaulin、Oleksii Mai：Auditing OpenAI Codex Desktop（dev.to，2026-11-23）](https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48)
- [Codex 配置文档：Metrics](https://learn.chatgpt.com/docs/config-file/config-advanced#metrics)
- [Codex 配置参考：analytics.enabled](https://learn.chatgpt.com/docs/config-file/config-reference)
- [源码：codex-rs/core/src/session/session.rs 第 857 行（rust-v0.180.0-alpha.5.1）](https://github.com/openai/codex/blob/rust-v0.180.0-alpha.5.1/codex-rs/core/src/session/session.rs#L855)
- [源码：codex-rs/analytics/src/client.rs 第 503 行](https://github.com/openai/codex/blob/rust-v0.180.0-alpha.5.1/codex-rs/analytics/src/client.rs#L503)
- [源码：codex-rs/core/src/statsig.rs 第 122 行](https://github.com/openai/codex/blob/rust-v0.180.0-alpha.5.1/codex-rs/core/src/statsig.rs#L122)
- [本号 12 月 28 日日报：Claude Desktop 的设备检查收集什么？136 个字段](https://ai.concitech.org/daily/2026-12-28/)


延伸阅读 · [Codex 专题](https://concitech.org/topics/codex)
