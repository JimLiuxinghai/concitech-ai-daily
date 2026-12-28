---
title: 3 个 Skill 就能替 Agent 做决定？Lauren Tan 押 2027 年
description: >-
  Lauren Tan 列出新项目在用的三个 skill：design-principles 记设计原则，project-goals
  记项目与子系统目标，empirical-research 用实验检验新想法。她说先得留在环里把原则攒够，2027 年 Agent
  才可能靠这三个做决定；公开的 pstack 仓库 60 个 skill 里还查不到这三个名字。
slug: poteto-three-skills-agent-decisions
publishedAtCST: '2026-12-29T06:51:02+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/poteto-three-skills-agent-decisions.webp
draft: false
---


Lauren Tan 12 月 28 日在 X 上列了三行：/design-principles、/project-goals、/empirical-research。

这是她新项目里在用的三个 skill。这条帖子到 12 月 29 日上午攒下约 8,900 个赞、1.09 万次收藏。她在结尾写了预测：到 2027 年，Agent 要更自主地干活，可能只需要这三个基础 skill。

写过 AGENTS.md、rules 和 skill 的人，手里攒的多半是“遇到这件事怎么做”的步骤。可步骤写得再细，Agent 到了岔路口还是回来问你选哪个。这三个 skill 不记步骤，记的是分叉口上的判断。

一位中文 AI 博主转发这条帖子时补了一段：过去写 skill，多半是告诉 AI“遇到这件事，我怎么做”；接下来更值得花时间记的，是“面对几个选项，我为什么选这个，为什么放弃了另外几个”。按这位博主的说法，这部分最难从 GitHub 上直接下载，也最像一个人自己的 context。

## 三个 Skill，各管一个问题

**/design-principles** 问的是：面对不同的选择，你长期不变、用来做决策的原则是哪些。

**/project-goals** 问的是：整个项目怎么算成功，每个子系统又各自要达到什么标准。

**/empirical-research** 问的是：有了新需求和想法，怎么对照已有的原则和 skill 去研究，再拿实验检验它成不成立。

她补了先后顺序：一开始你得留在环里，频繁参与 Agent 的决策，把原则和目标一条条补出来。等攒得够多，也评估过，模型就很能干地替你做决定。

![三个 Skill 各回答一个问题，以及帖子里描述的三个阶段](/article-images/poteto-three-skills-agent-decisions/fig-1.webp)

*看图：左边三行是三个 skill 各自要回答的问题，右边是它交给 Agent 的东西；底部三格是帖子里的推进顺序，最后一格是预测，不是已经发生的结果。图源：作者自绘，依据 Lauren Tan 12 月 28 日帖子*

## 公开仓库里，还找不到这三个名字

Lauren Tan 是 Grok Bot 的工程师，也是 pstack 的作者；X 上的网名 poteto，中文圈叫她土豆姐。

这套 pstack 挂在 Cursor 的官方插件仓库里，MIT 许可，谁都能下：[60 个 skill，其中 24 个是 principle- 开头的一行原则](https://github.com/cursor/plugins/tree/main/pstack)，其余是流程和工具类，比如 no-prose、poteto-mode、tdd。

12 月 29 日把仓库翻了一遍：design-principles、project-goals、empirical-research 这三个名字，60 个目录里一个都没有出现。帖子里说的“新项目”，她也没写是哪一个。

本刊 12 月 6 日写过她的 /no-prose：能交给类型、lint 和测试的规则就该从文字里挪走，剩下的文本要经得起盲测（[AGENTS.md 该留几行？](https://ai.concitech.org/articles/poteto-no-prose-agents-md-prompt/)）。

12 月 8 日那篇拆了她的七项工程实践，第七项叫“Agent 判断”，说的是规则、技能和提示词适合承载需要解释上下文的任务（[Grok Bot 月度 1.1 万个 PR](https://ai.concitech.org/articles/grok-bot-agent-engineering-lauren-tan/)）。这三个新 skill，正落在这条线上。

![公开 pstack 仓库的 60 个 skill 与帖子里的三个名字对照](/article-images/poteto-three-skills-agent-decisions/fig-2.webp)

*看右侧：帖子里那三个 skill 在公开仓库的 60 个目录里都查不到；左侧是现在能下载到的部分。图源：作者自绘，依据 12 月 29 日对 cursor/plugins 仓库的核对*

## 前半程得自己盯

帖子里最实在的一句是条件：一开始你得留在环里。原则不会自己长出来，是你一次次在岔路口做决定、再把理由记下来，慢慢攒出来的。

她用的是“我觉得”和“可能”，说的是 2027 年。这是预测，不是已经跑出来的结果。攒多少算够、拿什么评估，帖子里都没有写。

## 今天能照着改的一步

挑一条你现在写着的 skill 或 AGENTS.md，如果它只写了“怎么做”，就在旁边补两行：当时为什么选这个做法，放弃了哪一个。

再给项目补一条能用数字判断成败的目标，写清哪个子系统达到什么标准才算做成。这三件事换成你自己的话，就是她的三个 skill；这一步是编辑部照着那三个问题给的，帖子里没有。

把 10,900 次收藏和 8,900 个赞放在一起看：存下来的人，到现在还没法从仓库里把这 3 个 skill 下载回家。能抄走的，暂时只有帖子里那三句问题，和那位博主补的那半句。

## 参考资料

- [Lauren Tan 原帖：三个 skill 与 2027 年预测（2026-12-28）](https://x.com/poteto/status/2137630422595231887)
- [Lauren Tan 的 pstack 公开仓库（MIT）](https://github.com/cursor/plugins/tree/main/pstack)
- [本站旧稿：AGENTS.md 该留几行？一条 Prompt 带来 3 组盲测](https://ai.concitech.org/articles/poteto-no-prose-agents-md-prompt/)
- [本站旧稿：Grok Bot 月度 1.1 万个 PR！Lauren Tan 拆解 7 项工程实践](https://ai.concitech.org/articles/grok-bot-agent-engineering-lauren-tan/)
