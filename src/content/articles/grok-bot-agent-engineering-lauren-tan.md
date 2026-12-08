---
title: Grok Bot 月度 1.1 万个 PR！Lauren Tan 拆解 7 项工程实践
description: >-
  Grok Bot 团队单月交付约 1.1 万个 PR，回滚率约 0.5%。Lauren Tan 用 Electron 导入规则和设置页验收解释 Agent
  写代码的工程约束。
slug: grok-bot-agent-engineering-lauren-tan
publishedAtCST: '2026-12-08T09:22:29+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/grok-bot-agent-engineering-lauren-tan.webp
draft: false
---

1.1 万个 PR，约 0.5% 的回滚率。Grok Bot 工程师 Lauren Tan 的 AI Engineer 演讲给出了这组数字。前者是团队单月交付到生产的 PR 数量，后者是团队披露的 PR 回滚比例。一次修复可以对应一个新 PR，这类问题可能没有回滚记录。这组数字记录了一个团队的交付情况，单项工程措施的效果需要各自的证据。[演讲数据与口径](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=812s)

Tan 的新帖把这套做法拆成了七类。她的建议是让代码库承担重复出现的判断。架构边界交给静态检查，行为交给测试，产品意图交给评审。Agent 的工作包含写代码、运行应用和收集验收证据。[Lauren Tan 的推文](https://x.com/poteto/status/2130046873268334977)

![七项工程实践：代码库结构、静态分析、测试、形式化方法、运行时、反馈循环、Agent 判断](/article-images/grok-bot-agent-engineering-lauren-tan/01-seven-practices.webp)

## 一条导入规则，省掉一类重复评审

Tan 分享了一个来自 Cursor 的例子。Cursor 的桌面应用使用 Electron。主进程承担桌面应用的系统交互，渲染进程负责界面。Agent 曾把主进程侧的代码导入渲染端。界面出现长任务，用户感受到的是卡顿。[演讲中的 Electron 案例](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=300s)

Grok Bot 的客户端框架 Dune 给两类代码各设一个顶层目录。目录名给开发者和 Agent 提供线索，依赖分析器与 lint 规则负责拦截跨目录导入。违反规则的改动会收到诊断信息。评审者可以把精力留给这次改动涉及的业务行为。

Dune 对 React 的 `useEffect` 做了类似的限制。框架的指定 API 可以使用它，产品代码受规则约束。这是团队对自身代码库的选择。通用的做法是识别哪一类改动反复引发问题，一条针对性的规则可以把这道边界写进代码库。[Dune 的两项约束](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine)

![Dune 将 Electron 主进程和渲染进程放在不同目录，依赖分析与 lint 拦截越界导入](/article-images/grok-bot-agent-engineering-lauren-tan/02-dune-import-boundary.webp)

## 七项实践，各管什么？

**一、代码库结构。** 类型可以排除非法状态，模块边界可以限制可用接口，基于语法树的 codemod 可以执行全库迁移。旧 API 和废弃实现会给 Agent 提供过时的范例。迁移的收尾工作包括删除这些入口。

**二、静态分析。** 类型检查发现接口不匹配，自定义 lint 检查团队约定，依赖规则检查架构边界。诊断信息应包含违规位置、规则涉及的模块、可用的替代入口。这条诊断可以指导 Agent 的修改与复查。

**三、行为测试。** 集成测试和端到端测试覆盖用户路径。属性测试覆盖一批输入共同遵守的约束，差分测试比较两套实现的输出。变异测试给代码引入受控改动，检查现有测试能否识别这类错误。测试的价值取决于它覆盖的行为。

**四、形式化方法。** Tan 的团队用 TLA+ 检查跨设备、跨平台的通知流程，用 Lean 研究虚拟列表算法的性质。模型检查的范围取决于模型与假设。Lean 证明对应的是算法性质，应用中的渲染效果需要实测。[演讲中的验证案例](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=580s)

**五、运行时。** 断言检查运行中的条件，追踪记录请求经过的服务，功能开关和金丝雀发布控制变更的暴露范围。确定性模拟适合复现难以重现的故障。FoundationDB 的测试体系提供了一个例子：相同的模拟配置和随机种子可以重放故障场景。[FoundationDB 测试文档](https://apple.github.io/foundationdb/testing.html)

**六、反馈循环。** 快速的本地检查给出第一轮反馈，可复现的构建和 CI 门禁给出合并条件。检查命令的入口、耗时和报错信息决定了 Agent 能否把失败转成下一次修改。每次修改都要等一轮全量构建的流程，很难支撑高频迭代。

**七、Agent 判断。** 规则、技能和提示词适合承载需要解释上下文的任务，产品需求涉及的用户状态属于这一类。评估样例可以记录任务完成情况、回归错误和返工次数。团队可以比较新旧规则的结果，判断这项改动值不值得保留。[相关稿件：一条 Agent 提示词如何做对照测试](https://ai.concitech.org/articles/poteto-no-prose-agents-md-prompt/)

## 一个设置页，能交付什么证据？

Grok Bot 的功能地图记录了用户如何找到各项功能。演讲里的设置页案例有一条完整的验收路径。Agent 启动应用，调用团队的命令行工具打开设置页，保存界面快照和截图。团队的状态图工具还能列出操作可能触发的状态变化，评审者可以把这份状态图和截图、录屏放在一起看。[设置页演示与状态图](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=580s)

截图能回答“用户看到了什么”。测试能回答“预期行为是否发生”。评审者需要回答“这个预期是不是用户要的”。一张设置页的截图不能证明设置会持久保存，负责这项行为的验收用例需要覆盖退出再打开的路径。

团队可以从评审记录里挑一条反复出现的意见。比如，某类文件不该依赖另一个模块。给这条边界加一条 lint 规则，让报错指向可用的替代接口。下一次 PR 触碰这条边界，规则能给出确定的答案。评审者就能把时间用在这次改动的业务判断上。

## 参考资料

- [Lauren Tan 原帖与七项实践清单](https://x.com/poteto/status/2130046873268334977)
- [AI Engineer 演讲整理与原始视频](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine)
- [FoundationDB 的确定性模拟测试](https://apple.github.io/foundationdb/testing.html)
