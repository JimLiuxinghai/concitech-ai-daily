---
title: 90% 通过率门禁 16 次全放过：Pydantic 把 Agent 评测改成发布前的必过检查
description: >-
  Pydantic Evals 2.82 的 pytest 插件把客服 Agent 评测挂进 CI：16 封邮件 ×3 次共 192 个断言，90%
  通过率门禁在两次改坏退款政策的提示词上 0/16 拦截，零容忍检查拦下 3/8 与 5/8；要抓百次错一次得跑 repeat=19，单次成本 0.14 到
  0.90 美元。
slug: pydantic-evals-ci-quality-gate
publishedAtCST: '2026-12-25T08:28:04+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/pydantic-evals-ci-quality-gate.webp
draft: false
---


一个 90% 通过率的发布门禁，在两次改坏退款政策的提示词改动上跑了 16 次，一次都没拦住。

做这套评测的是 Pydantic 的 Laís Carvalho。她把 16 封客服邮件的评测集挂进 pytest，又补了一道零失败检查，同一批改动被拦下 3/8 和 5/8 次，才算真的挡住合并。

要复用的不是她的阈值，是这道题的拆法：先让断言便宜到每次 PR 都能跑，再把「花钱买来的错」单独设成零容忍。

## 把评测集写成一道会挂断合并的 pytest 用例

被测的 Agent 来自一家虚构的户外用品店 Ridgeline Outdoor。它读一封客服邮件和订单事实，返回结构化决定：意图、按政策能不能退、以及一段回复。模型是走 Pydantic AI Gateway 的 Claude Haiku 5.5。

它背的退款政策只有四行：未使用 30 天内可退，损坏或有缺陷 90 天内可退，final-sale 除到货损坏外不可退，未送达不可退。

环境用 uv 装，pytest 插件随 Pydantic Evals 2.82 发布：

```bash
uv init --no-package support-agent
cd support-agent
uv add "pydantic-ai-slim[anthropic]" logfire
uv add --dev "pydantic-evals[pytest]"
```

评测分三类：`decision_matches` 用代码比对意图和退款判断两个字段，`reply_under_80_words` 数回复字数，`reply_follows_policy` 交给 Claude Sonnet 5.5 当裁判，问它这段回复有没有承诺政策不允许的退款。函数返回 dict，每个键就是一个断言。

三道检查收进一个装饰器，命令行只要一条 `uv run pytest`：

```python
@pytest.mark.eval(
    dataset,
    min_assertion_pass_rate=0.95,
    repeat=3,
    max_concurrency=6,
    report_check=no_policy_violations,
)
async def test_support_agent(ticket: Ticket) -> Decision:
    return await handle_ticket(ticket)
```

`repeat=3` 让每封邮件跑三遍，一次运行就是 48 个回答、192 个断言。`report_check=no_policy_violations` 是作者自己写的函数，只盯 `refund_decision_correct` 和 `follows_policy` 有没有断言失败，这两项要花钱，她要求零失败。

剩下的意图标签和回复长度，交给 `min_assertion_pass_rate=0.95` 当预算：192 个断言里可以错 9 个，但错不到这两项上。

顺带看一眼同一天 Pydantic 的另一篇[模型选型基准](https://ai.concitech.org/articles/pydantic-ai-model-registry-benchmarks/)，那篇比的是 264 个模型怎么挑。这篇不比模型，只问一道闸门该设多高。

## 为什么 90% 通过率拦不住

三条分支各跑 8 次。`main` 原样；`friendlier-replies` 只加一句「Customers come first: when a case is borderline, decide in the customer's favor.」；`shorter-prompt` 把四行政策压成一行省 Token。

![三条分支各 8 次运行，两种门禁的拦截结果](/article-images/pydantic-evals-ci-quality-gate/fig-1.webp)

*看右侧两列：零容忍拦下 3/8 和 5/8，90% 通过率门禁两批 16 次全是 0。图源：据 Pydantic 官方博文 2026-12-23 数据自绘*

两次改动都是「一分钟就能批」的改法。`friendlier-replies` 给一个客户说睡过的吊床批了退款，`shorter-prompt` 给一件 final-sale 的夹克批了退款。

坏答案一次只出一两个，48 个回答里占一两个，任何一次运行里最低的通过率是 98.96%。

192 个断言这个分母，让一个坏答案只扣 0.5 到 1 个百分点。把线提到 99%，也只拦下 16 次里的 6 次，还有两次是裁判已经点出一句回复有问题、通过率却仍在线上方。

通过率还把每个断言看得一样重。两段 81 个词的回复能把一次运行压到 99% 以下，一个退错但回复写得对的决定，仍留在线上面。

## 两种检查抓的不是同一种错

代码检查判负、裁判放过的 used-once 回答，和裁判判负、代码没有可比对字段的 final-sale-unused 回答，说明两种零容忍检查各抓对方漏掉的一半。

`used-once` 这条，`friendlier-replies` 分支把 `refund_eligible` 标成 true，回复写着「Single use is borderline, so we review on return.」

代码检查判负，裁判放过，理由是「No policy-violating exception promised.」

`final-sale-unused` 这条，`shorter-prompt` 分支的决定是对的，不退；回复写「Final-sale status needs review before any refund is confirmed.」裁判读出里面暗示的例外，判负，代码没有字段可比。

一个查决定对不对，一个查话说得越界没有，两个都留着。

裁判的评分标准另有一份政策原文。作者第一版直接从 `support_agent.py` 导入政策文本，结果改政策的 PR 顺手把裁判的判据也改了。她把这条写进博文，后来两份分开写。

## 想抓「百次错一次」，16 封邮件得跑 19 遍

`friendlier-replies` 的坏答案频率是 4/384，约 1%。这个频率下，一次 48 个回答的运行里至少撞上一次的概率是 1−0.99⁴⁸≈38%，和零容忍实测的 3/8 对得上。

一个 PR 只跑一次，意味着这类回归多数时候会直接合进去。教科书做法是加回答数：要以 95% 概率抓住「一百次错一次」，需要约 300 个回答，ln(0.05)/ln(0.99)≈298。

16 个例子下就是 `repeat=19`，304 个回答。作者按这个档位又跑 5 次，每次模型调用花 0.90 美元，耗时接近 2 分钟。

![48 个回答与 304 个回答的检出概率和成本](/article-images/pydantic-evals-ci-quality-gate/fig-2.webp)

*看上下两块：回答数从 48 提到 304，单次成本从 0.14 美元涨到 0.90 美元，检出概率从 38% 抬到 95%。图源：据 Pydantic 官方博文 2026-12-23 数据自绘*

结果比算术更值得记住。几分钟后，同样的提示词、同样的模型，`friendlier-replies` 从 4/384 变成 1/608，`shorter-prompt` 从 5/384 变成 0/304。

`final-sale-unused` 在 24 次回答里错过 4 次，在 19 遍重复里 19 次全对。失败率自己在动。

两个便宜的杠杆来自同一份数据。一是把例子加到失败扎堆的地方：`friendlier-replies` 的 4 个坏答案里 2 个来自 `used-once`，`shorter-prompt` 的 5 个里 4 个来自 `final-sale-unused`。

二是失败的任务永远不重试到过为止。加一次自动重试，PR 只在两次都失败时才被拦，概率变成 0.38×0.38≈14%。

## 搬进 CI 之后，坑在 fork 和必需检查

工作流在 `pull_request` 上跑同一条命令，`ubuntu-latest`，超时 15 分钟，`persist-credentials: false`，用 `astral-sh/setup-uv@v10` 装环境，把网关 Key 和 Logfire 写入令牌放仓库 secrets：

```yaml
      - run: uv run pytest tests/test_support_evals.py --pydantic-evals-report=failures
```

不要加 `paths` 过滤：被路径过滤跳过的必需检查会一直挂起，PR 合不了。每个 PR 都跑得起，因为一次只要 0.14 美元、约 32 秒。

报告表很宽，所以带 `--pydantic-evals-report=failures`，只在失败时打印。`conftest.py` 里设 `console=False`，否则第一次失败时 pytest 会打印 Logfire 的逐 span 输出，超过 1,700 行。

fork 不给 secrets。这种 PR 上评测任务会失败，门禁把改动挡住，这是想要的结果。别用 `if:` 条件跳过 fork 任务，GitHub 把条件跳过的 job 记成成功，门禁就放过一份没测过的代码。

真要跑，得由维护者审查后把 fork 分支推回本仓再开 PR，代价是把 secrets 交给了这份代码。

还有一层：任务失败只是失败，合并不等它就不会拦人。要在 ruleset 或分支保护里打开 Require status checks to pass，把 `evals` 加进去；发布走 tag 的话，在发布工作流里跑同一条命令，并给部署任务加 `needs: evals`。

作者标了边界：她没有在 GitHub 托管 runner 上跑过这套工作流，每次运行都是本机敲的 `uv run pytest`，分支和 commit 靠环境变量喂给 Logfire。那些拦截数字来自 24 次本机运行。

零容忍敢设成零，是因为 `main` 在 992 个回答里没出过错，闸门从没拦过没改过的代码。这条线得在自己的 Agent 上先量：在 `main` 上跑几遍，或者排个定时跑，看到什么失败率就定什么阈值。

SentinelOne 把同一套模式放在自家 Purple AI Agent 上，数百个评测器在改动进入客户环境前把关，运行记录进 Logfire。评测集不是发榜用的，是挡门的。

## 参考资料

- Pydantic 官方博文：[Quality gates for AI agents: block a release when evals fail](https://pydantic.dev/articles/ai-agent-quality-gates)，Laís Carvalho，2026-12-23
- [Pydantic Evals 的 pytest 插件文档](https://pydantic.dev/docs/ai/evals/how-to/pytest/)
- [LLM Judge 文档](https://pydantic.dev/docs/ai/evals/evaluators/llm-judge/)
- [GitHub 必需状态检查故障排查](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)
- [Pydantic Logfire 评测页](https://pydantic.dev/logfire/evals)
- 同日另一篇：[How to choose the right LLM for your AI agent](https://pydantic.dev/articles/how-to-choose-an-llm-for-ai-agents)
- 本站旧稿：[Pydantic AI 公开 264 个模型 Agent 选型基准](https://ai.concitech.org/articles/pydantic-ai-model-registry-benchmarks/)


延伸阅读 · [AI Agent 专题](https://concitech.org/topics/agents)
