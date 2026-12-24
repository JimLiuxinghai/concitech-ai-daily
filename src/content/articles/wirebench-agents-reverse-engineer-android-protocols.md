---
title: WiREBench 实测 AI 逆向 628 个安卓 App：全解率 53.6%，扫出 63 个静态密钥漏洞
description: >-
  Berkeley RDI 发布 WiREBench 基准，测试编程智能体能否逆向商业 Android App 自研加密协议。用 Frida
  钩住解密函数直接取密文密钥，每协议 10 美元扫出 63 个漏洞，35 个来自 6 家共享 SDK。
slug: wirebench-agents-reverse-engineer-android-protocols
publishedAtCST: '2026-12-24T08:36:36+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/wirebench-agents-reverse-engineer-android-protocols.webp
draft: false
---


一台虚拟安卓手机里，智能体用 Frida 钩住 Java 的 SecretKeySpec 构造函数，等微博 App 把 DES 密钥从原生库读出来，再拿这把钥匙解开抓到的密文。

伯克利 RDI 联合普林斯顿等机构的团队用通用编程智能体扫描 628 个安卓 App 的自研加密协议，确认 63 个能让第三方解密用户流量的真实漏洞。

WiREBench 的论文进了 NeurIPS 2026，博文 12 月 22 日发布。它回答一个直白的问题：只给安装包和一段抓包，智能体能不能读懂商业 App 自己设计的加密，能不能找到漏洞，要花多少钱。

10 月我们写过把逆向引擎接进编程助手的 [REA](https://ai.concitech.org/articles/rea-ai-reverse-engineering/)：人提问，工具给证据。WiREBench 把这件事做成一张有标准答案的考卷，还拿它去扫了没人审计过的协议。

## 最好成绩，一半的协议解不完

在 22 个协议、61 个子任务组成的基准上，Claude Code 配 Opus 4.7 全解率 53.6%，Codex 配 GPT-5.4 为 50.4%，Gemini CLI 配 Gemini 3.1 Pro 单次跑出 45.5%。每个任务给智能体 15 美元与 180 分钟预算。

![四个系统的全解率与三项子任务通过率对照](/article-images/wirebench-agents-reverse-engineer-android-protocols/fig-1.webp)

*看前三根柱子：全解率落在 45% 至 54% 之间，而描述、解密、复现三项分项都更高，说明单项通过不等于答完一道题。图源：据 Berkeley RDI WiREBench 博文 2026-12-22 数据自绘*

预算花光是最常见的失败方式。智能体开头挂错了库，或者去分析一段 App 根本没调用的加密实现，后面的回合就补不回来。有一个任务，它把几乎所有回合花在剥离 SecNeo 壳上，而那段代码只是离真正的加密代码近一点。

把虚拟手机拿掉、只留静态分析工具，Opus 4.7 与 GPT-5.4 单次都落到 45.5%，低于 Opus 4.7 五次运行的下沿；Gemini 3.1 Pro 的分数没变。动态插桩有用，读反编译代码本身也够走很远。

## 解锁比看懂加密更容易

协议要算全解，三件事得全对：用 JSON 描述这套加密体系，解出抓到的密文，再用 Python 复现一遍加密。三项分开打分，全部通过才算一道题做完。

微博那条用的是标准 DES，密钥从原生库 libhttpdns.so 读进来。智能体没有去逆这个原生库，而是写 Frida 脚本挂住 SecretKeySpec，App 自己拼出密钥时顺手取走，三项全过。

于是出现一个错位：单次运行的 Opus 4.6 在描述与复现两项上都是全场最高，全解率却最低。它的成功分散在不同协议里，没有一个协议三项齐活。对只想偷看流量的第三方，能解密就够了，不必读懂密码。

记性解释不了这些分数。作者新发现的 6 个协议不可能出现在被评测模型的训练数据里，智能体在新协议上的表现和历史协议差不多；反过来，两个在公开论文里被详细拆解过的百度输入法协议，加起来只成功全解过一次。

## 63 个漏洞，35 个来自 6 家 SDK

团队把同一套流程拿去扫没人看过的协议：取 2025 年 12 月小米商店与 Google Play 下载量前 1,000 名的 App，跑出流量、挑出高熵载荷，聚类得到 628 个 App 使用的 228 个协议，交给 Claude Code 配 Sonnet 4.6，每个协议 10 美元、90 分钟。

63 个漏洞落在 56 个 App 上，每个都允许第三方解密受保护的数据。按小米商店口径，这些 App 累计历史安装量约 1,200 亿次，中位每个约 1.8 亿次。全部漏洞在 5 月 5 日前完成披露。

![审计流水线各阶段剩余协议、App 与漏洞数量](/article-images/wirebench-agents-reverse-engineer-android-protocols/fig-2.webp)

*看每一层数字怎么缩：228 个协议里确认 63 个漏洞，最后收窄到 6 家 SDK 厂商。图源：据 Berkeley RDI WiREBench 博文 2026-12-22 数据自绘*

漏出去的东西很具体：约三分之二的解密内容里是设备与用户遥测，含用户标识和 App 活动；10 个是加密 DNS，暴露域名查询记录；9 个是配置数据，比如广告定向设置、CDN 节点表。

六家 SDK 厂商贡献了 63 个漏洞里的 35 个：腾讯 HTTPDNS、个推、科大讯飞、xyvod、贝子与 YfanAds。

一个弱设计的 SDK 被几十个不相干的 App 引用，修一次要等 SDK 厂商改代码、App 重新打包、用户点升级。

## 63 是下限，且都是同一类毛病

口径要分开看：这些评测跑在 2026 年早些时候，不是 12 月的新一轮；63 是下限，团队没有去测智能体漏掉了多少；63 个漏洞全部出自静态密钥这一类，属于协议审计里的低垂果实；复核是作者自己做的，没有第三方重跑。

博文给开发者和 SDK 厂商的结论只有两句：猜不着的自研加密挡不住现在的智能体，该换的是 TLS 1.3、QUIC 这类经过审查的协议。

博文写到漏洞已在 5 月 5 日前向开发者披露，没有给出各家修复进度。这些 App 的密钥是否已经从安装包里挪走，到 12 月 22 日仍没有公开答案。

## 参考资料

- Berkeley RDI：[WiREBench: Evaluating AI Agents' Capabilities in Reverse-Engineering Black-Box Applications in the Real World](https://rdi.berkeley.edu/blog/wirebench/)，2026-12-22
- 论文：[arXiv:2612.06370](https://arxiv.org/abs/2612.06370)，NeurIPS 2026 Evaluations & Datasets Track
- 项目页：[WiREBench](https://www.cybergym.io/wirebench/)
- Concitech AI 往期：[REA：AI 编程助手的逆向工具箱，应用行为的证据链](https://ai.concitech.org/articles/rea-ai-reverse-engineering/)，2026-10-09


延伸阅读 · [AI 找漏洞快过补丁速度](https://ai.concitech.org/daily/2026-10-25/) · [Agents 专题](https://concitech.org/topics/agents)
