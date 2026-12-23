---
title: 花几千美元让大模型抠网页日期，他换了个 29.5 KB 的模型，4.6 毫秒跑完
description: >-
  Tae Kim 想做个工程博客搜索引擎，先被网页抽取卡住。Webxtract 把七个树模型装进 29.5 KB 权重，压缩后不到 100
  KB，零依赖，浏览器和 Cloudflare Workers 里都能跑。作者说训练只覆盖了一千多个页面，还在邀请人试用。
slug: webxtract-29kb-html-extractor
publishedAtCST: '2026-12-23T08:09:06+08:00'
language: zh
author: JimLiu
categories:
  - devtools
cover: /article-covers/webxtract-29kb-html-extractor.webp
draft: false
---


29.5 KB，是 Webxtract 模型权重的体积。给它一段网页源码，它返回标题、作者、日期和正文，在 Apple Silicon 上一页中位 4.37 毫秒。

上一个公司里，Tae Kim 的团队花了几千美元用大模型给网页分类和抽取日期。他给工程博客搜索引擎写了 Webxtract，把网页正文抽取这件事，从调用大模型换成了本地 CPU 上七个极小的决策树模型。

Webxtract 收的是调用方已经拿到的 HTML 字符串，不联网，不建浏览器 DOM，不跑 jsdom，也不调语言模型。一次扫描把页面切成标题、段落、链接这些小块，量出每块的位置、长度、标签和邻居关系，再交给七个树模型投票。

七个模型各有分工：判断是不是文章页、给标题排序、挑发布日期、标正文、两遍排作者，最后确认整页有没有署名。权重压在单个二进制文件 tiny.bin 里。模型权重 29.5 KB 这个数字来自仓库说明和演示站架构图；演示站的尺寸脚注写 33.9 KB，作者在 Hacker News 帖子里写 29 KB。

![Webxtract 与六个抽取器在 62 个未见网站上的每页中位耗时，横轴为对数刻度](/article-images/webxtract-29kb-html-extractor/fig-1.webp)

*看中间那根蓝柱：Webxtract 每页中位 4.37 毫秒，Mozilla Readability 20.51 毫秒，最右两个云端模型 16.1 秒与 21.2 秒。测试在 Apple Silicon 上预热后跑，不含 HTML 下载。图源：作者官网 webxtract.taekim.dev*

速度那一页写的是 62 个训练中没见过的网站，每页中位 4.37 毫秒；同一组测试在 Apple Silicon 上预热后跑，不含 HTML 下载。两个云端模型 Clairic-Flash（9B）与 Clairic（27B）耗时 16.1 秒、21.2 秒，这段含把页面压成 8 KB 输入的预处理和 API 往返。

准确率的那张图有一个前提：默认对比不算正文，因为云端模型输出被 256 token 上限截断。标题、作者、日期三项全对 87.1%，排在 Readability 的 67.7% 和 Trafilatura 的 51.6% 前面。

![Webxtract 与另外七个抽取器在 62 个未见网站上的默认准确率，三项全对才算通过](/article-images/webxtract-29kb-html-extractor/fig-2.webp)

*默认视图只算标题、作者、日期三项全对，正文没计入：Webxtract 87.1%，Mozilla Readability 67.7%。图源：作者官网 webxtract.taekim.dev*

仓库另有一份 500 个未见过域名的分项表：标题 89.8%、作者 76.2%、日期 81.2%、正文 88.6%，四项全中 51.8%。

作者自己标注为 WIP，训练数据是 1,384 个真实页面，其中 777 篇工程文章经过人工复核。`extract` 还返回每个字段 0 到 1 的置信度；没署名的页面返回空列表，没日期返回 null；`extractMany` 一批页面对应一条结果，单页失败不拖累其他页。

## 换成小模型，能多出哪些用法

作者在 Hacker News 的帖子里写，起念是建一个工程博客搜索引擎。检索只需要干净的正文和日期，每次都把整页 HTML 交给大模型，账单和延迟都不划算。下面几样用法不是作者列出的功能，是从它的运行方式往下想的。

浏览器里的阅读模式。它零依赖、压缩后不到 100 KB、在浏览器本地跑几毫秒。装进扩展或网页脚本，页面不用把正文发给云端，本机就能折叠导航、广告和页脚，把正文留下来。对在意隐私的人，这一条比省 API 钱更实在。

个人知识库和 RSS 全文抓取。抓几千个源、每天几万页，用一台小机器或一个边缘 Worker 跑完，成本是零，不用为每次抓取付推理费。历史归档、新闻监测、内部文档检索这类活儿，本来也只需要标题、日期和正文。

给 AI agent 做前置清洗。先生用这个 29.5 KB 的模型把品牌导航、推荐位、页脚丢掉，再把剩下的干净正文交给大模型读，token 少一截。它自己不会推理，遇到怪异版式未必挑对，所以更适合当粗筛；精确判断仍然交给它后面的模型。

## 作者最后留的那句话

仓库是 MIT 许可，GitHub 上约 400 星，能跑在 Node 20+、Cloudflare Workers 一类的边缘运行时和浏览器里。作者在 Hacker News 的帖子里说还是进行中，训练过的文章只有几千篇，然后留了一句：很想看你去试试。

花过几千美元的那套抽取流程，眼下装在一个几十 KB 的文件里。这句邀请背后，是他从账单里省下来的第一个版本。

## 参考资料

- [Tae Kim 的 X 原帖](https://x.com/taehkimmm/status/2135055079971684584)
- [Webxtract 仓库与 README](https://github.com/taehnkim/webxtract)
- [Webxtract 演示站与基准图](https://webxtract.taekim.dev/)
- [Hacker News Show HN 帖子](https://news.ycombinator.com/item?id=50994974)
- [Codrops 的 Webxtract 介绍](https://tympanus.net/codrops/discover/webxtract/)
