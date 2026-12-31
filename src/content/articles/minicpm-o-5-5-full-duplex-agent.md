---
title: 跑工具时还能插话改口，面壁MiniCPM-o 5.5把内存压到7.58 GiB
description: >-
  12月23日先放API、29日开源Apache-2.0权重，35B-A3B模型用时分复用把看画面、说话和调工具排进同一时间线；但在Apple芯片Mac本地部署指南里，官方仍建议关掉工具调用以防语音卡顿，多步任务交由AgentBus后台协同Codex与Claude
  Code。
slug: minicpm-o-5-5-full-duplex-agent
publishedAtCST: '2026-12-31T08:27:28+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - models
cover: /article-covers/minicpm-o-5-5-full-duplex-agent.webp
draft: false
---


语音助手开始查资料或改文件时，对话往往卡在等待结果那一刻。你刚想插话改条件，它要么听不见，要么整轮任务重来。

12月29日，面壁智能开源了35B-A3B全双工全模态模型MiniCPM-o 5.5的权重，用时分复用在同一时间线里交错看画面、说话与调工具，BF16 权重已在 [Hugging Face](https://huggingface.co/openbmb/MiniCPM-o-5_5) 以 Apache-2.0 协议放出。

这对想把实时语音和屏幕理解塞进本地设备的开发者有直接影响，但问题也跟着来了：跑工具时怎么不断线？35B 参数真能在端侧本地跑顺吗？

## 六天时间线，与端侧怎么先跑起来

根据 [GitHub 中文 README](https://github.com/OpenBMB/MiniCPM-o/blob/main/README_zh.md) 的更新记录，面壁智能先在 2026 年 12 月 23 日上线 MiniCPM-o 5.5 API 和在线体验平台，6 天后的 12 月 29 日才在 GitHub 公开技术说明、部署指南与模型权重。

开源范围覆盖 BF16 原始权重以及 GGUF、AWQ、GPTQ、INT4 量化版本，同时提供仅支持图文的 DSpark 草稿模型。若要直接在 Apple Silicon Mac 上本地体验，官方给出了两条开箱路径。

第一条路径是用桌面客户端 [CPM-o Desktop](https://github.com/OpenBMB/CPM-o-Desktop) 一键部署。按其 [本地部署说明](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/local-o55.zh-CN.md)，系统推荐 32 GB 统一内存并预留 50 GB 磁盘空间，下载约 23 GiB 的 Q4_K_M 主模型与 9 个语音视觉组件，再转换为 LES 格式。

第二条路径是按 [llama.cpp-omni 部署指南](https://github.com/openbmb/llama.cpp-omni/blob/main/docs/SKILL.md) 手动拉起引擎、网关与前端三层服务。

```bash
./build/bin/llama-omni-server -m <work>/models/MiniCPM-o-5_5-Q4_K_M.gguf \
  --moe-slot-bank 256 --moe-decode-window 48 -ngl 99 -c 16384 -b 2048 -ub 512 \
  -t 4 --seed 123 --host 127.0.0.1 --port 19095
```

```bash
./start.sh local 9529 ws://127.0.0.1:8066/v1/realtime --disable-fc
```

注意第二条命令末尾的 `--disable-fc`。在llama.cpp-omni的Apple芯片Mac部署指南里，官方实测开启工具调用每1秒语音需约1.25秒算力、会拖卡语音，因此默认要求加--disable-fc。

这份指南披露了两组实测调优数字：按照 llama.cpp-omni 官方 Apple Silicon 部署指南在 M5 32GB Mac 上运行 Q4_K_M 量化权重的实测调优记录，开启工具调用时每 1 秒语音需要约 1.25 秒算力，超出实时预算 25% 并导致语音卡顿；关闭工具调用仅需约 0.8 秒。

环境变量对延迟同样敏感。打开复用解码专家缓存的环境变量 `LLAMA_MOE_KEEP_DECODE=1` 后，跨帧专家缓存命中率从 77% 升到 93%；开启首音加速 `OMNI_TTS_RETRY_FIRST=1` 后，首句语音输出从 2.1 秒降到 0.9 秒。

不过，这是特定机型（32 GB 统一内存）和单会话 Q4_K_M 路径的实测值，不代表云端多卡 GPU 部署的表现。

如果是 Linux 多卡 GPU 环境，官方 [vLLM-Omni 部署文档](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5/vllm_zh.md) 给出了两张 80 GB H100 的双工示例配置，开启 `--omni` 与语音输出后即可走完整的工具调用与插话流程。

## 时分复用和普通「打断式语音助手」差在哪？

市面上多数「可打断语音助手」靠语音活动检测（VAD）硬切：系统听见人声就强行停掉当前播报，或取消正在等的工具调用，把上下文切回文本接口重新排一轮。

MiniCPM-o 5.5 基于 OmniAgent-Flow 架构，换成了时分复用（TDM）机制。模型把实时音视频感知、语音生成、变长思考推理与工具调用切成时间片，交错排进同一条时间线。

![时分复用TDM时间线对比与端侧LES 2.0及算力边界](/article-images/minicpm-o-5-5-full-duplex-agent/fig-1.webp)

*看上下两条时间线：传统助手在调工具时必须暂停交互，MiniCPM-o 5.5 把感知、说话和调工具切在同一时间轴上；右下对照出了 32 GB Mac 端开启与关闭工具调用的实时预算线。图源：Concitech 自绘，数据来自 OpenBMB MiniCPM-o 与 llama.cpp-omni 官方文档*

因为全双工一直在线，工具还在跑的几秒或几分钟里，模型不会闭眼闭麦，而是继续看摄像头或屏幕画面。用户突然补充条件、改主意，模型能在同一会话里接住新意图并调整输出。

单靠模型切时间片还不够，35B-A3B MoE 模型塞进移动设备，更大的坎在专家权重调度与内存。面壁智能在 README 里给出的解法是 Lookahead Expert Scheduling 2.0（LES 2.0），把跨层专家前瞻调度从解码阶段扩展到预填充全阶段。

按面壁智能在 README 中披露的 LES 2.0 端侧优化与 M4 iPad 本地运行自测，内存占用从 42.4 GiB 降到 7.58 GiB（降幅 82%），P95 决策延迟从 2.28 秒降至 0.88 秒，官方称可在 M4 iPad 上本地实时运行。

不过这里要划清一条边界：该数据为厂商自测，未公开量化位数、输入分辨率与是否开启工具调用等测量条件，且暂无第三方复现。结合前文 M5 Mac 上开工具调用会超时卡顿的记录，端侧实时与全功能并行之间依然有算力墙。

## 前后台拆开：DuFlex 管交互，AgentBus 派活给 Codex

既然单卡或端侧在本地同时跑「全双工听说」和「复杂多步工具」容易撞上实时预算，OpenBMB 在应用层把两条活拆开了。

第一层是面向交互定制的 [DuFlex 范式](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/DuFlex.md)。开发者不再靠外部状态机硬编码每一轮切换，而是通过轻量 Harness 直接配置三件事：上下文里持续喂哪些音视频流、模型何时开口或静默执行、以及工具结果用语音播报还是结构化界面卡片展示。

第二层是桌面客户端 [CPM-o Desktop](https://github.com/OpenBMB/CPM-o-Desktop) 的前后台分离架构。按其 [运行时架构文档](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/architecture.md)，MiniCPM-o 5.5 专注前台，每秒走一步，只负责实时看屏幕、听说话、响应打断和调用轻量工具。

![CPM-o Desktop 前后台与异步消息总线架构图](/article-images/minicpm-o-5-5-full-duplex-agent/fig-2.webp)

*看底部两条活动条：前台 MiniCPM-o 5.5 按秒推进并一直保持聆听与回复，后台任务模型按分钟执行多步推理和工具，中间只靠异步消息总线传委派、追问、进度和结果。图源：面壁智能（OpenBMB / CPM-o-Desktop）*

遇到写代码、跑命令行或长程检索，前台通过 `delegate_task` 把请求扔上异步消息总线 AgentBus，交给单独配置的后台大模型或命令行智能体接手。

按照 [本机智能体文档](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/sub-agents.zh-CN.md)，通过 ACP 协议接入的 CLI 档位包括 Codex、Claude Code、OpenCode、OpenHands、Grok 与 DeepSeek Harness。

这意味着你可以一边和前台对话，一边让后台的 Codex 或 Claude Code 在隔离的 Git worktree 里改代码；中途想改需求或叫停，话说完就由 AgentBus 路由给对应任务，不必等后台跑完。

![CPM-o Desktop 对话与后台授权界面截图](/article-images/minicpm-o-5-5-full-duplex-agent/fig-3.webp)

*看右栏的后台任务队列：当后台要执行 file_write 写文件或拿不准会议时段时，会弹出授权卡与单选提问卡，用户可以点选也可以直接开口回答，不打断左侧正在进行的多任务对话。图源：面壁智能（OpenBMB / CPM-o-Desktop，演示数据）*

这一设计补上了实时交互和强推理之间的断点：前台不需要亲自扛下长程编码，后台也不需要阻塞语音时间线。当然，桌面端接入的 Codex 和 Claude Code 仍以本机用户权限运行，官方也提醒高风险操作应放进隔离工作区。

## 评测分数与尚未证明的部分

在全双工与智能体能力评测上，面壁智能官方评测表对 100B 参数以下全双工与智能体能力的对比（对照 GPT-Live-1、Doubao-Seed-Realtime-1.0 与 Gemini 4 Live）显示了一组核心得分。

在该表里，MiniCPM-o 5.5 拿到 Omni-StreamingEval 76.6 分、FDB v1.5 86.4 分、FDB v3 60.0 分、OmniLiveAct 35.0 分。

对比同表其他模型，GPT-Live-1 在 FDB v1.5 与 FDB v3 上分别为 80.1 与 45.0 分；Doubao-Seed-Realtime-1.0 在 Omni-StreamingEval 上为 61.5 分；Gemini 4 Live 在 FDB v3 上为 59.0 分。

差距最大的是工具行动基准 OmniLiveAct：MiniCPM-o 5.5 得到 35.0 分，另外三款对比模型只有 2.3 至 6.3 分（GPT-Live-1 标为 N/A）。

但全部榜单均为厂商自评，且在同一张表里 MiniCPM-o 5.5 并非全项领先，例如在 OmniInteract 上得到 54.4 分，低于 Doubao-Seed-Realtime-1.0 的 65.2 分。

官方表脚还注明，FDB v1.5 为四项任务平均分，FDB v3 与 OmniLiveAct 为 pass@1 口径，Gemini 4 Live 采用默认思考强度。

此外，官方自称「全球首个原生全双工全模态智能体模型」，目前没有独立第三方复现报告。面壁智能开源了权重与推理、桌面端代码，并未公开训练数据细节；其官网技术博客（openbmb.cn）为前端动态渲染页面，本次未能逐段核对，所有技术事实均以 GitHub 与 Hugging Face 官方仓库为准。

如果你手头有 32 GB 内存的 Apple Silicon Mac，现在就可以拉取 GGUF 权重体验全双工语音对话；若想把语音实时控制和后台改代码接在一起，建议直接走 CPM-o Desktop 的 AgentBus，把复杂工具留给云端模型或本机编程智能体。

## 参考资料

- [Hugging Face：openbmb/MiniCPM-o-5_5 模型卡与权重](https://huggingface.co/openbmb/MiniCPM-o-5_5)
- [GitHub：OpenBMB/MiniCPM-o 中文 README](https://github.com/OpenBMB/MiniCPM-o/blob/main/README_zh.md)
- [GitHub：llama.cpp-omni Apple Silicon 部署指南（SKILL.md）](https://github.com/openbmb/llama.cpp-omni/blob/main/docs/SKILL.md)
- [GitHub：MiniCPM-o 5.5 vLLM / vLLM-Omni 部署文档](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5/vllm_zh.md)
- [GitHub：DuFlex 全双工智能体交互设计说明](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/DuFlex.md)
- [GitHub：OpenBMB/CPM-o-Desktop 仓库主页](https://github.com/OpenBMB/CPM-o-Desktop)
- [GitHub：CPM-o Desktop 运行时架构说明](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/architecture.md)
- [GitHub：CPM-o Desktop 本地部署 MiniCPM-o 5.5 Q4_K_M 指南](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/local-o55.zh-CN.md)
- [GitHub：CPM-o Desktop 本机编码智能体（Codex / Claude Code）接入说明](https://github.com/OpenBMB/CPM-o-Desktop/blob/main/docs/sub-agents.zh-CN.md)
