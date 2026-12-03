---
title: OpenAI、Anthropic 等 8 家公司联名！互联网加速换后量子密码
description: 八家公司支持加快采用 NIST 后量子标准。企业迁移涉及密钥、签名和设备信任链。
slug: eight-tech-companies-post-quantum-migration
publishedAtCST: '2026-12-03T16:20:46+08:00'
language: zh
author: JimLiu
categories:
  - security
  - policy
cover: /article-covers/eight-tech-companies-post-quantum-migration.webp
draft: false
---

OpenAI、Anthropic、亚马逊、苹果、Cloudflare、谷歌、微软和甲骨文共同支持一项建议。互联网的密码系统需要加快迁移，采用美国国家标准与技术研究院（NIST）的后量子密码标准。Anthropic 转发声明的时间是北京时间 12 月 3 日。 [八家公司联名声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) · [Anthropic 官方帖](https://x.com/anthropicai/status/2128328091781226844)

美国国家网络总监办公室（ONCD）、国家安全局（NSA）和网络安全与基础设施安全局（CISA）的 12 月 2 日联合声明，给出了这次催促的背景。前沿 AI 公司披露了与部分现用密码系统安全性有关的新发现。三家机构的公开评估是**未发现迫在眉睫且广泛的威胁**。NSA 的迁移公告要求美国国家安全系统的所有者、运营方和供应商加速迁移。 [美国三部门联合声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) · [NSA 迁移公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

## 「换密码」要换掉哪些东西？

网站和浏览器建立加密连接，需要协商一把双方持有的密钥，并确认对端身份。软件安装包和设备固件需要校验签名，这关系到机器是否信任这份更新。浏览器握手、证书链和设备更新，分别牵涉不同的密码组件。

NIST 的 2024 年首批三项标准覆盖两种任务。**ML-KEM（FIPS 203）**负责建立共享密钥。**ML-DSA（FIPS 204）和 SLH-DSA（FIPS 205）**负责数字签名。后者使用基于哈希的设计。常规计算设备可以运行这些算法。「后量子」描述的是算法要应对的未来威胁。 [NIST 首批标准公告](https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/)

![NIST 首批后量子标准，密钥建立与数字签名](/article-images/eight-tech-companies-post-quantum-migration/01-pqc-standards.webp)

更换服务器的握手算法是迁移的一部分。客户端和网关得能协商同样的设置，证书链需要上下游支持，嵌入式设备需要支持验证新签名。单个组件的兼容性问题就有中断连接的风险。

## Anthropic 的论文和这次联名是两件事

Anthropic 的四篇格密码论文讨论了一些理论进展。英国国家网络安全中心（NCSC）的公开评估指出，这项工作对现行标准和实际部署的 **ML-KEM、ML-DSA** 不构成威胁。独立密码评估团队 CIRG 得出了相近判断。理论改进有研究意义，现行参数所面对的实际成本是另一项必须核算的指标。 [英国 NCSC 评估](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf) · [CIRG 初步评估](https://cirg.org/statements/1/)

联名信的行动要求是**加快采用 NIST 标准**。政府通报谈到的相关披露，公开内容没有列出每项发现及对应的受影响系统。企业的迁移决策有公开的标准、风险等级与供应商计划可用。媒体标题里的「破解」不足以替代这些依据。

## 设备的信任链怎么换？

一台服务器的软件栈可以更新。一台服役期长达十年的设备，启动过程的公钥和验证逻辑可能在出厂时固化。设备信任链的改造牵涉硬件采购和寿命。NSA 的公告把固件签名和硬件信任根列为重点，要求国家安全系统的运营方摸清依赖、排定优先级，并核对供应商的后量子支持情况。 [NSA 的迁移建议](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

长期敏感数据是另一项优先级。攻击者可以保存密文，等待未来的解密能力。长期信息保密依赖于保护措施的部署时机。盘点的起点是哪些信息需要长期保密、经过哪些系统，以及这些系统的更新周期有多长。 [NSA 公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) · [NIST 迁移指南](https://www.nist.gov/publications/transition-post-quantum-cryptography-standards)

![企业迁移的三项工作，盘点密码依赖、评估风险、分批上线](/article-images/eight-tech-companies-post-quantum-migration/02-migration-work.webp)

工程团队手里的第一份交付物，可以是一张密码依赖清单。每一项写清算法、用途、所属系统、供应商、更新方式和设备寿命。清单帮助团队决定迁移次序、兼容期限和下一轮采购的替换对象。

八家公司可以发一份声明，互联网要靠成千上万条信任链完成升级。迁移速度取决于那一张张清单里的设备、证书和责任人。

## 参考资料

- [八家公司联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
- [ONCD、NSA 与 CISA 联合声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
- [NIST 后量子密码迁移指南](https://www.nist.gov/publications/transition-post-quantum-cryptography-standards)
- [CIRG 对 Anthropic 论文的评估](https://cirg.org/statements/1/)
