---
title: P=BQP 传闻升温！普通电脑真能动摇 RSA 吗？
description: OpenAI 证明 P=BQP 的传闻缺少公开证据。这个等式涉及哪些量子能力？RSA、格密码和量子采样各受什么影响？
slug: p-equals-bqp-rumor-rsa-quantum-sampling
publishedAtCST: '2026-12-05T06:14:00+08:00'
language: zh
author: JimLiu
categories:
  - security
  - research
cover: /article-covers/p-equals-bqp-rumor-rsa-quantum-sampling.webp
draft: false
---

普通电脑能做量子计算擅长的题，RSA 会发生什么？这是两条 X 帖子提出的问题。Martin Shkreli 援引匿名消息，声称 OpenAI 向美国情报界披露了 P=BQP 的结果。他的说法缺少公开论文、算法和独立验证。OpenAI 公开联署的声明呼吁加快采用后量子密码标准。声明没有提及 P=BQP。 [传闻原帖](https://x.com/MartinShkreli/status/2128941103760220336) · [OpenAI 联合声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)

这个等式值得解释。一份证明、一种能处理真实密钥的算法、一项覆盖整类密码的结果，三者需要各自的证据。

## P 和 BQP 分别是什么？

**P** 包含经典确定性计算机能在多项式时间内回答的「是或否」问题。**BQP** 包含量子计算机能在多项式时间内回答、错误率有固定上限的这类问题。记号里的「快」指计算量随输入长度的增长方式。实际耗时还取决于指数、常数和硬件。 [John Watrous 的量子复杂性综述](https://arxiv.org/abs/0804.3401)

量子计算机可以模拟经典计算，P 是 BQP 的子集。等号的另一半才是争议所在。**P=BQP 的含义是，所有这类量子判定题都有经典确定性的多项式时间算法。**

## RSA 为什么会受影响？

公钥密码有两种常见用途。一种像信箱的锁，保护密钥或消息。另一种像印章，证明某份消息是谁签发的。网站用证书证明身份，软件更新用签名证明来源。这两件事分别依赖相应密码方案的数学难度。

RSA 的安全基础与大整数分解有关。椭圆曲线密码（ECC）的安全基础与椭圆曲线离散对数有关。Shor 算法给这两类难题提供了量子多项式时间解法。它们的相关判定问题也可以用量子多项式时间处理。P=BQP 若成立，这些问题就存在经典多项式时间解法，依赖相应难题的 RSA、椭圆曲线密码和传统 Diffie–Hellman 密钥交换会面临理论上的冲击。 [Shor 原论文](https://arxiv.org/abs/quant-ph/9508027) · [Watrous 关于分解判定问题的讲义](https://cs.uwaterloo.ca/~watrous/Papers/IntroductionQuantumCircuits.pdf)

一份多项式时间的证明能告诉我们增长上界。具体密钥的评估还需要看耗时、内存和规模能否承受。同属多项式的 n² 和 n²⁰，在实用输入长度下可以差得极远。传闻所谓「galactic」，描述的就是理论上成立、现实开销巨大这一类情况。传闻缺少可核对的运行成本。

## 格密码、哈希和 P=NP 呢？

Luke Hutchison 的帖子把讨论拉回到适用范围。**P=BQP 的假设本身没有给出攻破所有密码的算法。** 格密码使用另一类数学难题。ML-KEM 所依赖的模格带误差学习问题，要求从大量带噪声的关系中找出隐藏信息。Shor 算法解决的分解和离散对数，与这项数学假设不同。哈希函数的原像抗性等性质也需要各自的分析。 [Luke Hutchison 的帖子](https://x.com/lh/status/2128949990693437755) · [Regev 的 LWE 论文](https://arxiv.org/abs/2401.03703) · [NIST ML-KEM 标准](https://csrc.nist.gov/pubs/fips/203/final)

P=NP 同样是另一个问题。它问的是，答案容易验证的判定问题，是否都能用经典算法高效求解。3-SAT 属于这场争论的核心。P=BQP 本身没有给出 3-SAT 的多项式时间算法，也没有决定多项式层级（PH）是否坍塌。 [克莱数学研究所 P vs NP](https://www.claymath.org/millennium/p-vs-np/) · [Watrous 的量子复杂性综述](https://arxiv.org/abs/0804.3401)

## 量子计算还有一种任务，叫采样

想象两只骰子。两只骰子掷出偶数的概率都是一半。第一只的结果是 1 或 2，第二只的结果是 5 或 6。单看「偶数是否占一半」，它们一样。要求按骰子的实际分布反复掷出结果，区别就出现了。

判定题需要一个是非答案。量子采样需要产生符合电路输出分布的样本。前者的算法掌握一项判断所需的信息，后者的算法还要保留各类输出出现的频率。**P=BQP 本身没有给出任意量子电路的高效经典采样器。** 随机电路采样、玻色采样的复杂度需要各自的证据。 [Hutchison 的采样解释](https://x.com/lh/status/2128949990693437755) · [Aaronson 关于采样与搜索的论文](https://arxiv.org/abs/1009.5104)

![判定与采样的区别。两种分布的偶数概率可以相同，具体输出可以完全不同](/article-images/p-equals-bqp-rumor-rsa-quantum-sampling/01-decision-and-sampling.webp)

## 密码迁移已经有了哪些公开动作？

美国国家网络总监办公室、NSA 和 CISA 的 12 月 2 日声明说，前沿 AI 公司披露了影响部分在用密码系统安全性的新发现。三家机构的公开评估认为，近期进展尚未造成迫在眉睫且广泛的威胁。声明没有列出 P=BQP、RSA-2048 或任何对应的证明。 [美国三部门联合声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

NIST 在 12 月 3 日重申对现行后量子标准的信心，并建议优先推进高风险和关键系统的迁移。Cloudflare 同日把自身全面迁移的目标从 **2029 年提前到 2027 年**，涵盖后量子认证和加密。这些是可以核对的机构判断和工程计划。 [NIST 声明](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) · [Cloudflare 迁移计划](https://blog.cloudflare.com/project-quantum-leap/)

![三条公开信息。政府披露新发现，NIST 维持对标准的信心，Cloudflare 提前迁移目标](/article-images/p-equals-bqp-rumor-rsa-quantum-sampling/02-public-record.webp)

这场争论还留下一道披露难题。基础设施团队需要时间更新证书、固件和旧设备。学界和公众需要足够信息核对具体发现、影响范围和计算成本。现有公告给出了迁移方向。P=BQP 的传闻还缺能让外部研究者检验的材料。

## 参考资料

- [High Cagr 的通俗解释](https://x.com/hicagr/status/2128945669796958619)
- [Luke Hutchison 关于 P=BQP 的分析](https://x.com/lh/status/2128949990693437755)
- [美国三部门关于密码学新进展的声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
- [NIST 关于近期密码学研究的声明](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
