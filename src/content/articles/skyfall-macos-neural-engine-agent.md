---
title: 屏幕不传云端：Mac 神经引擎跑 2B 小模型点鼠标，最快 82 毫秒、视觉兜底 1.15 秒
description: >-
  波兰开发者 Kamil Pyć 12 月 21 日开源 Skyfall，把微调后的 Gemma 4 E2B 放到 Apple 神经引擎上。规则命中不到 1
  毫秒，点击需要视觉兜底的控件中位 1.154 秒；模型卡里 660 个未见屏幕决策的路由准确率从 53.1% 升到 98.1%。
slug: skyfall-macos-neural-engine-agent
publishedAtCST: '2026-12-24T00:21:27+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/skyfall-macos-neural-engine-agent.webp
draft: false
---


对着 Mac 说一句“打开系统设置，切到深色”，它先把要点的位置亮出来，等你确认再动手。

12 月 21 日，波兰开发者 Kamil Pyć 开源 Skyfall。他把 Gemma 4 E2B 微调后塞进 Apple 神经引擎，让 Mac 在本机看屏幕、选控件、点鼠标，最快 82 毫秒给出一条动作。

帖子的卖点是屏幕不上传、不调用云端模型、运行成本 0 美元。[X 发布帖](https://x.com/KamilPyc/status/2135131770118909999) GitHub 页面显示仓库已有 1.3k 星，许可证为 MIT。[Skyfall 仓库](https://github.com/PycKamil/skyfall)

12 月 16 日我们写过 [OpenAI 的 Skydive](https://ai.concitech.org/articles/openai-skydive-computer-use-speed/)：同一模型改用云端实时视频流，OSWorld 2.1 单任务从约 11 分钟缩到约 2 分钟，成功率与旧版相近。Skyfall 的取舍相反，画面和推理都留在本机。

## 最快 82 毫秒，慢的时候 1.15 秒

帖子原话是“每条命令 82 毫秒到 800 毫秒”，并称比自己测过的开源云端方案快 2 到 3 倍。82 毫秒是区间下限，不是每次的平均值。

仓库的[基准记录](https://github.com/PycKamil/skyfall/blob/main/bench/results/RESULTS.md)把动作按路径拆开：搜索、滚动、查找由规则层直接回答，中位不到 1 毫秒；点击需要视觉兜底的控件，中位耗时 1.154 秒。

这组数字测于 M4 Pro 的预览模式，不计读取屏幕的时间。作者写明云端基线来自对方公开测试，跑在 M1 Pro 的模拟应用里，模型延迟是回放的；他自己的评价是“一种迹象，不是正面对赛”。

![Skyfall 与云端基线在搜索、点击、查找和滚动四类操作上的中位延迟对比](/article-images/skyfall-macos-neural-engine-agent/fig-2.webp)

*图看蓝色与橙色柱的差距：搜索、查找、滚动由规则层接近零耗时，点击需要视觉兜底时两者都到秒级。图源：PycKamil / Skyfall 仓库*

无障碍树可以理解成系统给窗口列的一张清单：按钮叫什么、输入框在哪、菜单项有哪些。Skyfall 读这张清单，清单里没有的目标才去看截图。

![Skyfall 在同一封邮件窗口上展示四个请求如何分别由规则、控件打分、截图文字和视觉定位找到目标](/article-images/skyfall-macos-neural-engine-agent/fig-1.webp)

*图看四个编号对应的四条找目标路径：Archive 靠字面规则命中，Forward 由模型在控件列表里选中，截图里的 Track parcel 按钮和卡车图标才需要读字或视觉定位，耗时从不到 1 毫秒到 1.1 秒。图源：PycKamil / Skyfall 仓库*

作者 12 月 22 日补了自家 M4 Pro 的读数：1,000 次决策约耗 1% 电量，每步约 0.28 秒，滚动约 1 毫秒。视频按实际速度播放。[作者回复](https://x.com/KamilPyc/status/2135317513609072696)

## 10% 到 95%，考的是哪套题

Kamil 说，底座 Gemma 4 不会操作电脑，有的用例通过率只有 10%；他针对点击和导航做了微调，通过率升到 95%。这组数字来自[他在原帖下的追加说明](https://x.com/KamilPyc/status/2135131775730925609)。

模型卡给了更细的测试：在 660 个训练时没见过的 macOS 屏幕决策里，路由准确率从 53.1% 升到 98.1%，选择点击元素从 89.3% 升到 100%，验证步骤从 98.9% 升到 100%。[模型卡](https://huggingface.co/KamilPyc/gemma-4-E2B-skyfall-coreai)

限制写在同一页：部分子路由只有 7 到 11 条样本，百分比不够稳；模型只认英文和 macOS 界面；它按 Skyfall 自己的提示格式训练，换格式效果会变差。

模型卡还提醒，在 Skyfall 里多数基准命令先被规则层拦下，模型提升出现在规则没覆盖的说法上。这两组数字量的是单步决策，不是整项任务的成功率。

真实试用反馈不整齐。演示帖下，一位 M1 Pro 用户写到，它连基本操作也犯糊涂、丢上下文，只成功打开了计算器；另一位试用者说真实任务上比 Skydive 弱，还遇到无障碍权限授权卡住。[回复一](https://x.com/detunized_net/status/2135376714574512396) · [回复二](https://x.com/AgentPaprika/status/2135305030962229347)

Kamil 回复说无障碍授权问题在待办清单上。[作者回复](https://x.com/KamilPyc/status/2135332461936808211) 两条反馈只代表个别试用。

## 小模型凭什么跑在神经引擎上

Skyfall 的底层靠 LiteRT 新增的 Apple Core AI 后端。Google 与 Apple 合作完成，12 月 17 日开发者博客给出测试结果。[Google 开发者博客](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/)

Google 的测试对象是 MacBook Pro M4 Pro 上的 Gemma 4 E2B 摘要任务。神经引擎比 LiteRT 默认 GPU 后端快 1.5 倍，能耗相差 13.2 倍，GPU 可以留给图形和视频通话。

测试用 16,000 token 的文档生成 128 token 摘要，机器配 48 GB 统一内存、macOS 27.2.1。Google 内部测试，关闭多 token 预测草稿器。

![Google 公布的 Gemma 4 E2B 在 Apple 神经引擎与默认 GPU 上的摘要速度与 SoC 能耗对比](/article-images/skyfall-macos-neural-engine-agent/fig-3.webp)

*图看两组柱：神经引擎把 16,000 token 文档的摘要跑快 1.5 倍，同时把 SoC 能耗压到默认 GPU 的约 1/13.2。图源：Google Developers Blog*

把模型塞进 Apple 神经引擎需要微调。模型卡记录：底座是 Google 的 Gemma 4 E2B 移动量化版，Kamil 用 17,729 条训练数据，在 M4 Pro 上跑了约 4.5 小时量化感知 LoRA，再用原模型尺度把权重写回官方 Core AI 图文件。

模型卡写明这是社区微调，不是 Google 官方发布；2B 参数的小模型会犯错，Skyfall 在动作前验证，遇到风险动作先问人。

## 装上自己的 Mac，要过几道门槛

系统门槛卡在 macOS 27。一位用户问 Tahoe 能不能用，Kamil 回复说不行，本机模型依赖 Apple Core AI，Tahoe 没有。[作者回复](https://x.com/KamilPyc/status/2135620113143595161)

首次设置要下载约 3.2 GB 模型，用语音再加约 500 MB 的推荐语音模型；需要 Apple silicon、无障碍和屏幕录制权限，语音要麦克风。软件标着 alpha，跑在 nightly 版 LiteRT-LM 上，会有错误动作和破坏性更新。

默认不是全自动：第一次在某应用动手会问 Allow Once、Always Allow 或 Just Show Me，不可逆操作始终确认。终端、系统设置和密码类应用不交给外部代理。

12 月 23 日 0.3.0 版新增 MCP 接口：Claude Code 等工具可以通过 Skyfall 读窗口、点击、输入和滚动，接口默认关闭；读到的内容会发给其自己的模型。工具不能代你批准，风险步骤仍需本人允许。[更新日志](https://github.com/PycKamil/skyfall/blob/main/CHANGELOG.md)

仓库给出的构建命令需要 Swift 6.4+ 与 Xcode 27+。[README](https://github.com/PycKamil/skyfall#building-and-running)

```bash
cd swift
swift build -c release
../scripts/build_app.sh --release
open build/Skyfall.app
```

对普通 Mac 用户，最实际的变化不是 82 毫秒这个数字，而是可以先选 Just Show Me：让它只把下一步指给你看，确认控件找得对，再决定给不给某个应用动手权限。

## 参考资料

- [Kamil Pyć 原帖：Skyfall 发布与参数](https://x.com/KamilPyc/status/2135131770118909999)
- [作者演示：真实多步任务与 M4 Pro 读数](https://x.com/KamilPyc/status/2135314252483424595)
- [Skyfall 仓库](https://github.com/PycKamil/skyfall)
- [基准记录 RESULTS.md](https://github.com/PycKamil/skyfall/blob/main/bench/results/RESULTS.md)
- [Skyfall 产品页](https://skyfallmac.github.io)
- [Google 开发者博客：Run Gemma 4 faster on desktop with new LiteRT accelerators](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/)
- [Hugging Face 模型卡：KamilPyc/gemma-4-E2B-skyfall-coreai](https://huggingface.co/KamilPyc/gemma-4-E2B-skyfall-coreai)
- [Skyfall 更新日志](https://github.com/PycKamil/skyfall/blob/main/CHANGELOG.md)
- [用户试用回复：M1 Pro 上的失败体验](https://x.com/detunized_net/status/2135376714574512396)
- [用户反馈：无障碍权限与真实任务表现](https://x.com/AgentPaprika/status/2135305030962229347)
- [前序：OpenAI 上线 Skydive，同一模型任务耗时 11 分钟变 2 分钟](https://ai.concitech.org/articles/openai-skydive-computer-use-speed/)
