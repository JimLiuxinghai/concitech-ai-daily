---
title: 谷歌发布 Nano Banana 3！一张图拆成 3 到 6 层，8K 输出约 0.34 美元
description: >-
  Nano Banana 3 支持局部改图、图层拆分、透明 PNG 和可编辑 SVG。Gemini App 的免费额度与付费 API 的 8K
  输出各有适用范围。
slug: google-nano-banana-3-layer-editing
publishedAtCST: '2026-12-09T05:08:45+08:00'
language: zh
author: JimLiu
categories:
  - models
  - products
cover: /article-covers/google-nano-banana-3-layer-editing.webp
draft: false
---


一张饮料海报有瓶子、标题和背景。设计师需要更换瓶身颜色，交付要求包括保留标题和版式。这个需求考验的是修改范围的控制。谷歌 12 月 8 日发布的 Nano Banana 3 把单个物体、文字和背景变成编辑对象。Gemini App 提供选择和擦除工具，Gemini API 提供图层拆分与遮罩编辑。[谷歌发布公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)

## 一张平面图，三种改法

**局部修改。** Gemini App 的「选择」工具识别画面中的物体和人物。目标可以来自选区或文字描述。换瓶身颜色、擦除道具和移动产品是谷歌展示的用途。API 的硬遮罩用白色像素标出修改范围，黑色像素代表保留区域。[Gemini App 编辑帮助](https://support.google.com/gemini/answer/14286560?hl=en-12) · [API 硬遮罩文档](https://aistudio.google.com/docs/image-generation#hard-mask-editing)

**拆成图层。** Gemini API 的单次分层请求返回 3 到 6 层全画布 PNG。第 0 层是移除前景后的背景，模型生成遮挡区域的补画。其他层是透明前景，物体保留原画布的位置和尺度。设计师可以调换前景位置或替换背景。补画属于模型生成的内容，产品轮廓和遮挡边缘需要检查。[Gemini API 分层文档](https://aistudio.google.com/docs/image-generation#layer-decomposition)

**导出设计素材。** 原生 Alpha 通道支持透明 PNG，适合图标、贴纸和商品前景。Gemini API 和 Google Flow 支持分层 SVG。API 的 SVG 包含可编辑文字与分组，返回结果包含一张平面的 PNG 预览。分层 PNG 适合合成，SVG 的可编辑文字适合换文案和调整排版。[API 的透明背景与 SVG](https://aistudio.google.com/docs/image-generation#svg-layering) · [Google Flow 公告](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/)

![Nano Banana 3 分层示意图。平面海报拆分成补画后的背景和透明前景](/article-images/google-nano-banana-3-layer-editing/01-layer-editing.webp)

## Gemini App 免费入口，API 收费入口

Gemini App 向年满 18 岁的用户推出新版图像体验，免费用户有使用额度。常规单次生成上限是 4 张。Google AI Pro 和 Ultra 的单次上限是 10 张。新版图片页有模板和风格库，自定义风格支持保存参考图、颜色和字体，`@风格名` 是提示词中的调用入口。[Gemini App 发布公告](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)

Gemini 官方帮助页列出了各套餐的分辨率。免费版预览和下载是 1K。AI Plus 的预览是 1K，下载是 2K。AI Pro 和 Ultra 的预览和下载是 2K。Gemini API 的 8K 输出属于另一套产品能力。[Gemini 官方分辨率表](https://support.google.com/gemini/answer/14286560?hl=en-12)

## 8K 单张 0.3402 美元，1K 至 4K 价格与上一代相同

开发者的模型 ID 是 `gemini-nano-banana-3`。Gemini API 定价页的 Nano Banana 3 栏目没有免费档。标准 API 的方形图片输出价是 1K 每张 0.0336 美元、2K 每张 0.0504 美元、4K 每张 0.113 美元和 8K 每张 0.3402 美元。1K 至 4K 的对应价格与 Nano Banana 2.1 相同。8K 批量模式的单张输出价是 0.1701 美元。表中金额限于图像输出费用，输入和其他收费项另计。[Google AI Studio 官方定价](https://aistudio.google.com/docs/pricing#gemini-nano-banana-3)

![Nano Banana 3 标准 API 的方图输出价格。1K 为 0.0336 美元，2K 为 0.0504 美元，4K 为 0.113 美元，8K 为 0.3402 美元](/article-images/google-nano-banana-3-layer-editing/02-api-price.webp)

谷歌公告把 1K 和 2K 列为原生分辨率，4K 与 8K 属于放大输出。直接放大接口的 8K 档要求输入达到规定的尺寸档位，文档以 2048×2048 的方图作为合格示例。低分辨率原图的放大结果需要检查文字、商品标签与细线条。[模型发布公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [API 放大要求](https://aistudio.google.com/docs/image-generation#direct-upsampling)

## 谷歌模型卡里的分数

Google DeepMind 的内部评测给出 0.930 的透明背景分数，Nano Banana 2.1 的分数是 0.429，GPT-Image-2.5 Sunburst 的分数是 0.922。图层拆分项目的 Nano Banana 3 得分是 1109，Sunburst 得分是 997。模型卡的评估方法包括人工偏好评估与自动评分。透明背景分数的适用范围是这套内部评测。

Sunburst 的颜色控制和字体控制分数高于 Nano Banana 3。画风转换一项，Nano Banana 2.1 的分数高于新版。模型卡的比较对象是所列版本，结论的适用范围是所列项目。[Google DeepMind 模型卡](https://deepmind.google/models/model-cards/nano-banana-3/)

这代模型适合检验一项具体的生产成本。选一张常改的商品海报，测试换色、换字或更换背景。记录非目标区域的变化、返工次数和素材交付格式。团队可以用这份记录判断，分层和局部编辑节省了多少重做工序。

## 参考资料

- [原推文](https://x.com/dotey/status/2130369392919900410)
- [谷歌模型发布公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [Gemini App 官方帮助](https://support.google.com/gemini/answer/14286560?hl=en-12)
- [Gemini API 图像文档](https://aistudio.google.com/docs/image-generation#gemini-3-capabilities)
- [Google DeepMind 模型卡](https://deepmind.google/models/model-cards/nano-banana-3/)
