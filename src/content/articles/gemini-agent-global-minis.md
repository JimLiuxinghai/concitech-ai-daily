---
title: Gemini 智能体分批推向全球，谷歌给团队 mini 独立账号、邮箱和日历
description: >-
  面向企业的 Gemini 智能体启动全球分批推送。团队 mini 拥有独立的 Workspace
  账号、邮箱和日历，创建权限、资料授权和对外操作各有控制。本文梳理官方演示与首批开放范围。
slug: gemini-agent-global-minis
publishedAtCST: '2026-12-10T08:41:54+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/gemini-agent-global-minis.webp
draft: false
---


面向企业的 Gemini 智能体启动全球分批推送。Google Cloud CEO Thomas Kurian 的公告日期是 12 月 10 日，文末列出的推送起点是 12 月 9 日。谷歌将 Gemini 接入 Gmail、Chat 和 Docs 等 Workspace 应用，并推出承担固定职责的专用智能体 minis。团队 mini 有独立的 Workspace 账号、企业邮箱和日历。[Google Cloud 原文](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)

团队 mini 的独立账号让企业可以分别管理智能体能读什么、能做什么，以及每次操作归谁。Workspace 公告给出了创建权限的默认值。企业组织默认关闭用户创建团队 mini 的权限，管理员可以为指定群组开启。创建权限决定谁能建这个账号，资料授权决定这个账号能接触什么。[Google Workspace 公告](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)

## 团队 mini 有邮箱，也有自己的权限范围

个人 Gemini 智能体和个人 mini 使用员工的 Workspace 身份。个人 mini 可以负责文案审阅，参考资料包括员工授予它访问权限的品牌手册和历史活动材料。它只能使用员工授权的工具和文件，对外通信需要员工明确批准。[Google Workspace 公告](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)

团队 mini 使用经过验证的独立 Workspace 账号，配有邮箱、Drive 存储、Calendar 和云端计算环境。新建的团队 mini 默认无权读取员工的私人邮件、聊天和文件。项目组可以共享指定的 Drive 文件夹、转发相关邮件线程，或者邀请它加入一个 Chat 空间。团队 mini 的原生企业身份首发支持 Google Cloud Identity，原生 Microsoft Entra ID 支持还在后续推送计划内。[Google Cloud 原文](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)

谷歌给出了 Chat 和 Docs 的协作场景。Chat 的团队讨论串可以接收 mini 整理的待办清单和交付文件。Docs 的评论可以指派修改任务，版本历史会记录提出修改建议的 mini。项目组可以开放项目文件夹和群聊，作为 mini 维护待办清单的资料来源。成员的私人收件箱仍在项目授权范围之外。[Google Workspace 公告](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)

## 一场客户拜访，两次人工确认

Workspace 公告用一次跨公司会议说明了个人 Gemini 智能体的审批设计。客户拜访任务来自员工发给 Gemini 的 Chat 消息。Gemini 查阅过往邮件和会议记录，找出参会人，起草联络邮件。员工确认联络邮件，邮件以员工身份发出。Gemini 跟踪回复并协调时间。日历邀请的发送需要员工第二次确认。谷歌示例中的邮件发件人是员工本人。[Google Workspace 演示](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)

**我把这两次确认理解为对两项对外操作的授权。** 联络邮件确认的是收件人和沟通内容，日历邀请确认的是最终参会名单和时间。项目资料的读取权限、使用账号发信的权限、发送前的人工确认，对应企业管理的三个环节。Google Cloud 表示，工具调用和操作会记入日志，并归到执行任务的智能体身份。管理员可以在新控制台查看智能体、负责人、连接器、模型和用量。[Google Cloud 原文](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)

![Gemini 管理控制台展示智能体、模型和用量等管理入口](/article-images/gemini-agent-global-minis/admin-console.webp)

图为 Google Cloud 公告中的 Gemini 管理控制台。文首封面也取自同一公告。[控制台原图](https://storage.googleapis.com/gweb-cloudblog-publish/images/Admin_console_for_Gemini_hj9Y6cs.max-2200x2200.png) · [封面原图](https://storage.googleapis.com/gweb-cloudblog-publish/images/12_9_hero_slides_2.max-2500x2500.png)

## 哪些套餐能用，哪些能力还在预览

Workspace 公告列出了首批入口。新开通的自助客户中，Business Standard 和 Business Plus 分批获得 Workspace 应用内入口，以及独立的网页和移动端入口。Business Starter 的首批入口限于独立网页和移动端。符合条件的现有 Business 和 Enterprise 客户将在未来几周分批获得访问权限。Enterprise Starter、Workspace for Education 和个人 Google One 账号不在这一轮开放范围内。[Google Workspace 开放说明](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)

Minis 走自己的预览批次。Workspace 公告列出的顺序是团队 mini 先进入预览，个人 mini 以及团队 mini 在 Chat、Docs 和邮件里的多人协作能力随后分批上线。Google Cloud 的公告还列出了模型支持计划。Gemini 智能体的优化目标是 Gemini 4 Neon，系统可以在 Gemini 4 系列模型间动态路由。管理员可在 Google Cloud 选择启用 Claude Opus 5.5 和 Claude Sonnet 5.5。OpenAI 模型接入 Gemini 智能体的预览安排在公告发布后的下一周。[Google Cloud 模型与上线说明](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)
