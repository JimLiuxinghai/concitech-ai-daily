---
title: 年初被喊该退休的 MCP，年底 Jira 每个工作日调用 1500 万次
description: >-
  MCP 2026-07-28 版把协议核心改为无状态，并用官方扩展接下异步长任务、人机交互和事件推送。作者用“做、存、推”拆开给 Agent
  设计工具的方法。
slug: agent-tool-design-do-store-push
publishedAtCST: '2026-12-22T19:10:27+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/agent-tool-design-do-store-push.webp
draft: false
---


年初，OpenClaw 创始人 Peter Steinberger 在播客里说：“Screw MCPs. Every MCP would be better as a CLI.”

年底，Atlassian 的 Jira MCP 每个工作日被调用超过 1,500 万次，月活近 200 万，比 3 月涨了 8 倍；Salesforce 的 MCP Server 只暴露 5 个工具，背后接 28,000 多个 API。

MCP 是 Anthropic 推出的一套工具接口标准，让 AI 助手按统一方式调用外部工具；CLI 是命令行。Agent 则是能自己分步调工具干活的 AI。

AI 研究员 yan5xu 在 12 月 21 日的 X 长文《从 CLI 回到 MCP》里，把这一年的反转写成了一条线：年初大家喊 CLI 取代 MCP，年底看，这不是二选一。

他的结论落在一个更具体的问题上：给 Agent 用的工具，到底该怎么设计。

## 年初的判词，和年底的账单

2 月下旬，Andrej Karpathy 在 X 上说，CLI 作为一项“传统技术”，反而成了 Agent 最顺手的界面，结尾是 “It's 2026. Build. For. Agents.”。

同期 Hacker News 上出现《MCP is dead. Long live the CLI》。越来越多做 Agent 的团队，把工具往命令行上搬。

作者列了一串 CLI 的落地：微软 1 月底的 Playwright CLI、Cloudflare 9 月的 cf，以及钉钉、企业微信、腾讯会议、知乎的官方 CLI。

但 MCP 没按剧本退场。10 月底，Atlassian 把 Jira MCP 改成按任务设计；11 月 24 日，Google Workspace 的官方 MCP Server 正式可用；12 月 18 日又补上 Tasks 和 Chat 的工具。

12 月初，Salesforce 的 MCP Server 只摆出 5 个工具，背后接起 28,000 多个接口。它没把接口一条条摊给模型，而是让模型先找再调。

作者判断，争论的方向从一开始就偏了。真正的问题不在 CLI 还是 MCP，而在工具和模型之间少了一层东西。

## 早期 MCP 缺的是一层 App

人用软件时，面前从来不是一堆裸接口。飞书会标出未读和 @ 你，外卖 App 会拦住没填的地址，状态变了它主动弹通知。

作者把这层叫 App 层。产品经理和前端工程师花几十年打磨它，干的活是替人兜住复杂度，让人少出错。

多数早期 MCP 的做法，是拿着 OpenAPI 文档，把几十上百个增删改查接口 1:1 搬成工具函数。App 层被砍掉，活儿全落回模型的上下文和注意力里。

![早期 MCP 裸接口与人类 App 的界面对照](/article-images/agent-tool-design-do-store-push/fig-1.webp)

*看左边带未读、表单防呆和通知的 App，右边是 92 个裸接口和原始 JSON：早期 MCP 把 App 层砍掉了。图源：yan5xu*

作者列了五种被甩给模型的杂活：探路、扫读、拼装与防呆、状态判断与纠偏、轮询盯防。

技术上的起因也直接。工具清单摆在请求最前面，中途增删一个工具，后面的 KV-Cache 就整段失效；第一次请求又得把所有工具都带上。

于是有了“天下苦 MCP 久矣”。作者认为，苦的不是协议本身，而是当时的使用方式，加上一批粗糙实现。

## CLI 接得住沙盒，接不住长任务

CLI 的走红有它的道理。2025 年 3 月 Manus 上线时，把能力放进沙盒，让 Agent 用命令行和脚本干活；沙盒自带几十年的终端工具。

作者打了个比方：沙盒像给 Agent 配的一台云端小电脑，能装软件、跑命令、改文件，折腾坏了也不影响外面。

大模型在预训练时读过大量命令行和代码，操作终端比学一套新接口更顺手。沙盒加命令行，很快成了做 Agent 的默认配置。

但作者指出，CLI 本质上是一问一答：发一条命令，等一个结果。真实任务常常一跑几分钟甚至几小时，中途还要找人确认、补信息或者审批。

还有反向通知：CI 跑挂了、客户发来投诉、线上告警响了，工具得能主动叫醒 Agent，而不是让模型隔一会儿查一次。

作者提到，2026 年 7 月 28 日的新版 MCP 规范把协议核心改为无状态，并用官方扩展接下异步长任务（Tasks）、多轮人机交互（Elicitation）和事件推送（Events）。

他强调，这不是绕回老路。MCP 的新原语刚好能承载这套工具设计法；团队走自研 RPC 或混合 CLI，只要做对这几件事，效果一样成立。

## 做、存、推：把 App 层做进工具

作者说，要给 Agent 设计好工具，得把原本属于 App 的那层界面重新做进工具里，拆成做、存、推三件事。

做，是按任务意图打包动作，不照搬底层接口。让 Agent 点提交并确认页面变化，不必拆成移动鼠标、点击、等待、读页面、截图五步。

长任务交给工具端判断。模型只调一次，几秒能完的同步返回，耗时的自动转后台，先回一个任务 ID，跑完再把结果送回来。

审批和密钥放在执行边界。需要人确认或登录时，工具原地挂起等人处理；密码、API Key、Cookie 不进模型上下文，由底层代理在绑定域名上代填。

提示写在返回结果末尾。作者叫它 `<hint>`：平时工具说明只留参数，模型踩到边界时，在尾部附一句现状、下一步和可执行命令。

![头部规则与尾部 hint 的示意图](/article-images/agent-tool-design-do-store-push/fig-2.webp)

*看左右两条线的走向：作者标明这是直觉示意，不是实测曲线；写在提示词里的规则随对话变长而变远，尾部 `<hint>` 贴着下一步决策出现。图源：yan5xu*

存，是每个工具自带一套记录系统。作者说，模型的对话窗口会截断、会压缩、会重开，不能拿聊天记录当数据库。

工具把原始流水完整记下，再分层给模型看：平时给一份几百字的顶层状态，需要时给目录摘要，真要核对细节再顺着索引读原始记录。

这份记录不只服务一个 Agent。前台的接待 Agent 记下客户提过的新需求，几周后写续约方案的 Agent 醒来，读到的是三个月的一手记录。

推，是事件推送。2026 年 10 月，Holon 公开了 39,809 轮真实生产运行：59.16% 由外部 Webhook 触发，36.98% 由续跑和队列调度触发，人手动发消息只占 2.88%。

推也不是越多越好。作者提到，Grok Bot 团队曾在多 Bot 群聊里让每条消息都唤醒所有 Bot，额度消耗很快，一度宣布把群聊改成只读。

所以事件要源头降噪：正常的进度、心跳和草稿保存由记录系统内部消化，只在状态越过边界或发生翻转时推一次。

## 把外层框架削薄，业务交给工具

很多团队把业务规则往 Agent 的外层框架里塞：接一个工单系统就改提示词，接一条流水线就写轮询脚本，最后外层变成巨大的 if/else 提示词拼接器。

作者把这叫“外重内轻”。模型每隔几个月升级一次，为旧模型兜底的硬编排反而成了累赘；业务每加一个，主框架都要回归测试、重新发版。

他的主张是，把业务绑定的状态、规矩、动态引导、异步托管和唤醒策略，全部下沉到各自的工具里。外层 Harness（智能体运行框架）只管通用循环和协议。

![重 Harness 与薄 Harness 的架构对照](/article-images/agent-tool-design-do-store-push/fig-3.webp)

*看左右两栏的差别：业务逻辑和焊死的沙盒从主框架移到独立工具层后，Harness 只剩 Agent Loop、通用调度和协议消费。图源：yan5xu*

沙盒也一样。作者说，Agent Loop 就是 Agent Loop，沙盒只是挂在上面的一个工具。需要跑代码、处理 PDF 时挂上，不需要时不用背着。

Anthropic 工程师 William Hu 在 11 月的《Building always-on agents》里，把常驻 Agent 拆成事件收件箱、定时器、记忆、权限和发件箱五个原语。

Stripe 的 Minions 把隔离开发机做成 10 秒热启动的工具，每周产出 1,300 多个无人值守 PR；Claude Managed Agents 4 月把沙盒、记忆和权限拆成云端资源。

## 五把尺子，和一个没想透的问题

作者最后留了五把自检尺子，评审任何给 Agent 用的工具都能挨条过一遍：

- 底账保真吗：有没有守住原始事实底账，让模型不用靠聊天窗口硬背状态？
- 开局还要探路吗：醒来能直接看到顶层状态和目录吗？
- 动作顺手且安全吗：是按意图打包的动作加尾部提示，还是碎接口加厚说明书？异步和凭据有没有在执行边界接住？
- 靠推送还是靠轮询：高频流水在内部消化了吗，事件能否细粒度筛选、带游标和自动退订？
- 改不动的外部系统装进外壳了吗：是直接丢裸接口，还是先用轻量外挂跑通，再沉淀为原生 MCP Server？

他也留了一个没想透的问题：工具发现召回率。常驻 Agent 挂的工具从几个涨到上百个后，用户说一句模糊需求，模型怎么想起手里正好有那个工具？

靠语义检索会漏，换个说法可能就搜不到；靠常驻能力摘要，工具一多摘要本身又膨胀。作者说，两边怎么平衡，他还在摸索。

年初那句“每个 MCP 都该写成 CLI”，到年底遇到了另一种局面：Jira MCP 每个工作日被调用 1,500 万次，Salesforce 用 5 个工具接起 28,000 多个接口。

作者的回答不带站队：底层走 MCP、CLI 还是自研接口都行，关键是工具里有没有那层替模型兜住复杂度的 App。少了它，换什么协议都得重来。

## 参考资料

- [yan5xu：从 CLI 回到 MCP：今天我们该如何为 Agent 设计工具（X 长文）](https://x.com/i/article/2134962092793114624)
- [yan5xu 的 X 发布帖](https://x.com/yan5xu/status/2134976432480944478)
- [Atlassian：Jira's depth, on demand——围绕任务而不是接口设计 MCP server](https://www.atlassian.com/blog/how-we-build/jira-depth-on-demand)
- [Atlassian：Atlassian MCP brings more of your work within reach of any AI agent](https://www.atlassian.com/blog/company-news/team26-europe-atlassian-mcp)
- [Cloudflare：Code Mode——用约 1,000 个 Token 给 Agent 一整套 API](https://blog.cloudflare.com/code-mode-mcp/)
- [Salesforce：Why Customers Choose Salesforce MCP](https://www.salesforce.com/blog/salesforce-mcp/)
- [Google Workspace：Built for trust and control——新的 AI agent 保护与开发者工具](https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace)
- [Model Context Protocol：The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Anthropic：Building always-on agents](https://claude.com/resources/articles/building-always-on-agents)
- [Stripe：Minions——one-shot, end-to-end coding agents](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents)
- [Holon：从个人 AI 工具到团队协作——一个小团队的 Agent Native 实践](https://holon.run/zh-CN/blog/agents-in-a-small-team)
nts)
- [Holon：从个人 AI 工具到团队协作——一个小团队的 Agent Native 实践](https://holon.run/zh-CN/blog/agents-in-a-small-team)
