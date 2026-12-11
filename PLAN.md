# Guildmas Day 1 参赛方案 —— 「'Twas the Night」自动化挑战（Stamp D）

> 活动页四步：01 选触发器和主题 → 02 做出来跑通一次 → 03 提交链接+一句话 → 04 发帖分享
> 本文档完成 01，并为 02–04 准备好全部材料。

## 01 触发器 + 主题（已定）

- **主题**：Guildmas 每日快车简报（Droid Express Daily Briefing）
  - festive：圣诞快车（Droid Express）主题，每天跟随活动站点节奏
  - useful：每天自动产出一篇中文简报 + 博客草稿 + X 帖子，服务你的中文 AI 开发者读者
- **触发器**：**链式双自动化**（chained）——`schedule → webhook`
  - Automation #1：定时触发（每天 08:00 Asia/Shanghai）
  - Automation #2：webhook 触发（由 #1 完成后调用，形成 "each one kicks off the next"）
  - 覆盖官方列出的触发方式中的两种，且链式玩法比单个自动化更完整

### 备选方案（想换可以换，材料同样适用）
- B：GitHub 事件触发——blog_twp 仓库新 issue 打 `idea` 标签时，Droid 自动扩展成文章草稿 PR
- C：Slack 消息触发——群里发 `/brief` 即时生成当日简报

## 架构

```
[Schedule 每天 08:00 北京时间]
        │
        ▼
 Automation #1（Droid）
   1. 查 factory.com/guildmas 当日站点（D/R/O/I/D 哪一站开、挑战内容、截止时间）
   2. 写中文简报 briefings/day-YYYY-MM-DD.md
   3. git commit + push
   4. POST webhook（携带 date / file / summary）
        │
        ▼
[Webhook 触发]
        │
        ▼
 Automation #2（Droid）
   1. 读简报，产出 drafts/day-YYYY-MM-DD-blog.md（博客排版稿）
   2. 产出 drafts/day-YYYY-MM-DD-x-post.md（≤280 字 X 帖 + 英文一句话说明）
   3. 加 Droid Express 像素火车 ASCII 头图（节日彩蛋）
   4. git commit + push，输出 3 行英文运行摘要（截图用）
```

## 02 执行清单（在 app.factory.ai 操作）

1. 登录 app.factory.ai → Automations → New Automation
2. Automation #1：Trigger 选 **Schedule**（每天 08:00 Asia/Shanghai），Prompt 粘贴 `PROMPTS.md` 中 #1；关联你的 git 仓库；设置环境变量 `GUILDMAS_WEBHOOK_URL`
3. Automation #2：Trigger 选 **Webhook**（拿到 webhook URL 后填回 #1 的环境变量），Prompt 粘贴 `PROMPTS.md` 中 #2；关联同一仓库
4. 手动 **Run once** 各跑一次（这是"跑通一次"的硬性要求）
5. 截图两次运行的 run log（这就是提交证据之一），并记下 automation / 运行记录链接

## 03–04 提交与分享

见 `SUBMIT.md`：一句话描述（中英）+ X 帖子草稿 + 提交链接清单。

## 备忘（来自直播分析）

- **秘密词 CABOOSE**：到 factory.com/guildmas 的 Stamp R 站输入，解锁 R 印章（视频 1:05:44 处幻灯片）
- **时间线**：12/12 9:00 a.m. PT（北京时间 12/13 凌晨 1:00）前完成 Stamp D 才能带 Droid 进总决赛；所有站点开放至总决赛，可补打卡
- **代金券**：攒到第一个印章即解锁（boarding pass 领取），12/15 前到 app.factory.ai/voucher 兑换
- **被翻牌机会**：发帖加 #Guildmas 并 @FactoryDevs / @Factory，主持人手里有额外 voucher 码派发给喜欢的作品
