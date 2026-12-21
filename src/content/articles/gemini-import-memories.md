---
title: 谷歌教你从 ChatGPT 搬家，第一步让 ChatGPT 写一份你
description: >-
  Gemini 的导入记忆功能会给你一段英文提示词，要另一款 AI 翻看旧对话，用第三人称写下它知道的你。聊天记录另走一条路：导出 ZIP 上传，单个上限 5
  GB，图片和附件不跟过来，欧洲经济区、瑞士和英国暂不开放。
slug: gemini-import-memories
publishedAtCST: '2026-12-22T06:09:03+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - products
cover: /article-covers/gemini-import-memories.webp
draft: false
---


谷歌给 Gemini 的搬家工具配了一段提示词：请你把它发给另一款 AI，让那款 AI 写下它知道的你。

12 月 21 日，Google Gemini 的官方 X 账号发了一段 25 秒视频，配文大意：想搬到 Gemini，可以把记忆和聊天记录从另一款 AI 应用带过来，方法如下。

视频从 gemini.google.com 的设置页开始。侧栏有一项 Import memory to Gemini，点开是一段英文提示词，右边有 Copy 按钮。

提示词开头：“You are helping me import context from one AI assistant to another. Your job is to go through our past conversations and sum up what you know about me.”

大意是：你在帮我把上下文从一个 AI 助手搬到另一个，请翻看我们过去的对话，总结你对我的了解。

后面有一条要求：输出里不用 I、my、me、mine，也不用 you、your、yours，提到本人的时候用第三人称。

![Gemini 设置页里的 Import memory to Gemini 界面](/article-images/gemini-import-memories/fig-1.webp)

*看粘贴框里的摘要和下方的 Add memory 按钮：提示词由 Gemini 给出，摘要由另一款 AI 写好，再贴回这里。图源：Google 博客*

视频把这段提示词粘进一个叫 Other AI 的演示应用。对面回了一份分四节的摘要：基本信息、兴趣与偏好、有日期的计划、回复要求。

摘要里写：“The user works as a product designer based in Seattle.”（这位用户是西雅图的产品设计师。）

摘要接着列：手冲咖啡、周末越野跑、极简家具，一场秋天半马的训练计划，一份摄影作品集网站；回复要简洁，列要点，不要客套。

把这份回答贴回 Gemini，点 Add memory。页面顶部出现 Memory updated。Gemini 回了一句：“Got it - I've saved all of these details to your Memory.”（大意：记下了，这些细节存进你的记忆。）

下方三条：背景是西雅图的产品设计师；兴趣与计划包括手冲咖啡、周末越野跑、极简家具、秋季半马和摄影作品集网站。

偏好一栏写：回答简洁、方便扫读，给设计建议前先讲取舍。页面底部提示，这些内容可以在设置里查看、修改或删除。

Google 帮助中心写明：导入记忆后，Gemini 新建一段对话，把内容放进去“记住”，供后续对话调用。

按帮助中心列出的步骤，两款应用之间没有自动对接：提示词由用户带过去，回答也由用户带回来，Gemini 收下的是旧 AI 写的那份文字。

## 记忆是一段文字，聊天记录是一个压缩包

聊天记录走另一条路。视频里的 Import chats 写着：从支持的 AI 服务导出聊天记录，把 .zip 或 .json 文件上传到 Gemini，单个文件上限 5 GB。

帮助中心写的格式是 .zip，单个文件上限 5 GB，每天最多上传 5 个。处理时间看下载来源，可能要一天。中途断掉会收到通知，部分对话可能导入不全，删掉这条导入记录，重新上传。

ChatGPT 的导出入口：点左下角用户名，Settings → Data controls → Export data → Export，确认后等邮件或短信，下载链接 24 小时后失效。

Claude 的入口：Settings → Privacy → Export data，选范围，导出，下载链接发到账号邮箱，同样 24 小时后失效。帮助中心注明，Claude 手机应用不支持导出，网页版和桌面版可以。

能带过去的是对话文字。Gemini 的导入页面写明：上个应用里生成的图片和文件不会跟过来，项目文件不能导入。同一个压缩包重新上传，会加上新对话，覆盖之前导入的那些。

导入的对话在左侧菜单里带一个导入图标。删单条：点 More → Delete。删整批：在设置里对那条导入记录点删除，一个压缩包里的对话整批清掉。

## 哪些账号和地区用不上

条件有几条：个人 Google 账号，工作、学校或受监管账号不行；另一款 AI 也要个人账号或方案；年满 18 岁；Gemini 的个性化设置要开着。

地区上，欧洲经济区、瑞士和英国不在开放范围。Gemini 在 Google 信息、Chrome 和 Android XR 里的版本不提供这项功能。

帮助中心写：导入的对话和之后的续聊存进活动记录，这些数据用于改进服务，包括训练生成式 AI 模型，以及保护 Google、用户和公众。活动记录可以管理和删除。

这套工具的上线日期记在 Google 的更新日志里：2026 年 3 月 26 日。同一篇更新宣布把“过去的对话”改名为“记忆”，接下来几周在应用里推送。

11 月 19 日，Google 博客发过一篇操作说明，标题开头是 ICYMI（上次没看到的话）。12 月 21 日的视频，把这道流程重演了一遍。

![Gemini 对话里显示的 Memory updated 和已保存的记忆条目](/article-images/gemini-import-memories/fig-2.webp)

*看顶部的 Memory updated：Gemini 把贴回来的摘要拆成背景、兴趣与计划、偏好三类，回复里写明已存进记忆。图源：Google Gemini X 账号视频截图*

25 秒里，演示账户的西雅图产品设计师写成一条摘要，摘要存成 Gemini 的记忆，Gemini 的回答是：

“Got it - I've saved all of these details to your Memory.”

## 参考资料

- [Google Gemini（@GeminiApp）X 帖子，2026-12-21](https://x.com/GeminiApp/status/2134855153945903390)
- [Google 帮助中心：将其他 AI 平台中的数据导入 Gemini 应用](https://support.google.com/gemini/answer/16868299)
- [Google 博客：ICYMI: Transfer your history from other AI apps into Gemini，2026-11-19](https://blog.google/innovation-and-ai/products/gemini-app/switch-ai-assistants-transfer-history/)
- [Gemini Apps 更新日志（2026-03-26）](https://gemini.google/release-notes/)
- [Gemini：Import Your AI Chat History &amp; Memories](https://gemini.google/import-memory/)
