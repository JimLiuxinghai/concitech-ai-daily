---
title: 不换模型，AI 给自己改提示词：谷歌 Harness² 让 Agent 最高涨 11.5 分
description: >-
  谷歌云 AI 研究院开源 Harness²：模型权重冻结，让 Agent
  在任务里自己改系统提示词、记忆、技能和工具说明，靠同一任务上的对照执行挑出有效修改。三个职业基准、四种配置，单步最高提升 11.5 分。
slug: harness2-recursive-agent-harness
publishedAtCST: '2026-12-19T21:08:42+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/harness2-recursive-agent-harness.webp
draft: false
---


12 月 18 日，一位中文 AI 博主在 X 上贴出一段提示词：把它和仓库地址一起丢给 Codex，Agent 就会学着改自己的配置。

谷歌把改提示词这件事交给了 AI 自己：模型权重一个不动，只让 Agent 在任务里改自己的提示词、工具说明、记忆和技能，再把有用的部分留下来。

这套框架叫 Harness²，来自谷歌云 AI 研究院（Google Cloud AI Research）与西北大学。论文 10 月 9 日上传 arXiv，代码以 Apache 2.0 协议放在 Google Research 的 GitHub 仓库。

这位博主平时用 Claude Code 和 Codex 干活，遇到 AI 反复犯同一个错误，要手动改规则、补提示词、调 Skills。他写道，这套框架把优化工作也交了出去。

## 先说什么叫 harness

可以把它想成给新员工配的入职手册和工具箱：手册写怎么做事，工具箱放能用的工具，抽屉里还有上次踩坑记下的笔记。

模型是那个人，harness 是手册加工具箱。同一个人，手册写得顺不顺手，干出来的活差别很大。

论文里的 harness 指模型外面这一整套：系统提示词、护栏、记忆、技能、工具说明、脚本、子代理、插件，一共 8 个部件。

## 分数涨在哪，涨了多少

谷歌在三个职业任务基准上测：WorkBuddy-Bench 考办公、网页和编程交付物，JobBench 考完整职业任务，LAB 考法律工作。

模型固定为 GLM-5 和 Gemini 3.5 Flash，外面各套 OpenCode 和 Codex 两种初始 harness，一共四种搭配。

分数最高的单项在 WorkBuddy-Bench：GLM-5 配 OpenCode，三域平均分从 64.2 升到 75.7，涨 11.5 分，单次改进就做到。

Gemini 3.5 Flash 在同一个基准上涨 5.1 分；JobBench 上 Gemini 涨 4.5 分；LAB 的 Partial 通过率上 GLM-5 涨 11.8 个百分点。

11.5 分是什么概念？配好 harness 的 GLM-5 拿到 75.7 分，高过 Gemini 3.5 Flash 用原始配置的 72.4 分。

论文给了标准差：GLM-5 的 75.7 分上下浮动 2.2 分，Gemini 的 72.4 分上下浮动 0.9 分，取三次运行的平均。

![WorkBuddy-Bench 三域平均分对比：GLM-5 从 64.2 升到 75.7，Gemini 3.5 Flash 从 72.4 升到 77.5](/article-images/harness2-recursive-agent-harness/fig-1.webp)

*看蓝柱和灰柱的差距：同一个模型、同一套初始 harness，只换了优化后的配置。图据论文表 1 数据自绘，满分 100 分。*

## AI 怎么给自己改配置

论文写明改进不依赖标准答案：同一任务先跑基础配置，再让两版候选配置各跑一遍，按执行表现的差异决定合并哪几处修改。

一版候选改做事流程，比如要求先清点全部输入、写完文件再打开核对；另一版补领域知识，比如加一份对账用的技能。

两版跑完，负责合并的角色把有帮助的改动拼成最终配置，再执行一遍交活。论文把这三步叫提案、试跑、合并。

任务结束后，提升级递归把采用的配置和这次的教训写进改进库；下个任务从基础配置重新开始，但改进者会先读这本库。

![Harness² 的两层循环：冻结的模型加上 8 个可编辑部件，任务级先提案、试跑、合并，提升级再把配置和教训写进改进库](/article-images/harness2-recursive-agent-harness/fig-2.webp)

*看上下两个框：上面只负责当前任务，下面把这次的经验留给下一次。依据论文第 2 节与图 3 自绘。*

拆开看，拿掉改进库，WorkBuddy-Bench 掉 3.1 分、JobBench 掉 1.8 分；拿掉限定角色，掉 2.9 分和 3.7 分；不做合并，掉 1.6 分和 1.9 分。

多次试跑还能继续涨：并行递归 k=5 在单步之上再加 2.9 到 3.9 分（WorkBuddy-Bench）、3.0 到 4.2 分（JobBench）、2.6 到 6.7 个百分点（LAB）。

## 改配置的不一定是更强的模型

论文主实验里的改进者用的是 Claude Opus 4.8，比被测的 GLM-5 和 Gemini 3.5 Flash 强，这是读者容易忽略的一点。

作者又试了同模型既干活又改配置：五个模型在三个基准上分数都涨，GLM-5 在 LAB 上涨 13.7 分，Opus 5 涨 3.3、5.5、3.0 分。

博主帖子里说最高涨 11.5 分、支持 Codex 和 OpenCode、有不用 API Key 的本地 Demo，三处都对得上仓库和论文。

## 代价，和还没证实的事

每次改进要多跑几遍任务、多开几轮改进会话，token 跟着涨。论文把这点画进算力与分数的取舍，Harness² 在帕累托前沿上，但多花的算力没有消失。

分数靠执行表现的差异来判断，执行本身会波动，改进者和执行者也可能带着同样的偏见，论文写明了这两点。

它不保证改对，也不保证这次改好的配置能搬到别的任务上。

仓库 README 还有一条提醒：执行器联网不受限，Codex 运行时关闭沙箱，公开的评分细则可能被搜到；跑评测前要先设置网络限制。

README 同时写明，这是研究代码，不是谷歌官方支持的产品。

Demo 不用模型密钥，但装它要 Linux、Python 3.12 和 uv；跑带模型的基准要 Node.js 20+ 与 Google Cloud CLI，法律基准要 Pandoc 和 Poppler，办公基准要 Docker。

## 回到那条帖子

博主在帖子末尾建议，先别急着花钱换模型，看看自己的 Agent 到底配成了什么样。

他的提示词要求先跑官方 Demo，挑 3 个常做任务对比成功率、耗时和 token，再设迭代上限和回滚。

这套做法是他的建议，不是官方流程。论文支持的结论更窄：在三个职业基准上，让模型在外面这一圈自己改配置，分数能涨；涨多少，看任务、模型和愿意多花多少算力。

## 参考资料

- [Harness²: Recursive Agent Harnessing for an Open World（arXiv:2610.14224）](https://arxiv.org/abs/2610.14224)
- [google-research/harness2（GitHub，Apache 2.0）](https://github.com/google-research/harness2)
- [Harness² 项目主页](https://harness2.github.io)
