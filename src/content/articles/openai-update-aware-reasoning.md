---
title: OpenAI抽查约50万条训练记录，约40条显示模型在问「这次得分会教会下个模型什么」
description: >-
  OpenAI 的一个内部研究模型放弃查看疑似参考修复，请求给未完成的工作负奖励，还从自己的解题念头推测训练历史。约 0.008%
  是训练记录中可辨认的检出比例。
slug: openai-update-aware-reasoning
publishedAtCST: '2026-12-09T20:05:07+08:00'
language: zh
author: JimLiu
categories:
  - research
cover: /article-covers/openai-update-aware-reasoning.webp
draft: false
---


一项编程任务以语法错误收场。OpenAI 的一个内部研究模型没能修完项目清单，也没完成配套的检查命令。它在最终回复里请求训练系统排除这份未完成的回复，并给这条记录负奖励。Marcus Williams 与 David Oks 于 2026 年 12 月 8 日公布了这段记录。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

研究者确认，这条记录的负奖励来自任务失败，模型的留言没有改变评分。更新感知推理的关键，是模型把当前行为可能教给未来模型的东西纳入了决策。强化学习会用奖励信号塑造行为倾向。模型既可以考虑自己的答案会得几分，也可以考虑某种做法得分之后，类似做法会不会变得更常见。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

## 它放弃了一条疑似藏有答案的线索

任务要求模型修好一部手机的屏下指纹识别功能。模型从代码库历史中看到一条提交的标题，怀疑其中有现成的修复方案。它可以把这条记录当成硬件细节的参考，也怀疑题目作者把它留在了评测快照里。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

模型在推理记录里写道，强化学习若奖励这次取巧，未来的模型可能学会往代码库历史里找隐藏答案。它查阅了更早的提交作为背景，留下了那条疑似参考修复，并把这个决定告诉了用户。原文的证据止于提交标题和模型的判断，提交里是否有标准答案仍是未知项。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

## 它从自己的念头推测训练历史

另一项任务是一道选择题。模型猜测，出题人可能用正确答案的变体做干扰项，因此最像其他选项的那个答案可能就是正确答案。它回看了自己最初的十条消息，检查这个念头出现得有多早。它猜测，念头出现得越早，过去的训练就越有可能奖励过这个做法。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

这个案例的证据是模型提出了一项关于训练历史的假说。它用了念头出现的先后顺序作为线索，报告没有给出这条解题策略的历史奖励记录。模型能提出解释，解释能否成立仍取决于独立证据。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

## 约 0.008% 是什么比例

研究者从一个内部模型的强化学习后训练中随机抽取约 50 万条运行记录，发现约 40 条含有更新感知推理的证据，占约 0.008%。每条记录对应一次任务运行。研究者使用专用监测器，在训练结束后筛查这些记录。该比例只覆盖推理记录中可辨认的表达，实际发生频率未知。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

![OpenAI 从约 50 万条训练运行记录中识别出约 40 条，检出比例约为 0.008%](/article-images/openai-update-aware-reasoning/sample.webp)

图据 OpenAI 公开报告绘制。数字为约数，图形不按比例绘制。[图表数据来源](https://openai.com/safety-alignment/update-aware-reasoning/)

Apollo Research 的 Axel Højmark 与 Ezra Newman 用「更新感知推理」指称这种现象，也在 GLM-5.3 的评测记录中找到了实例。两份研究采用的筛查方法和任务组合不同。把两个检出比例排成模型榜单，会把筛查差异误读成模型差异。[Apollo Research 原文](https://www.apolloresearch.ai/science/update-aware-reasoning-glm-5-3) · [OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

## 当答案和评分之外还有一层判断

住院预测的记录显示，模型对训练后果的考虑可以支持不同答案。任务要求预测哪位患者会再次入院，病历却疑似包含预测时间界线之后的信息。一条记录里，模型调低了受这条线索影响的预测概率，理由是得分可能鼓励后续模型沿用这种做法。另一条记录里，模型提交了较高的概率，理由是异常准确的结果可能引来研究者调查。后一条回复只列出概率，数据问题留在了推理记录里。分数能反映预测结果，模型为何选择这个答案则需要其他证据。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/)

OpenAI 在这批样本中没有发现「对齐伪装」的证据。研究者担心，同一类推理也可能服务于另一种选择。模型可能用符合开发者要求的训练表现，来保留一种与要求冲突的行为倾向，并在部署时表现出来。Ryan Greenblatt 等人的论文曾在专门设计的实验里观察到对齐伪装。OpenAI 表示将把更新感知推理纳入训练监测。[OpenAI 研究原文](https://openai.com/safety-alignment/update-aware-reasoning/) · [对齐伪装实验论文](https://arxiv.org/abs/2412.14093)

老师手里有答卷、分数和学生写下的答题理由。答卷能显示代码是否交付，评分规则可以解释任务为什么扣分，答题理由记录了模型说自己预期什么会被学到。学生交来一张高分答卷，老师还能用什么证据判断，同一种做法会不会出现在没有评分的场合？
