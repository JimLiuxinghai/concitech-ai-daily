---
title: AGENTS.md 该留几行？一条 Prompt 带来 3 组盲测
description: >-
  Lauren Tan 的文档审计 Prompt
  把规则分为代码复述、可自动执行的约束和需要判断的经验。三组盲测衡量剩余文本的价值。正文收录英文开源版本、推文原文入口和实验解读。
slug: poteto-no-prose-agents-md-prompt
publishedAtCST: '2026-12-06T02:08:24+08:00'
language: zh
author: JimLiu
categories:
  - devtools
  - research
cover: /article-covers/poteto-no-prose-agents-md-prompt.webp
draft: false
---

AI 写错一次，团队给 `AGENTS.md` 加一条规则。仓库的常驻指令成了故障记录。每一条规则都有来由。整份文件的效果缺少测量。

Lauren Tan（@poteto）给了一个办法。请 Agent 清点文档里的每一条规则，把机器能检查的约束交给类型、Lint 和测试。余下的规则进入三组盲测。**实验的问题是，这些文字为任务质量带来了多少收益？** [观点原帖](https://x.com/poteto/status/2128593148456898836)

## Prompt 原文入口与英文开源版本

推文的开头是这句。

> Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs)

[查看推文中的完整英文 Prompt](https://x.com/poteto/status/2128595523787431957)

英文代码块收录了作者的 pstack `/no-prose` 完整指令。它延续了推文的四步设计，加入了检查失效规则、保护运维约束和报告实验泄漏的要求。 [官方 SKILL.md](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md) · [MIT 许可](https://github.com/cursor/plugins/blob/main/pstack/LICENSE)

```text
---
name: no-prose
description: "Audit unstructured agent-facing prose, replace enforceable rules with code, types, lints, and tests, and prune remaining text by blinded ablation. Use for /no-prose."
disable-model-invocation: true
---

# No prose

Audit unstructured agent-facing text in scope, replace enforceable rules with executable code, types, lints, or tests, and keep only prose that proves its value under blinded ablation.

Scope defaults to the repository root, or to the directories and files the caller names.

## 1. Inventory and classify

List every unstructured agent-facing file in scope, including `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, `.cursor/skills/**`, and architecture or spec docs. For multi-file audits, record each file's byte size and total bytes before and after edits. Classify each individual claim, not just whole files, into restates code or types, mechanically enforceable, or irreducible judgment call.

## 2. Enforce first and delete dead prose

Apply the **principle-encode-lessons-in-structure** skill before ablating any prose.

1. Delete claims that restate code, types, package scripts, or rules an existing linter or compiler check already enforces.
2. Convert remaining mechanically enforceable claims in scope into types, typed APIs, lints whose error messages name the replacement, or tests. Verify each new check fails on a real violation, then delete the replaced prose completely. Never leave duplicate prose beside the check.
3. Never delete an operational, runtime, or security rule based on a speculative sketch for code you did not inspect or edit. Keep operational, risk, and policy guardrails until real enforcing code exists and passes verification.
4. Shrink always-on root files such as `AGENTS.md` and `CLAUDE.md` to concise survivors that checks cannot catch. Keep task-specific judgment calls in on-demand skills or path-scoped rules instead of moving them into always-on root files.

If zero prose survives Step 2, or if you are reviewing a single short file whose only survivors are concise unencodable operational or policy guardrails, stop here and reply concisely without adding an ablation section or byte-count ceremony. When the caller only asked for an audit and pruned files across multiple docs, close with a brief next-step pointer to Step 3 for the surviving prose instead of padding the reply with an unrun plan.

## 3. Run a blinded ablation eval on surviving prose

Follow the [Eval playbook](../poteto-mode/playbooks/eval.md) of the **poteto-mode** skill for blinding and grading hygiene whenever surviving prose remains to justify.

1. Pick 1 or 2 representative real tasks from the repository, each with an objective rubric and automated stress or probe tests.
2. Pre-register the prune rule before running any arm. For example, drop the larger text set unless its median beats the smaller set by at least 2 points with no probe regressions.
3. Run 3 fresh isolated replicates per condition on clean commits that differ only in the text under test:
   - Condition A has the full current instructions and skills.
   - Condition B has domain-only instructions.
   - Condition C has minimal root instructions only, with zero skills and zero extra docs.
4. Audit every run's raw transcript for actual file opens and leaks. Distinguish files the agent actually opened from files merely sitting in the system prompt, and flag any cross-condition read of git history, sibling branches, or other runs.
5. Grade blinded diffs and built artifacts only. Strip branch names, commit SHAs, and agent notes before grading. Score with automated probe tests plus a separate judge model from another vendor, counterbalancing order for pairwise comparisons.

## 4. Report, prune by the rule, and encode failures

1. Report the scorecard across Conditions A, B, and C with medians, replicate spreads, probe pass rates, and byte sizes before and after.
2. List every doc and skill that was never opened, every leak or blinding defect found in transcripts or artifacts, and every case where extra text helped or hurt.
3. Delete every doc, rule, or skill that fails the pre-registered prune rule. Never rationalize keeping prose that missed the bar.
4. Convert every recurring failure mode seen across replicates into a test, type, or lint instead of adding new prose.
```

## 规则能变成编译错误吗？

假设 `AGENTS.md` 写着「价格字段使用整数分」。系统的 API 类型接受任意数值。Agent 写出的调用使用小数，类型检查通过，错误的发现依赖人工审查。

团队可以用边界校验拒绝小数金额，用金额类型区分「元」和「分」，用测试覆盖结算和退款。代码负责检查数据。供应商提供的结算样例、退款舍入规则的来历、例外处理的业务原因都有文档价值。

这条 Prompt 的清点单位是文档里的每条声明。一份文档可能混有代码的复述、能改成测试的约束和需要判断的领域知识。文件行数无法区分这三类。 [官方技能的清点规则](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md)

![代码复述、可自动检查的约束与判断规则](/article-images/poteto-no-prose-agents-md-prompt/01-rule-triage.webp)

## 三组实验如何判卷？

A 组使用现有的全部指令与技能，B 组使用领域说明，C 组使用最小根指令。仓库提交之间的唯一实验变量是接受测试的文本。每组选用同一批真实任务，每个条件做 3 次隔离重复。评审看到的是匿名的代码差异和构建产物。自动探针检查功能结果，单独的评审模型按事先约定的量表打分。

「中位分至少高 2 分才保留较长版本」是原帖给出的示例判定规则。分差的含义由项目的量表决定。三次重复用于初筛。任务数量、任务差异和模型波动决定结果的稳定性。一次实验筛出的删减候选需要维护者复核。 [推文完整 Prompt](https://x.com/poteto/status/2128595523787431957)

![三组文本条件与盲评流程](/article-images/poteto-no-prose-agents-md-prompt/02-three-eval-arms.webp)

运行记录中的「读文件」和「文字进入上下文」是两项指标。按需技能有加载条件，根指令可以由工具注入。实验需要记录实际生效的输入。跨分支的 Git 历史、相邻工作目录和上一轮对话构成了信息串组的风险。

类似结论有论文背景。Gloaguen 等人的研究比较了多种编码 Agent 和两类任务数据。论文报告的结果是任务成功率整体缺乏改善，平均推理成本增加超过 20%。作者认可它对非常规编码实践的说明价值。这个测量结果属于论文实验，和 Lauren 的 Prompt 是两件事。 [论文及实验设置](https://arxiv.org/abs/2602.11988)

我的起点是一条常见的违规规则。团队的第一份产物是一个复现错误的失败测试。修复后的测试结果就是这条规则的验收证据。

## 参考资料

- [Lauren Tan 的观点原帖](https://x.com/poteto/status/2128593148456898836)
- [推文中的完整英文 Prompt](https://x.com/poteto/status/2128595523787431957)
- [Cursor 插件仓库的 /no-prose 指令](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md)
- [AGENTS.md 实证研究](https://arxiv.org/abs/2602.11988)

### /no-prose 原文件许可

```text
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
