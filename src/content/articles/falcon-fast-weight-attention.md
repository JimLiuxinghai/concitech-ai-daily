---
title: Falcon 快速权重注意力论文核查：130M 与 Transformer 互有胜负，48 位加法 69% 是何口径
description: >-
  针对姚期智合著论文 Falcon 快速权重注意力，核查其与 Transformer 对比：错开一步配对仅在 124M–130M
  规模验证，语言建模互有胜负，48 位加法 69.0% 为教师强制逐 token 准确率，无吞吐与显存实测。
slug: falcon-fast-weight-attention
publishedAtCST: '2026-12-29T19:42:37+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/falcon-fast-weight-attention.webp
draft: false
---


同一个循环记忆，写入时只差一个下标：用当前词的键 k_t 配当前词的值 v_t，还是用前一个位置的键 k_{t-1} 配新出现的 v_t。

姚期智参与的 11 人团队在 8 月 27 日挂上 arXiv 的预印本里选了后一种，把由此推出的更新规则叫 Falcon；12 月 29 日下午，X 账号 CrazyShyyt 把论文首页截图配文「Transformers are officially cooked」发了出来。

论文里最醒目的数字，是 48 位数字加法上的 69.0% 对 49.0%：Falcon-3A.3 的教师强制目标后缀准确率高于标准 Transformer。

更该问的是：这一个下标改动了什么？69.0% 是什么口径？一篇只测了 130M 级小模型的预印本，能支撑多大的结论？

## 把记忆写入看成一次在线学习

Transformer 把每个历史 token 的键和值都留在 KV 缓存里，上下文越长，缓存越大。线性注意力和状态空间模型（SSM）走另一条路：把不断增长的历史压进一个固定大小的矩阵状态，每读一个 token 就更新一次。

不少循环模型用同一步的输入写状态：把当前 token 的特征 φ(k_t) 和它的值 v_t 配成一对。

Falcon 的出发点是，如果记忆的任务是预测下一个值，那么在 v_t 被预测时，模型能拿到的写入特征是前一个位置的 φ(k_{t-1})，所以局部训练对应该是 (φ(k_{t-1}), v_t)。

论文强调，同一步配对仍然满足因果性，它优化的只是另一个内部目标。

在这个视角下，状态成了一个在线做岭回归的线性预测器：先用旧状态预测 v_t，算出预测误差，再沿着当前特征的方向修正；步长按特征长度归一化，β 控制可塑性，λ 控制旧状态的收缩，也就是遗忘。

从平方误差回归出发，团队推出三个变体：Falcon-1 用一个标量步长，Falcon-2 给每个值通道一个步长，Falcon-3 对最近 B 个样本做滑动窗口小批量。

把平方误差换成负内积目标，就得到更接近线性注意力的 Falcon-1A、Falcon-2A、Falcon-3A。论文还给出循环、掩码并行与分块并行三种等价写法，让训练能按 chunk 使用矩阵乘法。

![论文 Figure 3 概念图：同一步配对与错开一步配对，以及 Falcon-1/2 和 Falcon-3 的更新方式](/article-images/falcon-fast-weight-attention/fig-1.webp)

*看左侧 A 栏：常见写法把同一位置的 φ(k_t) 与 v_t 配对，Falcon 用前一个位置的 φ(k_{t-1}) 配新出现的 v_t；中、右两栏分别是单步回归和滑动窗口更新。图源：论文 Figure 3*

## 130M 模型上，它只做到「有竞争力」

语言建模实验的规模是 124M–130M 参数，在 FineWeb-Edu 上训练 100,000 步，序列长度 1,024，全局批量 480，总计约 49.2B token。论文只测了 124M–130M 参数、约 49.2B token 的小模型，和前沿大模型之间还隔着规模验证这一关。

在 FineWeb-Edu 验证集困惑度上（越低越好），Falcon-1.3 是 17.10，Gated DeltaNet 17.32，Transformer 17.38，Falcon-1A.3 17.40。

论文写得很克制：这不是全面胜出，而是保持竞争力。WikiText 上 Gated DeltaNet 的 30.99 低于 Falcon-1.3 的 33.00；LAMBADA 上 Transformer 的 47.43 低于 Falcon-1.3 的 48.70。

8 项下游任务里，Falcon-1A.2 的零样本均分是 49.30，Transformer 是 48.16。单样本均分则是 Transformer 的 49.67 高于 Falcon-1.3 的 49.54。

不同基准互有胜负。论文用的词是「competitive」，帖文却写成「officially cooked」，中间少了很多限定。

论文给出了分块并行算法，但正文实验没有报告训练或推理的吞吐、延迟与显存。帖文说 Falcon 有「Transformer 级训练速度、没有内存爆炸」，这组数字在论文的实验表里找不到；论文只从算法复杂度上给出线性时间训练、常量大小状态的结论。

还有一处容易忽略：Falcon-2、Falcon-2A 和 Falcon-3 在论文里给出了更新式，但主表没有对它们单独做基准测试。摘要列出的六个变体并非都有实测成绩：有成绩的主要是 Falcon-1A 系列、Falcon-3A.3 和 Falcon-1.3。

## 48 位加法，69% 是哪种准确率

变长数字加法是第二项实验：训练只给 1 到 32 位操作数，模型从最低位开始输出和的每一位；测试拉到 33 到 48 位。

这里用的是教师强制下的目标后缀准确率：每一步把正确的上一位喂给模型，只统计目标位算对的比例。它不是整道加法题全部答对的比例，也不能直接换算为通用长上下文能力。

论文 Table 3 里，33–48 位的平均准确率（教师强制目标后缀准确率）：Falcon-3A.3 为 87.2%，Falcon-1A.3 为 85.9%，RetNet/LightningAttn 为 82.9%，Mamba-2 为 75.2%，Transformer 为 65.8%。

到 48 位，Falcon-3A.3 和 Falcon-1A.3 都是 69.0%，RetNet 63.0%，Transformer 49.0%。

这些数字支持的是「在特定算术外推上更好」：Falcon-3A.3 的平均值比最强基线 RetNet 高 4.3 个百分点，48 位时高 6.0 个百分点。

同属 Falcon 的回归变体 Falcon-1.3 平均只有 68.8%，48 位时 48.0%，和 Transformer 的 49.0% 基本打平。

论文自己也把加法实验称为「支持性证据，而非主要结果」。正文没有给出只改时间配对的单独消融结果，附录 Figure 11 只画了 2×2 的对照设计。

![论文 Table 3：变长数字加法长度外推结果表](/article-images/falcon-fast-weight-attention/fig-2.webp)

*看最后两列：Mean acc 是 33–48 位的平均目标后缀准确率，Acc@d33/d48 是 33 位和 48 位时的成绩；Transformer 到 48 位从 97.0% 掉到 49.0%，Falcon-3A.3 和 Falcon-1A.3 都是 69.0%。这是教师强制逐 token 准确率，不是整题全对率。图源：论文 Table 3*

## 预印本的贡献，不是「Transformer 讣告」

这篇论文值得看的地方，是把固定大小记忆的更新式放回在线学习的语言里：β 管可塑性，λ 管遗忘，B 管重放窗口，归一化项让步长随特征尺度变化。对做长上下文架构的人来说，这给出了一张检查清单：你的写入配对，是不是预测时真能拿到的特征？步长会不会随特征长度变化？遗忘和写入是不是分开控制？

把这套更新式换成「Transformer 已死」并不成立。论文是 8 月 27 日提交的 arXiv 预印本，项目页标为字节跳动 Seed 技术报告，实验停在 130M 参数、约 49.2B token 的规模。

论文没有给出大规模模型结果，没有吞吐与显存实测，也没有把六个变体全部放到主表。Falcon-2、Falcon-2A 和 Falcon-3 的设计很有吸引力，但它们目前还只是论文里的公式与并行算法。

9 月我们写过 [Kimi Linear 的 3:1 混合架构](https://ai.concitech.org/articles/kimi-linear-attention-kv-cache/)，当时的结论是全注意力不必层层出现，而不是退场；Falcon 没有发布新模型，补的是循环记忆的写入规则该怎样从在线学习推导这一层。

接下来值得追的不是下一条「某架构已死」的帖文，而是有没有团队把 Falcon 的更新式放进更大模型，公开训练曲线、吞吐和显存。在更大模型的数字出现之前，它更像一份把循环记忆写清楚的数学笔记，而不是 Transformer 的讣告。

## 参考资料

- [CrazyShyyt 原帖（X，2026-12-29）](https://x.com/CrazyShyyt/status/2137802979356922063)
- [论文 arXiv:2608.27763（v1，2026-08-27）](https://arxiv.org/abs/2608.27763)
- [论文 PDF](https://arxiv.org/pdf/2608.27763)
- [项目主页与 GitHub 仓库](https://github.com/yifanzhang-pro/fast-weight-attention)
- [项目网页](https://yifanzhang-pro.github.io/fast-weight-attention)
- [相关旧稿：Kimi Linear 最多砍掉 75% KV Cache](https://ai.concitech.org/articles/kimi-linear-attention-kv-cache/)
