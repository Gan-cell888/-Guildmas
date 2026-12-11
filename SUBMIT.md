# 提交材料（03 Submit + 04 Share）

## 一句话说明（提交表单用）

- 英文（≤ 1 句）：
  A chained Factory Automation: a scheduled run fetches that day's Guildmas stop and writes
  a Chinese briefing to my repo, then fires a webhook that kicks off a second automation to
  turn it into a blog draft and an X post.

- 中文对照：
  一个链式自动化：每天定时抓取当日 Guildmas 站点并写成中文简报存入仓库，
  随后触发 webhook 启动第二个自动化，把简报加工成博客草稿和 X 帖子。

> 注：若后续配置 FACTORY_API_KEY 让 Droid 生成内容，可把 "a scheduled run" 改回
> "a scheduled Droid run"。如实描述即可。

## 提交链接（已跑通，2026-12-12）

- [x] 仓库：https://github.com/Gan-cell888/-Guildmas
- [x] Automation #1 运行记录（成功）：https://github.com/Gan-cell888/-Guildmas/actions/runs/48835499551
- [x] Automation #2 运行记录（成功，被 #1 链式唤起）：https://github.com/Gan-cell888/-Guildmas/actions/runs/48835555535
- [x] 简报产出：https://github.com/Gan-cell888/-Guildmas/blob/main/briefings/day-2026-12-11.md
- [x] 博客草稿：https://github.com/Gan-cell888/-Guildmas/blob/main/drafts/day-2026-12-11-blog.md
- [x] X 帖子草稿：https://github.com/Gan-cell888/-Guildmas/blob/main/drafts/day-2026-12-11-x-post.md
- [ ] 运行日志截图（可选，Actions 页直接截图）
- [ ] 发帖后把帖子链接补进来

## X 帖子草稿（04 Share）

> 🎄🚂 Built my first Factory Automation for #Guildmas — a chained pair: a scheduled
> run writes each day's Guildmas stop as a Chinese briefing, then a webhook kicks off a
> second automation that turns it into a blog draft + X post. The Droid Express runs itself
> while I sleep! @FactoryDevs @factory

中文版（可发同一条或转推补充）：

> 🎄🚂 给 #Guildmas 做了一对链式 Factory Automation：定时的 Droid 每天把当日 Guildmas
> 站点写成中文简报，再由 webhook 唤起第二个自动化，生成博客草稿和 X 帖子——
> Droid Express 在我睡觉时自己跑。@FactoryDevs @factory

发帖后把帖子链接也补进上面的提交链接清单。
