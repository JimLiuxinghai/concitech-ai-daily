---
title: Firecrawl 三位创始人写《AI 如火》，开放栈的边界落在 Local 和 Cloud 之间
description: >-
  Firecrawl 三位创始人 12 月 13 日发布《AI Is Like
  Fire》，主张模型、知识、智能体不该放进同一只手。仓库里的三种用法给出这条主张的实际边界。
slug: firecrawl-ai-is-like-fire
publishedAtCST: '2026-12-14T23:25:53+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/firecrawl-ai-is-like-fire.webp
draft: false
---


12 月 13 日发布的《AI Is Like Fire》出自 Firecrawl 三位联合创始人 Caleb Peffer、Nicolas Camara 和 Eric Ciarla，页面挂在 firecrawl.dev 的「Firecrawl Philosophy」栏目，标注阅读时长 2 分钟。开放栈的主张落在代码边界上：Firecrawl 公开的部分是抓取器，托管的部分是知识层。这条界线写在仓库的 README 和自托管文档里。[原文](https://www.firecrawl.dev/fire) · [Peffer 的帖文](https://x.com/CalebPeffer/status/2132215137256055067)

文章的论证从火讲起。「人类把火带出黑暗的那天起，用人的能动性塑造世界、让生活变好，就是我们这个物种做的事情。」石头、青铜、蒸汽、电力、硅，五样材料都被写成人转向自己目标的工具。文章把 AI 称作这段故事的顶点，也称作新尺度上的原始能力。火带来温暖、光和文明；文章给 AI 列出的前景是星际、保住生活水平的气候解法，以及接近免费的医疗和教育。同一篇文章写了反面：炉膛不砌、火不控，人会被火烧掉。

文章的落点在权力一侧。「诸神总想把火留给自己。他们会说，这样做是为了不让你被烧到。」文章把这两句接到现实：「大公司和政府会试图把 AI 锁起来，这是它们的本性。」收束句是「火总是会蔓延，这项技术也一样」，以及「我们在这里驯火，不囤火」。

## 三样东西，两条失败路径

文章点出的三样东西是模型、世界的知识、作用于前两者的智能体，AI 的默认路径把它们放进同一只手里。第一条失败路径是单点故障：一家公司握住三样东西，没有人能塑造自己的未来。第二条失败路径是更差的 AI：「一个中心实验室赢不过一个被 AI 赋能的物种。」文章的对照物是多样视角、亲身知识与真实能动性，以及「一个繁荣的生态」和「一个奥威尔式的噩梦」。

开放栈的收益写成三条。换模型不用从头开始：工具和数据层开源、与模型无关，实验室锁不住用户。知识保持鲜活和准确：构建者、研究者和创作者把知识接到任意智能体上，带署名和控制。构建者拥有工具：任何人可以检查、自托管、扩展的开源工具，比封闭黑箱迭代更快。

文章对「什么属于人」给出一段判断。AI 接手机械性的工作，真正属于人的部分不会消失，价值还会更高：能动性、品味、亲身得来的判断、自己创造的原创知识。

## 署名三个人，落点一家公司

文章署名三位联合创始人，收尾指向 Firecrawl 的产品：「我们公开构建开源的 web 和数据层，任何智能体能触及实时网页、直连人类知识，钥匙不交给单个实验室。」页脚列了三条个人账号链接、招聘入口，以及一行 Backed by Y Combinator。

Ciarla 的转帖把这段立场压成一句：「我把越多工作交给 AI，我的品味、判断和知识就越重要。没有哪个实验室该拥有这些。」[Ciarla 帖文](https://x.com/ericciarla/status/2132221819281457215)

Camara 在 11 月 10 日的帖文里回顾开源那段经历：「Firecrawl 之前我们做过 6 个产品。它从上一个创业公司的副项目开始，一个周末开源，拿到 1k star，然后放弃了全部企业合同，全线投入。200k star 之后，感觉还是刚开始。」[Camara 帖文](https://x.com/nickscamara_/status/2119844546561593443)

## 仓库里的三种用法

GitHub 上的 firecrawl/firecrawl 仓库提供 AGPL-3.0 许可证，页面显示 220.3k star、11.6k fork、7,118 次提交。星标数随读取时间变化，这组数值对应 12 月 13 日的读数。仓库说明写的是知识基础设施：连接实时网页和 Alexandria 数据提供方目录。[仓库](https://github.com/firecrawl/firecrawl)

仓库 README 列出的三种用法把 Local、Cloud 和自托管分开，Cloud 才有搜索和 Alexandria。Local 是一个跑在自己机器上的二进制，输出 Markdown，带 MCP 服务器和 localhost 上的 API。Cloud 覆盖 Local 的能力，另加规模、搜索、Alexandria、Interact 和 Agent。自托管从 apps/api 部署完整的 Firecrawl 服务器。仓库里的代码对应 Local 和自托管服务器，SDK 三种用法通用。

![Firecrawl 三种用法能力对照，Local、自托管与 Cloud 各自的可及项](/article-images/firecrawl-ai-is-like-fire/boundary.webp)

图为原创整理，据仓库 README 与 SELF_HOST.md。资料来自 [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)。

Alexandria 的说明在同一页：数据提供方目录，Cloud 上可用，Local 登录账号后可用。数据提供方按智能体的调用获得报酬。发现工具免费，运行消耗工具上标注的 credits。目录收的东西包括公司申报文件、法院卷宗、研究论文和航班实时状态。

## 自托管拿到的部分

SELF_HOST.md 写自托管的基线：抓取走捆绑的 Playwright，加一层基础 fetch 兜底；Fire-engine 属于另接的引擎，需要时再配置。根目录的 Compose 文件默认公布一个端口，3002。默认的 API 不做鉴权，放上公网需要一套完整的鉴权设计、TLS 终止和网络策略。持久化要自己补：根 Compose 未给 NuQ PostgreSQL、Redis、RabbitMQ 定义数据卷。文档把这层责任写明白：自托管方自己承担安全、可用性、容量、升级、数据保留和合规。[SELF_HOST.md](https://github.com/firecrawl/firecrawl/blob/main/SELF_HOST.md)

## 数据层的自测数字

Firecrawl 的产品线扩张方向是数据层。6 月 17 日上线的 Research Index 收 3M+ arXiv 论文和 GitHub 工件，官方博客给出 arXivQA 上的成绩：53.3% recall、每条任务 $0.32，对照的次优提供方为 45.4%，MRR 为 0.750。博客写明测试方法：约 200 条查询取自 alphaXiv 的 ArXivQA，每条带最多 10 个标准答案 ID，Opus 4.8 通过各家 MCP 和 SKILL.md 跑同一批查询。这组数字来自公司自测。[Research Index 公告](https://www.firecrawl.dev/blog/research-index-launch)

Alexandria 目录的品类在扩张。12 月 11 日的产品帖写求职搜索，接 7.5M+ 职位和 250M 人的人才库；12 月 12 日的帖子写营销拆解技能。[求职搜索](https://x.com/firecrawl/status/2131068698291020169) · [营销拆解](https://x.com/firecrawl/status/2131445742094946599) 公司 about 页写 1.5M 用户、150,000+ 公司，这两个数字来自公司介绍，没有第三方复核。[about 页](https://www.firecrawl.dev/about)

## 这篇立场文的读法

文章的开放主张和仓库分工可以对照。抓取、爬取、文件解析和 MCP 连接器在仓库里，可以自托管；搜索索引、Interact、Agent 和 Alexandria 走托管账号。评估「与模型无关的数据层」这句话，端点清单是抓手：本地端点覆盖到哪一步，托管端点多出什么。

星标数的走势是另一条可核对的信息。11 月 10 日的公司公告写 200K GitHub stars，仓库页面在 12 月 13 日显示 220.3k star。两次读数来自不同来源，差值对应 33 天，约 2 万。

《AI 如火》的落点是立场，不是路线图。文章给了一个比喻、两条失败路径、三条开放栈收益。仓库给了另一半：哪些代码在仓库里，哪些能力在账号后面。两段材料合起来给出一个可执行的判断：选本地端点还是托管端点，取决于读者需要的是抓取器，还是那套索引与数据提供方。

## 参考资料

- [Firecrawl：AI Is Like Fire](https://www.firecrawl.dev/fire)
- [Caleb Peffer 帖文](https://x.com/CalebPeffer/status/2132215137256055067)
- [Eric Ciarla 帖文](https://x.com/ericciarla/status/2132221819281457215)
- [Nicolas Camara 帖文](https://x.com/nickscamara_/status/2119844546561593443)
- [firecrawl/firecrawl 仓库](https://github.com/firecrawl/firecrawl)
- [SELF_HOST.md](https://github.com/firecrawl/firecrawl/blob/main/SELF_HOST.md)
- [Firecrawl Research Index 公告](https://www.firecrawl.dev/blog/research-index-launch)
- [Firecrawl About](https://www.firecrawl.dev/about)
