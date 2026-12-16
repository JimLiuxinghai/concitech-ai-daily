---
title: AINORO 开放湿实验室 API：AI 智能体下单实验，机器人执行，完整运行记录回流模型
description: >-
  AINORO 推出面向 AI 团队的湿实验室服务：模型经 API 或 MCP 提交实验请求，软件规划并校验孔板方案，NoroBot G1
  机器人执行台面操作，运行记录（含失败实验）返回模型迭代。
slug: ainoro-ai-wet-lab
publishedAtCST: '2026-12-16T08:02:42+08:00'
language: zh
author: JimLiu
categories:
  - products
cover: /article-covers/ainoro-ai-wet-lab.webp
draft: false
---


12 月 16 日，AINORO 在 X 发布公司介绍与 95 秒发布短片，官网同步上线 Wet Lab Service 与 Autonomous Lab 两条产品线。AINORO 把湿实验室做成 API：AI 智能体提交实验请求，软件逐孔规划并检查方案，机器人执行，完整运行记录回流模型。[帖文](https://x.com/ainoro_labs/status/2132884223724044458) · [官网](https://ainoro-labs.com/)

AINORO 的帖文写道，AI 模型能提出新催化剂、设计蛋白质、建议新材料，许多领域里生成想法比验证想法容易，验证工作大量依赖人工台面操作。官网写明一次 API 调用即可启动湿实验，软件预先标出加样体积与重复加样错误，NoroBot G1 双手机器人完成台面操作，失败运行同样保留在记录中（[Wet Lab Service](https://ainoro-labs.com/wet-lab-service/)）。

![AINORO 实验室：移液器吸头悬在一排样品管上方](/article-images/ainoro-ai-wet-lab/lab-band.webp)

## 一次 API 调用，四步跑完一轮湿实验

官网把流程拆成四步。第一步，模型调用 API，用一条请求描述想做的实验。第二步，AINORO 的软件规划实验，把方案落到每个孔，并在执行前检查错误。第三步，实验室里的机器人逐孔分液，记录每一步操作。第四步，模型拿回这轮实验的完整执行记录。

帖文补充，AI 团队通过 API 或 MCP 让智能体提出实验请求，机器人执行，结果交给智能体决定下一步尝试。官网把这条路径写成「一条 API 调用启动一轮湿实验」，并说明接口兼容主流大语言模型。

![AINORO 实验室机器人：移液器悬在试管架上方，身后是机械臂与仪器](/article-images/ainoro-ai-wet-lab/robot-bench.webp)

## 软件在执行前查出孔板方案错误

官网展示了实验室自用软件的检查过程。方案 v1 被软件标出两处错误：每个孔多加了 2.5 µL，正向引物被加入了两次。软件给出更正后的方案 v2，每孔体积改为 50 µL，并通过检查。「描述实验，再审核生成的方案」是官网对这套软件的说明；同一套软件既运行 AINORO 自己的实验室，也随 Autonomous Lab 部署到客户实验室。

软件在规划阶段检查的是「设置错误或体积错误」，这一步放在机器人动手之前。官网原文写的是：「Plans each run and flags setup or volume errors beforehand.」

![AINORO 软件界面：方案 v1 标出每孔多加 2.5 µL、正向引物重复加入，方案 v2 通过检查](/article-images/ainoro-ai-wet-lab/software-plan.webp)

## NoroBot G1：轮式双臂，接手台面工作

NoroBot G1 是 AINORO 的轮式双臂实验室机器人。官网给三项设计理由：双臂对应台面工作要两只手，一只扶稳、一只操作；轮式底座让它移动到实验室现有仪器旁；升降柱让它在按人体尺寸搭建的标准实验台上工作。

Wet Lab Service 列出四类生物学湿实验：蛋白质表达与纯化（表达并纯化用户设计的蛋白变体）、结合实验（蛋白质—蛋白质相互作用数据）、生化与活性测定（对照测活）、基于细胞的功能验证（从细胞培养开始）。官网说明实验按项目需求与标准流程执行。

![机器人夹爪把 96 孔板推入酶标仪](/article-images/ainoro-ai-wet-lab/plate-reader.webp)

## 失败运行与「暗数据」留在记录里

帖文把重点放在论文之外的数据。AINORO 写道，实验室里的大量过程没有进入论文：阴性结果、不成功的运行、意外观察和详细实验日志留在实验记录本与内部数据库里；按已发表研究训练的模型因此存在缺口，有时所需数据尚不存在。

AINORO 对每一轮运行留存记录，包括没有按计划完成的运行。AI 智能体可以查看团队已经尝试过的内容，在需要更多证据时提出新实验。帖文的说法是，这会给团队留下一个持续增长的数据集，记录什么有效、什么无效、在什么条件下得到；AINORO 把这类记录称为「暗数据」，认为它能帮助构建更好的科学 AI。官网 Wet Lab Service 页面也写明「失败的运行同样留在记录中」，并把机制概括为：模型从已有数据学习，AINORO 运行补足缺失数据的实验，进入下一轮。

官网列出现有数据范围：实验室已有的实验数据，包括结合数据与化学反应数据，以数据包形式提供；用户也可以定制方案，按需生成实验数据。

![NoroBot G1 的双臂、轮式底座与升降柱](/article-images/ainoro-ai-wet-lab/autonomous-lab.webp)

## 两条产品线：AI 团队与生物医药

AINORO 的产品分成两条线。Wet Lab Service 面向 AI 团队，按实验交付，每个实验返回一份经过校验的方案和一份完整运行记录；客户无需自建实验室，实验室台面与设备由 AINORO 提供。流程分三步：客户提交想做的实验与需要的数据，双方一起确定方案，客户审核并批准后由 AINORO 执行，完成后交付结果与完整运行记录。

Autonomous Lab 面向生物医药研发团队，把 AINORO 的软件与 NoroBot G1 部署到客户自有实验室。官网说明机器人本体与软件也可以分开采购。

公司信息方面，X 账号 @ainoro_labs 的资料栏标注所在地 Palo Alto，2026 年 3 月加入 X，简介为「The real-world experimental layer for AI」。招聘页面把团队描述为机器人工程师、AI 研究员与台面科学家，同时招聘机器人、科学 AI 数据工程、湿实验室 CRO 等岗位。

X 账号还记录了此前的进展：5 月 7 日，AINORO 宣布与 LabOS（@AI4S_Catalyst）合作，探索 AI 推理、构建实验方案并通过 AINORO 机器人执行实验的流程；5 月 6 日的帖文写道，20 年前的实验室自动化是装上孔板、按下启动、离开，AINORO 要把这种简洁带到整个湿实验室，其灵巧机器人使用现有仪器并适应现有实验室环境。

## 发布短片

AINORO 在帖文附上一条 95 秒发布短片，画面包括 AINORO 实验室、软件界面与 NoroBot G1 的台面操作。视频下载链接由 X 影像仓（xvd.concitech.org）解析，清晰度 1080p 与 720p，文件为 H.264 + AAC 编码。公众号版本在正文嵌入这条短片；网站版本提供片头截图与帖文链接。

![AINORO 发布短片片头截帧](/article-images/ainoro-ai-wet-lab/poster-frame.webp)

## 尚未披露的信息

官网与帖文列出了产品形态与实验类别，没有公布 API 文档、单次实验价格、实验室通量与交付周期。帖文写明 AINORO 与一批早期合作方合作，邀请构建科学 AI 的团队通过 ainoro-labs.com 联系。

## 参考资料

- [AINORO 发布帖文（X）](https://x.com/ainoro_labs/status/2132884223724044458)
- [AINORO 官网](https://ainoro-labs.com/)
- [Wet Lab Service 页面](https://ainoro-labs.com/wet-lab-service/)
- [Autonomous Lab 页面](https://ainoro-labs.com/autonomous-lab/)
- [AINORO 招聘页面](https://ainoro-labs.com/careers/)
- [AINORO X 账号](https://x.com/ainoro_labs)
