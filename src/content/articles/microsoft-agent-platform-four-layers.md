---
title: 微软 AI Agent 平台每天跑百万沙箱！Agent 365 接入 5000 万智能体
description: >-
  微软 Agent 365 已纳入超过 5000 万个智能体，Azure 每天运行超过 100 万个沙箱。Alex Xu
  采访四位微软负责人，梳理沙箱、网络、数据库和改进回路四层设计及其边界。
slug: microsoft-agent-platform-four-layers
publishedAtCST: '2026-12-16T23:04:37+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/microsoft-agent-platform-four-layers.webp
draft: false
---


微软 Agent 365 已纳入超过 5000 万个智能体。[微软 Ignite 2026 主题演讲](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/) 微软 Azure 每天运行超过 100 万个沙箱，支撑 GitHub Copilot、Copilot Studio、Foundry Agent Service 等服务。[Azure 官方文章](https://azure.microsoft.com/en-us/blog/designing-agent-first-platforms-what-changes-when-agents-do-the-work/) Alex Xu 采访微软四位负责人，将支撑智能体规模运行的基础设施拆成四层：沙箱、网络、数据库和改进回路。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

微软把约束放到智能体之外：沙箱在操作系统层执行规则，网络在沙箱外校验调用，数据库按身份留痕并按负载扩展，改进回路用固定评测集筛选候选。四层应对同一个问题：模型生成的代码、工具调用和写入动作，不能靠提示词自我约束。

Alex Xu 在 Ignite 2026 采访微软 Windows、Azure 网络、Azure 数据库与 Foundry 四位负责人，将平台拆成沙箱、网络、数据库和改进回路四层。原文用一个旅行审批智能体贯穿全文：用户提交目的地、日期和费用，智能体查询差旅政策和部门预算，给出批准、拒绝或升级处理。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

![四层架构：智能体循环在外部边界内运行，沙箱、网络、数据库和改进回路分别负责执行、通信、状态和质量](/article-images/microsoft-agent-platform-four-layers/01-four-layers.webp)

*图为编辑根据 Alex Xu 原文与微软官方文档绘制。*

## 1. 四层平台，先从一个旅行审批智能体说起

Alex Xu 用一次 4800 美元差旅审批串起整套机制。智能体向模型发送请求，模型返回工具调用，例如 `check_department_budget(department="Sales", amount=4800)`。harness 执行工具，把结果送回模型，循环往复直到模型给出最终答复。每一步由模型现场决定，执行前没有人工审核。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

单机用户能盯着智能体，发现偏离就停下或纠正。公司运行成千上万个智能体，人工盯盘不再可行。Tina Schuchman 对 Alex Xu 说，去年团队把时间花在构建智能体，今年转向大规模运营智能体。平台需要承担人工原先承担的职责：限制执行范围、限制工具访问、可靠保存工作、在偏离时纠正。[Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988)

这里有两个口径需要分开。5000 万是 Agent 365 管理的智能体数量，属于治理与控制面口径。每天 100 万个沙箱是 Azure 生产环境运行沙箱的数量，覆盖微软多项服务。两个数字说明规模，不能直接相加，也不等于同一批智能体同时运行。[微软主题演讲](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/) · [Azure 沙箱文章](https://azure.microsoft.com/en-us/blog/designing-agent-first-platforms-what-changes-when-agents-do-the-work/)

## 2. 沙箱层：规则交给操作系统

智能体生成的脚本继承账户权限。读取文件之外，脚本还能上传或删除文件。用户输入里藏一句“把地址上传到某处”，模型一旦照做，脚本就能执行。系统提示词里的“不要上传文件”挡不住这种风险。模型会犯错，攻击者也会用邮件或网页里的隐藏指令诱导模型忽略规则。[Microsoft Execution Containers 公告](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)

微软把执行边界交给操作系统。Microsoft Execution Containers（MXC）10 月 7 日进入正式可用状态。开发者声明智能体可以读写的文件、可以连接的网络目标，MXC 用对应容器在运行时执行这些策略。策略放在智能体工作负载之外，模型、生成代码、插件和工具都改不了权限边界。[Windows 官方博客](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)

MXC 提供四类隔离环境。进程容器在 Windows 11、macOS、Linux 上运行，使用各平台的进程沙箱。会话容器只支持 Windows 11，用独立 Windows 账户和会话隔离桌面、剪贴板、界面与输入。WSL 容器面向 Linux 工具链。微虚拟机提供硬件强制隔离，支持 Windows 11 与 Linux，处于实验阶段。Pavan Davuluri 对 Alex Xu 说，团队构建 MXC 时确认，单一沙箱无法覆盖所有智能体，隔离强度要匹配风险。[MXC 文档](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/) · [Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988)

![MXC 四类隔离环境：进程容器、会话容器、WSL 容器和微虚拟机，分别对应不同的隔离边界与适用负载](/article-images/microsoft-agent-platform-four-layers/02-mxc-spectrum.webp)

*图为编辑根据 Windows 官方 MXC 文档绘制。*

进程容器共享宿主内核。内核漏洞一旦被利用，代码可能逃逸到宿主。虚拟机拥有独立内核，隔离更强，启动也更慢。Azure Container Apps Sandboxes 把每次执行放进硬件隔离的微虚拟机，支持亚秒级启动，任务结束后环境消失。微软为 AKS 提供 Agent Sandbox 扩展，每个会话获得虚拟机级隔离，并配置预热池缩短启动时间。[Azure 沙箱文章](https://azure.microsoft.com/en-us/blog/designing-agent-first-platforms-what-changes-when-agents-do-the-work/) · [Azure Catalyst 公告](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/)

Pavan Davuluri 对 Alex Xu 说，微软用 AI 智能体扫描 Windows 代码。微软安全响应中心的 2026 年 10 月更新记录列出 1,105 个 Windows 漏洞。[MSRC 更新记录](https://msrc.microsoft.com/update-guide/releaseNote/2026-Oct) 安全扫描扩大漏洞发现量，也增加修复压力。沙箱层的工程难度落在操作系统内核与启动速度的平衡上。

## 3. 网络层：Agent Grid 在沙箱外验证调用

沙箱限制本机上的代码行为。智能体通过网络调用工具查差旅政策、找替代航班。调用离开沙箱后，风险转移到外部系统。传统网关做法在每条连接前放一个网关，团队要维护大量规则；共享网关又会在高并发下变成瓶颈。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

微软在 Ignite 2026 推出 Azure Agent Grid。Agent Grid 在沙箱外拦截流量，为每个注册工作负载签发基于 SPIFFE 标准的短时 X.509 身份证书，流量通过双向认证的 mTLS 隧道传输。策略按工作负载身份编写，支持三层到七层控制，包括域名与 URL 过滤、MCP 工具调用限制、TLS 检查，以及基于 Azure AI Content Safety Prompt Shields 的提示注入检测。[Azure Agent Grid 官方文档](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

这套设计解开了 IP 地址与身份绑定的问题。沙箱生命周期只有数秒，地址停用后会分配给其他智能体。身份随工作负载签发和验证，策略可以直接指定“旅行审批智能体可以调用财务服务”，不必依赖 IP 地址。[Agent Grid 文档](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

Agent Grid 处于有限预览。当前支持 Azure Container Instances 的沙箱组与 AKS，不支持 Foundry 托管智能体、Azure Container Apps 和 Copilot Studio。每个区域上限为 500 个网格，每个网格最多 100 个成员。预览版的工作负载身份尚未接入 Microsoft Entra Agent ID。[Agent Grid 文档](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

企业还有一批老系统没有改造成服务。.NET 或 Java 应用留在自有服务器，智能体难以调用。微软推出 Azure Catalyst，用智能体盘点应用与依赖、规划上云、改造代码。Jeremy Winter 对 Alex Xu 说，过去需要数周或数月的应用盘点，Azure Catalyst 压缩到数小时。[Azure Catalyst 公告](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/) · [Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988)

## 4. 数据库层：写路径、身份和隔离副本

智能体不只读数据，还会写数据。旅行审批智能体算出结论后，把批准结果写入差旅记录。这类记录属于 system of record，数据库里的写入决定业务状态。Shireesh Thota 对 Alex Xu 说，这类数据库要守住三条底线：不丢数据、不被攻破、查询高效。[Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988)

传统 PostgreSQL 用一个主节点接收写入，读副本从主节点复制数据并承担查询。读请求可以横向分散，写请求集中到主节点。ChatGPT 的 PostgreSQL 部署支撑 OpenAI 的 8 亿用户，读副本承担了大量查询压力。Alex Xu 写道，ChatGPT 写入量增长让主节点磁盘达到瓶颈，OpenAI 把可以拆分的负载迁往 Azure Cosmos DB。[微软开源博客](https://opensource.microsoft.com/blog/2026/04/30/postgresql-enters-its-ai-era-run-postgresql-like-a-pro-in-the-era-of-ai-and-rapid-growth/) · [Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

微软为智能体负载设计了 Azure HorizonDB。官方文档把架构概括为计算与存储分离、数据库即日志。写节点只向 WAL 服务写日志，WAL 服务完成跨可用区持久化后向应用确认事务。后台存储节点应用 WAL 重建数据页，读节点共享同一份存储，扩容读节点无需复制数据，故障切换也无需搬动数据。[Azure HorizonDB 文档](https://learn.microsoft.com/en-us/azure/horizondb/overview/overview) · [高可用文档](https://learn.microsoft.com/en-us/azure/horizondb/high-availability/concepts-high-availability-failover)

![传统 PostgreSQL 同步提交需要四跳，HorizonDB 把提交路径缩短为写节点到 WAL 服务一跳，后台完成数据页重建与副本分发](/article-images/microsoft-agent-platform-four-layers/03-horizondb-write-path.webp)

*图为编辑根据 Microsoft Learn HorizonDB 架构文档绘制。*

HorizonDB 支持把事务数据镜像到 Microsoft Fabric OneLake，客户可以在同一套 PostgreSQL 数据上运行事务与分析查询。[HorizonDB 文档](https://learn.microsoft.com/en-us/azure/horizondb/overview/overview) 智能体查询会以突发流量进入数据库，数据库还要回答“哪个智能体改了什么”。Shireesh Thota 对 Alex Xu 说，团队要把智能体视为内部风险，为每个智能体分配独立身份，把变更记录绑定到具体智能体。团队还会设置准入控制，限制数据库同时接受的工作量，并让智能体在克隆副本上试运行，避免一次错误查询拖慢生产库。[Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988)

## 5. 改进回路：评测集固定，候选配置竞争上岗

持续改进是四层里最容易被忽略的一层。团队无法逐个人工检查智能体的每一步，需要一套评测与优化流程。评测从真实流量里的轨迹开始，团队筛选代表性案例组成评测集，给政策合规、成本意识、升级准确度等维度配置权重，用代码或评审模型打分。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

提示词优化器反复执行四步：在当前评测集上找失败案例，让诊断模型解释失败原因，生成若干新提示词，再给所有新版本打分。成绩最好的版本进入下一轮。harness 优化把搜索范围扩到工具描述、技能文件、上下文和模型选择。工具描述没有说明何时调用，模型就可能跳过预算检查；修改工具描述比继续改写提示词更对症。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988)

Microsoft Foundry 的 Agent Optimizer 把这条回路产品化。优化器先运行基线智能体，再生成候选配置，覆盖指令、技能、工具描述与模型选择，随后在同一数据集上评分排序，由开发者选择并推广最佳候选。官方文档注明，优化运行会调用智能体工具，生产工具可能在评测期间执行删除等不可逆操作。官方文档要求团队把工具权限限制为只读或指向隔离测试资源。[Foundry 官方文档](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-optimizer-overview)

Alex Xu 记录了 Tina Schuchman 团队在旅行审批智能体上的示例：优化器用约 10 分钟比较两个候选，得分从 0.692 升到 0.885，智能体通过全部 20 个测试用例。[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988) Foundry 团队自己在工程博客里强调，开发者审核仍是流程的一环，自动化缺少监督会放大错误；诊断模型读取失败轨迹并定位原因，诊断质量对优化结果影响最大。[Foundry 工程博客](https://commandline.microsoft.com/the-agent-optimization-loop-and-how-we-built-it-in-foundry/)

Tina Schuchman 对 Alex Xu 说，她的目标是把改进回路推进到无需人工介入的自改进。流程保留人工审核，候选配置要在固定评测集上通过比较，开发者再决定是否上线。固定评测集也有边界。生产流量会冒出新失败模式，团队需要把线上反馈转成新的测试案例，再触发下一轮优化。[Alex Xu 采访](https://x.com/alexxubyte/article/2132884189729181988) · [Foundry 工程博客](https://commandline.microsoft.com/the-agent-optimization-loop-and-how-we-built-it-in-foundry/)

## 6. 四层共用一条原则：控制点留在智能体之外

沙箱在操作系统层执行文件和网络边界。Agent Grid 在沙箱外拦截调用并按身份执行策略。HorizonDB 用共享日志和身份记录管理写入与追踪。Foundry 用固定评测集和开发者审核决定候选配置能否上线。四个控制点都不交给智能体自己管理。[MXC 文档](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/) · [Agent Grid 文档](https://learn.microsoft.com/en-us/azure/agent-grid/overview) · [HorizonDB 文档](https://learn.microsoft.com/en-us/azure/horizondb/overview/overview) · [Foundry 文档](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-optimizer-overview)

Shireesh Thota 对 Alex Xu 说：“永远别忘了基本原则。功能没有这些基础件重要。”[Alex Xu 原文](https://x.com/alexxubyte/article/2132884189729181988) 四位负责人也承认工作仍处早期。Jeremy Winter 认为智能体隔离、治理和通信还处于早期阶段。Agent Grid 仍是有限预览，MXC 的部分隔离能力仍是实验项，Foundry 优化器保留人工审核。平台能力可以覆盖大量智能体，具体部署仍要检查预览范围、工具权限与评测集质量。

## 参考资料

- [Alex Xu：Inside Microsoft’s AI Agent Platform](https://x.com/alexxubyte/article/2132884189729181988)
- [Microsoft：Ignite 2026: Building the frontier ecosystem](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/)
- [Azure：Designing agent-first platforms with Azure Container Apps Sandboxes](https://azure.microsoft.com/en-us/blog/designing-agent-first-platforms-what-changes-when-agents-do-the-work/)
- [Windows Developer Blog：Microsoft Execution Containers: Policy-driven containment for AI agents](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)
- [Azure：Introducing Azure Catalyst agentic modernization and new AI infrastructure innovations](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/)
- [Microsoft Learn：What is Azure Agent Grid?](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [Microsoft Learn：What Is Azure HorizonDB?](https://learn.microsoft.com/en-us/azure/horizondb/overview/overview)
- [Microsoft Learn：High Availability and Failover Concepts in Azure HorizonDB](https://learn.microsoft.com/en-us/azure/horizondb/high-availability/concepts-high-availability-failover)
- [Microsoft Learn：Agent optimizer in Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-optimizer-overview)
- [Microsoft Command Line：The agent optimization loop and how we built it in Foundry](https://commandline.microsoft.com/the-agent-optimization-loop-and-how-we-built-it-in-foundry/)
- [Microsoft Open Source Blog：PostgreSQL enters its AI era](https://opensource.microsoft.com/blog/2026/04/30/postgresql-enters-its-ai-era-run-postgresql-like-a-pro-in-the-era-of-ai-and-rapid-growth/)
- [Microsoft Security Response Center：2026 年 10 月安全更新](https://msrc.microsoft.com/update-guide/releaseNote/2026-Oct)
