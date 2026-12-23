---
title: 谷歌年底放出70条AI用法：提示词直接可抄，多款新代理卡在美区与会员
description: >-
  12月23日，谷歌官方X账号汇总2026年70条Gemini与搜索AI用法，附带求职简历、查订阅和做行程的现成英文提示词。本文拆解可落地的办公与编程模板，并核对原链接标明的地区与订阅门槛；其中开发者文档MCP加技能包在4月评测里达到96.3%通过率，token消耗少了63%。
slug: google-70-ai-tips-prompts-2026
publishedAtCST: '2026-12-24T04:22:18+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - products
cover: /article-covers/google-70-ai-tips-prompts-2026.webp
draft: false
---


12月23日，谷歌官方X账号发出一份年度长文，把2026年发布的70条Gemini、搜索AI模式、Chrome和地图用法放进同一份清单。

同样在这份清单里，有些技巧复制一句英文提示词就能跑通，另一些主打的代理和语音工具却卡在美区、新机型或付费订阅上。下面先拆出可套用的模板，再核对原链接里的门槛。

## 复制就能用的提示词和4个办公快捷入口

这70条里门槛最低的一类，是谷歌给出完整英文提示词的日常任务。不需要新硬件，打开Gemini应用或Gmail侧栏贴入模板就能使用。

比如第1条把零散经历改写成简历要点，提示词要求AI充当简历写手，用强动词开头、量化成果并适配目标岗位（把下划线替换为目标职位名称）：

> Act as a professional resume writer. Use my raw, unedited notes about my past work and turn it into four high-impact resume bullets for a _____ role. Start each bullet with a strong action verb. Keep the tone executive, clear, and ATS-friendly.

第36条用来翻出遗忘的续费账单。在Gmail侧栏打开Gemini，输入下面这句提示词，它会扫描近6个月收据并按服务、月费和续订日期列出清单：

> Find all recurring subscription receipts in my Gmail from the last 6 months. List the service, the monthly cost and the next renewal date.

挑礼物、做旅行预算和清冰箱采用同一写法：写死金额上限、人数和天数。例如第38条写明“预算100美元以内、给热爱户外的父亲挑5个创意礼物”，第54条限定“每天350美元预算、对比独自静修与背包穷游两种方案”，这样能避免泛泛而谈的结果。

在桌面端，清单还列出4个不用记提示词的入口：

- **Chrome桌面版Skills（第6条）**：在 Gemini in Chrome 聊天历史中保存一条常用提示词，或从内置库挑选模板，下次在网页侧栏输入正斜杠 `/` 或点击加号 `+`，选定当前页面与需要对比的多个打开标签页，一键生成商品参数对比或食谱热量拆解。
- **Google Sheets 批量填表（第4条）**：通过 `Fill with Gemini` 与 `=AI` 函数，单次请求最多填充、分类或检索 **3,000 个单元格**，并在每个单元格附上可点击的网页来源引用，方便复核出处。
- **Docs 与 Drive 原生编辑 Markdown（第5条）**：两个应用支持预览、编辑和多人协作 `.md` 文件，保留实时批注与版本历史，省去格式转换步骤。
- **Google Vids 视频额度限时扩容（第9条）**：个人 Google 账号与 Workspace 账号每月免费生成 AI 视频上限从 4 个提到 25 个，增至原来的 6 倍，支持 1080p 放大，限期至 2027 年 1 月 31 日。

至于第11条提到的从ChatGPT迁移对话和记忆，[本站12月22日文章](https://ai.concitech.org/articles/gemini-import-memories/)拆解过“先让旧AI写第三人称自述、再传5 GB上限ZIP包”的做法，本次合集沿用同一流程，没有新增开放地区。

## 开发者能拿走的两套工具：MCP文档与本地Gemma 4

除了办公套件，清单第27条至第33条单列了开发者工具链。其中第31条针对一个常见故障：代码代理的训练数据存在截止日期，编写 Gemini API 代码时容易调用旧版 SDK。

谷歌给出的方案是两件套：用 **Gemini Docs MCP** 服务器把编码代理连到实时 API 文档，再配合 **Gemini Agent Skills** 提供当前 SDK 的实践指令。

根据谷歌官方博客公布的数据，Gemini Docs MCP 配合 Agent Skills，在 2026 年 4 月评测中达到 96.3% 通过率，每条正确答案耗费的 token 比普通提示词少 63%。配置说明发布在 Google AI Studio 编码代理文档中。

需要离线运行模型的话，第33条列出了 **Gemma 4** 开源家族的硬件要求。该系列采用 **Apache 2.0** 协议发布，可在 Hugging Face、Kaggle 和 Ollama 获取：

- **E2B 与 E4B**：面向手机与树莓派等边缘设备，支持离线运行。
- **12B**：适配配备 **16 GB** 显存或统一内存的笔记本电脑。
- **量化版 26B MoE 与 31B**：面向消费级显卡，用于代码编辑器和编程助手。

![谷歌2026年度清单中4项带有明确量化指标或截止期的功能对比](/article-images/google-70-ai-tips-prompts-2026/fig-1.webp)

*看图中4项数字的适用范围：96.3%通过率出自4月API编码评测，Vids的25个视频月额度截止到2027年1月31日，Gemma 4 12B要求16 GB显存或统一内存。图源：据Google官方清单整理自绘*

若只调用云端接口，第32条的文件切片控制（file slicing controls）允许向 Gemini API 传入 PDF、Office 文档或音视频后，只请求特定页码、表格标签页或媒体片段，系统按检查的片段计费。

第29条注明，符合条件的新开发者可在 Google AI Studio 将网页应用部署至 Google Cloud（不收取该项费用），并在浏览器内用模拟器预览 Kotlin 与 Jetpack Compose 原生安卓应用。

## 核对原链接后，这些功能卡在地区、机型或订阅上

把X长文与关联的 `blog.google` 原始博文逐条对照后，能发现清单正文把不少限制写在外链说明里，单看条目名称容易找不到入口。

先看地区限制。第15条主推的 **Chrome `auto browse` 网页代办**（例如预订活动停车位、修改定期网购订单），在谷歌 Chrome 安卓版公告中写明：Gemini in Chrome 安卓版面向美国安卓用户开放，而带执行能力的 `auto browse` 限定为**美国 AI Pro 与 AI Ultra 订阅用户**。

锁在特定地区的还有几项核心功能：第34条的 **Personal Intelligence**（在 Gemini 和搜索 AI 模式中关联 Wallet、Drive 与 Photos）于 2026 年 3 月扩展至美国免费用户。

第16条的主动式 **Gemini Agent 标签页**首发于美国、加拿大、澳大利亚和韩国；第26条的 **Google 翻译发音练习**限定在**美国和印度安卓端**，支持英语、西班牙语和印地语。

再看设备与付费订阅门槛。第14条主屏生成小组件仅限 **Pixel** 手机；第17条语音去口癖工具 **Rambler** 仅限 **Pixel 10、Pixel 11 与 motorola signature 27**；第67条对话式来电筛查只支持 **Pixel 11**；第69条系统设置内置 PIN 码家长控制需升级到 **Android 17**。

![70项清单落地门槛对照：左侧直接可用，右侧受地区订阅或硬件限制](/article-images/google-70-ai-tips-prompts-2026/fig-2.webp)

*对照左右两栏能避开白折腾：左侧提示词与开源模型不挑账号地区，右侧自动代办、跨应用记忆和语音去口癖均在原博文中列出了地区、订阅或机型限制。图源：据Google官方清单及关联博文整理自绘*

此外，第46条 **Google Health Coach** 的健康建议与周计划需要 **Google Health Premium** 订阅（配合 Pixel Watch、Fitbit 或接入第三方设备）；第49条在耳边实时翻译70多种语言的导航体验依赖2026年12月开售的 **Intelligent Eyewear** 智能眼镜。

## 安全与个人数据边界：4个用得上的设置

清单最后9条把重点放在账号安全和AI内容甄别上，这几项没有地区或新机限制，普通用户今天就能开启：

- **SynthID Detector 验水印（第63条）**：访问 `synthid.com` 上传图片、视频或音频，可检测文件是否带有谷歌或合作方AI工具嵌入的 SynthID 水印。
- **可疑短信先圈再点（第68条）**：安卓用户长按导航栏唤出 Circle to Search 圈选疑似诈骗短信，iOS 与安卓用户可截图后在 Google App 中用 Lens 识别，查看 AI 概览给出的风险提示后再决定是否点击链接。
- **看清广告生成背景（第64、66条）**：点击搜索、YouTube 或 Discover 广告右上角三点菜单，可查看广告主核验信息及“How this ad was made”说明（若使用生成式AI会标注披露）。谷歌称其前一年借助 Gemini 在展示前拦截了超过 **99%** 的违规广告。
- **通行密钥与恢复联系人（第65、70条）**：运行两分钟的 Google Security Checkup，移除闲置第三方应用授权并开启 Passkey；同时可在账户安全设置中添加最多 **10 位**信任的恢复联系人，手机丢失或被锁定时由对方协助确认身份，对方无法访问你的账号或个人数据。

对大多数不在美国、手边也没有 Pixel 新机或高阶订阅的读者来说，这份70条年终清单能落袋的是英文提示词模板、Chrome 桌面 `/` 快捷技能、Sheets 3,000格填表、Gemma 4 开源权重，以及 Passkey 与水印核查这几项工具。

## 参考资料

- [News from Google（@NewsFromGoogle）X 长文：70 of our most helpful tips and prompts of 2026，2026-12-23](https://x.com/NewsFromGoogle/status/2135763894199050439)
- [Google Blog：70 of our most helpful tips and prompts of 2026，2026-12-21](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/)
- [Google Blog：Improve coding agents' performance with Gemini API Docs MCP and Agent Skills，2026-04-01](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-docsmcp-agent-skills/)
- [Google Blog：Turn your best AI prompts into one-click tools in Chrome，2026-04-14](https://blog.google/products-and-platforms/products/chrome/skills-in-chrome/)
- [Google Blog：Do more online with Gemini in Chrome for Android，2026-08-18](https://blog.google/products-and-platforms/products/chrome/gemini-in-chrome-android-auto-browse)
- [Google Blog：Personal Intelligence in AI Mode and Gemini expands in the U.S.，2026-03-17](https://blog.google/products-and-platforms/products/search/personal-intelligence-expansion/)
- [Google Blog：Generate up to 25 free AI videos in Google Vids，2026-12-16](https://blog.google/products-and-platforms/products/workspace/vids-25-videos-offer/)
- [Google Blog：Gemma 4: Our most capable open models to date，2026-04-02](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)
- [Google Blog：Google introduces the new proactive Gemini agent，2026](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- [Google Blog：Google Health Coach is now available to Premium users，2026-05-07](https://blog.google/products-and-platforms/products/google-health/google-health-coach/)
- [Concitech AI：谷歌教你从 ChatGPT 搬家，第一步让 ChatGPT 写一份你，2026-12-22](https://ai.concitech.org/articles/gemini-import-memories/)
