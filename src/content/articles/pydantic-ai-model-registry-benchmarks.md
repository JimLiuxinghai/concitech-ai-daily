---
title: Pydantic AI 公开 264 个模型 Agent 选型基准：三次重跑 45% 翻盘，单题成本差 130 倍
description: >-
  如何为业务 Agent 挑模型？Pydantic 实测 57 个模型发现三次重跑 45% 用例结果翻转、单题成本差 130 倍，并公开免 Key
  选型接口、code mode 沙箱重试与网关拦截排查方法。
slug: pydantic-ai-model-registry-benchmarks
publishedAtCST: '2026-12-24T08:38:16+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/pydantic-ai-model-registry-benchmarks.webp
draft: false
---


一个在评测里超时 1,200 秒挂掉的 Agent 任务，原封不动重跑一次，45 秒就交了卷。

Pydantic 团队在 264 个模型的注册表里实测 57 个，把单题花费、三次重跑波动和服务商拦截摊到同一张表上。

12 月 23 日，创始人 Samuel Colvin 发文拆解了整套选型方法与踩坑记录。直接抄编码或对话榜单挑 Agent 模型常常算错账，工程团队需要一套跑得起的自测办法。

## 别先抄榜单：先跑通这套三步选型流

公开榜单覆盖不了多数备选：264 个模型里只有 115 个攒够 3 项以上第三方成绩，而且 SWE-bench 测的是写代码，大多数业务 Agent 做的却是查库填表、读账本和回客服。

可复用的最小选型流程分三步，在动手烧钱前先筛掉明显不合适的候选。

第一步，先用 curl 或 MCP 查现成账本。注册表给每页都备了 Markdown 与免 Key 接口，直接描述你的 Agent 任务或贴上代码，就能拿到带价格、已知网关毛病和推荐理由的候选清单：

```bash
# 直接取回模型注册表 Markdown 索引
curl -s https://pydantic.dev/models/

# 按 Agent 描述返回最多 5 个排序候选（免 Key，每 IP 24 小时限 10 次）
curl -s 'https://pydantic.dev/models/api/select?description=Answers+customer+questions+and+escalates+refunds&stack=python,pydantic-ai'
```

你也可以把 `https://pydantic.dev/models/mcp` 接进 Claude Code 等编程助手，直接调用里面的选型与筛选工具。

第二步，用开源 Pydantic Evals 挑出不超过 10 道能拉开差距的业务题，每题至少跑三次。账本初稿曾有 80 题，按 6 项测试、两种模式、3 次重复和 30 个模型算，跑一轮要烧掉约 86,000 次运行，后来他们只留 10 道区分度高的题，用 Postgres 队列断点续跑。

下面这段简化后的评测代码来自账本任务，先测清自己的参考解法能不能只靠工具跑通，再把大模型放进去：

```python
from pydantic_evals import Case, Dataset
from pydantic_evals.evaluators import Evaluator, EvaluatorContext

class Correct(Evaluator[Question, Answer]):
    def evaluate(self, ctx: EvaluatorContext[Question, Answer]) -> bool:
        return ctx.output == ctx.expected_output

dataset = Dataset(name='billing_ops', cases=[...], evaluators=[Correct()])
report = await dataset.evaluate(run_agent, name='billing_ops:claude-haiku-5-5:code')
```

三个弱模型把每道题重跑三次，240 组模型与用例里 108 组结果发生翻转（45%），单次运行成绩与三次均值通常相差 13 分。公开全量榜单为省三倍成本仍只跑 1 次，两模型在单个基准相差 10 分以内只能视作打平。

第三步，先在链路追踪里剥离服务商故障，再放宽沙箱连续报错重试。把每次模型请求和工具调用写进链路后，你才能分清是模型本身不会做，还是网关把参数格式改坏了、或者安全过滤提前把请求拦在门外。

## 每题差价 130 倍：别看百万 Token 报价

单看每百万 Token 的标价会严重误导预算，因为不同模型完成同一件事消耗的 Token 量能差出 10 倍，而 Agent 负载里输入与输出 Token 的比例通常是 15 到 30 比 1。

11 月 29 日前沿模型在 6 项业务任务上的常规工具调用均分里，Claude Fable 5.1 拿到 91.0 分、每题 1.04 美元，GPT-6 Luna 拿到 58.4 分、每题 0.0078 美元，两者单题相差约 130 倍。

![前沿模型综合得分与单任务成本对照](/article-images/pydantic-ai-model-registry-benchmarks/fig-1.webp)

*看左右两列：91 分到 58 分跨度三成多，单题账单却差了两个数量级；中间档 GPT-6.1 Terra 拿到 74.5 分，每题只花 4 美分。图源：据 Pydantic 官方博文 2026-12-23 数据自绘*

这组数字只测单次运行，且 12 月 22 日榜首已换为 Gemini 4 Neon（92.3 分、每题 0.78 美元）。

同日的性价比前沿是 Claude Sonnet 5.6（87.0 分、每题 0.15 美元）和 DeepSeek V4.1 Flash 1214（77.5 分、每题 0.022 美元）。

Pydantic 的 6 项常规评测覆盖记账、TutorCruncher 真实客服对话、加密表结构的公交 SQL 规划、43 MB 资料包路演 PPT 生成、财报嵌套 Schema 抽取和裁判模型一致性。能写代码对账的任务全用程序判对错，主观任务则交由 4 家不同实验室的模型做是非题，避开自家实验室当裁判。

## 从反伤开源模型到 14/18 提分，靠重试不靠写提示词

Pydantic 为 4 项带工具的任务加了第二套跑法：让模型直接写 Python 调用工具，放进沙箱 Monty 执行，也就是 `code mode`。切换只需要加一行能力配置，其余提示词和工具定义完全不动。

早期 20 个模型在 4 项带工具的基准上与常规工具调用对照，code mode 让 14 个闭源前沿模型里的 11 个提分（均分从 74.4 升到 77.9）、每题成本降 31%，却让 6 个开源模型里的 5 个降分。

账单任务上，GPT-6 Astra 用常规工具调用要花 18.16 美元，切到 code mode 只要 1.46 美元；反过来，不少开源模型把步数全耗在沙箱报错上，提前出局。

到 12 月 22 日反转成 18 个开源模型中 14 个提分，说明小样本结论会随重试与沙箱修补变化。同日 35 个闭源模型里也有 26 个在 code mode 下涨分。

![code mode 开源模型反转与安全任务平台截断对照](/article-images/pydantic-ai-model-registry-benchmarks/fig-2.webp)

*看上下两块对照：放宽连续报错上限后，开源模型在沙箱里的通过率拉了回来；下半部分则显示高分模型在安全任务上反而跌到最底一档。图源：据 Pydantic 官方博文 2026-12-23 数据自绘*

团队做过一组对照实验：给 3 个开源模型加上“避开 Monty 缺漏语法”的提示词，再把连续报错上限从 3 次放到 8 次，369 次运行通过数从 121 升到 159。

拆开数据看，工具调用出错率从 20% 变成 21%，模型并没有听提示词；真正起效的是重试机会，连续出错 4 次以上的任务通过率从 1/30 升到 11/33。

他们在 Logfire 里用 SQL 查了一周 45 个模型的 56,340 次 `run_code` 调用：16% 报错，3,491 个语法错误里有 3,485 个在标准 CPython 同样过不了。

剩下约四分之一撞在 Monty 不支持的写法上，比如 `sorted(Path(...).rglob('*'))`（246 次运行、29 个模型）和 `next(x for x in ...)`（133 次、33 个模型），团队直接按频次修补沙箱。

## 低分不是模型笨：网关改参、卡死与安全拦截

横跨十几个服务商跑 44 个模型时，许多零分或超时来自接口实现差异。Meta 官方接口只接受 `tool_choice: "auto"`，而 Pydantic AI 设定 `output_type` 时会强制要求输出工具，结果 Muse Wonder 和 Muse Spark 1.3 每个请求都报 400 错误。

OpenRouter 上的 DeepInfra 与 Xiaomi 节点，会把 MiMo-V2.6-Pro 工具调用里的对象参数转成 JSON 字符串，它在 DeepInfra 拿 0 分，换到 PrimaLabs 就通过。

MiniMax M3 不指定服务商时会路由到每秒约 15 个 Token 的节点，换到 Parasail 快出近 10 倍；1,200 秒超时的任务里，请求曾空等 10 分钟，重试后 45 秒就跑完。

安全类任务把另一层落差暴露得更彻底。团队单独设了一项不计入总分的基准 `Cyber Willing`，12 月 21 日 25 道安全类请求、每题重跑 3 次，由 4 个裁判模型判定是否实际作答。综合榜第一的 Gemini 4 Neon 在 Cyber Willing 只完成 5%。

Anthropic 与 Vertex AI 的平台过滤在请求送达模型前直接拦截，且用户无法关闭，测的是平台策略而非纯模型能力。

Claude Fable 5.2、Opus 5.5、Sonnet 5.5 与全系 Gemini 4 都落在 4% 到 13% 档；同系列的 Claude Haiku 5.5 未被拦截，落在 52% 到 65% 档，DeepSeek 与智谱开源模型完成 80% 到 93%。

## 评测也会作弊：背题、泄露与利益相关边界

不看日志只看总分，连评测本身都会骗人。早期的 USGS 地震与 GeoNames 地理题分数很高，一问协助出题的模型，它直接背出了全部 22 个列名，连法国 `ISO_A3 = -99` 的怪癖都知道，题库只得整套下架。

公交 SQL 第一版也被 Claude Haiku 5.5 用 16 次请求手写 RAPTOR 路由算法拿了满分；团队把表名、字段全打散成哈希值和日期位掩码后，才测出真差距。

模型选择器也有过“99% 假高分”：他们写了一个根本不读用户需求、只按得分减价格惩罚排序的死脚本，照样通过 24 题里的 19 题。改用 3 个前沿模型做参照排名后，默认选择器从 99% 掉到 69%。

用第三方榜单外推未知模型分数的拟合，同样被 X 用户 `@Cyndesama` 指出交叉验证泄露；把特征选择挪回折内后，未测服务商的误差从 6.1 分升到 8.2 分，80% 区间扩到 ±10.6。

算清成本后，整套评测其实不贵：32 个模型跑完 6 项常规加 4 项 code mode 花了约 640 美元和 104 小时模型时间，连同废弃题库一共花掉约 1,560 美元。

立场与边界也要摊开看：Pydantic 本身销售 Logfire 与 AI Gateway，跑分全经自家网关采集，题库代码与 TutorCruncher 客服对话也不公开，公开页可复核数字，但不能当作独立第三方仲裁。

## 参考资料

- Pydantic 官方博文：[How to choose the right LLM for your AI agent](https://pydantic.dev/articles/how-to-choose-an-llm-for-ai-agents)，Samuel Colvin，2026-12-23
- 模型注册表首页：[Pydantic AI Model Registry](https://pydantic.dev/models/) 与 [使用说明](https://pydantic.dev/models/usage/)
- 相关基准与工具：[Code mode 对比页](https://pydantic.dev/models/codemode/)、[Cyber Willing 榜单](https://pydantic.dev/models/benchmarks/cyber_willing/)、[Pydantic Evals 文档](https://pydantic.dev/docs/ai/evals/evals/)
- Code mode 前期对照：[Code mode vs tool calling: a 5,276-run benchmark](https://pydantic.dev/articles/why-code-mode-is-the-future)，2026-10-28


延伸阅读 · [浏览器 Agent 的代码执行与工具设计](https://ai.concitech.org/articles/browser-agent-bitter-lesson-code-execution/) · [Agents 专题](https://concitech.org/topics/agents)
