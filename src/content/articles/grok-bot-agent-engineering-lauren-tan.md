---
title: Grok Bot 月度 1.1 万个 PR！Lauren Tan 拆解 7 项工程实践
description: >-
  Grok Bot 团队的单月交付量约 1.1 万个 PR，回滚率约 0.5%。Electron 导入规则和设置页验收是 Lauren Tan
  分享的两个案例。
slug: grok-bot-agent-engineering-lauren-tan
publishedAtCST: '2026-12-08T09:22:29+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/grok-bot-agent-engineering-lauren-tan.webp
draft: false
---

1.1 万个 PR，约 0.5% 的回滚率。Grok Bot 工程师 Lauren Tan 的 AI Engineer 演讲给出了这组数字。前者是团队单月交付到生产的 PR 数量，后者是团队披露的 PR 回滚比例。回滚统计的范围是撤销的 PR。新 PR 修复的缺陷属于另一项指标。这组数字记录了一个团队的交付情况，单项工程措施的效果需要各自的证据。[演讲数据与口径](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=812s)

Tan 的新帖质疑“软件工厂”这个说法的解释力。她给出的清单有七类实践。她的建议是让代码库处理同类判断。静态检查约束架构边界，测试检验行为，评审确认产品意图。Agent 的工作包含写代码、运行应用和收集验收证据。[Lauren Tan 的推文](https://x.com/poteto/status/2130046873268334977)

![七项工程实践：代码库结构、静态分析、测试、形式化方法、运行时、反馈循环、Agent 判断](/article-images/grok-bot-agent-engineering-lauren-tan/01-seven-practices.webp)

## 一条导入规则，省掉一类重复评审

Tan 分享了一个来自 Cursor 的例子。Cursor 的桌面应用使用 Electron。主进程承担桌面应用的系统交互，渲染进程负责界面。这个案例中的渲染端代码导入了主进程侧的模块。导入引发的长任务造成了界面卡顿。[演讲中的 Electron 案例](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=300s)

Grok Bot 的客户端框架 Dune 设有主进程和渲染进程两个顶层目录。目录名提示模块归属，依赖分析器与 lint 规则负责拦截跨目录导入。违规改动触发诊断信息，评审的重点转向业务行为。

Dune 的另一项约束涉及 React 的 `useEffect`。框架的指定 API 有使用权限，规则限制产品代码的直接调用。这是 Dune 的设计选择。评审记录能提供高频问题的线索，检查规则的设计需要这些线索。[Dune 的两项约束](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine)

![Dune 的 Electron 进程目录和导入检查](/article-images/grok-bot-agent-engineering-lauren-tan/02-dune-import-boundary.webp)

## 七项实践，各管什么？

**一、代码库结构。** 类型排除非法状态，模块边界限定可用接口，基于语法树的 codemod 执行全库迁移。旧 API 和废弃实现是 Agent 的过时参考范例。迁移的收尾工作包括删除这些入口。

**二、静态分析。** 类型检查发现接口冲突，自定义 lint 检查团队约定，依赖规则检查架构边界。违规位置、涉及的模块、可用的替代入口构成一条完整的诊断信息。诊断信息指导 Agent 的修改与复查。

**三、行为测试。** 集成测试和端到端测试覆盖用户路径。属性测试检验一组输入的共同约束，差分测试比较两套实现的输出。变异测试引入受控错误，检验现有测试的检错能力。测试的价值取决于它覆盖的行为。

**四、形式化方法。** 跨设备、跨平台的通知流程是团队的 TLA+ 建模对象。虚拟列表算法的性质是 Lean 的证明目标。模型和假设决定模型检查的范围。应用实测检验实际的渲染效果。[演讲中的验证案例](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=580s)

**五、运行时。** 断言检查运行中的条件，追踪记录请求经过的服务，功能开关和金丝雀发布控制变更的暴露范围。确定性模拟适合复现难以重现的故障。FoundationDB 的测试体系是一个例子。相同的模拟配置和随机种子支持故障场景的重放。[FoundationDB 测试文档](https://apple.github.io/foundationdb/testing.html)

**六、反馈循环。** 快速的本地检查给出第一轮反馈，可复现的构建和 CI 门禁给出合并条件。检查命令的入口、耗时和报错信息影响 Agent 的修复效率。长耗时的全量构建增加迭代成本。

**七、Agent 判断。** 规则、技能和提示词适合承载需要解释上下文的任务，产品需求涉及的用户状态属于这一类。评估样例记录任务完成情况、回归错误和返工次数。新旧规则的评估结果为取舍提供依据。[相关稿件：一条 Agent 提示词如何做对照测试](https://ai.concitech.org/articles/poteto-no-prose-agents-md-prompt/)

## 一个设置页，能交付什么证据？

Grok Bot 的功能地图记录各项功能的访问路径。演讲中的命令行工具支持 Agent 启动应用、打开设置页、保存界面快照和截图。团队的状态图工具列出操作对应的状态变化。状态图、截图和录屏组成评审的证据。[设置页演示与状态图](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=580s)

截图记录页面呈现，测试检验预期行为，评审者确认预期与产品需求的一致性。设置的持久性是独立的验收项目。退出应用、重启应用、读取设置构成一条验收路径。

评审记录里的高频意见适合作为起点。两类文件的依赖边界就是一个例子。对应的 lint 规则检查越界导入，报错指向可用的替代接口。规则负责这一项检查，评审者负责改动的业务判断。

## 参考资料

- [Lauren Tan 原帖与七项实践清单](https://x.com/poteto/status/2130046873268334977)
- [AI Engineer 演讲整理与原始视频](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine)
- [FoundationDB 的确定性模拟测试](https://apple.github.io/foundationdb/testing.html)
