---
title: 95% 工作搬进 Projects，几乎不开终端：Claude Code 作者公开 12 条新用法
description: >-
  Boris Cherny 说自己已经半年把活搬到云端，Auto 模式默认开着，并贴出 verify 技能文件。Anthropic 的 Auto 模式测试有
  1,053 名付费测试者，属于公司自己的数据。
slug: boris-cherny-claude-code-workflow
publishedAtCST: '2026-12-24T08:12:22+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/boris-cherny-claude-code-workflow.webp
draft: false
---


Boris Cherny 一年前教人开 5 个终端页签。现在他说，自己已经把 95% 的工作搬进 Projects，5% 放在 Slack 的 Tag，CLI 几乎不开了。

他是 Claude Code 的作者。12 月 24 日凌晨，他在 X 连发 14 条贴文讲每天的用法。两天前他刚写过 Claude 写了 Anthropic 接近 100% 的合并代码，[那篇讲为什么快](https://ai.concitech.org/articles/software-singularity/)；这篇讲人怎么把活交出去。

## 上午派活，下午它在等人批

一年前的同一周，他的第一条建议是同时开 5 个 Claude，给终端页签编号 1 到 5，靠系统通知知道哪个需要输入。[旧帖](https://x.com/bcherny/status/2007179832300581177)

现在他一次只开几个 Projects，扔进去的是大任务，比如截图里的“做一个本地出口代理”。Claude 自己调度子代理干活，需要帮忙时才冒泡找他，一天干得比单个会话多。

![Claude 桌面端 Projects 任务界面](/article-images/boris-cherny-claude-code-workflow/fig-1.webp)

*看右边任务栏：这个叫“缩短云会话默认站点列表”的任务停在“Waiting on you”，左边是等审批的改动清单，底部标着 Opus 5.6。图源：Boris Cherny X 贴文截图*

其余 5% 交给 Slack 里的 Tag。他承认不少同事仍然偏爱命令行，“没有一种适合所有人的方式”。

云端那一条更彻底。两年前 Claude Code 的卖点是跑在本地，后来他受不了：笔记本不能合盖，多个本地检出一堆要清理的 git worktree，并行跑几个 tsc 能把电脑跑崩。

大约半年前，他把全部工作搬上云。配好之后 Claude 能连续跑几小时、几天甚至几周不用人盯着。本地会话只留给本地活，比如调试很慢的 Wi-Fi、清理硬盘。

![Claude 会话运行位置选择界面](/article-images/boris-cherny-claude-code-workflow/fig-2.webp)

*看菜单里的三行：Cloud、Local、Other machines。他说除本地专属任务外，其余会话都选 Cloud。图源：Boris Cherny X 贴文截图*

这些是 Boris Cherny 的个人工作方式，不是团队统计或行业数据。

## 点 yes 点烦了，让第二个 Claude 来批

第 3 条是 Auto 模式。每次 Claude 要跑命令都弹窗问能不能执行，他嫌一下下点 yes 太累。Auto 模式用第二个 Claude 判断这次工具调用该不该放行，放行后 Claude 可以连续干很久。

他在帖文里说 Auto 模式免费、所有套餐默认带。Anthropic 的产品文章写得更细：8 月 14 日起 Pro、Max、Team 的新会话默认进入 Auto，Enterprise 和 API 仍需管理员主动开启。

文章还写了退路：拦截触发时，Claude 通常自己换条路或直接来问；连续 3 次、单个会话累计 20 次被拦，就退回人工审批。

Anthropic 对 Auto 模式的内部测试公布了 1,053 名付费测试者、内部与第三方红队、提示注入评测和生产会话分析，结论是每项指标都不输人工审核；用户平时会放行 97% 的权限请求；用 Auto 的 Teams 和 Enterprise 客户多交约 25% 的 PR。

这些测试由 Anthropic 自行公布，没有独立复现。

Boris 补了一个用法：Auto 误拦时运行 /permissions，可以告诉它只放行这一次或以后都放行，用得越久它越准。

## 他重复了一年前的一条：让 Claude 自己看到报错

12 条里只有第 4 条被他标为“和一年前一样重要”：给 Claude 一个端到端检查自己工作的办法。可以是桌面应用内置的 iOS 模拟器，可以是 Chrome 扩展让它点网页，也可以是起一个装着服务的 Docker 容器。

他的做法是写一个叫 verify 的技能，放进对应目录的 .claude/skills/ 文件夹。一个仓库可以有很多个，还能嵌套，Claude 会自己找对的那个。[第 4 条贴文](https://x.com/bcherny/status/2135821789733499201)

![verify 技能文件内容截图](/article-images/boris-cherny-claude-code-workflow/fig-3.webp)

*看这份 .claude/skills/verify/SKILL.md：它要求从 apps/cli 构建并运行 CLI，再试各种会把它弄坏的操作。图源：Boris Cherny X 贴文截图*

文件里写得像了一张验收清单：先 bun run build，再运行 CLI 试怪输入、半路按 Escape，最后说清跑了什么、看到什么。如果没构建成功或起不来，就把报错贴出来。

上周本站写过 Addy Osmani 的说法：没有验证回路，人只能同时看一两个 Claude；有了能自己跑的检查，可以同时开几十个。[那篇拆了五条合格检查的标准](https://ai.concitech.org/articles/testing-coding-agents-osmani/)

## 提示词给短，规矩写进仓库

第 6 条讲提示词。他说旧模型需要一步一步交代并盯着，现在像对同事一样给个高层目标就行。以修不稳定测试为例：

```text
Bad prompt: "audit every unit test in tests/unit/ and run them 5 times to find flaky tests. record results in results.txt. then start a new agent to check each result. then give me the list so I can confirm and tell you which tests to fix."

Good prompt: "fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly."
```

第 8 条把产品规矩写进仓库：docs/PRODUCT.md、docs/DESIGN.md、docs/SECURITY.md。他说威胁模型最有用，不写清楚安全边界，Claude 会往最坏处想，变得过度保守。

第 7 条把常用工具接进来：GitHub、Datadog、Slack、BigQuery、Google Docs。Claude 判断失误时，他先问一句“它还需要什么上下文”。

第 5 条是 routines，按时间表自己跑：删死代码、对应用做模糊测试找崩溃、把已上线的实验内联、修不稳定的测试、优化 CI、减小打包体积、更新文档。

第 9 到 11 条是审查、优化和讲解。他说 Anthropic 内部大多数代码审查、修测试修构建、批准 PR 都由 Claude 做，自己把审查放在 CI 里，也可以在工作会话里运行 /code-review medium。

Anthropic 的工程文章给了口径：6 月到 9 月，Claude Code 团队合并的 PR 数量翻了一倍多，被撤回的比例降了四成以上；公司主仓库每天合的改动从 5 月约 2,500 个涨到 9 月超过 30,000 个。这些是 Claude Code 团队自己的数据，没有拆分审查工具单独贡献多少。[工程文章](https://claude.dev/blog/solving-code-review-at-anthropic/)

产品页说多数审查在 6 到 10 分钟内出结果，并称多数 PR 收到实质意见的比例从 16% 升到 54%。[Code Review 产品页](https://claude.com/product/code-review)

最后一条留给野心：别只让它修一个测试，让它修全部测试并保持通过；别只修一个 bug，让它盯着反馈队列逐个修好、验证。他说自己常觉得要求太难，那就一两个月后再试一次。

对读者最有用的，可能是那个不起眼的 verify 文件夹。95% 是他自己的安排，而让 Claude 先跑一遍、看到报错再改，是多数人今天就能放进仓库的一步。

## 参考资料

- [Boris Cherny 原帖：How I use Claude Code today（2026-12-24 北京时间）](https://x.com/bcherny/status/2135821781680509089)
- [第 4 条贴文：给 Claude 一个检查工作的办法与 verify 技能截图](https://x.com/bcherny/status/2135821789733499201)
- [一年前的用法贴文（2026-01-03 北京时间）](https://x.com/bcherny/status/2007179832300581177)
- [Anthropic：Auto mode is now the default in Claude Code for Pro, Max, Ultra, and Team plans](https://claude.com/resources/articles/auto-mode-default-in-claude-code)
- [claude.dev：How the Claude Code team does code review（2026-10-15）](https://claude.dev/blog/solving-code-review-at-anthropic/)
- [Claude Code Review 产品页](https://claude.com/product/code-review)
- [本站旧稿：Claude Code 负责人：Anthropic 近 100% 代码已由 AI 写](https://ai.concitech.org/articles/software-singularity/)
- [本站旧稿：Anthropic 工程师：Claude Code 九成代码由 Claude 写，没测试只能开 1 个，有测试能开几十个](https://ai.concitech.org/articles/testing-coding-agents-osmani/)
