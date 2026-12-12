---
title: Warp 公开自改进软件工厂：打分器给每次 agent 运行打 0–1 分，每隔几小时自动开 PR 修配置
description: >-
  Ben Holmes 12 月 10 日发文拆解 Warp 的自改进闭环：成本与每个合并 PR 的成本做量化基线，打分器用 LLM 评审给运行评级，自我改进
  agent 定时汇总失败样本并提交配置 PR。文中给出 Efficiency 与 Test Quality 两个打分器和一次真实的 Docker 依赖修复。
slug: warp-self-improving-software-factory
publishedAtCST: '2026-12-12T08:24:51+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/warp-self-improving-software-factory.webp
draft: false
---


12 月 10 日，Warp 的 Ben Holmes 发布一篇 9 分钟阅读的长文《How to build a software factory that self-improves》。文中有一个具体故障：Warp 桌面应用的一批任务没过效率打分，原因是沙箱里的 Linux 依赖没有安装，agent 一次次试错，补装工具，不向人报告。自我改进 agent 读到这批失败记录，给云端 runner 的配置提了一个 PR，补上安装命令，维护者批准合并。[原文](https://x.com/BHolmesDev/status/2130735556640362575)

自改进软件工厂靠两件事闭环：量化与打分器度量每次运行，自我改进 agent 定时把失败样本变成配置 PR。前者回答 agent 写得好不好，后者把答案变成改动。Holmes 的文章给出两个打分器的完整配置和一次真实的配置修复。本文按原文结构译出，数字和配置都对照了一手来源。

原文作者 Ben Holmes，Warp 员工，自称「The Whiteboard Guy and Factory Foreman」。本文由 JimLiu 编译，补充核对的段落另有标注。

![自改进闭环：任务运行、打分器评分、失败样本汇总、自我改进 agent 与配置 PR](/article-images/warp-self-improving-software-factory/loop.webp)

图为原创示意图。资料来自 [Ben Holmes 原文](https://x.com/BHolmesDev/status/2130735556640362575) 与 [Warp 工程博客](https://www.warp.dev/blog/engineering-self-improving-software-factories)。

## 软件工厂：把 agent 配置集中到一处

Holmes 的定义：软件工厂把团队的 agent 系统集中到一处，替代每个人机器上的私有配置。团队共同维护一份定义，共同度量，共同改进。

他强调「集中」这一条。各人用各人的本地方案，经验难以共享。CI、lint 规则和 Terraform 基础设施也是同一套思路：共享配置让最佳实践随每个 PR 累积。

集中还带来一份数据：团队与 agent 的全部对话。Holmes 的判断是，单个开发者的本机记录样本太少，看不出 agent 的强弱；有了共享数据，agent 才能找出系统的改进点。

## 先记录基线指标

度量从基线开始。Holmes 把这套指标类比后端基础设施里的 [DORA 指标](https://dora.dev/guides/dora-metrics/)，分成两类。

总量指标：总开销，拆成推理费用和算力费用。它们反映用量和 agent 的采纳情况，也能标出推理量异常高的对话。

效率指标：每个合并 PR 的成本。它把 token 开销变成可以优化的对象，手段是调整代码架构和模型选择。

指标的第一个用途是抓异常。Warp 的 Sathvik 12 月 4 日发帖说，Warp 的 iOS 工厂已有 4,000 多条云端 agent 运行记录，按 worker 类型画出成本分布后，几乎每一类都接近对数正态分布。有了每类任务的基线，成本偏离基线 3σ 的运行可以自动标记，交给人排查工具调用不稳、验证循环、空转沙箱这类基础设施问题。他本人说明这是进行中的实验。[Sathvik 原帖](https://x.com/vikvang1/status/2128643431765565696)

指标的第二个用途是基准测试。跟踪每个合并 PR 的成本之后，切换模型或给 agent 配置加规则是否影响成本，可以直接读数。共享配置还有一个好处：确定省钱方案后，全队的运行可以一起换模型。

## 打分器：让另一批 agent 给运行评级

成本量不出质量。Holmes 列出三个影响质量的要素：写好的技能，让 agent 读懂代码库、一次写出你会批准的代码；合适的环境配置，沙箱启动后 agent 少做工具调用就能开工；合适的阶段编排，引导 agent 走向更好的方案，又不用过度细碎的规则压住它。

这三项都带定性成分。他的原话是，「高效地浏览代码库」在一个任务里可能意味着 10 次工具调用，另一个任务里是 1000 次。

所以需要另一组 agent，也就是打分器。Holmes 的设计是 LLM-as-a-judge：你写评判标准，coding agent 一结束，打分器就评估这次对话的表现，生成摘要，并按你定义的 rubric 给出 0 到 1 的分数。有了分数，表现好的任务和表现差的任务可以分开。

## 两个打分器：Efficiency 与 Test Quality

Holmes 给出两个实例。Efficiency 评的是 agent 浏览环境的效率，扣分项包括指令不清导致的失败工具调用、后来又被覆盖的多余 diff，以及其他造成浪费的因素。Test Quality 评的是 agent 写测试的质量，既看覆盖是否足够、有没有漏掉边界情况，也看有没有冗余或同义反复的测试。

下面是 Warp Factories 里定义打分器的格式，节选自课程仓库的 [Efficiency 打分器](https://github.com/warpdotdev-demos/warp-learn-factory-checkpoints/blob/main/unit-3-lesson-1-measure-quality-with-scorers/scorers/efficiency/scorer.md)：

```yaml
---
name: Efficiency
description: ...
scope_mode: task
labels:
  - value: highly_efficient
    description: 'The task took a direct path: nothing re-read or re-run, independent steps batched, no work redone across stages.'
    score: 1
  - value: mostly_efficient
    description: 'The task slipped once or twice: a duplicated read, an early retry, or a small correction — with no knock-on cost.'
    score: 0.8
  - value: mostly_inefficient
    description: The task wasted effort repeatedly, or a stage caused a round of rework an earlier check would have prevented.
    score: 0.4
  - value: highly_inefficient
    description: 'Waste dominated the task: the same defect reworked across cycles, repeated user correction, or extended flailing / looping.'
    score: 0.2
passingScore: 0.5
samplingRate: 100
model: gpt-5-6-luna-xhigh
selfImprovement: true
---
```

Efficiency 打分器把任务分为四档，1 分与 0.8 分算通过，0.4 分与 0.2 分标记为失败并交给自我改进 agent。这个及格线写在配置里，`passingScore: 0.5` 是它的取值。

![Efficiency 打分器的四档评分与及格线](/article-images/warp-self-improving-software-factory/scorer-scale.webp)

图为原创示意图，数值取自课程仓库的 Efficiency 打分器文件。

三个关键属性值得拆开看。

分类与及格线：每个标签把一个定性档位映射到 0 到 1 的分数。

采样率：`samplingRate` 控制多少比例的已完成运行触发这个打分器。任务量大时可以调到 10 或 25 节省 token 开销，也可以保持 100，让每次运行都拿到评分。

自我改进开关：`selfImprovement: true` 把这个打分器的失败样本送进改进 agent。

Holmes 提到，每条评分规则各自占用一个上下文窗口。采样率设为 100 时，每次对话会启动两次轻量的 Luna 级 agent 运行，一次评效率，一次评测试质量。每次运行同时产出数值分数和定性报告：用分数筛出失败案例，再读报告找原因。

Test Quality 的分类更细：测试能抓住真实回归风险算 `well_tested`，覆盖足够但含冗余或同义反复测试算 `surplus_tests`，覆盖不足算 `missing_or_partial_coverage`，证据不足算 `insufficient_evidence`。证据不足的分数刚好落在及格线区间，汇总失败样本时会被忽略。[Test Quality 打分器](https://github.com/warpdotdev-demos/warp-learn-factory-checkpoints/blob/main/unit-3-lesson-1-measure-quality-with-scorers/scorers/test-quality/scorer.md)

本文核对的一处差异：课程仓库的两个打分器文件与原文片段一致，采样率 100、及格线 0.5。Warp 8 月 26 日的工程博客描述的内部效率打分器及格线是 1.0，平台默认采样率是 25%。两套数值用途不同，课程示例是教学配置，博客写的是内部工厂的设置。[Warp 工程博客](https://www.warp.dev/blog/engineering-self-improving-software-factories)

同一篇博客还给出一个内部案例：效率打分器抓到一次验证一行 CSS 修复的任务，agent 花了 275 次 computer-use 操作，反复截图和放大。这条记录说明打分器能发现人不会主动报告的浪费。Warp 博客列举的内部案例，未给出时间范围。

## 自我改进 agent：把失败样本变成 PR

打分数据集攒起来之后，失败要变成改进。小数据集可以人工逐条翻。Holmes 认为任务量到几百、几千、上万之后，人工盯不住隐藏的低效，值得做一个自我改进 agent。

做法可以很简单：一个按 cron 运行的 agent，检查每个打分器报告的失败。Holmes 建议每次运行至少攒够 10 个失败样本，避免对单条反馈过拟合。Warp Factories 里用打分器的 `selfImprovement` 开关决定哪些评分结果交给它复核。

这个 agent 需要对代码库和 agent 技能有完整权限。改技能文件是一回事，改代码和驱动 agent 的基础设施价值更大。它的产出是提出对技能、环境或编排配置的改动，交人评审合并。

Linux 依赖的案例属于后者。自我改进 agent 能读到云端 runner 的配置文件，于是给出了要加进 Docker 镜像的安装命令：

```yaml
platform:
  os: linux
  arch: x86_64
  linux:
    dockerImage: warpdotdev/dev-base:latest
  +setupCommands:
  +  - if [ "$(id -u)" = 0 ]; then S=""; else S=sudo; fi; $S apt-get update -qq && $S apt-get install -y -qq --no-install-recommends libglib2.0-0 libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2 libpango-1.0-0 libcairo2 xvfb || true
  +  - if [ "$(id -u)" = 0 ]; then S=""; else S=sudo; fi; $S apt-get install -y -qq --no-install-recommends libgtk-3-0t64 libx11-xcb1 libxtst6 libxss1 libxext6 libx11-6 libxcb1 || $S apt-get install -y -qq --no-install-recommends libgtk-3-0 libx11-xcb1 libxtst6 libxss1 libxext6 libx11-6 libxcb1 || true
```

Holmes 的描述是，这是一个零摩擦的 PR，维护者批准合并即可。他提醒团队要知道这些 PR 的存在：GitHub 仓库自带的 CODEOWNERS 可以把自我改进 agent 的建议路由给对的维护者。

本文判断：这段配置修复的可信度取决于打分器能不能持续抓到同一类失败。原文没有给出合并之后的通过率变化，Warp 的示例看板也不含这次修复的数据。

## 用指标看板闭环

打分记录还能回答一个问题：自我改进 PR 是否带来可测量的变化，各打分器的通过率是否改善。Holmes 认为这比自动记忆这类功能更容易验证，后者难以判断 agent 自己维护的记忆是否真的让系统变好。

把打分指标和每个合并 PR 的成本放在一起，成本和质量的关系也能看出来。Warp 提供一个只读示例工厂 [demo.warp.dev](https://demo.warp.dev/)，展示 Acme Engineering 虚拟团队的看板。

## 成为工厂工程师

Holmes 的判断：工程化 agent 系统会成为一项重要技能。团队共用一套系统，而不是各用各的 harness，每一次成本改进的收益都能放大。

想动手的读者可以看 Warp Learn 的 [Unit 3：Measure and improve](https://www.warp.dev/learn/build-a-self-improving-software-factory/measure-and-improve)。这一单元共四课：用打分器度量质量、关闭自我改进闭环、在真实任务上给模型做基准、给工厂配置做基准。Holmes 的上一篇文章讲的是工厂本身怎么定义，11 月 25 日发布。[上一篇文章](https://x.com/BHolmesDev/status/2125351601431089418)

## 来源与延伸阅读

- [Ben Holmes，《How to build a software factory that self-improves》，2026 年 12 月 10 日](https://x.com/BHolmesDev/status/2130735556640362575)
- [Ben Holmes，《How to build a software factory you'll actually use》，2026 年 11 月 25 日](https://x.com/BHolmesDev/status/2125351601431089418)
- [sathvik 关于成本异常检测的实验，2026 年 12 月 4 日](https://x.com/vikvang1/status/2128643431765565696)
- [Warp 工程博客《The missing self-improvement loop for software factories》，2026 年 8 月 26 日](https://www.warp.dev/blog/engineering-self-improving-software-factories)
- [Warp Learn Unit 3：Measure and improve](https://www.warp.dev/learn/build-a-self-improving-software-factory/measure-and-improve)
- [Efficiency 打分器完整文件](https://github.com/warpdotdev-demos/warp-learn-factory-checkpoints/blob/main/unit-3-lesson-1-measure-quality-with-scorers/scorers/efficiency/scorer.md)
- [Test Quality 打分器完整文件](https://github.com/warpdotdev-demos/warp-learn-factory-checkpoints/blob/main/unit-3-lesson-1-measure-quality-with-scorers/scorers/test-quality/scorer.md)
- [Warp Factories 只读示例工厂](https://demo.warp.dev/)
- [DORA 指标说明](https://dora.dev/guides/dora-metrics/)
