---
title: Anthropic 发布 4 篇格密码论文！量子算法的理论提速意味着什么？
description: Anthropic 公布 4 篇格密码论文和 Lean 形式化成果。CIRG 的初步评估区分了渐近提速与现行标准的资源开销，并建议继续推进后量子密码迁移。
slug: anthropic-claude-lattice-cryptography-cirg
publishedAtCST: '2026-12-01T10:04:59+08:00'
language: zh
author: JimLiu
categories:
  - security
  - research
cover: /article-covers/anthropic-claude-lattice-cryptography-cirg.webp
draft: false
---

密码学事件审查组 CIRG 的首份声明发布了。审查对象是 Anthropic 围绕格密码公布的 4 篇论文。Anthropic 称，研究结果来自内部未发布的 Claude 模型。CIRG 声明记载的材料交付日期是 11 月 16 日，接收方包括小组的部分成员。 [Anthropic 公告](https://x.com/AnthropicAI/status/2127538548119339339) · [CIRG 初步评估](https://cirg.org/statements/1/)

**CIRG 的判断是，论文中的新算法处理现行标准参数所需的计算量，远高于此前已知的方法。** 学术上的变化发生在另一种尺度。论文针对某些结构化格问题，给出了特定扩展方式下增长较慢的理论成本界。风险判断的关键是分清这两种尺度。

## 两种标准，两种用途

**ML-KEM** 是美国国家标准与技术研究院（NIST）的密钥封装标准。它的用途是建立通信双方的共享密钥。消息加密由对称密码完成。**ML-DSA** 是数字签名标准，用来验证签名者身份和数据完整性。它们的用途不同，数学基础均涉及一种结构化格，叫作模格。 [NIST FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) · [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)

格的直观形象是一张扩展到多维空间的规则点阵。格密码的问题包括寻找点阵里某些向量，或识别掺入误差的数据背后的数学关系。模格的代数结构有助于减少数据体积和计算开销。这种结构提供了检查安全假设的切入点。

## 「渐近更快」指的是成本曲线

第 1 篇论文研究若干格问题的**准多项式时间量子算法**。准多项式时间描述的是输入规模增长时的运行时间量级。某种算法的增长曲线更平缓，固定规模的运行成本取决于常数、参数和量子计算资源。CIRG 对现行 ML-KEM、ML-DSA 参数的估算显示，新算法所需的资源远超现有方法。两类方法的成本超出实用范围。

两个变量决定了这项研究的适用范围。**论文的提速发生在单个结构化组件的代数次数增大时。现行标准的不同安全等级采用固定的组件次数。组件的数量随安全等级而变，这个数量称为模块秩。** 同一套系统里的两个变量对应两条外推方向。论文结果改变了其中一条方向的理论预期。CIRG 追问的是，后续研究能否降低现行参数下的实际成本。 [CIRG 声明及注释](https://cirg.org/statements/1/)

![论文的理论尺度与现行后量子标准的参数尺度](/article-images/anthropic-claude-lattice-cryptography-cirg/01-scale-and-deployment.webp)

## 另外三篇论文研究什么？

4 篇论文的研究方向有差别。第 1 篇探索部分结构化格问题的量子算法。其余三篇研究的是格问题之间的数学关系，以及公钥加密方案的安全依据。

- **第 2 篇**建立了近似最短向量问题与一组格密码问题之间的归约关系。归约描述了如何用一类问题的求解器解决另一类问题。
- **第 3 篇**研究既有分析方法的逆向关系，并给出小噪声等条件下两类格问题的量子等价关系。
- **第 4 篇**给出一条经典计算下的安全归约，把特定公钥加密构造的安全依据与格上的最坏情形难题联系起来。

CIRG 把后三篇视为支持主流非结构化格方案抗量子安全性的理论证据。结论的适用范围来自各篇论文中的前提。Anthropic 的仓库提供了 Lean 4 形式化文件，列出 **132 项主要陈述**及对应的比较检查。仓库的差异说明记录机器计步与论文复杂度界的差异，以及少数未形式化的条目。 [论文与 Lean 仓库](https://github.com/anthropics/formal-math/tree/main/lattices) · [形式化差异说明](https://github.com/anthropics/formal-math/blob/44431b0b294e191241f480adc840c811fda1f44e/lattices/docs/departures.md)

![Anthropic 四篇格密码论文的研究对象](/article-images/anthropic-claude-lattice-cryptography-cirg/02-four-paper-map.webp)

## 后量子迁移的下一步

CIRG 建议继续向后量子密码迁移。它给出的理由与成本有关。现有传统公钥方案面对大规模量子计算时，需要的破解资源比这次论文针对现行格密码参数所需的资源少得多。这项成本比较是延续后量子迁移的依据。CIRG 建议采用应用所能支持的最高安全等级，考虑基于不同数学基础的混合方案，并保留更换单个算法的能力。组合方式应遵循相应协议和标准。 [CIRG 建议](https://cirg.org/statements/1/) · [NIST 后量子迁移报告](https://csrc.nist.gov/pubs/ir/8547/final)

这项更换能力叫**密码敏捷性**。一次算法替换需要库、协议、证书、密钥管理和硬件协同。系统团队的第一份交付物是密码资产清单。清单记录系统、算法用途、依赖关系和负责人。迁移演练检查兼容性、回滚和轮换的操作是否可用。 [NIST 密码敏捷性指南](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)

这批论文给理论研究留下了一个具体问题。**下一项改进能否降低现行参数的计算成本？** 维护者的验收对象是算法依赖清单和可执行的替换路径。
