---
title: 谷歌 Antigravity 给 Agent 配了云端工作区！电脑休眠，云端跑测试
description: >-
  Google Antigravity 的 Remote Agents
  提供云端代码工作区、终端和浏览器。三种远程入口对应三类主机。一个网页修复任务串起资源接入、环境初始化、权限设置和验收。
slug: google-antigravity-remote-agents-cloud-workspace
publishedAtCST: '2026-12-06T02:18:46+08:00'
language: zh
author: JimLiu
categories:
  - devtools
  - products
cover: /article-covers/google-antigravity-remote-agents-cloud-workspace.webp
draft: false
---

网页的小屏标题出现了溢出。修复的交付物包括代码差异、测试结果和手机宽度的页面预览。Google Antigravity 的 **Remote Agents** 给这项任务分配一个云端工作区。工作区里的终端负责构建和测试，浏览器负责打开预览。笔记本的电源状态与这套运行环境无关。

Google 的更新日志记录了两次发布进度。2026 年 11 月 3 日的 v2.29.0 开始推出 Remote Agents。11 月 9 日的 v2.30.0 记录了面向个人 Google AI Ultra 和付费 Google AI Pro 订阅用户的推送完成。功能面向采用 Pro 或 Ultra 计划的个人 Google 账号。 [Antigravity 更新日志](https://antigravity.google/docs/changelog/) · [Remote Agents 账户要求](https://antigravity.google/docs/remote-agents/)

## 三种远程入口，执行位置各有归属

**Remote Agents** 的执行环境由 Google 托管。网页、Antigravity App 和 CLI 提供云端会话入口。手机网页提供对话，桌面网页提供代码审查和应用预览。

**Remote Control** 的执行环境属于用户自己的电脑或服务器。手机和浏览器是控制入口，任务使用主机上的文件、本地工具链和 Git worktree。主机的开机和联网状态决定会话能否继续工作。

**Connect over SSH** 的执行环境是开发者指定的远程 Linux 主机。Antigravity App 使用 SSH 打开这台机器上的工作区。这类主机承载团队的工具链、内网依赖或专用硬件。 [Remote Agents](https://antigravity.google/docs/remote-agents/#remote-agents-vs-remote-control) · [Remote Control](https://antigravity.google/docs/remote-control/) · [Connect over SSH](https://antigravity.google/docs/ssh/)

![Antigravity 三种远程入口对应的执行位置](/article-images/google-antigravity-remote-agents-cloud-workspace/01-three-execution-locations.webp)

## 一次云端会话的启动条件

第一个条件是项目输入。Remote Agents 的项目支持挂载 GitHub 仓库、Google Drive 文件和上传的本地文件。GitHub 仓库由云端会话克隆，额外的本地文件需要资源附件。一个项目中的私有仓库需要归属同一个 GitHub 用户或组织。上传的单个文件上限是 8 MiB，项目上限是 50 个文件且总计 100 MiB。 [项目资源规则](https://antigravity.google/docs/remote-agents/#projects-and-resources)

第二个条件是环境。每个新会话使用独立初始化的环境。仓库文件 `.agents/environment.json` 声明依赖安装命令和后台开发服务。项目设置里的脚本属于同一个初始化流程，执行顺序是仓库安装命令、项目脚本。`/env-setup` 协助验证安装方法，生成仓库配置的 PR，或保存项目配置。PR 的审查对象包括依赖、运行时版本和启动命令。 [环境初始化文档](https://antigravity.google/docs/remote-agents/#environment-and-credentials)

第三个条件是凭据。**Network secrets** 交给代理托管。代理负责向授权主机的 HTTP 请求注入凭据。访问密钥原文的权限属于代理。**Environment variables** 属于云端 shell 的环境，云端进程拥有读取权限。请求代理和构建进程的凭据需求决定配置方式。 [凭据设置](https://antigravity.google/docs/remote-agents/#network-secrets-and-environment-variables)

![资源接入、环境初始化与交付物](/article-images/google-antigravity-remote-agents-cloud-workspace/02-cloud-workspace-deliverables.webp)

## 一次网页修复的验收过程

一个假想任务是修复屏幕宽度为 375 像素时的标题溢出。团队的仓库提供测试命令和预览服务，验收约定包含原有布局测试和 375 像素宽度的页面预览。

1. **发起会话。** 网页入口是 antigravity.google.com。App 的运行位置选项是 Remote。CLI 的启动命令是 `agy --remote-agent`，文档要求 Antigravity CLI 1.4.12 或更新版本。三种入口支持续接同一个远程会话。
2. **查看修复证据。** 云端终端运行测试，云端浏览器打开预览。实时浏览器画面和运行中的应用预览属于桌面网页的功能。
3. **审查并交付。** App 和网页的 Review 面板提供 Git 差异、暂存、提交和推送。任务的验收对象是实际改动和测试结果。GitHub 插件支持创建 PR。

应用交互验证和代码变更共用云端工作区。审查者拿到的是代码差异、测试结果和受影响的页面。 [Remote Agents 工具说明](https://antigravity.google/docs/remote-agents/#source-control-terminal-previews-and-browser) · [浏览器能力文档](https://antigravity.google/docs/browser/)

## 后台任务的权限归谁管？

云端会话的权限配置独立于本机。Google 文档列出的远程默认预设是 **Always proceed (Turbo)**，这个预设免除命令的逐条确认。**Default** 要求敏感操作确认，**Request review** 要求每条命令确认。会话级预设的优先级高于全局配置。定时任务由 Automations 管理，`/swarm` 支持同一个云端会话里的并行分工。 [远程权限与预设](https://antigravity.google/docs/remote-agents/#permissions-and-settings) · [定时任务文档](https://antigravity.google/docs/commands/automation/)

我关心的是工作区的可复现性。仓库记录依赖和启动方式，远程项目记录访问权限，测试和预览留下验收证据。一个适合试跑的任务，是一项有现成测试和明确页面结果的修复。

## 参考资料

- [Antigravity Remote Agents 官方文档](https://antigravity.google/docs/remote-agents/)
- [Antigravity 更新日志](https://antigravity.google/docs/changelog/)
- [Remote Control 官方文档](https://antigravity.google/docs/remote-control/)
- [Connect over SSH 官方文档](https://antigravity.google/docs/ssh/)
- [Antigravity 权限文档](https://antigravity.google/docs/permissions/)
