# Guildmas 自动化 · GitHub Actions 版（不依赖 app.factory.ai）

链式双自动化，全部由 GitHub Actions 承载：

```
[cron 每天 08:00 北京时间] ──▶ workflow 1：抓取当日站点 → 写中文简报 → commit
                                        │
                                        └─ repository_dispatch（webhook）
                                                   │
                                                   ▼
                          workflow 2：读简报 → 博客草稿 + X 帖子 → commit
```

- 定时触发 = `schedule: cron`
- webhook 触发 = `repository_dispatch`
- GitHub 事件触发 = `push / issues`（想换主题时改 trigger 即可）
- 链式 = workflow 1 结束时发事件唤起 workflow 2（"each one kicks off the next"）

## 部署（约 5 分钟）

1. 在 GitHub 新建一个仓库（公开仓库的 run 链接可直接当提交证据）
2. 把 `guildmas-day1` 文件夹内容推上去：
   ```powershell
   cd "C:\Users\Logic\Desktop\facshow\guildmas-day1"
   git init; git add .; git commit -m "guildmas: chained automation"
   git remote add origin <你的仓库地址>
   git push -u origin main
   ```
3. 打开仓库 **Actions** 页 → 若提示启用 workflows，点 **Enable**
4. 进入 **Guildmas briefing (1/2)** → **Run workflow** 手动跑一次
5. 等它跑完，**Guildmas drafts (2/2)** 会被自动唤起（这就是链式效果）

## 「跑通一次」的证据（提交用）

- workflow 1 的 run 链接（Actions 里每次运行都有固定 URL）
- workflow 2 的 run 链接（由 1 唤起，时间紧随其后，链式一目了然）
- `briefings/day-*.md` 和 `drafts/day-*.md` 文件链接
- run 页面截图（官方说截图也可以）

提交的一句话说明和 X 帖子见 `SUBMIT.md` / 生成的 `drafts/day-*-x-post.md`。

## 可选：加上 Droid 的痕迹

Stamp D 的口径是「用 Droid 搭建自动化」。两个 workflow 里各留了注释掉的
`droid exec` 步骤：配置 `FACTORY_API_KEY` secret 后取消注释，内容生成即由 Droid
完成（本地跑一次 `droid exec -p prompts/...` 同样算数）。如实描述你的构建方式即可。

## 触发方式测试

- 手动：Actions 页点 Run workflow
- webhook（外部调用，需要 PAT）：
  ```powershell
  curl -X POST https://api.github.com/repos/<owner>/<repo>/dispatches `
    -H "Authorization: Bearer <PAT>" `
    -H "Accept: application/vnd.github+json" `
    -d '{"event_type":"guildmas-drafts","client_payload":{}}'
  ```
