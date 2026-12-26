---
title: HappyShrimp 2.0 音乐 API 按首收费：10 秒提示音和 10 分钟配乐都 0.2 元，翻唱 0.4 元
description: >-
  阿里快乐虾米 HappyShrimp 2.0 开放 API：只有异步接口，先建任务拿 task_id 再轮询；参考音频只收公网 URL 或完整
  base64，1 到 3 条；下载链接 24 小时失效，默认结尾带一段能听见的 AI 水印。
slug: happyshrimp-2-music-api-cost
publishedAtCST: '2026-12-26T08:32:57+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - products
cover: /article-covers/happyshrimp-2-music-api-cost.webp
draft: false
---


假设要给一部短剧配一条 10 秒的转场提示音，或者做一首 10 分钟的完整配乐。在快乐虾米 2.0 的价目表上，这是同一行：0.2 元一首，跟时长无关。

12 月 25 日，阿里把 HappyShrimp（快乐虾米）2.0 放上国内 PC 网页端和安卓 App，并开放了 API 调用。官方文档的价目表只分两档：不传参考音频 0.2 元一首，传了翻到 0.4 元一首，与时长和传几条都无关。

## 先拿到 task_id，几分钟后再回来取

这个接口没有同步模式。POST 时请求头必须带 `X-DashScope-Async: enable`，少了接口直接返回 current user api does not support synchronous calls。提交成功的响应里只有 task_status 和 task_id，音频得另查一次。

```bash
export DASHSCOPE_API_KEY=...   # 华北 2（北京）的 API Key
export TASK_ID=...             # 上一步返回的 output.task_id

curl --request POST \
  'https://cn-beijing.maas.qianwenaiapi.com/api/v1/services/aigc/music-generation/music-synthesis' \
  -H 'X-DashScope-Async: enable' \
  -H "Authorization: Bearer $DASHSCOPE_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"happyshrimp-2.0","input":{"prompt":"写一段 15 秒纯音乐，128 BPM，无歌词无人声。00:00 合成器脉冲铺底，00:07 鼓组和低音同时进入，00:15 干脆收尾。"}}'

curl -X GET "https://cn-beijing.maas.qianwenaiapi.com/api/v1/tasks/$TASK_ID" \
  -H "Authorization: Bearer $DASHSCOPE_API_KEY"
```

生成通常要几分钟，等待期间别重复提交。官方示例里那首 152 秒的歌，提交在 10:01:35、结束在 10:06:33，中间隔了 4 分 58 秒。

查询返回 HTTP 200 只说明查到了，得看 output.task_status：PENDING 排队、RUNNING 处理中、SUCCEEDED 成功、FAILED 失败、CANCELED 已取消，UNKNOWN 表示任务不存在或已查不到。

![三格流程：POST 建任务只拿到 task_id，GET 轮询到 SUCCEEDED，24 小时内下载 MP3 与 WAV](/article-images/happyshrimp-2-music-api-cost/fig-1.webp)

*看中间那一步：提交成功不等于有音频，第二次请求才拿到结果；右边那条 24 小时倒计时从成功那刻开始算。图源：本文制图，依据千问 AI 平台 HappyShrimp 调用指南与任务查询 API 参考*

## 0.2 元和 0.4 元，中间只隔一个参考音频

千问 AI 平台模型页写得很细：华北 2（北京），无参考音频 0.2 元一首，有参考音频 0.4 元一首；计费方式是按输出首数计费，与音乐时长无关。输入不计费，同一首的 MP3 和 WAV 只算一首，价格只列调用原价，不含限时优惠。

所以贵的不是时间，是有没有那份素材。只用文字生成，0.2 元；传一条音色样本翻唱、传三条做组合参考、或者只把一句歌词里的一个词改掉，都是 0.4 元，跟传一条还是三条无关。查询结果里 usage.song_count 固定为 1，ref_audio_count 落在 0～3 之间也只按一档算。

换算下来，同样 0.2 元，一首 10 分钟的歌换到的时长是一段 10 秒提示音的 60 倍。反过来说，批量做短视频配乐不会因为曲子短而省钱，钱是按首数走的。

## 参考音频过不了这四关就会失败

参考音频只收公网可访问的 HTTP(S) URL 或完整的 Base64 数据 URI，不支持 M4A、本地路径、裸 Base64 字符串或二进制数据。格式只认 MP3 和 WAV，每次 1～3 条，每条 10 秒至 10 分钟、320 KB～25 MB、采样率 16～48 kHz。

数组顺序就是提示词里的「音频1」「音频2」「音频3」，调换素材顺序要同步改提示词。每条还能带 start_ms 和 end_ms 截一段，两个参数必须同时传，写 10000 和 30000 就只参考第 10 秒到第 30 秒。

这些口径都来自文档原文，未实测上传失败的具体表现。文档还写明 prompt 和 lyrics 各 5000 个字符，超出的部分会被截断，title 最多 50 个字符，素材标签最多 3 个、每个不超过 10 个字符；涉及他人的声音、歌曲或歌词必须先取得授权。

改一个词是另一套写法：把原曲放进 ref_audios，提示词按「修改位置 + 修改内容 + 保留内容」写。官方示例改的是第一遍副歌里「照亮你熟悉的脸庞」的「你」改成「我」，后面还补一句其他字、旋律、声线和伴奏都照旧。同一句出现多次时，用段落序号或时间点定位，比如「只修改第一遍副歌」。

官方给的两条经验很实在：局部修改可能连带动到别的段落，所以要从原版重新生成、一次只改一处，试听时把修改处前后两句连着听；换歌词时，新词的字数、断句和重音尽量贴回原句。

![六格规格卡：参考音频 1～3 条、每条 10 秒至 10 分钟、320 KB 至 25 MB、采样率 16 至 48 kHz，另列仅华北 2 与 200 RPM 并发 5](/article-images/happyshrimp-2-music-api-cost/fig-2.webp)

*从上往下看：前四格是发请求前要核对的素材规格，后两格是地域与限流；拿错地域的 API Key 会被直接拒。图源：本文制图，依据千问 AI 平台模型页、调用指南与限流页*

## 拿到的两个文件，和默认藏在结尾的水印

任务成功后一次给两条链接：output.audio_url 是 MP3，默认 192 kbps；output.raw_audio_url 是 16-bit PCM 的 WAV；两个都是 44.1 kHz 双声道，有效期都只有 24 小时。

要把它当生产管线用，这一步得把文件落到自己的存储，链接不能直接丢给用户，也别写进数据库。

人声歌曲还会返回 output.title、output.lyrics 和逐句时间戳 output.timed_lyrics，每句带 start_ms、end_ms、confidence 和 estimated；纯音乐不返回歌词和逐句时间戳。

estimated 为 true 说明这句没直接匹配上、时间是按相邻结果推算的，做逐句字幕前先看这个布尔值。

另一个容易漏的是水印：默认会在歌曲结尾加一段能听见的「当前内容由AI生成」，把 parameters.enable_aigc_watermark 设为 false 才关得掉。

## 地域、限流，和宣传里没有评测的那部分

happyshrimp-2.0 只支持华北 2（北京），要用北京的接入地址和北京的 API Key，拿错地域会返回 InvalidApiKey。

限流页给的是静态额度：每分钟最多 200 次、最多同时 5 个任务，并写明不支持动态限流。同一账号下所有业务空间和 Key 的调用量合并计算，速率还按秒生效（RPS = RPM / 60），一分钟没超、一秒里挤进去也会被挡。

它也不支持 Function Calling，控制台的「模型体验」不支持，等于不能在页面上先试听，只能自己发请求。发布稿里最抢眼的是「人声精准模仿」，说能还原唱法、咬字习惯甚至地域口音，而这四项能力只有官方描述，未核到评测或第三方实测。

提示词指南自己倒写了两处偏差：实际时长和转场时间可能与提示词略有偏差，旋律的具体起伏也可能与描述有偏差。所以 10 分钟长曲更适合当粗剪，交付前拿 usage.output_audio_duration 核对实际秒数，这个字段只做统计，不影响价格。上线范围也只有 PC 网页端和安卓 App，iOS 没提。

按官方示例那 4 分 58 秒的节奏粗算一笔账：要出 60 条 30 秒的短剧配乐，费用是 60 × 0.2 = 12 元，并发 5 意味着大约跑 12 批、接近一小时。这笔账里最反直觉的一点还在前面——曲子再短，也按一首收。

## 参考资料

- [千问 AI 平台：HappyShrimp 音乐生成调用指南](https://platform.qianwenai.com/docs/developer-guides/speech/happyshrimp-guide)
- [千问 AI 平台：创建 HappyShrimp 任务 API 参考](https://platform.qianwenai.com/docs/api-reference/music-generation/happyshrimp/create-task)
- [千问 AI 平台：查询 HappyShrimp 任务 API 参考](https://platform.qianwenai.com/docs/api-reference/music-generation/happyshrimp/query-result)
- [千问 AI 平台：happyshrimp-2.0 模型页（能力与价格）](https://platform.qianwenai.com/docs/models/happyshrimp-2-0)
- [千问 AI 平台：HappyShrimp 音乐生成提示词指南](https://platform.qianwenai.com/docs/developer-guides/accuracy-tuning/happyshrimp-prompt-guide)
- [千问 AI 平台：限流（含音乐生成静态限流明细）](https://platform.qianwenai.com/docs/developer-guides/administration/rate-limits)
- [HappyShrimp 官网](https://www.happyshrimp.cn)
- [IT之家：阿里快乐虾米 HappyShrimp 2.0 模型发布（2026-12-25）](https://tech.ifeng.com/c/8z97IV5ZgJg)
