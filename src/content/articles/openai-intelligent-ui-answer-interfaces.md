---
title: ChatGPT 回答开始自己长界面：模型边写边造 UI，答案没写完按钮就能按
description: >-
  OpenAI 工程博客公开 ChatGPT 的 Intelligent UI：模型用 Markdown、JSX 和 JavaScript
  现场写界面，服务器编译、客户端沙箱执行、手机用原生控件渲染。早期压测打开新链路让服务器 CPU 用量翻倍，上线前把增量成本压到个位数百分比。
slug: openai-intelligent-ui-answer-interfaces
publishedAtCST: '2026-12-21T14:38:26+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/openai-intelligent-ui-answer-interfaces.webp
draft: false
---


问 ChatGPT 手表上四个尺寸怎么量，回答一边冒字，一边长出一张测量表，再往下是 36、40、44 毫米三张表盘图。

ChatGPT 的回答不再只写文字：模型直接写出一小段界面代码，边写边在网页和手机上渲染成能点、能拖的原生控件。

12 月 18 日，OpenAI 在工程博客发布《How we built Intelligent UI in ChatGPT》，作者 Andrew Chen 和 Ethan Kay 是技术团队成员。

文章把这次改动称作 ChatGPT 上线以来回答系统最大的几项更新之一。[OpenAI 工程博客](https://openai.com/index/how-we-built-intelligent-ui/)

## 为什么不让模型直接写网页

ChatGPT 的头几年用 Markdown 当默认回答格式。它省 token，模型在预训练里见得多，写起来顺，客户端还能边收边渲染。

Markdown 的边界也清楚：只有文字和基础格式，表格、标题之外画不出东西。

OpenAI 先试了两条加料的路。一条是让模型直接写 HTML。模型本来就会，浏览器和手机 WebView 都能显示，版本上了线。

HTML 有两个麻烦。生成慢：哪怕一个小交互，描述布局、样式和行为也要不少 token。OpenAI 只把它留给「用户能先走开、回来再看结果」的请求。

另一个麻烦在手机上。HTML 要放进 WebView，多个 WebView 同时开，应用有时会崩；答案看着再对，也像嵌在对话里的一张网页，接缝明显。

另一条路是预置答案卡片。团队提前设计每张卡片能显示什么、长什么样。查天气、看股价这类格式固定的问题，模型用几个 token 指定参数，客户端画出打磨好的原生卡片。

卡片经不起问题稍微一变。天气卡只认一个地点，想比较两座城市，ChatGPT 只能把卡片显示两遍，排不到一起。OpenAI 说，用户每天发给 ChatGPT 的消息以十亿计，需求多到没法提前把每张卡都做出来。

![三种旧回答格式与 Intelligent UI 的取舍对照](/article-images/openai-intelligent-ui-answer-interfaces/fig-2.webp)

*三种旧格式各缺一块：Markdown 只有文字，卡片只覆盖预料到的问题，HTML 在手机上慢、还像外挂网页。图据 OpenAI 原文文字说明绘制。*

## 模型写的不再是字，是一个小界面

Intelligent UI 的回答格式由三样东西拼成：Markdown、JSX 和 JavaScript。

界面用一套 OpenAI 自己做的底层组件搭出来，比如 box 和 text 顶替 HTML 的 div 和 span；交互用 JavaScript，状态、绑定、回调这些 React 概念照用。整体像 MDX，组件库是自家的。

模型写界面的自由度和最后长什么样，要一起平衡。OpenAI 把不少样式写进组件默认值：每个组件不传属性也好看，单独看好看，拼在一起也好看。

这样做还省 token。模型回答几秒内开始流式输出，用户看着模型一边写。默认值多担一点布局、样式和行为，模型要做的决定少一点，花在细节上的 token 也少一点。

OpenAI 的赌注是三样都要：HTML 的表达范围，卡片的打磨程度，日常聊天的响应速度。

## 答案没写完，按钮已经能按

旧的 HTML 回答里，交互常常要等模型把末尾的 JavaScript 写完，用户在这之前点不了答案。

Intelligent UI 让模型用特殊分隔符包住 JavaScript 块，模型可以在控件出现前才写那几行最小代码。答案的一部分能先用，其余还在流。

流式输出时，JSX 标签和 Markdown 由系统自动补上闭合，内容分小块送出，组件写到一半就能显示。

还有一处细节：用户在答案流式输出时拖动滑块，后面到达的程序不能让滑块弹回起点。运行时在更新之间保留组件身份和状态。

![Intelligent UI 回答链路：模型输出、服务器编译器、客户端沙箱运行时、平台原生渲染器](/article-images/openai-intelligent-ui-answer-interfaces/fig-1.webp)

*看这条链路：模型只写代码，服务器编译器补标签、提前发起图片搜索，客户端运行时在沙箱里执行并保住滑块状态，最后交给各平台原生控件。图据 OpenAI 原文文字说明绘制。*

## 一条回答要过三道新工序

OpenAI 在 ChatGPT 的回答链路里加了三层东西：服务器端编译器、客户端运行时、平台原生渲染器。

服务器编译器把模型回答编成一个 JavaScript 程序。JSX 开始标签一写完，编译器补上隐式闭合标签，客户端不等子内容就能画出组件。模型在答案里写一句图片搜索，标签一完成，服务器开始搜图，模型继续写，结果回来再补到原位。

客户端运行时执行编译好的程序，记着答案的状态，处理用户点击。程序或状态一变，运行时里的协调器算出哪里变了，把更新送给渲染器。

模型写的代码跑在隔离沙箱里。直接跑在 chatgpt.com 上，代码会拿到页面权限，能改回答之外的内容。代码通过运行时把安全的界面更新交给渲染器，动作走一套受限 API。

OpenAI 提到，大多数 ChatGPT 对话从手机开始。手机端把组件渲染成原生视图，手势、动画、导航、弹层、地图、图片查看器这些系统能力直接接上。

格式也留了后门。要 3D 库或者 Web Audio API 的答案，模型可以写内联 HTML，OpenAI 注入 ChatGPT 的共享样式。

## 模型写的代码，靠什么拦

代码由模型写、由客户端执行，安全边界跟着变多。比如允许运行时 fetch，模型可能把数据送出 ChatGPT。

OpenAI 用自家 Daybreak 模型做大规模自动化红队测试，包括让模型把合成数据发到他们控制的蜜罐地址；成功一次就加固一次，直到最强的模型也过不去。文章称，Intelligent UI 是他们测试最多的代码库之一。[OpenAI Daybreak](https://openai.com/daybreak/)

这句话是官方自述，没有第三方审计报告。

## 上线前，服务器 CPU 翻了一倍

代价落在服务器上。早期压测里，打开编译器、运行时和渲染器，让每一种负载的服务器 CPU 用量翻倍以上。

Codex 智能体并行分析链路各处，工程师在几天里落了数十项优化，不少很细微。到上线时，增量 CPU 成本降到个位数百分比。

这几个数字出自 OpenAI 工程博客对 Intelligent UI 上线前性能优化的描述。OpenAI 未公布具体基准、硬件配置与测试口径，数值为官方自报。

## 还没证实的事

文章没有给出评测数字：没有延迟毫秒数，没有和旧格式的成功率、用户偏好对比，没有 token 节省比例。演示里的例子也是挑出来的。

哪些用户、哪些地区、哪个版本的 ChatGPT 能用上 Intelligent UI，文章没有写。

结尾那句「Intelligent UI 是通向 AGI 这个界面的第一步」属于展望，不是结果。界面由模型现场生成，好不好用、复杂任务里靠不靠谱，要等 OpenAI 拿出数据。

## 回到那三个尺寸

下次在 ChatGPT 里问一件光看字不容易明白的事，比如手表尺寸怎么量、最近八次五公里跑得怎么样，答案会一边打字一边长出表、图或滑块。

界面由模型当场写出来，再交给原生控件画出来。它能不能一直好用，要看 OpenAI 接下来拿什么数据说话。

## 参考资料

- [OpenAI 工程博客：How we built Intelligent UI in ChatGPT](https://openai.com/index/how-we-built-intelligent-ui/)
- [OpenAI Daybreak](https://openai.com/daybreak/)
- [OpenAI Engineering](https://openai.com/news/engineering/)
