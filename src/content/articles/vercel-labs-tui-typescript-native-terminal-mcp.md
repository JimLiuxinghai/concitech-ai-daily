---
title: Vercel 开源 tui！原生首帧 1.7 毫秒，终端组件支持 MCP
description: >-
  Vercel Labs 的 tui 提供 TypeScript 终端组件。Node.js 负责开发运行，scriptc 生成原生可执行文件，MCP 让
  Agent 读取组件和触发操作。文章拆解官方基准、渲染模型和无终端测试。
slug: vercel-labs-tui-typescript-native-terminal-mcp
publishedAtCST: '2026-12-06T02:31:12+08:00'
language: zh
author: JimLiu
categories:
  - devtools
  - products
cover: /article-covers/vercel-labs-tui-typescript-native-terminal-mcp.webp
draft: false
---

一套 TypeScript 组件适用于日志筛选器、部署状态页和聊天工具。Vercel Labs 开源的 `tui` 提供列表、表格、输入框和滚动区域。源码有两条运行路径。Node.js 运行 TypeScript 源码，`scriptc` 构建单个原生可执行文件。项目采用 Apache-2.0 许可，npm 版本为 0.2.1，1.0 之前的 API 处于实验阶段。 [GitHub 仓库](https://github.com/vercel-labs/tui) · [版本记录](https://github.com/vercel-labs/tui/blob/809573f2d12855a9dd46a796ab5dbc9410018287/CHANGELOG.md)

这个项目的两个数字对应两项能力。一是官方基准的 **1.7 毫秒首帧**。二是 Agent 操作终端界面用到的 **两个 MCP 工具**。启动时间影响短命令的响应，组件接口决定 Agent 能看到什么、能做什么。

## TypeScript 函数负责画屏幕

`runApp` 接收一个 `view(frame)` 函数。应用状态决定表格行、输入焦点和底部状态条的内容。屏幕由字符单元格组成，`tui` 负责键盘、鼠标、粘贴、字符宽度和终端尺寸变化。 [渲染模型](https://tui-sdk.dev/docs/concepts/rendering-model)

视图函数生成完整画面，渲染器比较前后两帧。终端收到的是发生变化的单元格。搜索框的输入、筛选结果的变化和焦点移动各有对应的更新。渲染模型的职责划分让业务代码聚焦数据和组件，光标坐标及控制序列留给框架处理。

内置组件的布局依赖矩形区域。`split` 划出顶部搜索栏、主列表和底部状态行。`Listbox` 提供选项列表，`Table` 提供表格，`ScrollArea` 提供滚动区域。项目示例覆盖 Markdown 聊天、延迟图和区域部署地图。 [组件说明](https://tui-sdk.dev/docs/concepts/components) · [官方示例](https://tui-sdk.dev/docs/examples)

![Vercel Labs 官方示例中的延迟图与部署地图](/article-images/vercel-labs-tui-typescript-native-terminal-mcp/01-terminal-examples.webp)

[官方演示 GIF](https://github.com/vercel-labs/tui/blob/809573f2d12855a9dd46a796ab5dbc9410018287/.github/media/showcase.gif)

## 1.7 毫秒属于启动指标

官方性能页使用 Apple Silicon、200×60 的终端画面，并比较 `scriptc` 0.4.17 的原生构建和 Node.js 24.22。首帧用时的中位数分别是 **1.7 ms 和 94 ms**。同一组实验的常驻内存峰值是 **3.6 MB 和 101 MB**。 [官方性能数据](https://tui-sdk.dev/docs/guides/performance)

逐帧用时接近。输入场景的绘制与差分用时分别是 0.13 ms 和 0.16 ms，滚动场景是 0.24 ms 和 0.26 ms。首帧用时的差距大于逐帧用时的差距。常驻面板关注交互性能，短命令关注程序启动。

![官方基准中的首帧时间、逐帧时间与常驻内存峰值](/article-images/vercel-labs-tui-typescript-native-terminal-mcp/02-benchmark-scope.webp)

构建链分为两部分。开发阶段使用 Node.js 24 或更新版本，`package.json` 声明 `"type": "module"`。原生构建阶段使用 `scriptc`、clang 和链接器。原生编译有自己的 TypeScript 与运行时 API 支持范围，项目的依赖库需要满足编译器的要求。 [快速上手](https://tui-sdk.dev/docs/quick-start) · [scriptc 仓库](https://github.com/vercel-labs/scriptc)

## 两个 MCP 工具怎么操作终端

`tui/agent` 的 `snapshot` 提供屏幕文本，以及界面上公开的组件、状态和可用动作。`act` 负责触发组件动作或按键，返回执行后的界面状态。一个日志工具的公开组件包括「搜索」输入框和「结果」列表。Agent 读取组件，输入查询词，获取筛选结果。

Agent 接口需要应用显式接入。`agentServer` 的 `allow` 回调决定每一步动作的权限。`secret` 标记遮盖组件快照中的值，`hidden` 标记隐藏组件。无终端测试由 `createTestApp` 提供，支持模拟输入、鼠标操作和窗口尺寸变化。测试断言的对象包括屏幕文字、焦点和单元格。 [Agent 接入](https://tui-sdk.dev/docs/guides/agents) · [无终端测试](https://tui-sdk.dev/docs/guides/testing)

## 一个最小项目怎么跑

下面的命令适用于一个空目录。Node.js 需要满足 24 或更新版本的要求。

```bash
npm init -y
npm pkg set type=module
npm install tui@0.2.1
npm install -D scriptc@0.5.0
```

新建 `app.ts`。

```ts
import { runApp, text, type Frame } from "tui"

export function view(frame: Frame) {
  text(frame, 0, 0, "Vercel TUI demo")
  text(frame, 0, 1, "Builds")
}

if (import.meta.main) runApp({ view })
```

`node app.ts` 启动应用，Ctrl+C 退出。原生构建命令是 `npx scriptc build app.ts -o tui-demo`。生成的文件使用 `./tui-demo` 启动。

示例验证使用了 Node.js 24.23.0 和 scriptc 0.5.0。两条路径输出相同的两行文字，`createTestApp` 的屏幕文字测试通过。

我会从团队的内部终端工具试用这套库。一个日志筛选器的交付物包括键盘操作、可重复的屏幕测试和供 Agent 调用的获准动作。界面、测试和自动化使用的是同一组组件。

## 参考资料

- [Vercel Labs tui GitHub 仓库](https://github.com/vercel-labs/tui)
- [tui 快速上手](https://tui-sdk.dev/docs/quick-start)
- [Vercel Labs 官方性能数据](https://tui-sdk.dev/docs/guides/performance)
- [终端应用的 Agent 接入指南](https://tui-sdk.dev/docs/guides/agents)
- [官方在线示例](https://tui-sdk.dev/docs/examples)
