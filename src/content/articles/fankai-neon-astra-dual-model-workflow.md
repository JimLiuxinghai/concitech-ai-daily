---
title: Neon 写设计、Astra 写代码：范凯 10 天提交 420 次代码的双模型流水线
description: >-
  范凯用 Gemini 4 Neon 与 GPT-6.3 Astra 分工完成设计、编码与验收。推文列出两阶段流程、三角色 Paseo
  配置和四条排错经验，背景是 10 天 420+ 次提交的 Wanda 与 Wanda Cloud 开发。
slug: fankai-neon-astra-dual-model-workflow
publishedAtCST: '2026-12-16T22:44:22+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/fankai-neon-astra-dual-model-workflow.webp
draft: false
---


范凯（@fankaishuoai）12 月 15 日发布推文串，公开 Gemini 4 Neon 与 GPT-6.3 Astra 的分工方法。流程分两个阶段：设计阶段由 Neon(high) 初稿、Astra(high) 审核、Neon(high) 定稿；开发阶段由 Astra(high) 编码，Neon(high) 与 Astra(xhigh) 两路验收。作者给出 4 条编码注意点、3 个 Paseo 角色配置和一套提示词。

范凯用 Gemini 4 Neon 与 GPT-6.3 Astra 分工：Neon 写设计初稿与定稿，Astra 审设计并写代码，Neon 与 Astra 两路验收，10 天完成 420+ 次提交。

流程的背景是 Wanda 与 Wanda Cloud。作者开发 Wanda 与 Wanda Cloud 期间，10 天提交 420+ commits；作者自述，无第三方核验。Wanda 是开源 AI Bot，GitHub 仓库 [robbin/wanda](https://github.com/robbin/wanda) 标注 MIT 许可，官网为 [wandabot.app](https://wandabot.app/)。主推文写明，作者用 Gemini 4 Neon + GPT-6.3 Astra 组合密集开发，累计提交 400 多次 commits；推文自述数据，未提供仓库逐条核对。[主推文](https://x.com/fankaishuoai/status/2132725679171187102)

## 设计阶段：Neon(high) 初稿，Astra(high) 审核，Neon(high) 定稿

![设计阶段流程：Neon 初稿、Astra 审核、Neon 定稿](/article-images/fankai-neon-astra-dual-model-workflow/01-design-loop.webp)

作者给出的设计流程为：Neon(high) 初稿 → Astra(high) 审核 → Neon(high) 定稿。

- Neon 初稿：作者称 Neon 积极主动，大局观好，适合写初稿；作者判断 Neon 的大局观超过 Opus 5.5。作者提醒不要用 Astra 写初稿，原因是 Astra 关注细节，设计稿"又臭又长，没有重点"。
- Astra(high) 审核：作者称 Neon 会漏关键细节，Astra 较真、关注细节，让 Astra 审核能堵住漏洞。
- Neon(high) 定稿：Neon 接收 Astra 的审稿意见，完成整合。

## 开发阶段：Astra(high) 编码，两路验收

![开发与验收：Astra 编码、Neon 与 Astra 两路验收](/article-images/fankai-neon-astra-dual-model-workflow/02-build-verify.webp)

开发流程为：Astra(high) 编码 → Neon(high) / Astra(xhigh) 两路验收。作者给出 4 条编码注意点。

### Astra 写代码，Neon 定稿做约束

1. Astra 写代码 bug 少，多数情况一遍过，返工次数在 1 到 2 次。Neon 写代码漏洞多，返工次数多；作者判断 Astra 写后端代码更好。
2. 不要让 Astra 自由发挥。作者称 Astra 自由发挥会写出膨胀代码；Neon 主导的设计定稿承担约束作用。
3. 作者建议不用 Codex。作者称 Codex 写的代码"防御性极强极其臃肿"，改用 Pi Agent（[pi.dev](https://pi.dev)）加 Astra，速度快、Token 省、防御性降低。
4. Astra 写代码不需要 xhigh 或 max 档位。作者称这两个档位速度慢，代码更臃肿。

### Neon(high) / Astra(xhigh) 两路验收

两路验收由 Neon(high) 与 Astra(xhigh) 承担。作者称，Astra 的代码质量高，Neon 多数情况验收不出问题；关键功能和代码重构需要增加 Astra(xhigh) 验收，能再抓出 bug。同模型验收不放心时，可以改用 Opus 5.5 验收；作者实测 Astra(high) 写的代码，Opus 5.5 很少抓出 bug。Astra(xhigh/max) 验收时，作者提醒在提示词里写明"无阻塞bug即放行"，否则 Astra 会列出边界条件（corner case），改动没有尽头。

## 最要紧的一条：Astra 写代码，Neon 审核

![分工方向对比：正确与错误做法](/article-images/fankai-neon-astra-dual-model-workflow/03-direction.webp)

范凯在补充推文里给出最要紧的提醒："一定要让 Astra 写代码，Neon 审核，千万不能倒过来。"

作者最初用 Neon 写代码、Astra 审核，审了 11 轮才放行，Neon 被 corner case 包围，代码越改越乱，作者删除后重写。作者自述单次经历。作者补充的规则是：Astra 做审核时，提示词写明"无阻塞Bug即放行"；否则 Astra 会列出无关紧要的边界条件，用户无法改完。[补充推文](https://x.com/fankaishuoai/status/2132798181926941064)

## 三角色配置：Paseo 自动流水线

![Paseo 三角色分工与提示词流程](/article-images/fankai-neon-astra-dual-model-workflow/04-roles.webp)

作者在 Paseo 中预设 3 个角色，实现无人介入的一波流。Paseo 三角色配置：架构师用 agy/neon + high，程序员用 pi/astra-6.3 astra + high，老法师用 pi/astra-6.3 astra + xhigh。Paseo 是支持多 Provider、Git worktree 与 Agent 编排的开发环境，[官方文档](https://paseo.sh/docs/orchestration)列出 Provider、模型选择与 worktree 能力。agy 指 Antigravity CLI（[Paseo 文档](https://paseo.sh/docs/supported-providers)），pi 指 Pi 终端编码 Agent。

作者给出的提示词流程如下：

1. 架构师确定设计文档。
2. 架构师拉起程序员只读审核，汇总程序员意见，形成设计定稿。
3. 开 worktree，程序员分阶段开发；每个阶段完成后，架构师验收；验收失败，程序员修改到通过。
4. 开发阶段全部完成后，架构师全局验收；老法师并行全局验收，标准为无阻塞 bug 即放行；验收失败，程序员修改到全部通过。
5. 架构师合并、提交、推送、打 tag、写 release notes、本地部署新版本，清理分支与临时产物。

```text
架构师确定设计文档后，拉起程序员只读审核，汇总程序员意见形成设计定稿；
然后开worktree，拉起程序员分阶段开发，每开发完一个阶段，架构师验收一个阶段，如验收失败让程序员改到验收通过为止；
开发阶段全部完成后，架构师全局验收，拉起老法师并行全局验收(验收标准为无阻塞bug即可)，如验收失败让程序员修改，直至全部验收通过。
最后架构师合并，提交、推送、打tag、写release notes，并本地部署发布新版本，清理分支和其他临时产物。
```

## 从构建软件到创作作品

范凯在另一条补充推文里描述自己的工作方式："AI 编程是件很简单的事情，你只需要做到：搭建自动化的流水线，一旦确定 feature，全自动一波流完成设计，开发，测试，提交 Github，CI/CD 部署上线。" 作者将注意力放在功能选择与设计方案取舍。作者的做法是先与 AI 讨论若干轮，确定功能，下达启动命令，离开休息；回到电脑后查看线上功能。10 天开发 Wanda 与 Wanda Cloud，提交 420+ commits。作者将构建软件描述为创作作品：不需要关心代码怎么写，只需要思考如何打磨作品。作者把软件、视频、课程与咨询方案视为同一类工作：用创造力、经验和判断力构建有价值的作品，人负责思考与判断，AI 负责制作环节。[这条推文](https://x.com/fankaishuoai/status/2132822359468097969)

## 模型与事实背景

- Gemini 4 Neon：Google DeepMind 11 月 18 日发布，定位为生产级代码、知识工作与科研工作流模型；定价为输入每百万 Token 3 美元、缓存输入 0.15 美元、输出每百万 Token 15 美元，上下文窗口 100 万 Token。[Google 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
- GPT-6.3 Astra：OpenAI 12 月 11 日发布，官方页面称其在 Terminal-Bench 4.1 上得分超过 Gemini 4 Neon 与 Claude Fable 5.2，每任务成本为 Fable 的十分之一；新增音视频直接理解与持续模式。[OpenAI 公告](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/)
- Wanda：作者范凯的开源 AI Bot，GitHub 仓库 [robbin/wanda](https://github.com/robbin/wanda) 描述为本地共享大脑守护进程、Telegram 桥接与 Antigravity CLI 的 ACP 代理，MIT 许可。[官网](https://wandabot.app/)
- Wanda Cloud：作者推文提到的云端服务版本，公开资料未给出独立官网。
- 文中"400 多次 commits""10 天提交 420+ commits""审了 11 轮才放行""Neon 大局观超过 Opus 5.5""Astra 写后端代码更好"等内容来自作者自述与个人判断；模型官方公告提供基准数据，两者分别标注。

## 参考资料

1. [范凯主推文：Neon + Astra 双模型协作的编程最佳实践](https://x.com/fankaishuoai/status/2132725679171187102)
2. [范凯补充推文：一定要让 Astra 写代码，Neon 审核](https://x.com/fankaishuoai/status/2132798181926941064)
3. [范凯补充推文：我对构建软件的思考](https://x.com/fankaishuoai/status/2132822359468097969)
4. [范凯补充推文：切记最要紧的地方](https://x.com/fankaishuoai/status/2132798525616562254)
5. [Google：Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
6. [OpenAI：GPT-6.3 Astra 隆重登场](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/)
7. [Paseo 文档](https://paseo.sh/docs) · [Orchestration](https://paseo.sh/docs/orchestration) · [Supported providers](https://paseo.sh/docs/supported-providers)
8. [Wanda GitHub 仓库](https://github.com/robbin/wanda) · [Wanda 官网](https://wandabot.app/)
9. [Pi Coding Agent](https://pi.dev)
