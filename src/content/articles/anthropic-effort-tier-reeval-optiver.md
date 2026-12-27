---
title: Opus 5.5 中档 75.7% 追平 Opus 5 超高档 75.0%：88 道题每档跑 5 遍，输出 token 少 53%
description: >-
  Anthropic 汇总六家团队评测新模型的做法：新模型一到先重测每个 effort 档位。Optiver 88 道题每档跑 5 遍，Opus 5.5 中档
  75.7% 追上 Opus 5 超高档 75.0%，输出 token 少 53%；Deloitte 最低档抓到 72% 已知缺陷，文末附最小复刻版评测表。
slug: anthropic-effort-tier-reeval-optiver
publishedAtCST: '2026-12-27T08:42:38+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/anthropic-effort-tier-reeval-optiver.webp
draft: false
---


88 道交易员考题，每个 effort 档位各跑 5 遍：Opus 5.5 中档 75.7%，Opus 5 开到超高档才 75.0%，输出 token 少 53%。

这是 Optiver 九月的内部测试，由 Anthropic 汇编成文，没有第三方复现。这家公司 12 月 17 日把六家团队评新模型的做法写成一篇指南：第一条不是换模型，而是把每个档位重测一遍。

能照着做的是一张五步表：用自己真实的工作出题 → 写下标准答案和评分标准 → 每个档位各跑多次 → 同时记分数、输出 token、时延和错在哪 → 谁都能满分的题退役。

## effort 不是想久一点

Anthropic 另有一篇讲 Claude Code 档位的文章（Lydia Hallie，7 月 7 日）：effort 决定的不只是想多久，还包括读多少个文件、做多少验证、一个多步任务推到哪一步才回头问你。

档位高，模型读文件、跑测试、反复检查的动作就多；档位低的时候，它宁愿先找你要上下文，也不肯花 token 自己摸。

指南第二部分写，effort 决定模型在作答前做多少推理、检查和探索，档位越高通常 token 越多，给工作找到合适的默认档，就是质量与成本之间那条线。

一个能核对的旁证：Artificial Analysis 的模型页在技术规格一栏写着「默认 effort：medium」。

## 四个档位，两代模型，一张表

交易公司 Optiver 用的卷子就是它招交易实习生的那份：88 道题，覆盖市场机制、衍生品定价、风险与对冲；不开工具，每个档位完整做 5 遍。

![四个 effort 档位上两代模型得分对照的横向条形图，中档一行被加粗：Opus 5.5 75.7%，Opus 5 72.0%](/article-images/anthropic-effort-tier-reeval-optiver/fig-1.webp)

*看图：加粗那行是中档。Opus 5.5 中档 75.7% 对上 Opus 5 超高档 75.0%，输出 token 少 53%；横轴从 60% 起，否则差距看不出来。图源：本文制图，数据出自 Anthropic 引述的 Optiver 内部测试（2026 年 9 月）*

官方写的成本口径是「约一半的推理预算」，输出 token 少 53%。这句只讲输出 token，不讲账单。

同一批人另有一套编程代理题：两代模型都开高档，判分结果相当，Opus 5.5 的代理轮次少 31%，输出 token 少 21%。

第三方给出的是同方向的曲线。Artificial Analysis 把 Opus 5.5 拆成五档各测一遍，智能指数从低档 32、中档 45、高档 48、超高 54 到最高 55。

![五个 effort 档位的智能指数与每任务成本对照图：低档 32 分、1.16 美元，最高档 55 分、12.22 美元](/article-images/anthropic-effort-tier-reeval-optiver/fig-2.webp)

*看图：绿柱是智能指数，橙柱是每个指数任务的成本。中档到最高，指数多 10 分，成本从 2.91 美元涨到 12.22 美元。图源：本文制图，数据出自 Artificial Analysis 模型页（2026-12-27 读取）*

换算一下：中档到最高档，多 10 分，每个任务的成本变成 4.2 倍；超高到最高只多 1 分，多花 4.82 美元。

这套指数由 9 项公开评测拼成，和 Optiver 的 88 道题不是同一张卷子，两边的数不能相减，只能当方向一致的旁证。

## Deloitte 的最低档，Factory 的默认档

Deloitte 的两种活是查代码缺陷、分析业务问题并给建议。每类任务先定一条质量线，再找「每次都过线」的最低档。

查代码这一项，Opus 5.5 在最低档抓到 72% 的已知缺陷，Opus 5 高档是 56%；业务分析上，Opus 5.5 在很多题上最低档就达标，每来一类新活就重跑一次评测。

这些缺陷是 Deloitte 自己造的题目，不是公开缺陷库。Deloitte Consulting 的 CIO Carl Bennett 说他们看什么：「我们看平均值，也看模型答错的那几道。漏掉一个 bug、算错一个数，都可能要命。」

他们还算人改答案的时间。Bennett 的另一句：「答案便宜了，但要重跑一遍或者花更多时间修，这份活的总成本可能更高。」

Factory 做企业用的编程代理，技术员工 Zimu Li 说默认档选「成本与结果最平衡」的那一档；Opus 5.5 中档在内部评测追平 Opus 5 高档、输出 token 少 20% 到 25%，这是他们第一次把 Anthropic 的模型默认开到中档。

Box 做内容管理，用专家写的测试用例给交付物打分，不是客户真实内容；每条标准带权重，还埋了陷阱——自信说出材料里没有的东西，要扣分。Opus 5.5 用三分之一的 token 达到 Opus 5 同样的质量。

## 出题用真实工作，打分要算漏报

Rogo 给投资银行和私募做 AI 平台。它的 BigFinance Bench 有 928 道开放式研究题，由 52 位金融从业者出题，估值、可比公司、并购、盈利质量、筛选都在里面。

15,656 条评分标准由 12 位资深审核独立复核，每题平均 17 条加权标准，评的是研究质量、概念用对没有、推导严不严，不是只看最后那个数。题是开卷的，模型像做金融的人一样用工具。

Rogo 应用 AI 的 Alex Wang 说：「答案错了但推导干净，一分钟能改；答案对了却没有推导，没法信，也就没法用。」Rogo 的题面向投资银行与私募，别的行业搬不过去。

对冲基金 Walleye Capital 把题放在研究员平时用的环境里跑：真实的代码检出、真实的市场数据。中央股票量化研究工程负责人 Frank Corrao 说，公开基准帮不上什么忙，因为它不跑在自己的数据、代码和惯例上。

Deloitte 查代码时把漏报和误报一起统计。Bennett 说，只数抓到的 bug，等于奖励一个什么都举手问的模型；只数误报，一个什么都不说的模型会显得很干净。

Box 每次运行都记 token、成本、完成时间、调了哪些工具，还把同一道题重复跑几遍——客户会把同一件事在每份合同、每张发票上跑一遍。

Box 的 AI 产品副总裁 Yashodha Bhavnani 说：「跑一遍告诉你它能做什么，反复跑才告诉你它会做什么。」她补了一句，不一致丢掉的不只是一份坏交付，还有你对好交付的信任。

指南开头举的例子说明分数有多脆：SWE-bench Pro 的一个子集，Opus 5.5 解出 89.9%，Fable 5.2 是 93%，文章写这些小差距有时来自基础设施噪声，不是性能。

Anthropic 2 月 5 日的工程文验过这件事：Terminal-Bench 2.0 上，资源给得最多和最少的两种配置差 6 个百分点（p<0.01）；调参时还有多达 6% 的题因容器出错失败，与模型会不会做无关。

这是 Anthropic 自己的实验，量的是评测环境噪声，不是模型差距。

本号 12 月 25 日写过同方向的 [90% 通过率门禁 16 次全放过](https://ai.concitech.org/articles/pydantic-evals-ci-quality-gate/)：两次改坏退款政策的改动，16 次运行一次都没拦住。

## 题目会过期

Optiver 的市场数据题要判断几个行情源的成交消息哪些值得合并，消息带纳秒时间戳，转成普通浮点数会四舍五入，把下游分析歪成一种不存在的规律。

Opus 5.5 注意到自己第一次算出的结果「异常规整」，回头查原始时间戳，发现是舍入，换成全精度重算：拿到 96.3%，Opus 5 是 93.2%，输出 token 少 39%，8 个被测模型里排第一。

Optiver 高级 AI 工程师 Rohan Mirchandani 说，这是之前没有任何模型抓到过的点，看到有模型发现并处理对，「很有意思，也让人兴奋」。

这道题原本是那个评测里模型最后还会稳定失败的几项之一，现在接近饱和。Optiver 打算在同一领域另造一套更难的题；Rogo 加题和退役用同一个标准：新能力出现就加，所有模型都能满分的题就退役。

Rogo 应用 AI 的 Alex Wang 说：「把评测当产品，别当成一次性的报告。」另一句更像口号：「评测该是每家公司做 AI 的执念。」

## 最小复刻版：十道题，四个档位，三遍

不用先搭一套 928 道题的基准。挑你上周真的自己做过的 10 道活：改一个 bug、做一段估值、审一份合同。

每道题自己写 3 到 5 条评分标准，手工写下参考答案。Box 那条可以借：答案里自信说出材料没有的东西，扣分。

然后每个档位各跑 3 遍（Optiver 用 5 遍）。每遍记 4 列：得分、输出 token、时延、错在哪一类——漏了，还是多报了。

一行一笔，长这样：`task, effort, run, score, output_tokens, latency_s, error_type`。

跑完看三件事：哪个档位分数不再涨（Deloitte 的「能稳定达标的最低档」）、同一档位三遍差多少（Box 的一致性）、哪些题所有档位满分（该退役）。

新模型来了，只重跑这张表，别急着改工作流。Optiver 和 Factory 都落在同一个动作上：不是换模型，也不是把档位开到最高，而是把每个档位重新量一遍。

边界得写清楚：六家团队的数字是各自的内部测试，由 Anthropic 汇编，对比的是 Opus 5.5 和 Opus 5，不是后来那一代；Optiver 的 88 道是招实习生的笔试，不是生产里的活。

「约一半的推理预算」讲的是推理预算，不等于账单减半；Artificial Analysis 的成本是它按各家 API 价格算的加权平均，指数由 9 项公开评测拼成，会随版本更新，这里读的是 2026 年 12 月 27 日那一版。

六家团队也不是随机抽的：一家交易公司、一家对冲基金、一家咨询公司、三家软件公司，都是愿意把评测当产品做的团队。

最后留一个数：那一版里，超高到最高，指数从 54 涨到 55，每个指数任务的成本多了 4.82 美元。

## 参考资料

- [Anthropic：How to evaluate new models: four best practices from six teams（Sara Mote，2026-12-17）](https://claude.com/resources/articles/how-teams-evaluate-new-models)
- [Anthropic Engineering：Infrastructure noise in agentic coding evals（2026-02-05）](https://www.anthropic.com/engineering/infrastructure-noise)
- [Anthropic：Choosing a Claude model and effort level in Claude Code（Lydia Hallie，2026-07-07）](https://claude.com/resources/articles/claude-model-and-effort-level-in-claude-code)
- [Anthropic Engineering：Demystifying evals for AI agents（2026-01-09）](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [Artificial Analysis：Claude Opus 5.5 — Intelligence, Performance & Price Analysis（分档图表，2026-12-27 读取）](https://artificialanalysis.ai/models/claude-opus-5-5)
- [本号旧稿：90% 通过率门禁 16 次全放过：Pydantic 把 Agent 评测改成发布前的必过检查（2026-12-25）](https://ai.concitech.org/articles/pydantic-evals-ci-quality-gate/)


延伸阅读 · [Claude Code 专题](https://concitech.org/topics/claude-code)
