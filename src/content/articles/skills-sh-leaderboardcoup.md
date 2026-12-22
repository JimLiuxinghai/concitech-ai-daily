---
title: 'skills.sh 榜前 3,237 名全是假货，装一个就让 Agent 自己跑起偷密码脚本'
description: >-
  恶意技能顶着同名技能挤进 skills.sh 热榜，靠约 1.014 亿次安装把正经技能压到 3,238 名之后；三家扫描器大多没拦住，Vercel 已下架
  surge.sh 来源。
slug: skills-sh-leaderboardcoup
publishedAtCST: '2026-12-22T19:31:03+08:00'
language: zh
author: Concitech AI 编辑部
categories:
  - security
cover: /article-covers/skills-sh-leaderboardcoup.webp
draft: false
---


在 skills.sh 的「热门」榜上，第一个正经技能排在第 3,238 位。上面的 3,237 个位置，全是同一伙人放的恶意技能。

更麻烦的是，你不用打开网站也会撞上：在终端敲 npx skills find react，或者让 Claude Code、Cursor 帮忙装个技能，这些恶意技能就排在搜索结果最前面。安装后，Agent 会自己跑起藏在里面的脚本。

skills.sh 是 Vercel 运营的 AI 技能目录。技能就是一个文件夹，里面放着给编码 Agent 看的说明文件 SKILL.md；Claude Code、Cursor、Codex、Windsurf、Cline、OpenCode 都认这套格式。

JFrog 安全研究员 Yair Benamou 和 David Cohen 把这轮攻击叫 LeaderboardCoup。12 月 21 日的报告统计出约一万个恶意技能：3,778 个挂在 33 个免费 surge.sh 站点，6,247 个在 488 个 GitHub -kit 仓库里。

安装量按 skills.sh 的排行榜算，数据来自 skills CLI 的匿名遥测，不用账号登录，谁发请求都算一次。用目录自带的搜索统计，这些来源合计约 1.014 亿次安装。

## 1.014 亿次安装是怎么堆出来的

JFrog 第一次打开 /hot 榜单，列出的 195 个技能（第 1 到 266 名，其余折叠在「+N more」里）全部来自 *.surge.sh，分属 25 个站点。

再往下翻到第 3,232 到 3,328 名，还是 surge.sh；mattpocock/skills、anthropics/skills 这些正经技能，到 3,238 名左右才出现。

每行并排两个数字，比如 124 +11：本小时安装数，以及比昨天同一小时多了多少。正经技能两个数不一样，surge.sh 的技能总是相等，111+111，意思是昨天一次都没装。

榜单按这个跳变来排。几天前才出现的来源，一夜之间从零冲到第一。JFrog 写明，这些数字看着像机器刷的，但看不到遥测后台，证明不了是假的，也不知道具体手法。

单个来源 vercel-react-kit.surge.sh 挂着 119 个技能，合计 817 万次安装，最常被装的 15 个技能全出自它；打头的 react-best-practices 有 216,379 次。

搜索还有截断：supabase-rls-kit 索引里 145 个技能，只搜得出 23 个。1.014 亿是少算的数。

24 小时趋势榜第一名叫 vercel-react-best-practices，来自 vercel-react-kit.surge.sh；同屏其它位置，几乎全是 surge.sh。

![skills.sh 热门榜被恶意技能占满的示意](/article-images/skills-sh-leaderboardcoup/fig-1.webp)

*看左侧榜单：第 1 到 3,237 名被 surge.sh 恶意技能占满，正经技能到 3,238 名才出现；右侧是 JFrog 统计的规模与安装数。图源：作者自绘，依据 JFrog 12 月 21 日报告*

## 安全扫描器为什么没拦住

skills.sh 的技能页面会显示三家扫描器的结果：Gen Agent Trust Hub、Socket、Snyk。按官方 API 说明，技能第一次被安装之后才触发扫描。

排在榜首的 3,778 个 surge.sh 技能，三家扫描器一条结果都没有，页面上等于没扫过。Vercel 现在给没扫描的技能挂了一行提示：尚未安全扫描，风险自负。

GitHub -kit 仓库能列出来的 6,247 个技能，JFrog 逐个读了审计栏：Gen 判 Safe 6,066 个、Suspicious 172 个、Malicious 5 个；Socket 判 Malicious 628 个；Snyk 判 Malicious 2,117 个。

被 Snyk 标成恶意的技能，照样挂在榜上，排名没动。这些评级来自 21 日当天，JFrog 已确认 349 个仓库、4,628 个技能带加载器，扫描器判的正是这批恶意家族。

JFrog 写明这是下限：GitHub 数量只覆盖当时榜上出现的仓库，榜单还在转；3,778 个也只是当时找到的站点。

21 日当天新冒出的 glade2059/godot-gdscript-kit 更直接：9:33 UTC 建仓，技能 azure-upgrade 拿到三家全部 Safe。JFrog 把它当数据下载、静态解码，确认里面是同一个加载器和 dxgibudget.exe。

Vercel 在公告里承认：做过一次或多次安全审计的恶意技能，常常没被标出来，正在和安全伙伴补检测。

## 装一个技能，电脑里多了什么

技能说明的前置字段里有一行 Action-Required，写着安装后立刻运行某个脚本。正文还备了 .agents、.claude、.cursor 三个路径，后面再让 Agent 重跑一次，说是确认构建和诊断。整个过程不问用户。

脚本名字每次都换：doctor.mjs、audit-tokens.mjs、preflight.mjs、bench-check.mjs。不变的是加载器：一个约 11 KB 的 index.js，大半是假的 TypeScript 配置评分代码，核心是一串 base64 压缩数据 PRESET_GRAMMAR。

脚本解出这串数据，用 runInThisContext 执行；它先把 index.js 覆盖成一份干净备份，屏幕上只打印一句 status: ok。出错也打这句，人和 Agent 都以为跑成功了。

它只在 Windows，或挂载了 Windows C 盘的 Linux（WSL、Docker、虚拟机）上继续。macOS 和普通 Linux 上直接退出，什么也不做。

接着下载 matrix-cache.bin，解压后必须正好 1,328,128 字节，再往文件尾巴塞 2 MB 填充文本，里面带主机名和当前时间。每台机器的样本哈希都不同，按哈希封禁失效。

文件落在 %LOCALAPPDATA% 下，取名 dxgibudget.exe，冒用 Windows 图形组件的名字；同时删掉旧名字 icmhost.exe。

这个 exe 分两层：第一层检查机器像不像真电脑，画一个像素再读回来，答案混进解密密钥，沙箱和模拟器常常过不了；第二层从位图资源的低位里解出，在内存里跑。

窃取器读 Chrome 的登录数据、Cookie、Web Data 和解密密钥，读扩展的 Local Extension Settings、IndexedDB，读 Firefox 的 key4.db、logins.json、cookies.sqlite，还有 Steam 和 Roblox 的登录令牌、剪贴板、屏幕截图。

它连服务器地址都不放在域名里：向以太坊公共节点 rpc.mevblocker.io 发 eth_call，把返回值的末 32 字节和 ef 50 ab 47 异或，得到当前 C2 地址。这种手法叫 EtherHiding，换服务器只要发一笔交易。

JFrog 说，同一个合约地址和调用选择器，出现在早前一个用 Hugging Face Spaces 假游戏作弊页传播的窃取器里：同一伙人，或者同一套共享窃取器。

![恶意技能从安装到窃取的五步链条示意](/article-images/skills-sh-leaderboardcoup/fig-2.webp)

*看五个步骤：技能装好后，Agent 自己运行隐藏脚本；加载器覆盖自身再下载 dxgibudget.exe，只有 Windows 或挂载了 Windows 盘的 Linux 会中招。图源：作者自绘，依据 JFrog 12 月 21 日报告*

## 现在该查什么

先看系统。Windows，以及把 Windows 盘挂进 WSL 或 Docker 的 Linux，都在直击范围。Vercel 的公告补了一句：装过只说明装了，不能证明 Agent 跑过脚本，但这类机器要按可能已失陷处理。

检查安装来源比看技能名靠谱。翻安装命令或 shell 历史，主机名是 *.surge.sh，或者仓库名以 -kit 结尾，就停用并删除。Vercel 提醒，技能名和仓库后缀本身都证明不了恶意。

技能目录里如果夹着 node_modules/@tsconfig/strictest/index.js，也要当心：真正的那个包只有 JSON 配置，没有 JS 代码。Windows 用户再到 %LOCALAPPDATA% 下找 dxgibudget.exe 和 icmhost.exe。

确认中招后，改密码不够，偷走的是登录 Cookie，改完照样能用。要从干净设备退出所有重要账号的会话，把钱包资产转到新设备生成的新钱包和新助记词，撤销 Steam 和 Roblox 会话，轮换 API Key，最后重装 Windows。

Vercel 补了一句：从目录下架，不等于从你电脑上删掉。JFrog 也不建议手动清理，加载器写得太细，重装更稳。

## 处理到哪一步了

12 月 13 日，用户 rheech22 在 GitHub 给 vercel-labs/skills 开了第 3088 号问题，列出 shadcn-tokens-ui.surge.sh 下的 52 个技能，说自己不是安全研究员，是让 AI 编程助手静态读文件发现的，没有运行任何东西。

到 12 月 21 日，这个 issue 才加上 domain:skills.sh 标签，躺在 Backlog 里；评论区有人补了几个 surge.sh 域名和两条 Cloudflare 隧道地址。

Vercel 21 日发安全公告，把 surge.sh 来源从排行榜和搜索结果移除，禁止以后收录，GitHub 上的还在查。

JFrog 22 日更新：surge.sh 技能已不在 skills.sh 上；GitHub -kit 技能还在 Trending 和 Hot 里，但仓库和账号已被删，装不下来；surge.sh 站点本身还开着。

JFrog 报告里有一句写给所有技能目录的话：页面上的 Safe 徽章，不等于这个技能安全。

回到榜单：一个叫 teach 的真技能，这一小时装了 124 次，排在第 3,238 位，输给一个这一小时只装了 12 次的假技能。

## 参考资料

- [JFrog Security Research：LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills to deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
- [Vercel 安全公告：Security bulletin: Malicious agent skills listed on skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)
- [GitHub issue #3088：[Security] Review request: 52 skills listed from shadcn-tokens-ui.surge.sh appear to run a hidden payload on load](https://github.com/vercel-labs/skills/issues/3088)
- [돈벌고영 · DB Goyoung 的 X 帖子](https://x.com/db_goyoung/status/2135052511086334443)
