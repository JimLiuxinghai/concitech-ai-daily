---
title: OpenAI 与 Anthropic 披露密码学弱点！迁移目标提至 2027 年上半年
description: >-
  两家实验室发现现用密码技术的数学弱点，迁移目标为 2027 年上半年。Matt Huang 的判断把讨论带到椭圆曲线签名。Tempo 公布 2027
  年第一季度的迁移目标，比特币社区已有相关草案。
slug: anthropic-openai-cryptography-migration-2027
publishedAtCST: '2026-12-06T02:04:17+08:00'
language: zh
author: JimLiu
categories:
  - security
  - policy
cover: /article-covers/anthropic-openai-cryptography-migration-2027.webp
draft: false
---

OpenAI 和 Anthropic 的 12 月 5 日联合声明披露了两组研究发现。两家实验室的研究人员测试了各自的未发布 AI 模型，发现了部分现用互联网密码技术的数学弱点。两家公司向美国政府报告了发现，公开声明的内容限于发现的性质、风险判断和应对计划。 [两家公司联合声明](https://www.anthropic.com/news/joint-statement-cryptography)

**两家公司给出的迁移目标是 2027 年上半年，关键系统的完成期限更早。原计划的时间尺度是数年。**

声明对公众风险的判断是「无即时威胁」。两家公司称，受影响的弱点属于现用密码技术的底层数学，NIST 后量子密码标准所依赖的数学原理与这些弱点无关。风险评估与工程计划指向同一个问题。现有保护的有效期能覆盖迁移所需的时间吗？

> **12 月 6 日补充**　Matt Huang 的解读、Tempo 的后量子路线图与比特币的签名迁移。

## 两份联合声明，两条信息

12 月 2 日的行业联合声明有八家签署方，包括 Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI 和 Oracle。签署方支持美国政府加速采用 NIST 后量子密码标准的呼吁。美国政府当天的风险评估提到了企业提交的发现，对风险的判断是「无即时、广泛的威胁」。 [八家公司联合声明](https://openai.com/index/joint-statement-post-quantum-cryptography/) · [美国政府联合声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf)

12 月 5 日的声明补上了发现的来历，以及 OpenAI 和 Anthropic 自己的迁移时间表。两家公司说，两组研究团队的发现来自各自的测试，并与美国政府商议披露内容和时间。**数学弱点源于底层数学。AI 改变了研究人员发现弱点的方式。**

具体受影响的算法、攻击所需资源和适用范围是公开记录的空白。两家公司限制了研究结果的访问权限，收紧了高能力模型的安全措施，披露范围排除了研究方法和确切发现时间。联合声明提到商用模型和内部模型的防护升级。 [两家公司联合声明](https://www.anthropic.com/news/joint-statement-cryptography)

![12 月 2 日至 5 日的三份公开声明](/article-images/anthropic-openai-cryptography-migration-2027/01-three-statements.webp)

## NIST 后量子标准的地位

后量子密码学（PQC）的目标，是让今天的设备使用能抵抗已知量子攻击的密码算法。密钥建立为通信加密提供密钥，数字签名用于验证身份和内容来源。浏览器、云平台、软件更新和设备固件依赖这些机制。

NIST 的 12 月 3 日声明表达了对现行后量子标准安全性的信心，列出了两类迁移优先对象，包括高风险应用和关键系统。两家公司 12 月 5 日的声明澄清了此次发现与 Anthropic 已公开格密码论文的关系。两者无关。 [NIST 安全声明](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) · [两家公司联合声明](https://www.anthropic.com/news/joint-statement-cryptography)

后量子标准的名称来自量子计算威胁。AI 参与的密码分析研究给这次迁移增加了时间压力。数学研究的进展有自己的节奏，互联网基础设施的更新时间表取决于供应商和部署周期。**研究团队的报告记录了发现，迁移项目的进度取决于多代设备和服务的更新。**

## Matt Huang 的解读指向椭圆曲线签名

Paradigm 联合创始人 Matt Huang 引用了两家实验室的声明。他根据自己掌握的信息判断，椭圆曲线密码学（ECC）面临新的理论攻击。这类研究的计算模型是经典计算。他认为研究范围涉及多条曲线，实际可行性取决于后续进展。**这些判断来自 Huang。联合声明的公开内容缺少受影响的算法、曲线和计算成本。** [Matt Huang 原帖](https://x.com/matthuang/status/2129274509308088643) · [OpenAI 发布的联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

这对公链意味着什么？以比特币为例，数字签名用来证明一笔支出获得了授权。比特币安全联盟的 12 月 3 日声明称，公开记录缺少可实际攻破比特币签名所用曲线的结果。比特币的 BIP 361 提出了后量子迁移与旧签名退役方案，文件状态是草案。旧钱包如何迁移、节点何时支持新签名、旧签名何时退出，属于协议和生态的共同决策。 [比特币安全联盟声明](https://x.com/BTCconsortium/status/2128559616460194182) · [BIP 361 草案](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)

**Tempo 的官方目标是 2027 年第一季度末。** 公告列出账户交易签名、Tempo Zones 的存入加密和共识层验证者签名三项工程。账户路线图包含可配置账户与后量子签名支持，目标是签名密钥可换，账户地址保留。以太坊基金会的路线图覆盖账户、验证者和其他协议层，核心协议升级属于分阶段计划。两条链的期限对应各自的工程范围。 [Tempo 官方公告](https://tempo.com/blog/tempo-is-going-post-quantum/) · [以太坊基金会的后量子路线图](https://pq.ethereum.org/)

Huang 的一项建议是保留**密码敏捷性**。这个词指的是系统更换算法的能力，前提是保护业务运行和安全。账户支持更换签名规则，钱包和节点有兼容期，旧方案有明确退役条件，都是这种能力的一部分。后量子迁移是这套升级过程的一次检验。后续的算法更换依赖同一种能力。 [Matt Huang 原帖](https://x.com/matthuang/status/2129274509308088643) · [NIST 关于密码敏捷性的说明](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)

## 一次换算法，为什么会变成跨公司的工程？

浏览器与网站的安全连接依赖两项任务。浏览器和网站建立通信用的密钥。浏览器验证网站的身份。网站证书、服务器、网关和企业设备的全面迁移，依赖各方的支持范围和交付时间。

Cloudflare 的计划给出了一个具体例子。它的原定目标是 2029 年，新目标是 2027 年，覆盖范围包括自家产品和内部基础设施。它的公告列出了两项工程的进度。浏览器到 Cloudflare 的部分连接具备后量子加密能力。后量子身份验证需要改造证书体系。证书签发方、浏览器和服务端的共同支持是这项工程的依赖。 [Cloudflare 迁移计划](https://blog.cloudflare.com/project-quantum-leap/)

固件签名的更换取决于设备的设计和寿命。某些设备的启动流程依赖出厂写入的验证机制。硬件的算法支持范围和采购周期决定了升级路线。NSA 对美国国家安全系统的建议包含密码依赖清点、风险评估和按优先级实施三项工作。建议中的清单覆盖公钥算法、数字签名和固件验证。 [NSA 迁移建议](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

![三家公司公开的后量子迁移目标](/article-images/anthropic-openai-cryptography-migration-2027/02-migration-targets.webp)

## 2027 年上半年是谁的期限？

**2027 年上半年是 OpenAI 和 Anthropic 自家系统的迁移目标。** Cloudflare 的 2027 年目标覆盖它的产品和内部基础设施。Tempo 第一季度末的目标覆盖自家协议。各项目的依赖清单和交付周期决定各自的进度表。

两家公司给出了交付时间。这个承诺的成色取决于公开的迁移范围。哪些连接完成了密钥升级？哪些服务完成了身份验证升级？哪些设备需要替换，哪些服务依赖供应商的更新？

## 参考资料

- [Anthropic 与 OpenAI 关于密码学进展的联合声明](https://www.anthropic.com/news/joint-statement-cryptography)
- [NIST 对近期密码学研究的安全评估](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
- [Cloudflare 的 2027 年迁移计划](https://blog.cloudflare.com/project-quantum-leap/)
- [Matt Huang 对联合声明的解读](https://x.com/matthuang/status/2129274509308088643)
- [Tempo 的 2027 年第一季度迁移计划](https://tempo.com/blog/tempo-is-going-post-quantum/)
