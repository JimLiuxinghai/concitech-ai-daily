---
title: LastKV 如何把 KV Cache 从 36 GiB 降到 3.75 GiB？合著者回应压缩边界
description: LastKV 在 128K 上下文测试中把 KV 缓存压缩到约十分之一。结合技术博客和合著者回应，梳理训练开销、注意力计算量与基准表现的取舍。
slug: lastkv-10x-cache-coauthor-dispute
publishedAtCST: '2026-12-28T08:25:02+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/lastkv-10x-cache-coauthor-dispute.webp
draft: false
---


12 月 26 日早上 6 点，博士生蔡泽凡在 X 宣称「彻底解决 KV Cache」，128K 上下文显存从 36 GiB 降至 3.75 GiB，并将开源。

12 小时后，同项目合著者、Adobe Research 科学家 Hanwen Jiang 引用原帖发出长文反驳：十倍压缩有效，但问题不是「彻底解决」。

[蔡泽凡的原帖](https://x.com/zefan_cai/status/2136583129792159988)截至 12 月 27 日累计 148 万次浏览、6,348 个赞与 3,494 次收藏，帖文发出时没有附带论文或代码仓库链接。

[Hanwen Jiang 在引用长文里](https://x.com/hanwenjiang1/status/2136764247548055990)写了三层态度：十倍显存缩减是真实结果，蔡泽凡主导这项工作出了力，但他与问过的多位合作者事先都没接到发帖通知。

他在长文里点出，几天前才出现过「彻底解决 JEPA」的争议，随后又出现「彻底解决 KV Cache」，这种宣传方式会把科研传播变成比拼嗓门。

## 这项研究名为 LastKV，十月已开源

[蔡泽凡个人网站上的论文笔记](https://zefancai.com/en/blog/lastkv/)与 [LastKV 项目主页](https://zefan-cai.github.io/LastKV.github.io/)写明了技术方案，帖文里「36 到 3.75 GiB」正出自这套名为 LastKV 的架构。

几天前 X 上流传过一张无代码无方法的 [112 GB 压到 7 MB 截图](https://ai.concitech.org/articles/merc-kv-4m-token-7mb/)，相比之下，LastKV 的数据能核对到 ICLR 2027 录用论文与 [GitHub 开源仓库](https://github.com/Zefan-Cai/LastKV)。仓库在 10 月 13 日至 11 月 6 日有五次提交，Hugging Face 上也放出了模型权重。

标准 Transformer 处理长文本时，每一层都为每个历史 token 存一份键和值（KV）。用 L 层模型读 T 个 token，缓存总量是 L × T 条，显存随层数与长度增长，浅层读不到深层对上文算出的结论。

LastKV 把输入按固定长度 C（语言模型常用 4,096 个 token）分块。当前块维持各层各自的并行因果注意力；该块走完所有层后，旧块只保留最后一层算出的 KV，后续分块的每一层都读这一份顶层历史。

![标准 Transformer 与 LastKV 缓存结构对比：前者每层各自留存历史 KV，后者让更早分块只留最后一层 KV 供全层读取](/article-images/lastkv-10x-cache-coauthor-dispute/fig-1.webp)

*看左右两栏对比：左侧标准 Transformer 每层各存一份历史缓存，右侧 LastKV 把更早分块的中间层丢掉，只留顶层 KV 给所有层共用，缓存随上下文增长趋近 1/L。图源：LastKV 项目主页*

只靠最后一层会带来接缝跳变。LastKV 在 124M 模型、4K 分块下不加过渡时，跨过块边界的第一个预测损失会多出 1.20 nats。团队把紧挨当前块的上一块保留全部层 KV，并用可学习的门控权重把各层缓存与顶层缓存混合，边界首词额外损失降到 0.05 nats。

## 36 GiB 降到 3.75 GiB 算了什么，没算什么

博客给出了一张在单张 A100-SXM4-80GB 上对比同规格 Transformer 与 LastKV 的实测表：3B 模型 128K 预填充下物理自注意力 KV 从 36.0 GiB 降至 3.75 GiB，但 4K 分块训练耗时升至 1.10 倍。

![A100 80GB 上 LastKV 与标准 Transformer 的预填充 KV、解码 KV 与每步训练耗时对比图](/article-images/lastkv-10x-cache-coauthor-dispute/fig-2.webp)

*看左中两栏对比：3B 模型在 128K 预填充后自注意力 KV 从 36.0 GiB 降至 3.75 GiB（10.4%）；右栏显示 4K 分块下每步训练耗时升至 1.10 到 1.13 倍，1K 分块升至 2.11 倍。图源：LastKV 项目主页*

按同一套 128K 预填充加 4K 分块口径，760M 模型 KV 从 18.0 GiB 降到 1.875 GiB，1.5B 从 25.0 GiB 降到 2.562 GiB；视频模型 1.3B 降到 17.6%（11.247 到 1.982 GiB）。蔡泽凡在博客写清了这组数字的测量边界：

- **只算推理阶段的自注意力 KV**：这组数值只计算自注意力 KV，不含模型权重与临时工作区，也不适用于训练阶段显存，因为训练时跨块反向传播仍要保留或重算激活值。
- **随机权重只测速度不测效果**：这组 1.5B 与 3B 配对测试采用随机初始化权重，只用来测量运行时间与显存，不代表模型质量。
- **分块串行拖慢训练**：3B 模型在 32K 上下文、4K 分块下的单步训练耗时升至 1.10 倍（7.12 秒变 7.81 秒），760M 和 1.5B 升至 1.13 倍；在 760M 模型上把分块缩到 1K 时，训练步耗时升至 2.11 倍。
- **注意力算力仍是二次方**：LastKV 减少了每个 token 存下的缓存份数，没有减少每个查询要关注的 token 数量，稠密注意力计算量仍是序列长度的平方。

## 8B 模型的 17 项跑分，赢了 10 项输了 7 项

现有模型权重不能零训练套用 LastKV。团队验证语言能力时，把 124M 和 760M 模型按 32K 上下文从头预训练，又拿一个 8B 基座模型做持续预训练。

124M 规模上，LastKV 的 RULER 长上下文检索均分达到 20.05%，高于标准 Transformer 的 16.52%，但尾部语言建模损失（3.1067）高于 Transformer（3.0869）。

760M 规模上，LastKV 与 Transformer 的 RULER 均分是 34.3% 对 34.2%，相差 0.1 个百分点；尾部损失则是 2.556 对 2.598。

8B 模型在 1.7T token 语料上持续预训练至 18,432 步，17 项基准均分从 46.21 升至 48.62，其中 HumanEval 代码题从 36.46% 升至 50.30%。但 LastKV 在 17 项里赢了 10 项、输了 7 项，包括 BBH、WinoGrande 与人类最后考试（HLE）。

博客脚注写明一条实验细节：8B 对照组 Transformer 在 MMLU-Redux 上有 16.5% 的题目因格式故障交出空答案，拉大了 LastKV 在这项基准上的领先幅度，也推高了总均分。

在 8K 训练窗口内的检索测试里，Transformer（约 86%）高于 LastKV（约 73%）。LastKV 的优势出现在超出 8K 的外推长度：32K 处 22% 对 12%，64K 处 12% 对 0%，256K 处 5.38% 对 0%。

## 博客写清了八条局限，争议出在「彻底解决」

蔡泽凡自己在博客末尾列了八项尚未搞清的问题：二次方算力开销没变、训练显存没省、三种历史映射变体（reusekv、sharekv、perlayerkv）在不同尺寸下各有输赢、分块大小与源层选择缺乏通用规则，而且各模型只跑了单次随机种子。

12 月 26 日，[LastKV 仓库的 Issue #2](https://github.com/Zefan-Cai/LastKV/issues/2) 也出现外部开发者的追问：要求团队给出同等优化下的 vLLM 吞吐、首字延迟与总显存对照，并核查 `vllm/README.md` 里提到的第 64 个序列槽位后出现对数概率微小偏差的原因。

LastKV 用可训练的顶层历史共享机制，把长上下文推理的 KV 缓存压到了接近 1/L，还在文本、三维新视角合成和 14B 视频生成上验证了跨块循环反馈。把这写成工程与架构上的有效取舍，论文数据和代码都站得住；把它写成四行「彻底解决」，结果引来合著者在同一天发长文划清边界。

## 参考资料

- @Zefan_Cai：[X 原帖（2026-12-26）](https://x.com/zefan_cai/status/2136583129792159988)
- @hanwenjiang1：[Hanwen Jiang 引用回应长文（2026-12-26）](https://x.com/hanwenjiang1/status/2136764247548055990)
- Zefan Cai：[Last Layer KV Cache is All You Need 技术博客](https://zefancai.com/en/blog/lastkv/)（中文版见 [zefancai.com/blog/lastkv](https://zefancai.com/blog/lastkv/)）
- LastKV 团队：[项目主页](https://zefan-cai.github.io/LastKV.github.io/) 与 [GitHub 开源仓库](https://github.com/Zefan-Cai/LastKV)
- GitHub Issue #2：[关于 vLLM 吞吐基准与块边界一致性的追问](https://github.com/Zefan-Cai/LastKV/issues/2)
- Concitech AI 日报：[112 GB 的 KV 缓存压到 7 MB：有人用一张 20 GB 显卡跑完 400 万 token 长流](https://ai.concitech.org/articles/merc-kv-4m-token-7mb/)（2026-12-23）


延伸阅读 · [Kimi Linear 如何减少 KV 缓存](https://ai.concitech.org/articles/kimi-linear-attention-kv-cache/)
