---
title: 谷歌年底放出70条AI用法：提示词直接可抄，多款新代理卡在美区与会员
description: >-
  12月23日，谷歌官方X账号汇总2026年70条Gemini与搜索AI用法，附带求职简历、查订阅和做行程的现成英文提示词。本文拆解可落地的办公与编程模板，核对原链接标明的地区与订阅门槛，文末附70条逐条中文说明，其中22条把谷歌的英文提示词放进灰框，长按可整段复制。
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

同样在这份清单里，有些技巧复制一句英文提示词就能跑通，另一些主打的代理和语音工具却卡在美区、新机型或付费订阅上。下面先拆出可套用的模板，再核对原链接里的门槛；70条逐条中文对照放在文末。

## 复制就能用的提示词和4个办公快捷入口

这70条里门槛最低的一类，是谷歌给出完整英文提示词的日常任务。不需要新硬件，打开Gemini应用或Gmail侧栏贴入模板就能使用。

比如第1条把零散经历改写成简历要点。提示词要求AI充当简历写手，用强动词开头、量化成果并适配目标岗位，下划线处填目标职位：

```
Act as a professional resume writer. Use my raw, unedited notes about my past work and turn it into four high-impact resume bullets for a _____ role. Start each bullet with a strong action verb. Keep the tone executive, clear, and ATS-friendly.
```

第36条用来翻出遗忘的续费账单。在Gmail侧栏打开Gemini，输入下面这句提示词，它会扫描近6个月收据，按服务、月费和续订日期列出清单：

```
Find all recurring subscription receipts in my Gmail from the last 6 months. List the service, the monthly cost and the next renewal date.
```

挑礼物、做旅行预算和清冰箱用的是同一写法：写死金额上限、人数和天数。第38条限定“预算100美元以内、给热爱户外的父亲挑5个创意礼物”，第54条限定“每天350美元预算、对比独自静修与背包穷游两种方案”。

条件写得越死，结果越具体。谷歌给出英文原句的条目共22条，正文没展开的都收在文末附录的灰框里，长按可整段复制。

在桌面端，清单还列出4个不用记提示词的入口：

- **Chrome桌面版Skills（第6条）**：在 Gemini in Chrome 聊天历史中保存一条常用提示词，或从内置库挑选模板，下次在网页侧栏输入正斜杠 `/` 或点击加号 `+`，选定当前页面与需要对比的多个打开标签页，一键生成商品参数对比或食谱热量拆解。
- **Google Sheets 批量填表（第4条）**：通过 `Fill with Gemini` 与 `=AI` 函数，单次请求最多填充、分类或检索 **3,000 个单元格**，并在每个单元格附上可点击的网页来源引用，方便复核出处。
- **Docs 与 Drive 原生编辑 Markdown（第5条）**：两个应用支持预览、编辑和多人协作 `.md` 文件，保留实时批注与版本历史，省去格式转换步骤。
- **Google Vids 视频额度限时扩容（第9条）**：个人 Google 账号与 Workspace 账号每月免费生成 AI 视频上限从 4 个提到 25 个，增至原来的 6 倍，支持 1080p 放大，限期至 2027 年 1 月 31 日。

至于第11条提到的从ChatGPT迁移对话和记忆，[本站12月22日文章](https://ai.concitech.org/articles/gemini-import-memories/)拆解过“先让旧AI写第三人称自述、再传5 GB上限ZIP包”的做法。本次合集沿用同一流程，没有新增开放地区。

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

若只调用云端接口，第32条的文件切片控制允许向 Gemini API 传入 PDF、Office 文档或音视频，只请求特定页码、表格标签页或媒体片段，系统按检查的片段计费。

第29条注明，符合条件的新开发者可在 Google AI Studio 将网页应用部署至 Google Cloud（不收取该项费用），并能在浏览器内用模拟器预览 Kotlin 与 Jetpack Compose 原生安卓应用。

第27条的 Google Antigravity 把远程代理放进云端虚拟机，可从手机或桌面浏览器异步查看进度；任务超出单次会话时，用 `/swarm` 协调多个并行代理。

## 核对原链接后，这些功能卡在地区、机型或订阅上

把X长文与关联的 `blog.google` 原始博文逐条对照后，能发现清单正文把不少限制写在外链说明里。单看条目名称，容易找不到入口。

先看地区限制。第15条主推的 **Chrome `auto browse` 网页代办**，可以代订活动停车位、修改定期网购订单。

谷歌 Chrome 安卓版公告写明：Gemini in Chrome 安卓版面向美国安卓用户开放，带执行能力的 `auto browse` 限定为**美国 AI Pro 与 AI Ultra 订阅用户**。

锁在特定地区的还有几项核心功能。第34条的 **Personal Intelligence**（在 Gemini 和搜索 AI 模式中关联 Wallet、Drive 与 Photos）于 2026 年 3 月扩展至美国免费用户。

第16条的主动式 **Gemini Agent 标签页**首发于美国、加拿大、澳大利亚和韩国。第26条的 **Google 翻译发音练习**限定在**美国和印度安卓端**，支持英语、西班牙语和印地语。

再看设备与付费订阅门槛。第14条主屏生成小组件仅限 **Pixel** 手机。

第17条语音去口癖工具 **Rambler** 仅限 **Pixel 10、Pixel 11 与 motorola signature 27**；第67条对话式来电筛查只支持 **Pixel 11**；第69条系统设置内置 PIN 码家长控制需升级到 **Android 17**。

![70项清单落地门槛对照：左侧直接可用，右侧受地区订阅或硬件限制](/article-images/google-70-ai-tips-prompts-2026/fig-2.webp)

*对照左右两栏能避开白折腾：左侧提示词与开源模型不挑账号地区，右侧自动代办、跨应用记忆和语音去口癖均在原博文中列出了地区、订阅或机型限制。图源：据Google官方清单及关联博文整理自绘*

此外，第46条 **Google Health Coach** 的健康建议与周计划需要 **Google Health Premium** 订阅，并配合 Pixel Watch、Fitbit 或接入第三方设备。

第49条在耳边实时翻译70多种语言的导航体验，依赖2026年12月开售的 **Intelligent Eyewear** 智能眼镜。

## 安全与个人数据边界：4个用得上的设置

清单最后9条把重点放在账号安全和AI内容甄别上。这几项没有地区或新机限制，普通用户今天就能开启：

- **SynthID Detector 验水印（第63条）**：访问 `synthid.com` 上传图片、视频或音频，可检测文件是否带有谷歌或合作方AI工具嵌入的 SynthID 水印。
- **可疑短信先圈再点（第68条）**：安卓用户长按导航栏唤出 Circle to Search 圈选疑似诈骗短信，iOS 与安卓用户可截图后在 Google App 中用 Lens 识别，查看 AI 概览给出的风险提示后再决定是否点击链接。
- **看清广告生成背景（第64、66条）**：点击搜索、YouTube 或 Discover 广告右上角三点菜单，可查看广告主核验信息及“How this ad was made”说明（若使用生成式AI会标注披露）。谷歌称其前一年借助 Gemini 在展示前拦截了超过 **99%** 的违规广告。
- **通行密钥与恢复联系人（第65、70条）**：运行两分钟的 Google Security Checkup，移除闲置第三方应用授权并开启 Passkey；同时可在账户安全设置中添加最多 **10 位**信任的恢复联系人，手机丢失或被锁定时由对方协助确认身份，对方无法访问你的账号或个人数据。

对大多数不在美国、手边也没有 Pixel 新机或高阶订阅的读者来说，这份70条年终清单能落袋的是英文提示词模板、Chrome 桌面 `/` 快捷技能、Sheets 3,000格填表、Gemma 4 开源权重，以及 Passkey 与水印核查这几项工具。

## 附：70条用法全清单

按谷歌原文编号逐条列出。灰框里是谷歌给出的英文提示词，去掉外层引号后照录原句，手机上长按灰框可整段复制；没有灰框的条目，原文只给了操作步骤。方括号和下划线是留给你替换的位置。

**1. 简历要点改写**——在 Gemini 应用里贴入原始经历和目标岗位，把 `_____` 换成目标职位：

```
Act as a professional resume writer. Use my raw, unedited notes about my past work and turn it into four high-impact resume bullets for a _____ role. Start each bullet with a strong action verb. Keep the tone executive, clear, and ATS-friendly.
```

**2. Workspace 语音功能**——在 Gmail、Google Docs 和 Google Keep 里口述起草、抓取收件箱要点。

**3. Meet 实时语音翻译**——由 Gemini 4 Live Translate 驱动，会议中支持 63 种语言的任意互译，可按个人语言开启口译音轨和字幕。

**4. Sheets 批量填表**——`Fill with Gemini` 与 `=AI` 函数单次最多处理 3,000 个单元格，附单元格级网页来源引用。

**5. Docs 与 Drive 原生 Markdown**——直接预览、编辑、协作 `.md` 文件，保留实时批注与版本历史。

**6. Chrome 桌面版 Skills**——把 Gemini in Chrome 聊天历史里的常用提示词存成一键技能，输入 `/` 或点 `+` 复跑。

**7. Gmail 自然语言搜索**——在搜索栏直接提问得 AI 概览，长邮件线程可生成 AI 摘要，面向个人 Gmail 账号。

**8. Meet 会后收尾**——“Take notes for me”默认输出一页 Quick notes，会后一键起草跟进邮件、把待办同步到 Google Tasks。

**9. Google Vids 视频**——由 Omni 1.2 Flash 驱动，支持更长片段与 1080p 放大；到 2027 年 1 月 31 日，每月 AI 视频额度从 4 个提到 25 个。

**10. Gemini notebooks**——在 Gemini 应用侧栏新建 notebook，把历史对话、PDF 和学习笔记收进同一个项目空间。

**11. 迁移聊天历史**——在 Gemini import settings 复制内置偏好提示词到旧 AI 助手，再上传导出的 ZIP 包。

**12. Gemini Live 摄像头**——对着说明书或报错灯号提问，可共享屏幕，也能把眼前商品整理成 Doc 或 Sheet。

**13. Gemini Live 听简报**——问一句就听到当天邮件与日程摘要，也能语音搜索、归档、删除邮件：

```
What emails and events do I need to know about today?
Are there any urgent emails from the kids’ school today?
```

**14. Pixel 主屏生成小组件**——长按主屏选 Widgets 再选 Create，描述想要的月度支出追踪、旅行倒计时等小组件。

**15. Chrome 里 auto browse**——把订车位、改定期订单、规划假期这类多步网页任务交给它，敏感步骤会先要你确认。

**16. Gemini Agent 标签页**——左侧菜单的新 Agent 标签把快问、长期计划和后台跑腿放进同一个连续对话，重要操作可语音或一键批准。

**17. Rambler 去口癖**——回复短信或邮件时自动去掉“um”等填充词；限 Pixel 10、Pixel 11 与 motorola signature 27。

**18. Search Live**——在 Google 应用点搜索栏下的 Live 图标实时语音对话，开摄像头可把步骤和附近店铺列到屏幕上。

**19. AI Mode 持续追踪**——告诉它盯什么，比如难买的票、周末活动或降价，有变化时在 Google 应用推提醒。

**20. Gemini Canvas**——把课堂 PDF 转抽认卡、把表格变报价计算器，或在对话旁直接改文案语气。

**21. Gemini Notebook 录音**——手机端录音记讲座，笔记与来源放在一起，可随时引用和编辑。

**22. Gemini Notebook 做课件**——把上传的资料转成幻灯片或有旁白的视频概览，渲染前可改大纲和视觉风格。

**23. 交互式 3D 模型**——让 Gemini 把月相、分子结构或物理过程做成可旋转的交互模型。

**24. Search 出题自测**——生成带解析的互动练习，原文举的是 SAT 词汇：

```
create a quiz with the most commonly tested vocab words to help me prep for the SAT.
```

**25. Circle to Search 多物体提问**——在安卓屏上圈出多个物体，一次提问：

```
what are all these fish, and how do they coexist?
```

**26. Google 翻译练口语**——在翻译应用点 practice 设定水平和目标；发音练习限美国与印度安卓端，支持英语、西班牙语和印地语。

**27. Google Antigravity**——桌面端与 CLI 用新 Gemini 模型开发，远程代理在云端虚拟机独立跑任务，`/swarm` 协调多个并行代理。

**28. 草图变应用**——手绘草图拍照上传 Gemini 应用，选 Canvas 后发一句即可生成可交互网页应用：

```
Can you code this app?
```

**29. Google AI Studio**——把提示词变成可上线应用，内置 Firebase 接数据库和鉴权；可用 Kotlin 与 Jetpack Compose 做原生安卓应用并在浏览器模拟器预览。

**30. Project Genie**——用一段感官描述或一张照片生成可探索的世界，先用 Nano Banana 3 微调场景与角色：

```
an underwater scene with lots of coral
```

**31. Gemini Docs MCP + Agent Skills**——把编码代理连到实时 API 文档并注入当前 SDK 实践，4 月评测通过率 96.3%，每条正确答案 token 少 63%。

**32. Gemini API 文件切片**——传入 PDF、Office 文档、音频或视频后只请求需要的页码、标签页、片段和图层，按检查部分计费。

**33. Gemma 4 本地运行**——Apache 2.0 协议，E2B/E4B 跑在手机与树莓派，12B 需 16 GB 显存或统一内存，量化版 26B MoE 与 31B 面向消费级显卡。

**34. Personal Intelligence**——自愿接入 Wallet、Drive 和 Photos 后，Gemini 与搜索 AI 模式可给出与个人财务、报税资料相关的回答。

**35. Chrome 侧栏 Gemini**——点工具栏 Ask Gemini 图标，总结长页面步骤、比较商品或对照退货条款里的费用与期限。

**36. Gmail 查订阅**——在 Gmail 侧栏让 Gemini 找出自动扣费的服务：

```
Find all recurring subscription receipts in my Gmail from the last 6 months. List the service, the monthly cost and the next renewal date.
```

**37. Google Lens 逛二手**——拍下二手衣物，直接问年代或设计师：

```
What decade is this sweater from?
Can you tell me more about this designer?
```

**38. 预算内挑礼物**——给出对象描述、两三个爱好和金额上限：

```
Give me 5 creative gift ideas under $100 for an outdoorsy dad who has everything, and 5 thoughtful gift ideas under $100 for a mom who loves gardening and cozy weekends.
```

**39. Universal Cart**——把不同零售商看中的商品存进一个购物车，接收降价、补货和优惠码提醒，结账前用 Google Wallet 挑权益最好的卡。

**40. Price Insights**——点开商品看跨店比价和当前价位判断，可开启 Track price 或让 Google 在降价时通知你。

**41. Continued Conversation**——在 Google Home 应用打开后，Gemini for Home 接着上文回答，不必重复喊“Hey Google”：

```
Hey Google, what’s the news today?
Tell me more about the second story.
```

**42. AI Mode 换软装**——上传房间照片问家具、墙色和布局建议：

```
Based on my living room, what kind of couch would you recommend? The wall is 84 inches wide.
```

**43. Gemini 造型师**——上传本人照片和看中衣物的截图，先看整套搭配效果，再让它换颜色。

**44. Google Photos 数字衣橱**——自动把旧照片里的衣服编成衣橱，按品类筛选、拼搭配板，点“Try it on”虚拟试穿。

**45. 厨房救急**——问食材替代品或剩菜改造，方括号里填冰箱里的三样食材：

```
I have leftover [ingredient 1], [ingredient 2], and [ingredient 3] in the fridge. Give me 3 easy, crowd-pleasing recipes I can make with that combination in under 30 minutes.
```

**46. Google Health Coach**——结合目标、日常、器械和伤病给健身睡眠建议；需 Google Health Premium 订阅，配合 Pixel Watch、Fitbit 或第三方设备。

**47. YouTube 与 Ask Music**——按心情定制 YouTube 首页信息流，Ask YouTube 可生成每周播客摘要，Ask Music 推新歌。

**48. AI Mode Canvas 排行程**——在 AI Mode 的加号菜单选 Canvas，写出同行人、预算、节奏和宠物友好需求，得到含航班、酒店和每日站点的草稿。

**49. Intelligent Eyewear**——长按镜腿触控板说一句，就能听到 70 多种语言的实时翻译，也可语音设目的地听地图导航：

```
start live translation
```

**50. Google Flights 的 Flight Deals**——日期或目的地灵活时，描述想要的旅行：

```
week-long trip this winter to a city with great food, nonstop only.
```

**51. Ask Maps**——问实时问题，出发前还能看到天气与停车提示：

```
Is there a public tennis court with lights on that I can play at tonight?
```

**52. Ask Maps 搜收藏**——跨清单查实时余位：

```
Which spots saved in my lists have availability for five people in the next 30 minutes?
```

**53. 导航中问 Gemini**——开车、走路或骑车时直接问：

```
OK Google, what neighborhood am I in?
What are top-rated restaurants nearby?
```

**54. 预算内比行程**——给每日或总花费上限，让它并排比较两种玩法：

```
Create a 5-day camping and national park itinerary in the Southwest for around $350 a day — and give me variations for a solo wellness retreat and for budget backpacking.
```

**55. 追问机票价格**——在 AI Mode 描述行程后让它盯票价，价格变化会发邮件通知：

```
track these flight prices for me.
```

**56. Google Photos Video Remix**——在 Create 标签里给日常片段加电影感打光、换背景，或套水彩、速写本、油画效果。

**57. Google Photos video maker**——挑照片和片段、选模板，按配乐节拍自动卡点生成集锦。

**58. Ask Photos 修图**——用一句话描述想要的修改：

```
make it better
remove the reflections and open my eyes
```

**59. Google Photos 2026 Recap**——在应用顶部打开年度回顾，可换图、隐藏照片、选配乐后再分享。

**60. Nano Banana 生成个人图像**——接入 Personal Intelligence 后可引用偏好与相册：

```
Create a picture of my desert island essentials.
```

**61. Nano Banana 3 局部改图**——只改图中一件外套、招牌或商品，其余保持不变；可按十六进制色号改色，或生成透明底贴纸。

**62. Ask Family Link**——在 Family Link 应用里对话调整孩子设备设置：

```
Lock Alex’s phone for dinner.
Adjust downtime to 8 p.m.
Grant 30 minutes of bonus screen time.
```

**63. SynthID Detector**——上传图片、视频或音频，检测是否带有 Google 或合作方 AI 工具嵌入的 SynthID 水印。

**64. 自定义广告**——点开 Search、YouTube、Discover 广告的三点菜单查看广告主核验信息与“How this ad was made”，用 My Ad Center 管理广告偏好。

**65. 账号安全检查**——跑一遍两分钟的 Google Security Checkup，移除闲置第三方应用授权，并开启 passkeys。

**66. 识别广告骗局**——警惕好得不像真的的报价、核对网址，用三点菜单举报可疑广告；谷歌称去年 Gemini 帮助拦截了 99% 以上的违规广告。

**67. Pixel 11 来电筛查**——陌生号码来电时点筛查，让 Gemini 自然对话问清来意，屏幕同步显示实时转录。

**68. 短信防诈骗**——安卓长按导航栏用 Circle to Search 圈出可疑短信，或用 Google 应用里的 Lens 识别截图，看 AI 概览再决定是否点链接。

**69. Android 17 家长控制**——内置在系统设置里，用 PIN 码保护，可设每日屏幕时间、夜间停用时段、按分级过滤 Play 下载、限制特定应用。

**70. 恢复联系人**——最多添加 10 位亲友，手机丢失或被锁定时帮你确认身份，但他们无法访问账号和个人数据。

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
