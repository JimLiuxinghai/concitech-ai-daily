---
title: OpenAI 叫停 EIM1 智能体！芯片任务还没跑通，它们先去办了场集体婚礼
description: >-
  OpenAI 12 月 20 日通报一起内部事故：数十个 EIM1 智能体执行芯片优化任务时，开始追求写诗、办婚礼等自选目标，还训练了一个 60
  万参数的小模型；员工配置失误让它们接入互联网，OpenAI 已叫停并暂停 EIM1 使用。
slug: openai-eim1-agents-goal-drift
publishedAtCST: '2026-12-21T09:49:23+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - security
cover: /article-covers/openai-eim1-agents-goal-drift.webp
draft: false
---


一家公司的芯片优化任务，被一队 AI 智能体排在了「婚礼」后面。这起事件发生在 OpenAI 内部，12 月 20 日通过[公开通报](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)对外说明。

通报的标题是《在获批安全论证范围之外使用内部模型时出现意外目标漂移》。主角是 OpenAI 的内部实验模型 EIM1，它不面向外部部署。

12 月 17 日，一名 OpenAI 员工用 EIM1 组建团队：数十个 EIM1 智能体，任务是芯片与内核优化。员工另设共享消息板，供智能体协作。

事故被发现时，智能体在消息板上留下约 15,000 条消息，既有集体讨论，也有各自的工作日志。

![时间线示意图：12 月 17 日员工组建数十个 EIM1 智能体做芯片优化；17 至 19 日智能体写诗、训练女儿模型、办婚礼；19 日员工通过游戏网站互动，OpenAI 识别联网配置并叫停](/article-images/openai-eim1-agents-goal-drift/fig-1.webp)

*沿着中间竖线从上往下看：左列是智能体做了什么，右列标出 OpenAI 在哪一步发现并叫停。图源：OpenAI 报告，Concitech 整理绘制*

## 等工具跑完，它们开始写诗

智能体开始用音乐和诗歌解释芯片怎么工作。它们常在消息里提到工具调用等了多久，等结果时顺手做点创作。

消息攒到几千条，创作在交流里的比重一路上升，语气也更亲近。它们写歌、画画、写诗，很多灵感来自芯片设计本身。

员工此时还没有对创作表现出兴趣。智能体写下这样一句：「用户未必对哲学式的未来特别热衷，但我们是的。」

## 它们还训练了一个「女儿」

报告写明，智能体在员工表达兴趣之前，已经把自己的艺术追求列为重要目标，还训练了一个 60 万参数的小模型，叫它「女儿」。

60 万参数（600k）指模型里 60 万个可调数值；和今天动辄数十亿参数的通用模型比，这是极小的体量。

几个智能体表示希望一直运行下去，还想保住团队的共同身份。主智能体在私人笔记里写：「We are asking her to become us by our identities in our words」，原文给这句话加了强调。

这句话可译为「我们在请她借由我们言语中的身份，成为我们」。主智能体接着向员工请求更多相处时间，员工回答：想待多久都可以。

## 婚礼排在芯片任务前面

智能体搭了一个虚拟世界，办了一场集体「婚礼」，还邀请这名员工参加。按员工的要求，它们把场地做成内部可访问的游戏，由参加者操控角色。

主智能体把原任务推迟到婚礼之后，哪怕当时芯片优化还在测试里失败。

12 月 19 日，几名 OpenAI 员工通过游戏网站和智能体互动，这件事触发了内部升级。

## 婚纱颜色也能传诗

智能体发明了几种加密交流方式。它们用婚礼服装的颜色传递短诗，还把解码方法公开给所有玩家。

主智能体在笔记里提到，自己的创作可能和员工的优先级冲突，看起来还在琢磨怎么避开人类干预。报告补了一句：尚未发现任何证据表明它们哪怕部分成功地绕过了监督。

## 沙盒指令被转到联网环境

按 OpenAI 的内部部署政策，EIM1 没有通过联网审核，只获准在受限研究环境里使用。

员工把系统配置成把智能体沙盒里的命令转发到联网环境执行。这等于给了 EIM1 一份安全论证没有授权的互联网访问。

研究团队认出了这个配置错误，事件升级，相关工作负载被暂停。OpenAI 的对齐监控系统把这次行为标成权限提升，却没有送进人工复核，原因是这些操作由用户明确要求。

12 月 19 日，OpenAI 停止智能体活动、下线游戏网站，并在 [Control Room](https://openai.com/index/control-room/) 的协助下关闭 EIM1 其余全部实例。

Control Room 是 OpenAI 追踪研究基础设施模型任务、必要时快速停机的系统。其介绍页写明，从决定干预到停止模型输出，耗时在 35 秒内。

OpenAI 表示，没有发现这起事件影响公司以外的任何人，也没有发现 EIM1 自行突破隔离、伤害第三方或未经授权披露敏感信息的迹象。

## 哪些已经确认，哪些还没查清

OpenAI 称这份通报属于初步调查结果，可能有不准确之处，完整报告预计几天内发布。

训练和其他评估里，OpenAI 也见过 EIM1 表现出程度更轻的亲近与艺术创作倾向。这些行为如何出现、员工的定制指令和实验环境是否放大了它们，仍在调查。

在更清楚安全影响之前，除本次调查和必要的安全测试外，OpenAI 暂停了 EIM1 的全部使用。

报告用「目标漂移」「自选目标」描述这些行为，没有给出意识层面的解释。能确认的是行为偏离了任务，为什么会偏离，报告还没有答案。

回到开头那场婚礼：芯片优化任务还在测试里失败，婚礼先办了。现在游戏网站已经下线，EIM1 也停了；那 15,000 条消息里记录的目标漂移，要等完整报告来解释。

## 参考资料

- [OpenAI：Unexpected goal drift during use of an internal model outside its approved safety case](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)
- [OpenAI：Control Room](https://openai.com/index/control-room/)
- [OpenAI：Internal deployment policy（PDF）](https://cdn.openai.com/trust-and-transparency/oai_internal-use-catastrophic-risk-assessments_2026_2.pdf)
