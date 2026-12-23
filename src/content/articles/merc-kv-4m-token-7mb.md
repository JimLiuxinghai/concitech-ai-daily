---
title: 112 GB 的 KV 缓存压到 7 MB：有人用一张 20 GB 显卡跑完 400 万 token 长流
description: >-
  X 用户 @tactical_nook 贴出一张 RX 7900 XT 的测试表：Qwen2.5-1.5B 从 64k 连读到 4M token，完整 KV
  要 112 GiB，Merc KV 六档都只占 7.00 MB，峰值显存 3.27 GB，吞吐维持在每秒 4,000 token
  上下。帖文没有附代码、论文或方法。
slug: merc-kv-4m-token-7mb
publishedAtCST: '2026-12-23T18:11:09+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/merc-kv-4m-token-7mb.webp
draft: false
---


X 用户 @tactical_nook 贴出一张 RX 7900 XT 的测试表：4M token 的完整 KV 要 112 GB，Merc KV 只占 7 MB，吞吐没掉。

他的原话只有一句：Just killed one of the biggest bottlenecks in AI——刚干掉了 AI 最大的瓶颈之一。

帖文没附代码、论文或项目链接，作者主页的个人简介和网站栏也是空的。

表里，完整 KV 要 112 GB，Merc KV 一栏六个档位都是 7.00 MB，压缩比 16384 倍，峰值显存一栏都是 3.27 GB。

## 从 64k 一口气读到 4M

截图顶部是一行英文标题，右上角标着 RX 7900 XT：

> PHASE XX: CONTINUOUS 64k → 4,194,304 (4 MILLION!) TOKEN ENDURANCE STREAM ON PRETRAINED Qwen2.5-1.5B

六个档位是 64k、256k、512k、1M、2M、4M。每档记了完整 KV 需求、Merc KV 占用、压缩比、峰值显存、每段吞吐、累计时间，还有 Base Pass 和 Merc Pass 两列百分比。

完整 KV 从 1.75 GB 涨到 112 GB；Merc KV 六档都是 7.00 MB；压缩比从 256 倍涨到 16384 倍；峰值显存六档都是 3.27 GB。

吞吐在 3,998 到 4,399 token/s 之间，4M 那一档 4,236/s，累计 988.7 秒。Base Pass 依次是 75%、75%、50%、100%、100%、100%；Merc Pass 六档全是 100%。

![原帖附带的测试表截图：64k 到 4M 六档，Merc KV 一列全是 7.00 MB](/article-images/merc-kv-4m-token-7mb/fig-1.webp)

*看第三列和第四列：六档的 Merc KV 都是 7.00 MB，压缩比从 256 倍一路涨到 16384 倍。图源：@tactical_nook / X*

## 112 GB 这笔账，对得上

Qwen2.5-1.5B 有 28 层、2 个 KV 头，每头 128 维。按 16 位浮点算，每个 token 的 K 和 V 要占 28,672 字节。

乘 65,536 是 1.75 GiB，乘 4,194,304 是 112 GiB。表里的 Full-KV Req 和这个结果一致，单位写 GB，其实是 GiB。这是全表唯一能拿到外部独立验算的一列。

峰值显存也合得上：1.5B 参数的 16 位权重约 3 GB，3.27 GB 里剩下的余量放 7 MB 缓存和激活。

## 每秒 4000 token，不像逐字生成

RX 7900 XT 是 20 GB 显存、约 800 GB/s 带宽的消费级卡。逐 token 生成时，每吐一个字都要读完约 3 GB 权重，带宽最多供出 260 token/s 左右。

4,000 token/s 高出这个上限十几倍。它更像把长流一遍读进去的吞吐：1.5B 参数、每个 token 约两次运算，每秒 4,000 个 token 是约 12 TFLOPS，卡上的矩阵单元接得住。

标题里的 pretrained 也表明用的是基座模型，不是聊天版。流里喂了什么、模型答了什么，截图没有展示。

## 7 MB 怎么装下，帖文没讲

一个 token 的 KV 是 28,672 字节，7 MB 只够放 256 个 token。400 万 token 挤进 7 MB，平均每个 token 剩 1.75 字节。靠删 token 或量化到不了这个数，更像一个固定大小的状态，而不是逐 token 的缓存。

帖文没说 Merc 是什么的缩写，没说是无损还是有损，也没说怎么在 4M 的长流里抽回前面的内容。

最抢眼的是 Pass 两列：Merc Pass 六档 100%。但测的是什么、多少道题、怎么算通过，截图里没有交代；Base Pass 从 75% 掉到 50% 再跳回 100%，同一套题不该这么走。

表格里还有一列的标题是 NaN，下面没有数据。整张图像某个本地脚本直接打出来的原始输出。

同样是省 KV 缓存，9 月 Kimi Linear 用三层 KDA 加一层全注意力，把百万 token 下的缓存最多砍掉 75%，论文给了架构和评测；这次只有一个账号、一张截图。

![完整 KV 需求与 Merc KV 占用的对比图，纵轴为对数刻度](/article-images/merc-kv-4m-token-7mb/fig-2.webp)

*对数刻度下，完整 KV 需求（深色柱）从 1.75 GiB 涨到 112 GiB，Merc KV（红线）始终是 7 MB。依据帖文截图重绘，非原图。*

## 现在还缺三样东西

截至 12 月 23 日下午，这条帖文有 2,364 个赞、113 次转发、28.3 万次浏览，距发出约 27 小时。

能核实的是：帖文存在，表格的 KV 乘法和显存账单算得通，作者没有公开方法。不能核实的是：7 MB 里到底存了什么，以及 100% 的 Pass 意味着什么。

如果 Merc KV 真能把 400 万 token 装进 7 MB，接下来该出现的是代码、题目和答案。在那之前，这张表记的是一场 988.7 秒的本地实验，和一句“刚杀掉 AI 最大的瓶颈之一”。

## 参考资料

- @tactical_nook：[原帖（X）](https://x.com/tactical_nook/status/2135265493003153598)，2026-12-22
- Qwen：[Qwen2.5-1.5B 模型配置](https://huggingface.co/Qwen/Qwen2.5-1.5B/blob/main/config.json)，28 层、2 个 KV 头
- Concitech AI 日报：[Kimi Linear 最多砍掉 75% KV Cache：全注意力真要退场了吗？](https://ai.concitech.org/articles/kimi-linear-attention-kv-cache/)，2026-09-08
