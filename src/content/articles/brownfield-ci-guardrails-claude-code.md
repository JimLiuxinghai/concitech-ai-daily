---
title: Claude Code 如何从历史 Bug 生成 CI 检查？Boris Cherny 的提示词与四步实践
description: >-
  从旧项目的回归记录中挑选类型检查、lint 规则与最小测试，验证它们能否拦住旧 Bug。区分 90% 目标与 Claude Code 作者自述的
  30%–40% 结果。
slug: brownfield-ci-guardrails-claude-code
publishedAtCST: '2026-12-28T08:46:49+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/brownfield-ci-guardrails-claude-code.webp
draft: false
---


12 月 27 日，Claude Code 作者 Boris Cherny 转出一条[写给大型存量代码库的提示词](https://x.com/bcherny/status/2136982002243101156)：让 AI 遍历历史 bug 和回归，反推能防住 90% 旧破损的 CI 检查。

连作者 Boris Cherny 自己也承认：在 Claude Code 代码库上跑了一夜，Claude 仅到 30%–40%，很难摸到 90%。这是他的[个人自述，没有附基线、统计口径、仓库或第三方复现](https://x.com/bcherny/status/2136639215517786301)。

连作者自己的仓库都停在三四成，堆满历史补丁的普通老项目还能用吗？拆开他的 1b 提示词原文，真正能直接落地的不是“90% 爬坡”这句目标，而是“建历史破损清单、优先写成类型与 lint 规则、最小复现测试接进 CI、爬坡统计占比并划出停手线”的四步顺序。

两天前的 12 月 24 日，本号刚写过[他的 12 条新用法](https://ai.concitech.org/articles/boris-cherny-claude-code-workflow/)，最后一条是“先派给 Claude 觉得太难的大任务”。12 月 26 日，前 Google 产品人 Vivian Cromwell 列出[三条更高要求](https://x.com/viviancromwell/status/2136634784550093103)：检查常绿、页面 1 秒加载、文档对齐代码。Boris 随即在回复里给出 1b 版本。

## 先别让 AI 瞎扫全仓，从四步顺序开跑

1b 提示词并不是 Anthropic 官方流程，Boris Cherny 在回复开头只说“这是第 1 条里我喜欢的另一版”。原文四句话如下：

```text
1b. Look at every past bug and regression, and implement the ci checks that would have prevented them. Prefer simple checks like using types and lint rules where possible. Make sure your fixes are robust and won’t quickly regress as the codebase evolves. Hill climb until you find the guardrails that would have prevented 90% of past breakages.
```

照这段提示词直接放进几万个文件的老仓库，AI 往往先去补一堆脆弱测试。把顺序拆成四步，每一步先固定输入和验收标准，工程上才不会跑偏。

![老代码库补 CI 护栏的四步顺序示意图：从历史破损清单、类型与 Lint、旧代码必败的最小测试，到爬坡计数与停手边界](/article-images/brownfield-ci-guardrails-claude-code/fig-1.webp)

*按检查成本从低到高排四道护栏：前两层靠类型和 lint 在本地就报错，第三层用修复前必败的测试进 CI，最后划出停手线。图源：Concitech 自绘，依据 Boris Cherny 1b 提示词与 Addy Osmani 长文*

第一步，建历史破损清单。先从 `git log`、事故复盘或缺陷单里挑出最近半年到一年的真实 bug 修复 commit，记录每个 bug 的修复前哈希、修复补丁和根因。AI 只能对着这份清单反推护栏，不让它盲目全仓刷单测覆盖率。

第二步，优先写成类型与 lint 规则。把清单按“能不能在编辑期报错”过一遍：字段拼写、空值未判、参数类型错位交给类型系统；漏加鉴权中间件、误用危险函数交给自定义 lint 规则。这类检查不启动服务，AI 本地跑一次检查器就会撞见错误。

第三步，最小复现测试接进 CI。静态规则拦不住的权限遗漏、状态机跃迁或边界计算，再写成最小复现测试接入 PR 必跑 CI。这里要补上一句硬验收——12 月 27 日，同属 Claude Code 团队的 Addy Osmani 在 [X 长文](https://x.com/addyosmani/status/2137071457217786299)里提醒：没见过它失败，就不算检查。

每一条新护栏上线前，都必须切回“修复前”的旧代码跑一遍。它没报错，说明这条规则根本挡不住当年那个 bug，直接重写或丢掉。

第四步，爬坡统计占比并划出停手线。每补完一批规则，对照破损清单勾选“能提前拦下的 commit 比例”，同时淘汰绑定内部实现、改两行代码就误报的测试，把精力留给高收益破损。

## 为什么目标 90%，一夜只落到 30%–40%

Boris Cherny 说 Claude 跑了一夜到达 30%–40%，摸不到 90% 并不意外。老代码库里的历史 bug 从来不是同一类东西，前半段和后半段的拦截成本差了一个量级。

![30%–40% 与 90% 目标区间对照图：左栏为静态规则与单点测试能拦下的破损，右栏为跨边界与隐性假设造成的破损](/article-images/brownfield-ci-guardrails-claude-code/fig-2.webp)

*左栏是类型、lint 与最小测试能接住的历史破损，右栏是单纯加 CI 规则触不到的区域；30%–40% 为 Boris Cherny 个人自述，未附统计口径。图源：Concitech 自绘*

前 30%–40% 集中在错因局部可见的问题：接口返回值少了一个字段、配置键改名漏改、某条路由忘了挂鉴权装饰器。把类型收紧、加一条 AST lint 规则，或者补一个三行断言的契约测试，就能稳定拦住。

往 90% 爬的路上，剩下的多半是跨服务时序、异步回调乱序、数据库迁移和代码脱节，或者根本没写进文档的产品假设。Boris 在提示词里专门加了一句“确保你的修复稳健，不会随着代码演进很快回退”。如果强迫 AI 用大量假数据模拟环境凑检查，代码稍一重构就满屏红灯，工程师最后只会把测试删掉。

## 一条最小可抄的仓库提示词模板

在真实老项目里试跑，不要一上来丢给全仓。先取 10 到 20 条真实修复记录，把 Boris 的 1b 目标和 Addy Osmani 的“修复前必败”要求拼成下面这段最小模板：

```text
先阅读这份 15 个历史 bug 的修复 commit 列表（含修复前 commit、修复 diff 与根因）。
按以下顺序为每条 bug 反推本来能提前拦住它的检查：
1. 优先写类型约束或 lint 规则；只有静态规则表达不了时，才写最小复现测试并接入 CI。
2. 每新增一条检查，必须在“修复前”的 commit 上演示它确实失败，在“修复后”通过，再继续下一条。
3. 不要写绑定内部实现细节或依赖脆弱 mock 的测试；若该类问题无法靠 CI 稳定拦截，标明原因并跳过。
4. 最后输出清单：总样本数、被类型/lint 拦下数、被 CI 测试拦下数、跳过数及各自理由。
```

Addy Osmani 在同一天长文里给出单次纠错短模板：“Fix this and shift left. What could have caught this before I did? Add that, and show me that it fails without your fix.”

12 月 18 日我们拆过[他的智能体测试阶梯](https://ai.concitech.org/articles/testing-coding-agents-osmani/)，这次他把这套动作收成修 bug 后的固定追问。上面那段模板则是把“单次修 bug 顺手补检查”放大成“批量扫历史清单”。

## 什么时候该停：别把测试写成许愿墙

跑到三四成之后，判断还要不要继续往上爬，看三条停手边界就够：

第一，类型和 lint 能拦的，别写成慢测试。类型检查和 linter 在本地几秒跑完，测试套件跑几分钟，越早报错越省算力和人工等待。

第二，已被 CI 拦住的规矩，立刻从 `CLAUDE.md` 删掉。Addy Osmani 把区别说得很直白：写在 `CLAUDE.md` 里的一行只是请求，构建失败才是检查。文档只留项目背景、业务边界和主观权衡，否则规则越写越长，AI 照样漏看。

第三，没附复现就别迷信百分比。Boris Cherny 和 Addy Osmani 都没有公布实验仓库、样本总数和抽样口径；他们说的“30%–40%”与“90%”都是个人经验参考。

哪怕只把过去一年最常踩坑的那三成问题，变成 PR 合并前就会变红的类型和 lint 规则，老代码库的深夜告警就已经少了一大截。

## 参考资料

- [Boris Cherny 原帖：A fun prompt to try on large brownfield codebases（2026-12-27 UTC）](https://x.com/bcherny/status/2136982002243101156)
- [Boris Cherny 回复原帖：1b 提示词全文与 Claude Code 代码库 30–40% 自述（2026-12-26 UTC）](https://x.com/bcherny/status/2136639215517786301)
- [Vivian Cromwell 原帖：给 Claude 的三条更高要求（2026-12-26 UTC）](https://x.com/viviancromwell/status/2136634784550093103)
- [Addy Osmani X 长文：Fix this and shift left（2026-12-27 UTC）](https://x.com/addyosmani/status/2137071457217786299)
- [本站旧稿：95% 工作搬进 Projects，几乎不开终端：Claude Code 作者公开 12 条新用法（2026-12-24）](https://ai.concitech.org/articles/boris-cherny-claude-code-workflow/)
- [本站旧稿：Anthropic 工程师：Claude Code 九成代码由 Claude 写，没测试只能开 1 个，有测试能开几十个（2026-12-18）](https://ai.concitech.org/articles/testing-coding-agents-osmani/)


延伸阅读 · [Claude Code 实践专题](https://concitech.org/topics/claude-code)
