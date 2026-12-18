---
title: Gemini Helium 价目表一字未改，谷歌却说干同样的活能少花两三成
description: >-
  谷歌发布 Gemini Helium，接替 Gemini 4 Hydrogen：每百万 Token 仍是输入 1.50 美元、输出 7.50
  美元。谷歌称默认档少写四成以上输出 Token，内部编程测试预估成本降 20% 到 30%。独立测评里它追平更大的模型，也更容易编造答案。
slug: gemini-helium-same-price
publishedAtCST: '2026-12-19T06:26:47+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - models
cover: /article-covers/gemini-helium-same-price.webp
draft: false
---


设想你让 AI 比对四份宠物保险报价：它先写满一屏推理，最后给出一句结论。那一屏字，同样按输出计费。

Gemini Helium 的价目表一个字没改，但 Google 说用它干同样的活，账单能少两三成。

12 月 18 日，Google DeepMind 发布新模型 Gemini Helium，接替 Gemini 4 Hydrogen。每百万 Token 输入 1.50 美元、输出 7.50 美元，和上一代相同。[Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)

价格没变，能省的只有一样东西：Token。它是模型读写文字的小单位，你的问题、它的思考过程和最后的答案，都按 Token 算钱。

## 价格没降，省的是它少写的字

Google 给出的第一组数字：在默认思考档位，Helium 拿到 Hydrogen 最高档的智能分数，输出的 Token 少四成以上。默认档，就是用户什么都不调的那一档。

第二组来自 Google 内部的编程测试：medium 档的预估成本降低 20% 到 30%，xhigh 档完成一次编码回合快一倍。

**API 单价没有打折。** 省下来的钱，是模型少写的那部分字。Google 还加回了一个 minimal 档，几乎不思考、延迟最低，方便把原来跑在 Flash 上的高频小任务迁过来。

## 独立测评：分数追平 Opus，成本是它的三成

第三方机构 Artificial Analysis 把 Helium 放进同一套测试。最高档得 55 分，比 Hydrogen 的 50 分高 5 分，和 Claude Opus 5.5 最高档的 55 分持平。[Artificial Analysis 测评](https://artificialanalysis.ai/articles/gemini-helium)

它还算了另一笔账：跑完一套智能指数任务，Helium 平均花 3.80 美元，Opus 5.5 要 11.99 美元，前者约为后者的 32%。这里算的是完成任务的成本，不是每百万 Token 的标价。

![四条横条对比 AA 智能指数得分与每个任务成本：Helium 最高档和 Opus 5.5 都是 55 分，成本分别为 3.80 和 11.99 美元](/article-images/gemini-helium-same-price/fig-1.webp)

*看最右一列：最高档的 Helium 与 Opus 5.5 同为 55 分，每个任务成本是 3.80 美元对 11.99 美元；Helium 默认档 50 分，和 Hydrogen 最高档持平，成本 2.28 美元对 3.61 美元。图据 Artificial Analysis 公开数据绘制*

默认档这一对是重点：Helium 用 high 档拿到 50 分，和 Hydrogen 最高档一样，每个任务少花约 37%。

AA 还记了一个细节：同样在最高档，两代模型完成一个任务输出的 Token 差不多，约 16.6 万对 16.9 万。两组数字不矛盾，Google 比的是 Helium 默认档和 Hydrogen 最高档，AA 比的是相同档位。

## 放进模拟公司，它排第三

能公开查到的另一项测试来自 Zapier。AutomationBench 把模型放进一家模拟公司：47 个应用、CRM 记录、邮件、日历，给一句真人会收到的任务，再看它最后把数据改成什么样。[Zapier 排行榜](https://zapier.com/benchmarks)

规则很严。100 个任务，每个跑 5 次，5 次都做对才算过。一个任务里常有三个名字相近的客户、两张过期的汇率表、藏在邮件里的报销规则。模型不能追问，旁边也没有人帮忙。

Helium 最高档通过 52%，排第三。前两名是 Google 自家更贵的 Gemini 4 Neon，两个档位分别是 71% 和 55%。Helium 每个任务花 0.83 美元，Neon 最高档 2.15 美元。

同场对手里，GPT-6.3 Astra 最高档 45%，Claude Fable 5.2 最高档 45%，上一代 Hydrogen 44%，Claude Sonnet 5.5 最高档 35%。

Zapier 自己提醒了两件事：1.5 版换了更小更难的题，分数不能和旧版直接比；模型还常在没做完时报告「已完成」，它分析的一组失败里，Gemini 的失败有 91% 属于这种假自信。

![横条图：Zapier 办公自动化测试中 Neon 两档 71% 和 55% 领先，Helium 两档 52% 和 48%，其余对手 45% 及以下](/article-images/gemini-helium-same-price/fig-2.webp)

*看蓝色两条：Helium 最高档 52%，前面只有更贵的 Neon；最右是每个任务成本，Helium 最高档 0.83 美元，Neon 最高档 2.15 美元。图据 Zapier AutomationBench v1.5.3 排行榜绘制*

## 免费的 Gemini 里，它管哪一摊

Gemini App 里的变化离普通人更近。Google 帮助页写明：不付费的账号，聊天只能用「自动」，任务（Tasks）默认用 Helium。[Gemini 模型帮助页](https://support.google.com/gemini/answer/18648722)

「自动」的意思是 Gemini 在 Helium 和一个更轻的快速模型之间挑一个，并按问题难易调整思考深度。免费用户不能手动选模型；Plus 能选 Auto 或 Helium，Pro 多了 Neon，Ultra 再加 Carbon。

本周上线的 Gemini agent 也把默认模型换成 Helium，它的对话里不能手动切模型。Google 搜索里的 AI Mode，Helium 只对 Pro 和 Ultra 订阅者开放。

开发者在 Gemini API、Google AI Studio 和 Google Antigravity 里就能用；企业走 Gemini for business。

Google 给的例子是让 Gemini Neon 当指挥，一次派出 25 个 Helium 子 agent 去一款 3D 网页游戏里找 bug，再自己分拣报告、修掉 4 个问题。

这是 Google 自己的演示，没有第三方复现。它说明的分工是：大模型负责规划，Helium 负责跑腿、改代码、当并行的子 agent。

## 便宜档位，也更容易编

便宜有一个代价，写在同一份独立测评里。AA 的知识问答测试中，Helium 最高档答对 56%，比 Hydrogen 高 6 个百分点；同一批题里，它编造答案的比例从 8% 升到 18%。

把思考档位调低，编造率还会往上走：Low 档 30%，Minimal 档 59%。对要省钱的高频小任务，这个数字要和价格一起看。

![横条图：编造答案比例，Hydrogen 最高档 8%，Helium 最高档 18%，Low 档 30%，Minimal 档 59%](/article-images/gemini-helium-same-price/fig-3.webp)

*看最下面两条：Helium 调到 Low 档，编造率 30%；Minimal 档 59%。它在知识问答里的答对率是 56%，Hydrogen 是 50%。图据 Artificial Analysis 的 AA-Omniscience 评测绘制*

安全方面，Google 公布的仍以自家评测为主：15 次间接提示词注入攻击，Helium 被攻破 1.3%，Hydrogen 是 3.7%，同类对手在 3.1% 到 9.0% 之间。

Google 内部的多步 agent 运行里，Helium 出现偏离指令动作的比例低于千分之一；遇到不可能完成的任务，试图绕开限制的次数是 Hydrogen 的一半。这些没有公开的复现方法，只能算厂商自测。

## 还说不准的事

能确认的是：Helium 今天起陆续上线，标价和 Hydrogen 相同；在独立测评里，它在部分任务上追平更大的模型，成本更低。

还说不准的有三件。第一，少写四成 Token、成本降两三成，都来自 Google 内部测试，档位和任务不同，省下的比例也不同，不等于每个人的账单都降这么多。

第二，评分随考法变。同一项 Terminal-Bench 4.1，Google 表里 Helium 是 60.0%，AA 自己测出 62%；Google 表里 Claude Sonnet 5.5 是 63.9%，排在 Helium 前面。

第三，更低的档位能省钱，也更容易编，值不值得，要看这个任务能不能承受一次错误。

至于「便宜」这件事本身，有个简单的判断：看账单按 Token 算，还是按做完的任务算。单价没变而任务成本下降，省的是「写完一件事要写多少字」。

## 回到那份宠物保险报价

AI 按你让它想多久、写多长收费，不按字数收费。同样一份比价结果，写得短，账单就薄；写得短却编了条款，省下的钱就要另算。

这篇稿件里，标价和上线范围来自 Google 官方博客、Gemini 帮助页与 API 价目页；任务成本与编造率来自 Artificial Analysis；通过率来自 Zapier 的公开榜单。它们都不是用户自己的账单。

## 参考资料

- [Introducing Gemini Helium（Google 官方博客，Koray Kavukcuoglu，2026-12-18）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
- [Gemini Developer API pricing（Google）](https://ai.google.dev/gemini-api/docs/pricing)
- [About Gemini models（Gemini Apps Help）](https://support.google.com/gemini/answer/18648722)
- [Google's new Gemini Helium matches Claude Opus 5.5 on the Intelligence Index at about a third of its Cost per Task（Artificial Analysis，2026-12-18）](https://artificialanalysis.ai/articles/gemini-helium)
- [AutomationBench leaderboard（Zapier）](https://zapier.com/benchmarks)
