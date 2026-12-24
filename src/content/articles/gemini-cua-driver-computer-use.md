---
title: "Gemini Computer Use 教程：用 Cua Driver 在后台操作电脑"
description: "Gemini 如何在后台点击应用窗口，让你继续打字？对比 Antigravity MCP 和 Gemini Interactions API 两种接入方式，了解 Cua Driver 的窗口定位与兼容性限制。"
slug: gemini-cua-driver-computer-use
publishedAtCST: '2026-12-04T09:08:48+08:00'
language: zh
author: JimLiu
categories:
  - devtools
  - products
cover: /article-covers/gemini-cua-driver-computer-use.webp
draft: false
---

想让 Gemini 在后台操作一个应用，自己继续在另一个窗口打字？Cua Driver 可以把点击和输入发给指定窗口。前提是操作系统、应用和控件支持这种方式。

Google AI Studio 的一篇教程给出了一个组合。**Gemini 负责理解任务和决定下一步，Cua Driver 负责读取窗口、点击控件和输入内容。** 教程提供 Antigravity 的 MCP 接入方式，也提供基于 Gemini Interactions API 的自建循环。 [Google AI Studio 教程](https://aistudio.google.com/learn/partner-cua-computer-use-gemini) · [Cua 的 Gemini 接入文档](https://cua.ai/docs/cua-driver/guides/gemini)

教程中的后台操作指 Cua Driver 向指定应用窗口发送动作。用户正在使用的前台窗口可以继续接收键盘输入。能否保持后台取决于操作系统、应用和控件的支持情况。 [Cua Driver 工作机制](https://github.com/trycua/cua/blob/main/docs/content/docs/cua-driver/concepts/how-cua-driver-works.mdx)

## Gemini 和 Cua Driver 如何定位窗口与控件？

常见的工作过程包含四步。

1. 列出应用和窗口，找到目标。
2. 读取窗口状态，获取截图、无障碍树和控件标识。
3. Gemini 选择点击、输入或滚动等工具。
4. 工具返回执行结果，模型读取新状态并核对结果。

![Gemini 与 Cua Driver 的观察、操作、核对循环](/article-images/gemini-cua-driver-computer-use/01-control-loop.webp)

截图告诉模型页面长什么样，无障碍树提供按钮、输入框和窗口结构。两类信息各有作用。界面发生变化后，教程要求重新获取窗口快照。旧快照里的元素标识可能失效。 [Google 教程示例](https://aistudio.google.com/learn/partner-cua-computer-use-gemini) · [Cua Driver 工作机制](https://github.com/trycua/cua/blob/main/docs/content/docs/cua-driver/concepts/how-cua-driver-works.mdx)

Cua 给出的演示包括从白板照片制作 Keynote、读取仪表盘写入备忘录，以及向原生应用录入费用。演示展示的是特定任务和环境下的运行结果。 [Cua 的示例与录屏](https://cua.ai/docs/cua-driver/guides/gemini)

## 第一条路：Antigravity 接 MCP

Antigravity 支持本地 MCP 服务器。Cua Driver 提供 MCP 接口，Gemini 获得一组操作窗口的工具。教程要求安装 Cua Driver，并在 macOS 授予辅助功能与屏幕录制权限。Antigravity 命令行可以注册服务器并查看状态。 [Cua Gemini 接入文档](https://cua.ai/docs/cua-driver/guides/gemini)

    agy mcp add cua-driver "$(command -v cua-driver)" mcp
    agy mcp list

注册完成后，开发者可以向 Antigravity 描述任务，要求使用 Cua Driver，并说明用户正在使用电脑。官方示例用 Gemini 4 Argon。Cua 文档指出，Antigravity 中的该模型需要 Google AI Ultra 订阅，产品权限以服务页面为准。 [Cua Gemini 接入文档](https://cua.ai/docs/cua-driver/guides/gemini)

## 第二条路：自己写 Agent 循环

开发者需要自定义工具范围和结果处理时，可以用 Gemini Interactions API 连接 Cua Driver SDK。工具声明提供名称、说明和参数结构。模型提出工具调用后，程序执行动作，把文字、结构化数据和截图作为函数结果返回模型。模型根据结果决定下一步。 [Google 教程代码](https://aistudio.google.com/learn/partner-cua-computer-use-gemini) · [Cua SDK 示例](https://cua.ai/docs/cua-driver/guides/gemini)

![Antigravity MCP 与自建 SDK 的两条接入路径](/article-images/gemini-cua-driver-computer-use/02-two-paths.webp)

结构化结果中的窗口 ID 和元素标识是后续操作的依据。遗漏这些信息，模型就难以准确指定下一次动作。Google 示例要求应用预先打开。开发者可以在工具集合中加入启动应用的能力。示例还包含状态核对步骤，用新快照检查操作结果。

## 实际使用需要关注什么？

后台动作依赖应用的无障碍支持和窗口行为。Cua 文档介绍了优先使用无障碍元素、必要时使用截图坐标的操作路线。坐标点击的目标需要来自对应窗口的当前截图。 [Cua Driver 工作机制](https://github.com/trycua/cua/blob/main/docs/content/docs/cua-driver/concepts/how-cua-driver-works.mdx)

桌面权限给了工具读取窗口和执行输入的能力。任务设置需要匹配实际用途。录入一张表和提交一笔订单属于不同操作，执行结果都需要可见的状态反馈。接口能发出点击，任务是否完成还要看应用的响应。

这套组合让模型有了面向原生桌面软件的操作入口。对开发者来说，关键工作转向任务设计、工具选择、状态反馈和结果核对。

延伸阅读 · [Vercel agent-desktop 如何通过无障碍树操作桌面应用](https://ai.concitech.org/articles/vercel-agent-desktop-accessibility-tree/)

## 参考资料

- [Google AI Studio 教程](https://aistudio.google.com/learn/partner-cua-computer-use-gemini)
- [Cua Driver 与 Gemini 接入文档](https://cua.ai/docs/cua-driver/guides/gemini)
- [Cua Driver 工作机制](https://github.com/trycua/cua/blob/main/docs/content/docs/cua-driver/concepts/how-cua-driver-works.mdx)
