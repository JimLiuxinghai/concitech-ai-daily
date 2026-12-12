---
title: DeepSeek 实测，Agent 纯压缩召回 9/16 项，同步卡 14 秒，异步切换 0.05 毫秒
description: >-
  ssldy 用 DeepSeek 测试了工具结果清理、锚点压缩、外部记忆和异步切换。本文保留原文结构与 19
  张配图，拆解缓存成本、精确召回和前台延迟之间的取舍。
slug: agent-context-engineering-deepseek
publishedAtCST: '2026-12-12T16:02:06+08:00'
language: zh
author: ssldy
categories:
  - devtools
cover: /article-covers/agent-context-engineering-deepseek.webp
draft: false
---


ssldy 的《Agent Context Engineering》于 2026 年 12 月 11 日发在 X，记录了他用 DeepSeek 做的几组上下文工程实验。论文综述任务覆盖 8 篇论文、16 项精确指标，纯压缩组答对 9 项，外部记忆组答对 16 项。60K 阈值实验的同步组花了 14 秒生成摘要，异步组切入现成摘要只花了 0.05 毫秒。两组实验都涉及同一个问题。Agent 下一轮需要读什么？ [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

原文与图片作者为 ssldy（@xiangnong111）。本文沿用原文的章节和图序。实验结果由原作者报告。 [原文封面](https://x.com/xiangnong111/article/2131323608366764503/media/2131243051813421056)

## 上下文组成部分

原作者用高数考试打比方。模型的参数和预训练知识像学生已有的知识，当前任务需要的教材、公式表和题干则属于上下文。Agent 的一轮工作包含系统提示、工具定义、技能说明、用户任务，以及交替出现的模型工具调用和工具返回。模型结束工具调用后，输出本轮答复。图 1 中，记忆条目的名称和描述来自工具返回，静态前缀里没有这部分内容。 [Anthropic 上下文工程报告](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

![图 1. 上下文窗口的核心组成](/article-images/agent-context-engineering-deepseek/figure-01.webp)

*图 1. 上下文窗口的核心组成。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131305935167782912)

**Skills 和 User 之间为什么有条线？** 系统提示、工具、技能说明构成原文示意图的静态前缀。用户消息和工具循环形成增长部分。相同的输入前缀可以复用 KV 缓存，尾部新增内容需要计算。系统提示里的秒级时间戳发生变化，改动点之后的输入就无法沿用原有前缀。实际命中取决于厂商的缓存断点、持久化和匹配规则。 [Claude 缓存文档](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [DeepSeek 缓存文档](https://api-docs.deepseek.com/guides/kv_cache/)

![图 2. 静态前缀与 Prompt Caching 命中机制](/article-images/agent-context-engineering-deepseek/figure-02.webp)

*图 2. 静态前缀与 Prompt Caching 命中机制。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131306156689948672)

**工具循环会积累什么？** 源码、搜索结果、报错堆栈都占用窗口。满注意力的计算量会随输入长度平方增长，具体推理开销受注意力实现和缓存影响。长窗口的质量也有自己的问题。Chroma 的实验发现，部分任务的表现随输入加长变得更不稳定。《Lost in the Middle》的实验发现，关键材料的位置会影响检索和回答。图 3 展示的是概念示意。 [Chroma 技术报告](https://www.trychroma.com/research/context-rot) · [Lost in the Middle](https://arxiv.org/abs/2307.03172)

![图 3. 上下文腐烂与注意力退化](/article-images/agent-context-engineering-deepseek/figure-03.webp)

*图 3. 上下文腐烂与注意力退化。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131306371945787392)

原作者把历史分成三类。**Compact** 保留任务目标、约束、已完成事项和下一步。**Memory** 保存需要原样找回的文件路径、报错行号和数值。**Trash** 清出已处理的日志和失效的试错记录。前缀缓存、任务连续性和用户等待时间，决定每一类信息什么时候离开窗口。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 4. 上下文工程的本质：历史分流三分法](/article-images/agent-context-engineering-deepseek/figure-04.webp)

*图 4. 上下文工程的本质：历史分流三分法。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131302019180974081)

## Tool Clearing 与缓存博弈

一次构建失败的旧日志可以有几百行。修复完成后，Agent 需要记得做过什么，旧日志正文的价值已经下降。原作者的清理方式保留本地完整记录，只改变下次推理使用的消息副本。

1. 客户端保留工具调用的 ID、参数和结果消息位置。
2. 客户端用 `[cleared]` 替换过期工具结果的正文。记忆工具可通过 `exclude_tools` 获得豁免，最新一条消息里的并行返回整体受保护。
3. 客户端记录已清理的工具 ID，每轮请求都沿用占位。窗口水位回落也沿用这一版本。

工具调用和返回的配对结构由此得以保留。第 3 步解决了原作者所说的「粘性清理」问题。客户端若在水位回落后发回完整旧记录，旧正文会再次进入窗口，带占位符的新缓存前缀也会失效。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Claude Context Editing 文档](https://platform.claude.com/docs/en/build-with-claude/context-editing)

![图 5. Tool Clearing 原位占位视图投影](/article-images/agent-context-engineering-deepseek/figure-05.webp)

*图 5. Tool Clearing 原位占位视图投影。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131306596424966144)

**删得勤，账单为什么会更高？** 一处旧工具结果被改写，改动点后面的前缀都要重新计算。原作者把触发条件分成窗口水位 `trigger` 和最低回收量 `clear_threshold`。窗口水位决定是否评估清理，最低回收量决定这次清理是否值得改写前缀。

原作者做了一组只改 `clear_threshold` 的受控工具任务。阈值 200 的方案断链 3 次，发送 25,889 个输入 Token，等效账单为 26,408。阈值 2,500 的方案断链 1 次，发送 28,605 个输入 Token，等效账单为 19,224。低频批量清理的等效账单下降 27.2%。这是按缓存读 0.1 倍、重写 1.25 倍估算的账单，费率是该组计算的假设。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Claude 缓存计价文档](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)

![图 6. 高频碎清 vs 低频大清对前缀缓存的影响](/article-images/agent-context-engineering-deepseek/figure-06.webp)

*图 6. 高频碎清 vs 低频大清对前缀缓存的影响。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131306767829307393)

另一组是 DeepSeek-flash 的 8 篇论文阅读任务。原作者读取 API 返回的 `prompt_cache_hit_tokens`。第 7 轮批量清掉 3 个旧结果，缓存命中率降至 12.9%，第 8 轮回到 97.7%。第 12 轮清掉 5 个结果，命中率降至 21.9%，第 14 轮回到 99.2%。这组任务的上下文峰值由 20,946 降到 16,904 Token，16 项指标全部召回。命中率是该会话的逐轮记录。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [DeepSeek 缓存用量字段](https://api-docs.deepseek.com/guides/kv_cache/)

![图 7. Tool Clearing 实测：Token 削减与总账单对比](/article-images/agent-context-engineering-deepseek/figure-07.webp)

*图 7. Tool Clearing 实测：Token 削减与总账单对比。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131229939953455104)

原作者的管线先清旧思考块，再清旧工具正文，最后才做语义压缩。前两项靠规则缩减输入，第三项需要模型重写历史。工具结果清理还有一个边界。助手自己写下的长分析和阶段笔记依然会累积。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Claude Context Editing 文档](https://platform.claude.com/docs/en/build-with-claude/context-editing)

## Compaction 与外部记忆

**摘要块给历史划出新起点。** 原文介绍的阈值型压缩会把结构化摘要追加到消息流。下一轮保留静态前缀、最新压缩块，以及该块之后的新消息。客户端须原样回传压缩块。该块丢失会使服务端重新看到全量历史，触发新一轮压缩。 [Claude Compaction 文档](https://platform.claude.com/docs/en/build-with-claude/compaction)

![图 8. 无损压缩的边界锚点交接协议](/article-images/agent-context-engineering-deepseek/figure-08.webp)

*图 8. 无损压缩的边界锚点交接协议。图题沿用原文，「无损」指交接时保留边界和未压缩尾部，摘要本身会丢失细节。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131306959232282624)

触发水位也会影响任务能否推进。原作者报告的一次并行读文件试验中，触发水位是 9,000 Token，3 个文件却带来约 15.8K Token。模型读完就被要求压缩，下一轮又得重读，循环持续 12 轮。改为 24K 阈值并保护最新并行结果后，同一任务 5 轮收敛。试验同时改了阈值和尾部保护。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 9. 两种压缩失控故障：过早压缩与摘要死循环](/article-images/agent-context-engineering-deepseek/figure-09.webp)

*图 9. 两种压缩失控故障：过早压缩与摘要死循环。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131307169970782208)

**摘要保主线，磁盘保细节。** 原作者称，他曾以为服务端压缩时会自动写记忆。实际实现是 Agent 在正常推理轮次调用 `memory` 写入 `/memories/`。这个工具提供 `view`、`create`、`str_replace`、`insert`、`delete` 和 `rename` 六种文件操作。系统提示要求模型在阶段完成时写入精确数字和路径。窗口接近压缩水位时，运行时发出写入提醒，给模型留一轮保存状态的机会。压缩完成后或新会话开始时，Agent 用 `memory(view)` 读回文件。客户端负责约束文件访问范围。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Claude Memory Tool 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)

![图 10. 上下文横排时间轴与外部记忆](/article-images/agent-context-engineering-deepseek/figure-10.webp)

*图 10. 上下文横排时间轴与外部记忆。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131307388997447680)

**8 篇论文，4 层消融。** 原作者用 `deepseek-chat` 做了四组对照。第一场会话考 16 项精确指标，第二场清空窗口后考跨论文对比。原文报告的双会话总耗包含两场会话的 Token。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

- L0 无治理。首场召回 16/16，双会话约消耗 264.7K Token。
- L1 加工具结果清理。首场召回 16/16，双会话约消耗 235.3K Token，峰值由约 20.9K 降到约 16.9K。
- L2 加语义压缩。峰值降到 11.9K，首场召回跌到 9/16。第二场需重读材料，双会话约消耗 193.2K Token。
- L3 加外部记忆。模型在压缩后读取先前保存的 `/memories/master_synthesis.md`，首场召回恢复到 16/16。第二场未重读原论文。双会话总耗 130.9K Token，原作者报告较基线下降 50.5%。

这组消融测的是一个论文综述负载，四组读过的资料和运行轨迹随方案而变。相同的压缩比例会留下哪些事实，仍取决于摘要内容和落盘记录。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 11. 压缩与外部记忆消融实验：准确率、成本与延迟对比](/article-images/agent-context-engineering-deepseek/figure-11.webp)

*图 11. 压缩与外部记忆消融实验：准确率、成本与延迟对比。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131300751007956992)

## 异步 Compact 与 Cache 优化

Claude Cookbook 的示例记录过一次 26.55 秒的同步压缩。原作者采用了笔记本展示的后台预生成摘要思路，并用自己的 DeepSeek 实验测量切换和召回。原文的示意设置有三道水位。窗口到 7.5K 时启动第一份摘要，每新增 2K 刷新一次，窗口到 12K 时换入现成摘要和未总结的尾部。正式的 60K 对照用了另一套阈值。 [Claude Cookbook 原始笔记本](https://github.com/anthropics/claude-cookbooks/blob/main/misc/session_memory_compaction.ipynb) · [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

**第一件事，限制后台任务数量。** 原作者用 Single-Flight 把每个会话的后台摘要任务限制为一个。启动时记录消息快照、覆盖位置和压缩版本号。任务在途期间，新的触发直接跳过。新增消息仍留在原对话里，下次摘要可以合并它们，主线程切换也会保留未覆盖的尾部。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 12. 异步无感压缩双轨时间线](/article-images/agent-context-engineering-deepseek/figure-12.webp)

*图 12. 异步无感压缩双轨时间线。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131307588805611520)

**第二件事，硬上限处要有兜底。** 主线程到达上限且手里没有摘要时，先给在途任务一段有限的等待时间。等待超时或没有后台任务时，主线程同步生成摘要并完成切换。同步阶段生成新摘要和应用摘要各推进一次版本号。旧任务归来时，两个版本的差距会让它进入废弃分支。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 13. 撞线无摘要兜底机制](/article-images/agent-context-engineering-deepseek/figure-13.webp)

*图 13. 撞线无摘要兜底机制。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131307821283303424)

**第三件事，旧快照里的位置需要换算。** 作者把版本差记作 Δ。Δ 为 0 时，后台结果可以直接写回。Δ 为 1 时，主线程已换过一次摘要，返回结果需要按新列表换算覆盖位置，并保留主线程切换后的低 Token 基准。Δ 大于或等于 2 时，后台结果过期。原文例子里，消息列表 `[M1, M2, M3, M4, M5, M6]` 被换成 `[S1, M5, M6]`，覆盖到第 6 条的快照换算成新列表的第 `1 + (6 − 4) = 3` 条。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 14. 并发写回错位与代际变基（Rebase）](/article-images/agent-context-engineering-deepseek/figure-14.webp)

*图 14. 并发写回错位与代际变基（Rebase）。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131308062589992960)

**第四件事，后台摘要也要算缓存账。** 摘要请求沿用主对话的系统提示、消息格式和已有缓存边界，摘要指令作为新用户消息接在尾部。首次生成时，模型通读原文，产出涵盖意图、已完成工作、报错与纠偏、当前进展、待办和精确锚点的六栏摘要。滚动更新有两种输入结构。全前缀更新带历史原文和旧摘要，纯增量更新带新增消息和旧摘要。两种方式都产出一份新的完整摘要。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Claude Cookbook](https://platform.claude.com/cookbook/misc-session-memory-compaction)

原作者的 `auto_10x` 使用一个简化拐点。缓存读按原价 0.1 倍计算时，历史长度等于增量长度的 10 倍，两条路径的这部分输入成本相等。12K 全前缀折合 1,200 Token，低于 2K 未缓存增量。40K 全前缀折合 4,000 Token，高于同样的 2K 增量。旧摘要长度、实际命中和厂商费率会影响总账。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 15. 后台蹭主缓存机制与三种压缩更新形态对比](/article-images/agent-context-engineering-deepseek/figure-15.webp)

*图 15. 后台蹭主缓存机制与三种压缩更新形态对比。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131300384568438784)

**一轮消息怎么走完？** 新消息到达后，主线程估算窗口水位。若触及硬上限，主线程切入摘要并保留未总结尾部，保护工具调用与结果的配对。接口要求用户与助手交替时，相邻的用户消息要合并。主模型完成推理后，运行时按缓存读、缓存写和未命中输入计算窗口占用，排除未进入历史的思考 Token。水位达标且后台空闲时，启动摘要任务。后台完成摘要后，在锁内校验版本，更新内存热备，并通过临时文件和原子替换完成落盘。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 16. 异步无感压缩完整单轮闭环状态机](/article-images/agent-context-engineering-deepseek/figure-16.webp)

*图 16. 异步无感压缩完整单轮闭环状态机。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131296921142874112)

**60K 真机实测。** 原作者在 `deepseek-chat` 上做了 16 轮同负载对照，设定预热 20K、更新步长 4K、硬上限 60K。前 15 轮输入架构评审材料和 12 个精确锚点，含两次用户纠偏。第 16 轮考召回。原文另记录了 13 项并发与故障注入测试。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

- 两组都在第 14 轮达到上限。同步压缩的前台阻塞为 14.00 秒，异步方案切入内存摘要耗时 0.05 毫秒。0.05 毫秒只计摘要切换。该轮前台总耗时分别为 17.84 秒和 4.52 秒，切换后窗口从 60.2K 降至 6.5K。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)
- 第一份后台摘要的缓存命中率为 99.2%。作者在 28.3K 至 60.2K 间做了 5 组同轮次成本对照，`auto_10x` 选中的路径在这 5 组里都更便宜。28.3K 处全前缀更新便宜 27.4%，实测交叉点约为 47K，60.2K 处纯增量更新便宜 12.6%。模型和费率变动会改变成本交叉点。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)
- 同步组召回 12/12，异步组召回 11/12，两次纠偏都保留。该对照里的累计后台输入约为同步方案的 1.97 倍。这个结果来自单次 16 轮对照，滚动重写出现了一处细节漂移。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 17. DeepSeek 60K 真机实测](/article-images/agent-context-engineering-deepseek/figure-17.webp)

*图 17. DeepSeek 60K 真机实测。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131319668325625856)

## 空间维度隔离【Sub-Agent System】

工具清理、锚点压缩和异步切换处理单一窗口随时间增长的问题。全仓搜索属于另一类负载。原作者举例，排查支付重试可能翻过十几份源码，跑几轮测试，得到多份堆栈。主 Agent 需要的交付物可以只有文件路径、行号、根因和验证结果。

子 Agent 在独立窗口里完成边界清晰的探索，主 Agent 接收结构化报告。原文的 40K 过程输入、1–2K 回传属于示例量级。交接报告会省略细节，子 Agent 的启动也会产生额外的前缀计算。原作者建议把独立、只读的检索任务交给子 Agent，把强耦合的编辑和决策留在主窗口。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [Anthropic 上下文工程报告](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

![图 18. 空间维度隔离（Sub-Agent）](/article-images/agent-context-engineering-deepseek/figure-18.webp)

*图 18. 空间维度隔离（Sub-Agent）。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131308529051115520)

### 把全篇拼成一张完整蓝图

主窗口保留当前任务和有效前缀，靠清理、压缩和异步切换管理历史。外部记忆保存精确值和跨会话决策。子 Agent 承接独立探索，结论回到主窗口。三部分对应图 19 的 RAM、Disk 和 Space。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)

![图 19. 上下文工程完整三维架构（RAM × Disk × Space）](/article-images/agent-context-engineering-deepseek/figure-19.webp)

*图 19. 上下文工程完整三维架构（RAM × Disk × Space）。* [原图](https://x.com/xiangnong111/article/2131323608366764503/media/2131298421453828096)

### 写在最后

原作者最感兴趣的是摘要指令的位置。新增一条尾部用户消息，就能保住刚用过的对话前缀。这个细节把异步摘要的产品收益和 KV 缓存的成本联系起来。ssldy 在原文预告，后续会展开长期记忆系统和子 Agent。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503) · [作者 GitHub](https://github.com/longshen111111)

## 参考资料

1. ssldy，《Agent Context Engineering》。 [X 原文](https://x.com/xiangnong111/status/2131323608366764503)
2. Anthropic，*Effective Context Engineering for AI Agents*。 [技术报告](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
3. Anthropic Claude Cookbook，*Session Memory Compaction*。 [原始笔记本](https://github.com/anthropics/claude-cookbooks/blob/main/misc/session_memory_compaction.ipynb)
4. Anthropic，*Context Editing*、*Memory Tool* 和 *Compaction*。 [上下文编辑](https://platform.claude.com/docs/en/build-with-claude/context-editing) · [记忆工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) · [上下文压缩](https://platform.claude.com/docs/en/build-with-claude/compaction)
5. Anthropic，*Prompt Caching*。 [缓存规则和计价](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
6. Manus，*Context Engineering for AI Agents: Lessons from Building Manus*。 [工程文章](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)
7. Chroma，*Context Rot: How Increasing Input Tokens Impacts LLM Performance*。 [技术报告](https://www.trychroma.com/research/context-rot)
8. Nelson F. Liu 等，*Lost in the Middle: How Language Models Use Long Contexts*。 [论文](https://arxiv.org/abs/2307.03172)
9. DeepSeek，*Context Caching*。 [API 文档](https://api-docs.deepseek.com/guides/kv_cache/)
