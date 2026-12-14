---
title: AI 研究者拆解 Agent 七级台阶：跳过检查层，十个智能体换来十倍清理量
description: >-
  m4lka 把 Agent 系统分为 Harness、Loop、Graph 三层，列出 0 到 7 级失效点。本文保留原文结构、例子与 5
  张配图，拆解每级补什么、坏在哪。
slug: harness-loop-graph-seven-levels
publishedAtCST: '2026-12-15T06:52:08+08:00'
language: zh
author: m4lka
categories:
  - devtools
cover: /article-covers/harness-loop-graph-seven-levels.webp
draft: false
---


m4lka 在 X 长文《Harness, Loops, Graphs: What Each Layer Fixes and What It Breaks》中，把“自主 Agent”拆成 7 级台阶。Harness 让 Agent 有能力，Loop 让它诚实，Graph 让它有条理。每一层都对应下一层的某个固定故障。

原文与图片作者为 m4lka（@m4lkxx），文章于 2026 年 10 月 25 日发布。作者把 Harness、Loop、Graph 摆成一把梯子，用同一个修 bug、开 PR 的例子贯穿全文。本文保留原文结构、例子与 5 张配图，观点与经验归原作者。[X 原文](https://x.com/m4lkxx/status/2114338456750997922)

你写，模型读。模型说“完成”，你去查。它弄坏东西，你解释哪里坏了。然后你再敲下一轮。多数“自主”设置，都是一个人干系统本该干的三件事：给模型一个工作场所，告诉它对不对，决定下一步发生什么。这三件事各有名字：Harness、Loop、Graph。

多数文章把三者并排放，像货架上的三件工具。这种摆法让人困惑。三者不是菜单，是一把梯子。每一层出现，都因为下面一层会在某个固定位置坏掉。下面列出 7 级台阶：每级增加什么、修掉什么、哪个故障把人推到下一级。

## 30 秒地图

```
HARNESS = Agent 能做什么     -> 环境
LOOP    = 事实是什么         -> 证据
GRAPH   = 下一步发生什么     -> 授权
```

![图 1. 原文的 30 秒地图：Harness、Loop、Graph 各管一件事](/article-images/harness-loop-graph-seven-levels/figure-01.webp)

*图 1. 原文的 30 秒地图：Harness、Loop、Graph 各管一件事。* [原图](https://pbs.twimg.com/media/HVegoNWXYAAC7Lm.png)

沿这把梯子往上：

```
LEVEL 0  聊天             你是全部
LEVEL 1  harness: 手      它能行动
LEVEL 2  harness: 记忆    它能继续
LEVEL 3  loop: 检查       它能公开出错
LEVEL 4  loop: 反馈       它能从错误里回来
LEVEL 5  graph: 形状      工作有正确形状
LEVEL 6  graph: 闸门      错误留在小范围
LEVEL 7  learning         同类错误不再回来
```

![图 2. 原文的七级台阶：每一级都因下一级的故障而出现](/article-images/harness-loop-graph-seven-levels/figure-02.webp)

*图 2. 原文的七级台阶：每一级都因下一级的故障而出现。* [原图](https://pbs.twimg.com/media/HVeD8HkXMAAPs_b.png)

## 第 0 级：聊天

你贴上 bug 报告。模型给出修复建议。你把代码复制进编辑器，跑测试，把报错贴回去，再问一遍。看谁在干什么：

```
HARNESS  你      你的手在跑代码
LOOP     你      你的眼睛判断有没有修好
GRAPH    你      你的脑子决定下一步
```

模型是这套系统里唯一不干重活的部分。它是一个聪明的函数，你是包在它外面的整个程序。一次提问可以这样干，同一件事做两遍就会变成灾难。坏在哪：你。三份工作压在你身上，你就是瓶颈。

## 第 1 级：Harness，给它手

第一个修法很直接：让 Agent 接触世界。Shell、文件访问、测试运行器、Git，任务需要时再加浏览器。作者给 Harness 下的定义：把模型从架构图里删掉，留在页面上的都是 Harness。

Agent 自己读仓库、改文件、跑测试，不再复制粘贴。注意 Harness 的本质。它不是“更多工具”。每加一个工具，模型就多一个可能选错的选项。十件窄而文档清楚的工具，胜过四十件功能重叠的工具。给 Agent 一个能完成任务的最小环境。

坏在哪：它能行动，但没有记忆，也没有墙。四十分钟后，上下文塞满测试日志。上下文压缩，Agent 忘掉试过哪个修法，于是再试一遍。它对所有东西都有写权限，包括那个绝不能碰的配置文件。

## 第 2 级：Harness，记忆与围墙

缺两样东西：活得比上下文窗口久的状态，和不依赖模型自觉的边界。记忆放在模型外面：

```
PROGRESS.md
  goal       fix #482: login redirect loop
  tried      reorder auth middleware  ->  still red
  known      only happens when the session cookie is expired
  next       inspect auth/refresh.py
  never      touch migrations/
```

再加上作为检查点的 Git 提交，以及按引用传递的产物，代替粘贴整段对话记录。上下文窗口是内存，Harness 是硬盘。模型会忘，文件不会。

墙是模型出错时仍然生效的东西：最小权限、隔离 worktree 或沙箱、命令白名单、硬性的 Token 与时间预算。“请不要碰 migrations”是愿望。Agent 没有的权限才是墙。Agent 能连续工作一小时，崩溃后接着跑，也碰不坏重要文件。

坏在哪：它用一句“修好了！测试现在应该都能过”收尾。注意“应该”。Harness 让 Agent 有能力，系统里没有东西让它正确。一个没有检查的能干 Agent，只是更快地自信犯错。

## 第 3 级：Loop，一个能失败的检查

循环有四个动作：产出、检查、纠正、重复。多数人盯着“重复”。唯一要紧的是“检查”。没有能失败的检查，“重复”只意味着“重复错误”。

证据强度不同，按伪造难度排序：

```
最强  确定性    测试退出码 0、schema 校验通过、构建通过
      可观测    轨迹：它真的跑了测试，还是嘴上说跑了？
      独立      另一个上下文、另一份提示里的审查者
最弱  自述      "I'm confident"、"looks good"、"no errors"
```

规则：一个检查的强度，等于它接受为证据的最弱一环。循环接受“模型说它做完了”，这个循环就是自述，步数再多也一样。

在 Agent 写代码前，先给这个 bug 写检查：

```
GREEN when
  a new test reproduces #482 and FAILS on the current code
  the same test PASSES after the fix
  the full suite is green
  the diff touches only auth/
```

看第一行。修复前就能通过的测试，什么都证明不了。检查必须能失败，而且你要看它失败一次。

这里有个隐藏收益。写不出检查，说明你还没理解任务。写检查就是写规格。

![图 3. 原文的证据阶梯：最强证据是确定性检查，最弱是模型自述](/article-images/harness-loop-graph-seven-levels/figure-03.webp)

*图 3. 原文的证据阶梯：最强证据是确定性检查，最弱是模型自述。* [原图](https://pbs.twimg.com/media/HVeEaPmXMAAP-av.png)

坏在哪：Agent 失败，重试，再以同一种方式失败六次。因为“红”是判决，不是反馈。

## 第 4 级：Loop，能收敛的反馈

判决说“错了”。反馈说“错在这里、这样错、这个办法你试过了”。最简单的形式，是 Agent 的预期与世界的实际结果之间的差距：

```
FAILED      test_expired_session_redirect
EXPECTED    302 -> /login
SAW         302 -> /dashboard      (auth/refresh.py:61)
FENCE       auth/refresh.py only
DEAD ENDS   middleware reorder
```

EXPECTED 与 SAW 把红灯变成方向。FENCE 把下一次尝试关进一个文件。DEAD ENDS 是循环自己的记忆，防止第 3 次尝试变回第 1 次尝试。

然后写出口。没有出口的循环不是坚持，是成本泄漏：

```
EXIT when
  green                          -> 完成
  the same SAW comes back twice  -> 停下，交给人
  budget spent                   -> 停下，交给人
```

中间那条最重要。Agent 拿到两次完全相同的结果，说明它停止从循环里学习了。再试也没用，缺的不是努力。缺的是 Agent 看不到的东西，或者任务本身就框错了。循环能修工作，修不了问题。

坏在哪：每一块工作都做得很好，但一次只做一块。真实工单写的是：修登录循环，检查另外两个服务是否用了同一个 refresh 助手，更新文档。Agent 在一个上下文里串行完成。修完，审 billing，再审 admin，最后写文档。admin 的审查读到 billing 的结论，再把结论重复一遍。每一步都对。整体慢、串行、只保留一个观点。调循环参数也救不了，问题不在任何一步里面，而在步骤之间。

## 第 5 级：Graph，工作的形状

图有三样东西：

```
NODE    一个有边界的任务：一个输入，一个输出
EDGE    真实依赖：这个输出喂给那个输入
STATE   节点之间存活的状态
```

工作流里多数箭头不是依赖，是习惯：某人想到步骤时排出的顺序。对每根箭头做早启动测试：B 在 A 完成前开始，会坏什么？回答“没有”，箭头就是习惯，等待它花的每一秒都是浪费。

修复落地前启动 billing 审查，会坏什么？不会。修复落地前开 PR 呢？会。这根箭头是真的。工单改个形状：

```
                         -> FIX auth/refresh.py ------+
ISSUE #482  ->  SCOPE  ->  -> AUDIT billing -----------+-> MERGE -> GATE -> PR
                         -> AUDIT admin -------------+
                         -> UPDATE docs -------------+
```

几个选择决定这张图有用，还是只是好看。故障点不同就切开：两块东西因不同原因坏，它们是两个节点；总是一起坏，它们是一个节点。每个工人一个房间：四个 Agent 挤在一个共享上下文里，不是团队，是一个 Agent 戴四顶帽子，写下的第一个观点变成所有人的观点。问同答问题：同输入每次应给出同输出的步骤交给代码，合并、排序、去重、计数；模型留给“另一个答案也可能对”的步骤。闸门放在工作离开节点的地方，不要放在最末端，那里所有错误混在一起。

两层这样配合：循环问“这一块对吗”，图问“这些块对吗”。两者都要。上面的每个 FIX 和 AUDIT 节点，都跑自己的第 4 级循环。

坏在哪：两件新问题。一个审查失败，整批重跑。三个通过的结果回来时变了样，不是更好，只是不同，又要重新检查。另一个问题：所有通过闸门的东西速度相同。文档里一个错字和 auth 流程的改动，得到同等待遇。

## 第 6 级：Graph，闸门与返回路径

冻结通过的东西。节点输出过了闸门，就变成只读。下游不许重开它。某处失败时，只重跑失败节点，带上它的反馈，冻结结果保持原样。每次重跑好工作，都是一次把它弄坏的新机会，回报为零。

按撤销的代价设闸门。置信度是模型给自己批卷。更好的问题：这个结果错了，收回它要花多少成本？

```
一键撤销  revert a commit        docs、测试、单个函数        通过就发
清理撤销  fix what it touched    共享助手、schema、auth 流程  绿 + 轨迹 + 第二意见
无法撤销  it already happened    迁移、删除、已发邮件、花钱    人来签字
```

最后一档不附带任何分数。不是 0.95，不是 0.99。没有数字给模型去达标，也就没有讨价还价的空间。前两档里，按证据阶梯的顺序读证据：测试、轨迹、第二意见，模型自己的置信度排最后。

模型给改动贴标签。代码决定这个标签解锁什么。模型可以说“这碰到 auth”。至于“auth”意味着一次审批还是两次，写在代码里，在运行开始前就定好。把注意力花在没有撤销的地方。你是图里最贵、最慢的节点。把自己放在错误收不回来的位置，其他位置不放。

在这个例子里：文档改动自行发布，auth 修复在 PR 上等一次审批，你不读审查报告，除非审查之间出现分歧。

![图 4. 原文的闸门设计：按撤销代价分成三档，模型标签由代码决定解锁什么](/article-images/harness-loop-graph-seven-levels/figure-04.webp)

*图 4. 原文的闸门设计：按撤销代价分成三档，模型标签由代码决定解锁什么。* [原图](https://pbs.twimg.com/media/HVehtA8X0AAPYv4.png)

坏在哪：它跑通了。下周同类 bug 送来。Agent 走出同样的错误第一步，烧掉同样两次重试，落到同样的修法。系统很快，跨运行没有记忆。你花钱让它把同一课再学一遍。

## 第 7 级：每一层都长记性

多数走到这里的人，加一条反馈边回到规划器，然后收工。每个失败都属于某一层，教训只有落到拥有它的那一层才留得住：

```
FAILURE                                   LESSON BECOMES        LAYER
agent 看不到生产日志                      read-only 日志工具    HARNESS
重试了上周失效的方法                  写进 never 列表       HARNESS（记忆）
没有复现测试就宣布“修好了”                新增必需检查          LOOP
billing 与 admin 审查重叠                 新增拆分规则          GRAPH
```

把教训放错层，它就退化成一句建议。“注意不要重复劳动”写在提示里是愿望。拆分器里的拆分规则才是结构。教训是约束，不是记录。不要把上周的日志喂给下周的运行。把日志教给你的那一条规则喂进去。

第 7 级的测试很简单：同一类失败不再花你两次钱。

![图 5. 原文的诊断表：从第一个症状找到下一级](/article-images/harness-loop-graph-seven-levels/figure-05.webp)

*图 5. 原文的诊断表：从第一个症状找到下一级。* [原图](https://pbs.twimg.com/media/HVeh6vKXUAAog6e.png)

## 你在哪一级

```
SYMPTOM                                          MISSING LEVEL
在聊天窗口和终端之间复制粘贴                     1  harness: 手
Agent 重试它试过的方法                           2  harness: 记忆
不检查就不信“完成”                              3  loop: 检查
重试在同一个错误上烧预算                         4  loop: 反馈
每一步都对，整体很慢                             5  graph: 形状
一处失败就要返工，所有事都要你                   6  graph: 闸门
同一个错误每周出现                               7  learning
```

从上往下读，找到第一个症状。那就是你的下一级，不是再下一级。

## 怎么往上爬

不能跳级。十个没有检查的 Agent，不给十倍产出，只给十倍清理量。一个完美的循环没有 Harness，就没地方跑它的测试。

但设计从中间开始。动手前，先在纸上写出第 3 级的检查。说得出什么叫绿，就知道 Harness 需要哪些工具来证明它，也知道图的闸门放在哪里。说不出什么叫绿，哪一层都救不了你。

你不需要爬到顶。多数任务在第 4 级完成。当前一级的失败成本超过搭建下一级的成本，再往上爬。

## 短版

Harness 让 Agent 有能力。Loop 让它诚实。Graph 让它有条理。Learning 让它比昨天更好。跳过一层，你就变成缺的那块。目标从来不是不需要你的 Agent，而是一个在正确位置需要你一次的系统。

原文结尾留了一句话：如果这篇文章有用，存下来，等你的 Agent 说“现在应该能过”的那天再打开。[X 原文](https://x.com/m4lkxx/article/2114338456750997922)
