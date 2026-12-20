---
title: 设计稿存进 Git，AI 直接读改：Sketch 联合创始人发布 Elyx
description: >-
  12月17日，Sketch 联合创始人 Emanuel Sá 与 Pieter Omvlee 的新项目 Elyx 结束测试。它把设计稿存成 .elyx
  纯文本文件，和代码一起放进 Git，AI 可读写；免费编辑器覆盖 macOS、Windows、Linux，Pro 每月每席 20 欧元。
slug: elyx-design-git-agent-canvas
publishedAtCST: '2026-12-21T05:57:15+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - products
cover: /article-covers/elyx-design-git-agent-canvas.webp
draft: false
---


Elyx 团队和设计师聊天，听到同一个场景：打开 Figma 找一块画布，动手设计的是 AI 智能体。

Elyx 团队给出一个判断：设计稿存成 Elyx 纯文本文件，跟代码一起放进 Git，AI 直接读写，不再隔着 MCP 转手。

12月17日，这个项目结束测试。团队在官网发帖，也在 X 上发了同一件事：编辑器免费，命令行工具免费，支持 macOS、Windows 和 Linux。

Elyx 的来头不小。9to5Mac 报道，它出自 Sketch 联合创始人 Emanuel Sá 和 Pieter Omvlee。Sketch 是 Mac 上常用的界面设计工具；Elyx 是他们面向 AI 智能体做的新产品。

先看它想解决的麻烦。Elyx 团队写道，智能体要挤过一根又窄、又限速的 MCP 吸管，把设计写进云端软件；做实现时，另一个智能体再从同一根吸管吸回来。

## 一根又窄又限速的吸管

MCP 可以理解成 AI 和软件之间的一根转接头。它让智能体调用外部工具，但调用次数、速度和能做的事，由云端软件开口子。Elyx 团队把这道口子叫“又窄、又限速的吸管”。

Elyx 的办法，是把设计稿从云端软件的文件夹里拿出来，变成项目目录里的文本文件。文件后缀是 .elyx，能读、能改、能放进 Git，也能和源代码放在同一个仓库。

团队写道，.elyx 不是导出的 JSON。它有自己的文件、导入、组件、设计变量和覆盖关系，写法接近代码，但只服务界面设计。

为什么文本文件对 AI 这么重要？代码仓库有 Git，能看每次改动，能开分支，能回滚；智能体也会用命令行检查结果、渲染页面、修错误。设计稿变成文本，才能接上这套流程。

Elyx 把这个流程做成三层：一个 .elyx 格式，一个可视化编辑器，一个免费命令行工具 elyx。任何智能体都能用命令行读取、写入、检查、渲染设计；编辑器不打开，也能在 CI 或远程机器上跑。

团队还给 Claude Code 和 Codex 做了插件，让它们在读代码时打开画布预览。Pro 版支持多个智能体在同一份文档里工作，团队把它们叫“jets”。

## 画布为什么没被扔掉

Elyx 团队没有把设计稿交给文字。他们写了三条判断，第一条是：画布还是给人用的界面。

理由很直白。人想比较三个设计方向，想把它们并排放在一张画布上，想用鼠标指着某个按钮说“这里不对”。只读一段段文字描述布局，很难做出这些判断。

这跟大多数人熟悉的生图工具不同。生图是输入一句话，等一张图；Elyx 想保留设计师熟悉的图层、组件、检查器和无限画布，再把 AI 智能体放进来。

![Elyx 画布上的 Moonbox 影视应用界面，顶部有 Movies、TV Shows、Live、Favourite 导航，中央是《The Orbit》的片名和海报](/article-images/elyx-design-git-agent-canvas/fig-1.webp)

*看顶部导航和中央片名：这是一套放在 Elyx 画布上的 Moonbox 影视界面，设计师可以点中某个图层，再让智能体修改。图源：Elyx 官网*

官方演示里，设计师在 Apple Watch 的播放界面上选中暂停按钮，按快捷键，输入“让这个更显眼一点”。智能体拿到当前文件和选中图层，修改写回 .elyx 文件；想挪几像素，也可以自己拖。

## 设计和代码做邻居，不合并

第二条判断是，设计需要自己的语言。团队认为 HTML 和 CSS 背了几十年的文档标记、布局补丁和例外，不适合拿来当界面设计的母语；让 AI 从截图猜像素，也要花掉大量模型调用。

第三条判断是，设计和代码住在一起，但不合成一份。代码里有接口、状态管理、构建配置；把产品全貌塞进代码，设计师和 AI 都容易迷路。

Elyx 的做法是让设计文件留在仓库里，和代码做邻居。设计稿可以导入真实 React 组件，设计变量也能和代码共用；两边保持独立，但能互相指着对方。

![Zed 编辑器左侧打开 design/player.elyx，右侧打开 src/Player.tsx，同一个间距从 16px 改成 24px](/article-images/elyx-design-git-agent-canvas/fig-2.webp)

*看左右两栏：左边是设计文件 design/player.elyx，右边是产品代码 src/Player.tsx，两边把同一个间距从 16px 改成 24px。图源：Elyx 官网*

## 谁能用，要花多少钱

官网写明，编辑器、.elyx 格式和命令行工具免费，支持自带模型订阅。免费版一次运行一个智能体，不需要注册 Elyx 账号；模型费用按你自己的 Claude、ChatGPT 或 xAI 账户结算。

Pro 版每月每席 20 欧元，按官网标价，税费另计。“每席”就是每位使用者；Pro 解锁多个 jets、分享链接、评论和 Git worktree（多分支工作目录）等功能。

不过，有钱也不一定能装。官网文档写明，Mac 版要求 Apple 芯片和 macOS 26 或更新，Intel Mac 不支持；Windows 只支持 x64，Linux 提供 x64 AppImage。

实时协作、定时任务和扩展功能在官网标成“即将推出”，尚未上线。已经有设计资产的团队，可以从 Figma 导入 .fig 文件，但导入会丢掉原型交互、部分网格布局，变体也会拆成独立组件。

## 哪些话还只能听厂商说

Elyx 的演示和文档都来自团队自己。官网没有给出独立第三方测试，也没有公开用户数量、设计效率提升幅度或 AI 修改设计后的出错率。

“设计稿存进 Git 后，交接会消失”，是团队的目标，不是已经验证的结论。要让这套流程跑通，团队得配好 Git、模型账号、命令行和项目结构；设计师也得学会看文件、处理分支。

官网自己列了一张和 Figma、Paper、pen.dev 的对比表，结论当然指向 Elyx。表里说 Elyx 对智能体没有 MCP 那样的调用限制，但免费版一次只能开一个智能体；真实体验是否顺畅，需要用户装上以后才知道。

还有一层现实：Elyx 在卖 Pro 订阅，同时鼓励用户用自己的模型账号。模型调用走到你自己的账号，Elyx 不经手这笔费用；但用户越多、Pro 订阅越多，公司收入越高。这个利益关系，读者需要记在心里。

## 回到那块画布

回到开头那个设计师：他打开 Figma，是因为需要一块画布；他把设计交给智能体，是因为编辑动作正在换手。Elyx 押注的是，画布和 AI 不必二选一。

设计稿到底是云端软件里的一个链接，还是代码仓库里的一个文本文件？这个问题会决定 AI 怎么读设计、怎么改设计，也会决定设计师每天在哪块屏幕上工作。

12月17日之后，这个问题多了一个可下载的答案。Elyx 能不能让设计跟着代码一起跑起来，还要看接下来的使用结果。

## 参考资料

- [Elyx 团队：Design should live where your product gets made（2026-12-17）](https://elyx.design/updates/launch)
- [Elyx 官网：产品介绍、下载与定价](https://elyx.design/)
- [Elyx 的 X 帖文：结束测试并开放下载（2026-12-17）](https://x.com/elyxdesign/status/2133601987933405293)
- [Emanuel Sá 的 X 帖文（2026-12-17）](https://x.com/emanuelsa/status/2133603738699067737)
- [Elyx Docs：What is Elyx?（2026-12-20）](https://elyx.design/docs/get-started/what-is-elyx)
- [Elyx Docs：Setting up Elyx（2026-12-20）](https://elyx.design/docs/get-started/setting-up-elyx)
- [Elyx Docs：Importing from Figma（2026-12-20）](https://elyx.design/docs/get-started/importing-from-figma)
- [9to5Mac：Sketch co-founders launch Elyx, a free Mac app for designing with AI（2026-12-17）](https://9to5mac.com/2026/12/17/elyx-for-mac-sketch-creators/)
