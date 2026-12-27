---
title: 一半时间 CPU 低于峰值 6%，读文件唤醒整机：Agent Sandbox 把 FS 和 OS 拆开
description: >-
  Modal 统计显示典型 Agent Sandbox 逾半时间 CPU 低于峰值 6%。Manus 工程师 Max Xu 提出将文件系统归入常驻状态层、OS
  仅按需附着；文章拆解存算分离架构、FUSE 与 virtio-blk 性能差异及两条验证标尺。
slug: agent-sandbox-decoupled-fs-os
publishedAtCST: '2026-12-27T17:49:50+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/agent-sandbox-decoupled-fs-os.webp
draft: false
---


云平台 Modal 在 2026 年 11 月披露过一组统计：一台典型的 Agent Sandbox，生命周期里超过一半时间 CPU 使用率低于峰值的 6%。

12 月 26 日，正在 Manus 做 Agent Infra 的工程师 Max Xu 发文提出，把文件系统划归 Agent 状态层，操作系统只在跑程序时按需附着，用完归还。

这里的 Sandbox 指给 AI 跑代码、改文件的云端隔离沙箱；FS 是文件系统，OS 是操作系统。以往为了读一行文件，云平台常要唤醒整台虚拟机，再让它空转几分钟。

## 读一次文件，为何要唤醒整台机器？

早期做 Agent 产品，给每个会话配一台独立虚拟机省事。规模上来以后，空转成本露出了水面。

按 [Modal 在 2026 年 11 月披露的典型 Agent Sandbox 生命周期统计](https://modal.com/blog/sandbox-bursting)，模型思考、等用户看结果与简单读写文件占掉大半时间，算力峰值只出现在装依赖或跑测试时。这是 Modal 平台自测汇总指标，不直接对应单次 3D 渲染任务的 GPU 占用比例。

单纯靠超时自动休眠拦不住这类浪费。按照 [E2B Sandbox 暂停后触发 auto-resume 的默认最小超时配置](https://docs.e2b.dev/sandbox/auto-resume)，沙箱休眠后只要调一次 `sandbox.files.read()` 读文件，就会唤醒整台虚拟机并重启最短 5 分钟的保活倒计时；若创建沙箱时设置了更长的原始超时时间，恢复后会按更长数值计算。

随着 GPT-6.3 Astra 等模型带动 3D 渲染与视频处理需求，沙箱规格越来越重。为了读一个文件拉起带 GPU 的整机，这种资源开销难以为继。

文件绑死虚拟机还带来另一层割裂。在 [Pi Durable](https://pi.dev/durable) 的设计里，对话记录、任务检查点与结构化 JSON 文档提交进同一事务存储，支持按历史节点 `conversation fork` 分叉回退。

现实任务中，Agent 写下的计划和代码多半落在工作目录的 `plan.md` 与源码文件里，归外部容器托管。对话回退到分叉点，工作目录里的文件却已经改动。

![传统虚拟机沙箱与存算分离架构对照](/article-images/agent-sandbox-decoupled-fs-os/fig-1.webp)

*看左右两栏的差别：左边传统沙箱把 FS 锁在虚拟机内，读写也要唤醒整机；右边将 FS 设为常驻 State 直连读写，OS 仅在执行程序时按需挂载同一份 Workspace。图源：Max Xu*

Max Xu 上周末做了个人实验项目 [UnDoc](https://x.com/maxxu33/status/2134706172255146488) 来验证这条路径：读写文件走 SQLite 与 Cloudflare Durable Objects，只有执行 Bash 时才在 Workers 里拉起 unkernel，调用结束即关闭沙箱。

这是他在 [X 长文](https://x.com/maxxu33/status/2136766146883752244) 里展示的阶段性实验，他本人也在文末提醒这些方案仍在推敲验证。

## 模拟壳与虚拟终端，为何难做通用底座？

2026 年 8 月，Cloudflare 推出 [@cloudflare/computer](https://blog.cloudflare.com/cloudflare-computer/)，把虚拟文件系统放进 Durable Object。我们在 [8 月 4 日的日报](https://ai.concitech.org/daily/2026-08-03/) 中提过，当时尚无第三方极限压测数据。

行业随后分出模拟壳与虚拟终端两条路线，Max Xu 对把它们用作通用底座留有保留意见。

第一类代表是 Vercel 的 [just-bash](https://github.com/vercel-labs/just-bash/tree/main/packages/just-bash)，也是 Cloudflare Computer Isolate 层的底座。它用 TypeScript 模拟 Bash 与常用命令，并通过 WASM 接入 CPython 与 sqlite3。

Max Xu 指出两道硬伤：用户态重造 Linux 追不完原生生态长尾，文档写明无 VM 隔离且 Node worker 承不住 WASM 线性内存，剪视频（FFmpeg）与 3D 渲染（Blender）仍得切回完整虚拟机。

另一硬伤是双栈静默语义分裂。例如 `just-bash` 的 `rg` 默认开启 smart-case 忽略大小写，原生 `ripgrep` 默认区分大小写，两边不报错却返回不同结果。

另一代表是 Strukto 的 [Mirage](https://docs.mirage.strukto.ai/home/introduction)，把 S3、Google Drive、Slack 与后端机器挂成虚拟文件树，用虚拟终端拦截命令下推搜索接口，减少 MCP token 占用。

Max Xu 认为它做多 SaaS 聚合很聪明，但做底层基建太重。按其 [路由策略](https://docs.mirage.strukto.ai/home/policy/route-machine)，系统靠扫描命令行和脚本依赖（如看到 `torch` 派往 GPU）路由，拆模块或动态导入时易误判。

按其 [多机示例](https://docs.mirage.strukto.ai/home/examples/multi-machine-terminal)，跨机还要借 `sshfs` 或 `mirage-fuse` 反挂工作区，并用 `/tmp: "@gpu"` 区分环境，底层容器与 GPU 主机仍需用户启停。

## 两块拼图：常驻工作区与按需附着算力

在 Max Xu 设想的下一代 Agent 沙箱里，底层拆成两个边界清楚的原语：

- **Workspace（常驻双态工作区）**：与对话记录平级的 Agent 状态层。无虚拟机时，框架走低成本接口做 `read`、`write`、`edit`、`list` 与版本分支；跑程序时，同一工作区挂载为 Linux `/workspace` 目录。
- **Compute（按需附着 microVM）**：纯计算层，提供完整 Linux 内核与隔离，不绑死状态生命周期。每次 `attach` 由上层声明算力规格，不用靠猜命令推导意图。

拆开后，资源节省来自两处：次日用户只看进度或改配置，走 Workspace 接口读写，GPU 实例不用启动。

长任务也不再按峰值预留：预处理附着 2 vCPU 实例解压素材并生成场景，等待确认期间算力占率为零，确认渲染再挂 GPU；中途取消则连一张 GPU 都不用申请。

Max Xu 也划出边界：Blender 在后台渲染时，GPU 本身活跃，把进度文件读取挪出虚拟机不会减少一秒 GPU 占用。

![五步长任务中Workspace常驻与Compute按需切换规格示意图](/article-images/agent-sandbox-decoupled-fs-os/fig-2.webp)

*看横跨五步的算力占用线：Workspace 全程常驻可读写，Compute 仅在两次 exec 时按需附着并切换 2 vCPU 与 GPU，等待期间算力占率为零。图源：Max Xu*

拆开工作区和虚拟机后还有新问题：若虚拟机暂停期间，工作区被外部从 `W@v1` 改到 `W@v2`，如何处理带有冷初始化内存现场的进程？例如 Blender 加载 3D 场景要十几分钟，或 Python 内存里驻留数 GB 中间数据。

若恢复旧进程，内存里反序列化出的旧对象不会随磁盘同步；进程退出若回写，会在无提示下覆盖外部刚改好的 `W@v2`。

上海交通大学 IPADS 团队在 SIGOPS ATC 2026 发表的 [DeltaBox](https://arxiv.org/html/2605.22781v3) 研究了在同一 microVM 内将进程状态与文件系统配对做高速检查点与回滚。

顺着这一思路，Max Xu 提出分开两种续跑语义：`resume(A)` 在隔离分支恢复旧进程及绑定的 `W@v1` 文件视图，不覆盖主干；基于 `W@v2` 续跑则发起新 `attach` 起新进程。

![暂停期间工作区演进至v2后resume与attach的分支语义对照](/article-images/agent-sandbox-decoupled-fs-os/fig-3.webp)

*看两条分叉路径：外部修改把主干推到 W@v2 后，resume(A) 绑定 W@v1 在隔离分支续跑，attach(W@v2) 则在主干上拉起新进程。图源：Max Xu*

## 落回存储底座，FUSE 撞上性能墙之后怎么办？

要把常驻工作区挂进 Linux，直觉做法是用对象存储或 SQLite 存文件，进虚拟机再挂一层 FUSE。两家大厂的数据说明，密集小文件操作会让跨边界透传撞上性能墙。

Cloudflare 的 [性能基准文档](https://github.com/cloudflare/computer/blob/main/docs/19_performance.md) 显示，在 Cloudflare standard-2 实例上对 cloudflare/sandbox-sdk（854 个包、36,675 个文件）跑完整 npm install，FUSE 耗时 124.7 秒，接近本地 `ext4`（63.9 秒）两倍。

该组对比里 `tmpfs` 为 34.3 秒。计时在命令返回时结束，未算入三万多个文件同步回 Durable Object 的后台耗时；issue #179 中，一次 120 秒超时后的部分文件回传又耗约 3 分钟。

Modal 在 2026 年 10 月的 [VM 文件系统工程博客](https://modal.com/blog/vm-sandbox-filesystem) 记录了同一堵墙：`virtio-fs` 下每次 `chown` 跨 VM 边界往返 3 次，递归 `chown` 从 4 秒拖到 1 分钟以上。

Modal 从 virtio-fs 换成基于 virtio-blk 的 ImageFS-blk 后，bun install 基准耗时从 12.5 秒降至 1.07 秒，交给 Guest Linux 原生 `ext4` 处理元数据。

反过来，块设备让宿主机失去直接解析内部文件系统的能力，离线读写需额外解决。Max Xu 列出块设备路线下的两道难题：

1. **高频 CoW 快照的长链与死块**：频繁暂停和分支叠出上百代快照，带来读放大与死块。[GlideFS](https://github.com/beyondoss/glidefs) 用扁平 `VolumeManifest` 把 128 MiB chunk 映射到 S3 pack，分支只拷贝 manifest，单 chunk 超 16 个 pack 或死块率超 50% 时合并，代价是 GC 复杂。
2. **无虚拟机时的离线写入**：只读顺着超级块与 `inode` 即可拼出文件，离线写入却牵动 `inode`、目录项、extent 树、块位图与日志，还需防备与内存快照的 Page Cache 冲突。[Bowl](https://bowl.dev/) 给出了双向样本：版本化卷既能走 `vhost-user-blk` 挂进 Firecracker microVM，也能用 `bowl volume fs` 在用户态读写与提交分支。

## 判断架构好不好用，最终卡在两段延迟

底层最终沿块设备走到底还是出现新抽象，Max Xu 没有下定论。他给出检验存算分离沙箱的两个标尺：

- **附着延迟**：从发出 `exec` 到 Linux 进程读到工作区第一份数据要多久，决定系统敢不敢按单个工具调用去挂起算力。
- **交接延迟**：从进程退出到虚拟机释放、外部接口读到完整结果要多久，决定任务跑完敢不敢立刻还掉算力。

回看云计算过去十年，云原生数据库与大数据系统走过存算绑定、存算分离到 Serverless 的拐点。在 Max Xu 看来，Agent 沙箱正站在相似路口：把文件系统归还状态层，让操作系统回归按需附着的计算层。

需要守住的边界是，各家耗时数据均出自自测博客或仓库基准，机器与负载条件各异，业界尚未出现第三方统一压测；UnDoc 与 Bowl 仍属早期验证。只有附着与交接延迟压到足够低，开发者才不必在“整机空转”与“不兼容模拟壳”之间二选一。

## 参考资料

- [Max Xu：我视野里的下一代存算分离 Agent Sandbox Infra（X 原文，2026-12-26）](https://x.com/maxxu33/status/2136766146883752244)
- [Max Xu：UnDoc 实验帖（X，2026-12-20）](https://x.com/maxxu33/status/2134706172255146488)
- [Modal：Sandbox resourcing: burst, don't reserve（2026-11-12）](https://modal.com/blog/sandbox-bursting)
- [Modal：Building fast filesystems for VMs（2026-10-16）](https://modal.com/blog/vm-sandbox-filesystem)
- [E2B 文档：Auto-resume on request](https://docs.e2b.dev/sandbox/auto-resume)
- [Cloudflare：Your agent needs a computer, not a container（2026-08-03）](https://blog.cloudflare.com/cloudflare-computer/)
- [Cloudflare Computer 性能基准文档（19_performance.md）](https://github.com/cloudflare/computer/blob/main/docs/19_performance.md)
- [Concitech AI 日报：Cloudflare 抢发 Agent 计算机（2026-08-04）](https://ai.concitech.org/daily/2026-08-03/)
- [Pi Durable 官方介绍](https://pi.dev/durable)
- [Vercel just-bash 仓库与 ripgrep 兼容性说明](https://github.com/vercel-labs/just-bash/tree/main/packages/just-bash)
- [Strukto Mirage 文档：Introduction](https://docs.mirage.strukto.ai/home/introduction)
- [Strukto Mirage 路由策略文档](https://docs.mirage.strukto.ai/home/policy/route-machine)
- [Strukto Mirage 多机终端示例](https://docs.mirage.strukto.ai/home/examples/multi-machine-terminal)
- [上交 IPADS 团队 DeltaBox 论文（SIGOPS ATC 2026）](https://arxiv.org/html/2605.22781v3)
- [GlideFS GitHub 仓库](https://github.com/beyondoss/glidefs)
- [Bowl 官网](https://bowl.dev/)


延伸阅读 · [AI Agents 专题](https://concitech.org/topics/agents) · [Cloudflare Kitesurf 浏览器底座](https://ai.concitech.org/articles/kitesurf-workers-agent-browser/)
