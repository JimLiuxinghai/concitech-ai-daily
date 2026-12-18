---
title: Anthropic 悄悄开源一门「证明型」语言：代码对不对，先让编译器看完证明
description: >-
  Anthropic 在 GitHub 放出研究预览项目 Rattle：像 Rust 的语言，函数要写明前提和保证，由配套证明器 AnTT
  检查，再由已验证的后端编译成 x86-64 Linux 程序。完整构建要 4 到 6 小时，官方也列明哪些环节仍只能靠信。
slug: anthropic-rattle-verified-language
publishedAtCST: '2026-12-19T07:01:07+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - devtools
cover: /article-covers/anthropic-rattle-verified-language.webp
draft: false
---


AI 写的代码对不对，以后可能不看它跑没跑通，而看它交不交得出证明。12 月 17 日，Anthropic 往 GitHub 放了一个叫 Rattle 的项目，想做的就是这件事。

这个仓库只有一个 12 月 17 日的「Initial release」提交；2026 年 12 月 19 日早上查看的 GitHub 仓库页上，已有 7.2k 星标、332 个 fork。这些数字还在变，只代表当时热度。

国内社交平台上有人把它总结成「一门面向 AI 时代的编程语言」。这个说法只对了一半：它确实在替 AI 时代设计，仓库说明里写着，当大模型写下大部分代码时，形式化验证是让软件正确又安全的关键技术；但它是个研究预览，官方写明不维护、不收贡献，也没做安全审计。

## 一条函数，先写清「凭什么能用」

先从熟悉的越界说起。平时读数组，代码要在运行时检查下标有没有超出去，超了就报错，或者更糟。Rattle 把这道检查提前：调用它的人，必须先证明下标没越界。

仓库 README 举的例子是数组容器 Vec 的 at 函数。函数头的两行契约用配套的证明语言 AnTT 写：`requires` 是「调用前必须成立」，`ensures` 是「返回后保证成立」。

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

看懂这两行就够了：调用者证明「下标确实小于长度」，函数里那段 `unsafe` 指针运算就不用再查边界。仓库把这类前提和保证叫契约；编译器把契约变成一道道证明题，常规的交给借用检查器，剩下的交给策略或手写证明。

对普通人来说，变化在「谁负责证明」：以前看代码对不对，靠测试跑、靠人复查；现在写代码的一方要把理由一起交上来，交不出就过不了编译器。

## 证明从你敲下的那行开始吗

不。这里有个最容易忽略的细节：Rattle 的证明对象是 MIR，编译器中间那层表示。源码到 MIR 的前端、检查证明的 AnTT、模拟 x86 和 Linux 的模型，官方都列进了「信任清单」。

![Rattle 证明链示意图：源码、前端、MIR 证明义务、已验证后端、x86-64 Linux 可执行文件](/article-images/anthropic-rattle-verified-language/fig-1.webp)

*看中间那排方块：绿色是有机器检查过证明的环节，琥珀色标的是官方列出的信任环节——前端、AnTT 内核、机器模型和引导链。自绘示意图，依据 anthropics/rattle 仓库的 README 与威胁模型*

换句话说，链条两头都要靠信：你写的是不是这个意思，靠前端忠实翻译；证明检查器自己有没有毛病，靠它那套还很新的内核——威胁模型里直白写着，内核和推导器都是新的，没有任何人逐行读过。

好在中间这段够实在：只要 MIR 上的语义、库的契约和机器模型都对，一个通过验证的程序在任何输入、任何线程调度下都不会有未定义行为；连 `unsafe` 块也一起被证明。

## 编译它自己的，也是这门语言

Rattle 的编译器是用 Rattle 写的。它先靠 AnTT 跑一个用 AnTT 写的小编译器，把真正的编译器编出来，再让自己编自己几轮，最后两个 O3 构建必须逐字节一致。官方也提醒：你手里那个 rattle 可执行文件本身没被验证，因为它静态链接了 AnTT 和 musl。

这门语言显然预设使用者是 AI。仓库根目录的 AGENTS.md 让模型动手前先读对应的技能文件，CLAUDE.md 里只有一行 `@AGENTS.md`；skills 目录放着两份 Agent Skills 格式的说明书，复制进自家工具就能用。AnTT 的设计文档也写明，它是为「主要由智能体编写的大型验证项目」准备的。

## 快，是给自己定的另一条目标

除了正确，Rattle 还给自己定了两条目标：调试构建想做到 Rust 的 10 倍，增量模式下从改一行到出二进制不到 100 毫秒；二进制性能想对标 LLVM O3，后端完全验证、自托管。注意这些是「aims for」的目标，README 里没有给出对 Rust 的逐项测量。

能拿出来看的初步数据在示例里。一个被证明正确的 zlib 解压实现，解压整个文件的速度约是 libdeflate 的 1.5 倍，后者是初步基准里最快的未经验证的库；三种实现共用同一份 500 行的规格，连手写 AVX-512 汇编也被证明过。

另一个示例是光线追踪器，从实数上的渲染方程一路证明到浮点、SIMD 和线程。初步对比里，它在球体和盒子以百万计的大场景上，用时是 Intel Embree 4.4 的 0.9 到 1.0 倍；在小场景上是 1.2 到 1.6 倍。

![渲染耗时对比：已验证光线追踪器 fast 与 Intel Embree 4.4 在五个场景中的相对耗时](/article-images/anthropic-rattle-verified-language/fig-2.webp)

*看五组场景的柱子：已验证光线追踪器对比 Intel Embree 4.4 的渲染耗时，大场景 0.9 到 1.0 倍、小场景 1.2 到 1.6 倍；测量用 1280×720、12 个 vCPU。这是初步结果，用较早版本编译器测得，基准脚本不在仓库里。图源：anthropics/rattle 仓库*

![房间场景渲染图：Rattle 的快速光线追踪器输出](/article-images/anthropic-rattle-verified-language/fig-3.webp)

*这张房间图由 Rattle 的快速实现渲染；五个场景里，它和 Embree 版本的每通道平均绝对差在 0.001 到 1.9 之间（满分 255）。图源：anthropics/rattle 仓库*

## 顺手把 230,940 条定理一起检查了

配套的 AnTT 也交了一份成绩：它把 Lean 的数学库 Mathlib 几乎整个翻译并重新检查，除策略和弃用名之外的 230,940 条定理里只差 88 条没有转过来；冷启动在 16 核上跑一遍大约 6 分钟。仓库说明，这只保证翻译后的陈述被检查过，不保证与 Lean 原文同义。

更有话题的是一份广义黎曼猜想的 Lean 证明，被翻成 1.4 GB 的 AnTT 证明项并通过检查。仓库特意说明：这不是新数学，证明的署名是 Levent Alpöge 与 Claude，Lean 文本由 Claude 写成，而且这份证明还没有同行评议。

## 哪些地方，官方也让你别信太满

仓库开头就是警告：研究预览，不维护、不接受贡献；没有做安全审计，不要用来部署或验证不受信任、有恶意的代码。安全说明还列了一串已知的洞：过期的缓存、自定义公理、构建时改了文件、看起来比实际含义更宽的契约。

还有一个反直觉的漏洞：已验证的程序仍可能因栈或堆耗尽而中止，后端的定理允许任意调用处发生栈溢出，而一个刚溢出栈的程序可以满足任何契约。官方说，对时间、内存占用和侧信道不做任何保证。

威胁模型提到，他们让 AI 智能体攻击并审计了这个文件夹的几乎全部内容：验证过的后端没找出错误编译，但在前端、外部代码支持和契约上找出几十个 bug，其中一些还没列出。「既然每次搜索都能找到点东西，就该预期还有更多。」

实用层面也要打预防针：只支持 x86-64 Linux，没有 glibc；没有包管理器、构建脚本和过程宏；标准库大部分还没有功能性契约。按仓库 README 给出的 12 核机器构建说明，完整构建编译器要 4 到 6 小时、32 GiB 内存；这是官方自述，没见到第三方完整重建记录。

12 月 18 日一篇开发者社区的核查文章说，作者自己没做完整构建；能找到的外部测试只到证明器这一层——有人 16 分钟编译好 AnTT，真命题被接受，假命题在 0.11 秒内被拒，伪造的公理也被拒绝。

## 回到开头那句话

所以，「以后判断代码对不对，可能不看它跑没跑通，而看它交不交得出证明」，今天还只是一个正在被做出来的方向。Rattle 把路线画清楚了：证明可以一直做到 CPU 执行的那串字节，前提是前端、证明器和机器模型都对。

如果你在用 AI 写代码，现在能做的还是测试和复查；值得留意的是风向——当模型写代码的速度不再是瓶颈，瓶颈就变成了「凭什么信它对」。

## 参考资料

- [anthropics/rattle（GitHub 仓库）](https://github.com/anthropics/rattle)
- [Rattle README](https://github.com/anthropics/rattle/blob/main/rattle/README.md)
- [Rattle 威胁模型](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)
- [AnTT 与 Mathlib](https://github.com/anthropics/rattle/blob/main/antt/mathlib/README.md)
- [已验证的光线追踪器](https://github.com/anthropics/rattle/blob/main/rattle/examples/ray_tracer/README.md)
- [已验证的 zlib](https://github.com/anthropics/rattle/blob/main/rattle/examples/zlib/README.md)
- [Rattle 语言指南：What is missing](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)
- [Anthropic Rattle Is Live（dev.to，2026-12-18）](https://dev.to/paullovelace/anthropic-rattle-is-live-rust-like-language-proves-code-down-to-x86-bytes-32-gib-and-4-to-6-hours-56bl)
