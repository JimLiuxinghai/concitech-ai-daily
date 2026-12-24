---
title: Aurora Silicon 原生 Linux 公测：M1 到 M6 与 MacBook Neo 支持双系统，待机压至 0.05W
description: >-
  Aurora Silicon 开放公测，支持在 macOS 27.2 及以上的 M1 至 M6 与 MacBook Neo 上双系统原生运行 6 款
  Linux 发行版，实现 0.05W 深度睡眠并原生支持 4 KiB 进程运行游戏，目前 66 款 Mac 验证通过率 28%。
slug: aurora-silicon-linux-m1-m6-macbook-neo
publishedAtCST: '2026-12-24T18:45:40+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/aurora-silicon-linux-m1-m6-macbook-neo.webp
draft: false
---


想在苹果芯片 Mac 上用 Linux，以前最劝退的不是装不上，而是合盖掉电、游戏卡顿，新芯片还常年等不到驱动。

12 月 22 日，开源项目 Aurora Silicon 开放公开测试版，让 Linux 原生装进大多数 M1 至 M6 芯片的 Mac，以及搭载 A18 Pro 的 MacBook Neo。[项目官宣](https://x.com/AuroraSilicon/status/2135282024973762988)

它直接跑在硬件上，与 macOS 共存，不需要虚拟机。两项长期卡脖子的毛病也被拆掉：MacBook Neo 合盖深度睡眠功耗从约 1.4 瓦压到约 0.05 瓦，16 KiB 内核也能直接跑 4 KiB 用户态进程。[长文技术回顾](https://aurorasilicon.org/blog/hello-neo/)

## 先看你能装什么、怎么装

如果手里是一台升到 macOS 27.2 或更高版本的苹果芯片 Mac，上手流程和以往双系统一样。

装前只需两步准备：先备份整台 Mac，确认系统已升到 macOS 27.2 或更高版本，再去官网对照硬件验证板检查自己的型号支持哪些功能。[公测公告](https://aurorasilicon.org/blog/aurora-beta/)

准备妥当后，在 macOS 中打开 Aurora Installer 安装器，让 Linux 与 macOS 双系统并存；重启时按住电源键，即可在 macOS 与 Linux 之间切换启动。

![Aurora Installer 在 macOS 上的安装器界面](/article-images/aurora-silicon-linux-m1-m6-macbook-neo/fig-1.webp)

*看左侧说明栏和右侧选择区：安装器保留 macOS，同机划出分区，并可直接挑选 Omarchy、Fedora、Arch Linux ARM、Debian、NixOS 或 Ubuntu 衍生版。图源：Aurora Silicon*

已经在用 Asahi Linux 的机器不用重装，官方提供一条命令迁移到 Aurora，并提示引导程序是否需要多走一步。

这次一共有 6 种发行版可选，全部共用同一套 Aurora 内核与硬件驱动。旗舰版是团队与 DHH 及 Omarchy 团队合作的 Omarchy，采用 Hyprland 桌面。

其余 5 种分别是 Fedora、Arch Linux ARM、Debian、NixOS 以及社区维护的 Ubuntu 衍生版，公告注明该衍生版并非 Canonical 提供或背书。

![Omarchy Linux 在苹果芯片 Mac 上的桌面实景](/article-images/aurora-silicon-linux-m1-m6-macbook-neo/fig-2.webp)

*看屏幕里的终端与系统监视器：桌面、硬件信息读取和日常开发工具都运行在原生 Linux 内核之下。图源：Aurora Silicon*

图形与显示接口覆盖比过去完整：官方自研 Vulkan 1.4 与 OpenGL 4.6 驱动、M3 及以上机型的硬件光追与网格着色器，以及支持 ProMotion 和 HDR 的内建屏幕，并带 4K 60Hz 外接输出。

外设方面，Touch ID 与 macOS 并行可用，神经网络引擎（ANE）和最高 80 Gb/s 的雷雳 5 也已接通。

## 合盖从 1.4W 掉到 0.05W，是怎么抠出来的

以前在苹果芯片 Linux 上，合盖只是“浅睡”（s2idle）：CPU 核心执行 `wfi` 休眠，屏幕、Wi-Fi 和蓝牙停掉，但大量片上模块还挂着电。

在 8 GB 内存的 MacBook Neo 上，这种浅睡仍会吃掉约 1.4 瓦。就算把显示协处理器（DCP）整个断电，待机也只能压到约 0.7 瓦，过夜依然掉电。

Aurora 团队没有停在这里，他们把 macOS 系统和负责安全页表监控的 SPTM、安全内核 cL4（Exclaves）一起塞进引导器 Aura 的嵌套虚拟化环境里，追踪合盖时芯片到底收到了什么指令。

团队成员 Ryan Murray 抓到了关键机制：macOS 在提交睡眠前会关掉所有协处理器，给常亮域（AON）设一个 5 秒看门狗，写电源管理芯片（PMIC），最后拉起 `S3_5_C15_C6_2` 的第 0 位和第 63 位，让 SoC 断电只留常亮域。

按这条路径重写所有协处理器的休眠与唤醒顺序后，MacBook Neo 合盖深度睡眠实现了待机功耗从约 1.4 瓦降到约 0.05 瓦，跌到了原来的二十八分之一。

这批深度睡眠补丁已随首日版本放出，并已向 M1 至 M5 系列移植。不过公告也写明限制：部分机型唤醒时仍可能重启，建议合盖前先保存工作；M4 Pro 要等公测后第一个更新，M4 Max 还要再往后排。

## 砍掉虚拟机，直接跑起 Steam 和游戏

另一个改观来自游戏和 x86 软件。苹果 GPU 硬件接口要求 Linux 内核必须用 16 KiB 内存页，而多数桌面软件和 Windows 游戏习惯 4 KiB 内存页。

过去的折中办法是套一层 `muvm` 微型虚拟机，把 4 KiB 环境塞进虚拟机里跑。但 8 GB 内存的 MacBook Neo 经不起虚拟机分走内存，Dj 团队实测《传送门 2》在虚拟机下卡到无法游玩。

Dj 换了思路：既然硬件支持每个进程单独切换页大小，Rosetta 也在用，那就改造 Linux 内核内存管理，做一套“混合用户态 ABI”（`CONFIG_ARM64_USER4K_EXPERIMENTAL`）。

公测版默认对所有发行版开启这项能力：系统其余部分留在 16 KiB，Steam 和它启动的游戏自动用 4 KiB 进程跑在宿主内核上，普通 x86 应用也能通过 `userpages 4k` 启动。

![MacBook Neo 原生 Linux 下运行《传送门 2》实机画面](/article-images/aurora-silicon-linux-m1-m6-macbook-neo/fig-3.webp)

*看画面左上角的帧率与资源监控：游戏运行在 A18 Pro 芯片的 MacBook Neo 上，背后是 Steam + FEX + Wine 加原生 4 KiB 进程，不再经过 muvm 虚拟机。图源：Aurora Silicon*

光改内存页还不够。从 M4 和 A18 Pro 开始，苹果在“原始启动模式”（raw boot）下锁住了系统寄存器 `ACTLR_EL1`，让 FEX 无法打开硬件 TSO 内存序，甚至让 M5 Pro/Max/Ultra 在原始模式下只能起一颗核心。

社区成员 Jeff Queisser 找到了突破口：用带 `kcbz=0` 属性的“正常启动对象”加载 Aura 引导器，既绕开繁重的固件链，又保留了系统寄存器的解锁权限。

苹果后来在 macOS 27.3 beta 才修复原始启动模式的 M5 多核问题，而 Aura 提前三个月用这套方法打通了限制。

解锁寄存器后，团队把苹果芯片藏在 Rosetta 背后的 `APFLG` 等标志位接进了内核上下文切换和 FEX 转译器。

与 FEX 软件 TSO 方案对比，在 M2 Pro 上，硬件 TSO 让 Python 跑分快了 85%，7-Zip 多线程快了 50%，压缩任务接近原生 ARM64 速度的 85%–92%；同时这属于项目团队自测数据，并非独立第三方基准。[GPU 基准仓库](https://github.com/aurora-silicon/gpubench)

实机游戏上，Dj 在 MacBook Neo 外接 2K 120Hz 显示器用原生 Vulkan 跑《我的世界》拿到 120–150 FPS；在 M5 Pro 上，《上古卷轴 5：天际》跑到 50–60 FPS，《反恐精英 2》高画质跑到 70 FPS。

## 从 M1 到 M6：哪些真能用，哪些还不能碰

标题写着“覆盖 M1 到 M6”，但打开项目的[硬件验证板](https://github.com/aurora-silicon/hardware-validation)就会看到，全系芯片的成熟度并不平均。

按“同代芯片至少有一台机器跑通”算，M5 达 90%（82 项中 74 项可用）、M4 为 87%、M1 为 86%、MacBook Neo 的 A18 Pro 为 82%、M3 为 81%、M2 为 74%，最新 M6 仅 59%。

换到具体机型更直观。硬件验证板对全部型号的逐项实测进度显示，所有 66 款 Mac 的 4,259 个单项中，有 1,200 项已标为通过（占比 28%），另有 2,812 项尚未在对应真机上测过，主要因为开发团队手里没有全部机器。

即便是同一代 M6 芯片，进展也分两头。M6 Mac mini 已经过安装器实测，Vulkan、光追、神经网络引擎和视频编解码都已打通，但苹果 N1 无线芯片上的 Wi-Fi 7（320 MHz / MLO）和 Thread 协议目前仍标红不可用。[M6 系列验证表](https://github.com/aurora-silicon/hardware-validation/blob/main/Series/M6.md)

14 英寸 M6 MacBook Pro 还没经过安装器测试，电池与睡眠也只处于部分可用状态。[MacRumors 报道](https://www.macrumors.com/2026/12/22/linux-beta-supports-macbook-neo-and-m6/)

就连投入最多精力的 [MacBook Neo 验证页](https://aurorasilicon.org/devices/?device=j700)（网站汇总为 31 项正常、3 项部分可用），也有日常踩坑点：接上能反向供电的 USB-C 显示器时往往充不上电，必须拔掉显示器才恢复；新切换的 `drm/aurora` 驱动暂时还没接回光线追踪；带胶片颗粒的 AV1 视频会丢掉四分之一帧。

团队还在技术长文里提到，MacBook Neo 扬声器没有电压和电流回传传感器，是靠 `speakerguardd v2` 守护进程在音频路径里跑软件热模型，才保住喇叭不被烧掉。

## 为什么推得这么快，却不能给上游提 PR

一个十来位核心贡献者的小团队，怎么在几个月内把跨越 M1 到 M6 四代 GPU 架构（从 136 种指令格式的 AGX2 到 404 种指令格式的 AGX3c）和芯片级电源管理一起啃下来？

作者在技术长文里没有回避方法：团队让 AI 编程代理（如 Codex）承担大量编码和重复验证，人负责拆解问题、在 hypervisor 里抓最小噪声的底层轨迹，以及随时叫停跑偏的模型。

Dj 举例说，如果给代理下达“做完 Neo 显卡驱动”这种大指令，模型会把每次提交任务之间的电源管理命令理解错，或者在做睡眠时走捷径把协处理器直接掐电。整个过程中，人必须盯着每一处寄存器状态和性能瓶颈。

也是因为这条开发路线，Aurora Silicon 在[项目政策页](https://aurorasilicon.org/docs/policies/)划了一条硬边界：严禁任何开发者或用户把 Aurora 的代码、逆向结果或 bug 报告提交给上游的 Asahi Linux 或 NT-for-ASi 项目。

政策页解释，Aurora 在 LLM 使用和反编译上的工程方式与上游项目不同，为了防止上游项目被污染，Aurora 产出的内容对 Asahi Linux 而言应当被视为“不可用”。

对普通 Mac 用户来说，今天已经有了一张把 M1 到 M6 或 MacBook Neo 变成原生 Linux 工作站和轻度游戏机的公测船票——动身前，先去验证表查清楚自己那台型号亮了几盏绿灯。

## 参考资料

- Aurora Silicon 发布帖：https://x.com/AuroraSilicon/status/2135282024973762988
- The Aurora Beta is here（公测公告）：https://aurorasilicon.org/blog/aurora-beta/
- Hello World, Hello Neo ft. Linux（技术长文）：https://aurorasilicon.org/blog/hello-neo/
- MacBook Neo 设备支持清单：https://aurorasilicon.org/devices/?device=j700
- Aurora Silicon 硬件验证板（GitHub）：https://github.com/aurora-silicon/hardware-validation
- M6 系列硬件验证状态：https://github.com/aurora-silicon/hardware-validation/blob/main/Series/M6.md
- Aurora Silicon GPU 基准仓库：https://github.com/aurora-silicon/gpubench
- Aurora Silicon 项目政策与上游隔离声明：https://aurorasilicon.org/docs/policies/
- MacRumors 报道（New Linux Beta Supports MacBook Neo and M6 Macs）：https://www.macrumors.com/2026/12/22/linux-beta-supports-macbook-neo-and-m6/
