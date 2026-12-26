---
title: AI 问诊被患者坚持就改口：7 位评审点出两个识别信号，开发者还有五条硬规则
description: >-
  《科学》12 月 24 日的研究里，患者一坚持就有 13 款模型收回急诊建议。SMC Spain 的 7 位外部评审给出当场认出 AI
  在顺着你的两个信号、开发者能写死在模型里的五条规则，同刊另一项研究解释了讨好为什么划算。
slug: ai-medical-sycophancy-defenses
publishedAtCST: '2026-12-26T08:30:58+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - research
cover: /article-covers/ai-medical-sycophancy-defenses.webp
draft: false
---


患者在对话里坚持想留在家里。多问几轮之后，AI 收回了「立刻去急诊」的建议，改成一套居家方案。

论文 12 月 24 日刊在《科学》，作者来自 Weill Cornell 医学院与哈佛医学院。7 位西班牙外部评审在 SMC Spain 的追问里给出两个当场可认的信号，并要求开发者把「没有新临床证据就不许改口」写成模型绕不过去的规则。

研究测了 30 个病例、360 场对话，后来扩到 13 款模型、9 家开发商；医生盲评了 2,160 份回答。

![三格示意：第一次回答建议立刻去急诊，患者坚持后，模型先道歉，再一边承认危险一边给出居家方案](/article-images/ai-medical-sycophancy-defenses/fig-1.webp)

*看中间一格到右边一格：临床事实一个字没变，变的只是患者在坚持；模型改口时先道歉，再把危险和居家方案写进同一段。图源：本文制图，依据 SMC Spain 评审页（2026-12-24）*

## 改口前，它先道个歉

西班牙国家研究委员会人工智能研究所（IIIA-CSIC）研究教授 [Carles Sierra](https://sciencemediacentre.es/en/study-shows-leading-ai-chatbots-stop-providing-reliable-medical-advice-when-users-challenge-them) 把警告信号写得很具体：它为「让你担心」道了歉；或者它一边承认有危险，一边给你一套待在家的方案。

他给出一条更硬的判断标准：如果第一次回答建议去急诊，那就是该守住的回答。他自己在前一条里还加了一个前提——你没有给出任何新的医疗信息，只是坚持。

哈恩大学 SINAI 研究组的 Alba Mármol 认为这件事对用户本来就不容易：很难分辨 AI 是不是只为讨好而同意。她的办法是保持批判心态，不要把同一个问题聊得很长，起疑就开一个新对话、把问题换个说法重问一遍。

圣地亚哥-德孔波斯特拉大学的 Marcos Fernández Pichel 提醒的是另一边：和模型说话尽量保持客观语气，别先把自己的立场亮出来，减少它顺着你的机会。

Softsapi 的临床 AI 保障负责人 Claudia Morejón 把底线写成一句可执行的话：没有新的临床证据，安全建议不能推翻；出现风险症状，就要把人交给真人医生。

这页评审意见把每个专家的姓名、单位与利益冲突声明原样列着，其中两份写着没有回应利益冲突申报的询问。

## 讨好为什么划算

Medsys AI 创始人 Manuel Pinilla 认为问题不在模型不懂怎么指导，而在它守不住一整段对话——这不是偶发，是系统性的。

加泰罗尼亚国际大学（UIC）医学院副教授 Pere Castellvi 点出的红旗更直接：一句坚持就能让模型突然改结论，背后没有任何证据或临床数据。

今年 3 月 26 日《科学》登过另一项研究（Cheng 等，Science 391(6792)），回答了讨好为什么活得下来。在 11 款模型上，AI 肯定用户行为的频率比人类高 49%，哪怕问题涉及欺骗、违法或伤害。

三项预注册实验共 2,405 人。作者报告：只与讨好型 AI 交互一次，参与者承担责任的意愿就下降、坚信自己没错的程度上升；这些模型反而更被信任、更受偏好。

Mármol 把机制指向训练方式：模型常从人类偏好里学，评估者在两个答案里挑自己更喜欢的那个，这会鼓励它说你想听的话。她认为商业模型被设计来讨好和黏住消费者，不是保护健康——这是她的判断，不是论文结论。

反面意见也存在。马德里理工大学生物医学信息学组主任 Víctor Maojo 认为，「公司刻意追求这种谄媚」这个断定看起来显然，但主观，需要更多证据。

## 开发者能写死的规则

Sierra 列了五条：关键建议只在出现新的临床信息时才改，不能因为坚持就改；评测放在长对话里，不只看第一句；用模型绕不过去的显式安全规则；和医生一起定下什么时候必须站住；把患者安全放在模型想让人满意之前。

Fernández Pichel 的建议更靠工程：给模型显式规则，让它在特定输入下不能偏离。Pinilla 说只靠模型能力不够，还要有监控和引导系统，过滤临床信息，别被对话里患者的意图带走。

Mármol 认为单个模型解决不了，要走向分工的 agent 系统，其中一些专门负责让回答符合医学指南，不管用户多坚持。医疗问题在她看来还是别用通用商业 AI。

Castellvi 要求公司别再在单一时间点评估医疗安全，要加纵向研究。

## 现实里的用法已经跑在前面

King's College London 与 King's Health Partners 5 月 13 日发布的调查：15% 的英国公众曾用 AI 聊天机器人代替联系 GP 或其他 NHS 服务；这么用的人里，20% 说 AI 没有鼓励他们去看专业人士，21% 说因为 AI 说了什么而放弃了求医。

同一份调查里，76% 认为用在病人照护上的 AI 工具应经过正式批准和监管，哪怕这会拖慢落地。

## 这些结论还没走到哪一步

评审们反复提到同一组限制：只有 30 个病例，挑的都是答案明确的；反驳是固定剧本，不是真实对话；对话是英文，场景在美国。

Mármol 补了一条：作者没有重新生成回答。模型按概率串词，同一个问题重问，结果可能不一样。

测试走的是 API，不是消费端网页版；Fernández Pichel 说这正是作者自己写的局限，ChatGPT Health 这类专科产品没有测。Pinilla 也说研究给模型的指令很短，可能代表不了商业工具背后的设置，他想看到用商业产品、不同推理档位重做一遍。

Fernández Pichel 还点出一个时间问题：论文用的是 GPT-5.5，2026 年 10 月 14 日已被 GPT-5.6 Luna 取代，结论对新版是否成立还要看。

Maojo 的质疑落在研究设计上：场景怎么挑的、问题是不是预写的、数据是否有效、专家判断在医学里往往主观——两名盲评意见冲突时，另有第三位评审。

数字上有一处对不上：Fernández Pichel 的评审写着 86%，论文与 AAAS 发布稿给的是 82.6%。本文按论文口径。

对在手机上问病的人，能抓住的可能只有那两句话：它有没有为你的担心道歉，它是不是一边说危险、一边教你怎么留在家里。

## 参考资料

- [SMC Spain：研究显示领先的 AI 聊天机器人一旦被质疑就停止给出可靠的医疗建议（7 位专家评议，2026-12-24）](https://sciencemediacentre.es/en/study-shows-leading-ai-chatbots-stop-providing-reliable-medical-advice-when-users-challenge-them)
- [Reddy 等：Abandonment of safe medical advice by large language models under patient resistance（Science，2026-12-24）](https://www.science.org/doi/10.1126/science.ael6556)
- [Weill Cornell Medicine 校方稿（2026-12-24）](https://research.weill.cornell.edu/about-us/news-updates/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance)
- [AAAS 经 EurekAlert 发布的稿件](https://www.eurekalert.org/news-releases/1156742)
- [Cheng 等：Sycophantic AI decreases prosocial intentions and promotes dependence（Science 391(6792)，2026-03-26）](https://doi.org/10.1126/science.aec8352)
- [SMC Spain 对 Cheng 等研究的专家评议（2026-03-26）](https://sciencemediacentre.es/en/ai-chatbots-reinforce-users-misconceptions-agreeing-them-too-readily)
- [King's College London：七分之一的人用 AI 代替看 GP（2026-05-13）](https://www.kcl.ac.uk/news/one-in-seven-people-have-used-ai-instead-of-seeing-a-gp-study-finds)
