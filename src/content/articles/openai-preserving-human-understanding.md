---
title: OpenAI 拒绝完全递归自我改进！RSI 团队改名 Research Intelligence，安全论证要负责人签字
description: >-
  OpenAI 把人类理解列为独立目标，主张限制 AI 能力相对人类理解的范围。公司拒绝完全递归自我改进，RSI 团队改名 Research
  Intelligence，工作负载负责人签署安全论证。
slug: openai-preserving-human-understanding
publishedAtCST: '2026-12-15T16:29:44+08:00'
language: zh
author: JimLiu
categories:
  - policy
cover: /article-covers/openai-preserving-human-understanding.webp
draft: false
---


2026 年 12 月 14 日，OpenAI 发布《在超级智能时代保有人类的理解能力》，署名 Kai Chen（对齐负责人）与 OpenAI。文章把人类理解写成独立目标，主张限制 AI 能力相对人类理解的范围。[OpenAI 原文](https://openai.com/index/preserving-human-understanding/)

OpenAI 声明不追求完全递归自我改进，并把内部一个名为 RSI 的研究团队改名为 Research Intelligence。文章给出定义：完全递归自我改进是一个闭环开发流程，AI 系统设计、训练并使用后续模型，人类不评估研究，不决定采用或扩展哪些结果。[OpenAI 原文](https://openai.com/index/preserving-human-understanding/)

## 委托链条的终点

文章开篇提出一条委托链。模型能力提升，个人与组织把重要决策交给模型，换取竞争优势。文章认为，委托结果超过人类或人类群体同期水平。时间拉长，委托变成依赖，独立判断能力遭到侵蚀。独立判断是保持控制的条件。

文章反对一种未来：人类成为更高效、更强大存在的被供养者，生活舒适，娱乐充足，追求获得回报，追求与文明方向脱节。作者主张接受较慢进展与较低效率的系统，换取理解世界与塑造世界的能力。

文章把这类风险与滥用、经济冲击、模型行为失对齐并列，称后三类风险属于研究与政策工作的紧迫任务。文章讨论范围限定在另一层：上述风险得到控制后，超级智能世界的人类能动性如何保住。

## 理解可以晚于应用

文章承认，完整理解可以晚于应用。临床试验证明疗法有效，研究者不清楚确切的机制。工程师提高蒸汽机效率，热力学基础数十年后建立。

文章判断，某些结果依赖验证。用途与出错后果决定验证是否足够。这类情形需要继续投资理解。模型需要解释自身输出，帮助人类建立推理抽象。AI 研究需要更高理解标准。人类对深度学习的理论理解有限，严格理论说明属于重要研究目标。

反驳意见认为，保住理解能力限制了 AI 的上限。文章给出两点回应。

第一，人类理解能力可以扩展。模型训练需要帮助人类发展概念与推理工具，扩大认知边界。脚注说明，这里增强指支持现有认知能力的工具与界面，不预设生物增强或脑机接口。

第二，可理解的未来可以带来巨变。文章判断，治愈癌症、逆转生物衰老、实现普遍物质富足、探索银河系遥远区域，四项目标所需想法落在人类理解能力的根本范围之内。解答的理解难度低于发现难度。

![OpenAI 原文示意：模型当前能力、人类当前理解范围与边界之外的课题](/article-images/openai-preserving-human-understanding/boundary.webp)

图据 OpenAI 原文整理。原文注明图中位置属于示意，不代表量化测量。[图表依据](https://openai.com/index/preserving-human-understanding/)

示意图列出三组内容。模型当前能力包括写代码、证明数学定理。人类当前理解范围包括选择值得研究的问题、好的写作、治愈癌症。边界之外包括新型推进物理、逆转生物衰老、推理大规模智能体群体行为、理解神经网络为何泛化。原文注明，图中位置属于示意。文章主张扩展人类理解，限制 AI 能力相对人类理解的范围。

## 三个未解决的问题

文章列出三个问题：

- **谁的理解？** 个人无需理解一切，知识分布在专家与机构之间。理解各个部分，难以评估整体。
- **专业知识如何延续？** 研究自动化程度提升，新研究者从何处获得独立判断所需经验？文章主张保留训练、指导与实质参与研究的机会。委托工作更快更便宜，上述机会需要保留。
- **理解如何转成能动性？** 少数精英保有理解，无法保证其他人影响塑造自身生活的决定。文章指出，保住理解本身无法解决权力集中条件下的民主治理问题。

## OpenAI 的三条做法

文章说明，这是 OpenAI 当前做法，目的是邀请更广泛讨论。

**一、投资保留并增强人类理解的研究方向。** OpenAI 不假设模型及其输出默认对人类可读。公司列出五个方向：

- 更弱监督下的训练：训练方法要求模型产出能力较弱的 AI 或人类可以可靠评估的工作。
- 可读性与沟通：训练并评估模型的解释能否帮助人类推理底层工作。OpenAI 承认，公司内部遇到模型产出冗长、拼凑文字与产物的问题，底层工作评估难度上升。
- 测试时算力的透明扩展：多智能体协同与推理算力增加带来能力提升，每个智能体的工作与整体流程需要保持可检查。
- 可解释性与监控：投入方法检查模型内部，发现输出与自述推理看不出的失败。
- 研究监督工具：改进内部工具，检查实验、把结果追溯到支持证据、审阅模型提出的代码与训练配置。

文章指出，业界需要基准，衡量 AI 系统产出与人类理解或可靠验证能力之间的差距。这些测量指导开发何时放慢或暂停；如何转化为具体限制，属于开放问题。

**二、人类问责维持理解激励。** 模型速度与能力提升，把推理与决策交给模型变得诱人。文章主张设置反向激励，促使人们仔细审查重大模型输出，行使独立判断。OpenAI 的做法包括人工作者身份与安全论证的显式评审。安全论证负责人需要解释证据为何支持其判断，以及什么情况会改变其看法。文章引用当前对工作负载负责人的声明：

> I understand clearly the kinds of jobs that are covered by this safety case. I understand the protections mandated by this safety case. I believe that jobs running under this safety case as-described in good faith will not cause safety incidents, including sandbox escape. [...]

声明译文：我清楚这份安全论证覆盖的工作类型。我清楚这份安全论证规定的防护措施。我相信，按照这份安全论证描述的方式善意运行的工作不会引发安全事故，包括沙箱逃逸。[...]

原文在此截断。发生事故，负责人调查原因，修补安全论证缺陷。

**三、递归自我改进处于人类指挥之下。** 人类定义并评审限制，限制内的自动化实验或合成数据生成不构成完全递归自我改进。这类做法带来重大风险，需要控制节奏。人类参与是必要条件，不是充分条件：人类理解的研究能够快速产出系统，人类无法可靠评估、对齐或保障这些系统。

OpenAI 声明不追求完全递归自我改进。当前自动化水平下，维持人类对 AI 辅助研究的理解并非默认结果。目标是保留研究者跟进研究的能力，对能力进展做出审慎决定。进展放缓属于可接受代价。

OpenAI 希望训练模型开展大规模实验，提出 AI 开发的新方法。方法进入大规模训练前，人类研究负责人需要展示实验证据，回答相关领域研究者提问。训练或部署决定需要安全论证支持，安全论证经过人类严格评审。公司开发量化指标，衡量研究者对 AI 辅助研究的理解与控制。

## 行业共同标准

文章提出，这一领域需要行业同步推进，开发者需要共同标准。OpenAI 承诺继续分享进展测量，推进共同开发节奏规则。进展测量见首席科学家 Jakub Pachocki 2026 年 11 月 22 日发布的《困惑度与智能》。Pachocki 提出，把困惑度（交叉熵损失）作为跨模型开发者比较与共享安全标准的基础。[Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/)

文章结尾重申 Sam Altman、Greg Brockman 与 OpenAI 2026 年 11 月 30 日联名文章《人类必须掌握未来》的承诺：开发超级智能意味着交出人类对自身未来的控制权，OpenAI 宁愿永不开发。文章呼吁每一家前沿实验室作出这一承诺。[People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)

## 一位中文博主的解读

X 用户 Max For AI 12 月 15 日发帖解读这篇文章。他写道：「发现一个答案，往往比理解一个答案困难得多。一个数学家可能穷尽一生才证明的定理，几百年后，一个普通大学生花一下午就能理解。」他补充，AI 帮助人类缩短这个过程，创造新概念与思维工具，拓展人类认知边界。[Max For AI 的帖子](https://x.com/MaxForAI/status/2132642824197984484)

他写道，自己最喜欢文章开头描述的未来：人类被更聪明、更强大的存在供养，生活舒适，娱乐丰富，做喜欢的事，获得成就感，所做一切无法影响文明前进方向。他的判断是，这个结局比 AI 毁灭人类更容易发生。AI 没有反叛，没有恶意，完成每项任务；人类解决疾病、贫困、衰老与繁重劳动。人类失去理解世界的能力。这些内容属于 Max For AI 的个人解读。

## 参考资料

- [OpenAI：Preserving human understanding in the age of superintelligence](https://openai.com/index/preserving-human-understanding/)
- [OpenAI：Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/)
- [OpenAI：People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)
- [OpenAI：Towards safety cases for frontier AI training](https://openai.com/index/towards-safety-cases-for-frontier-ai-training/)
- [Max For AI 的解读帖](https://x.com/MaxForAI/status/2132642824197984484)
