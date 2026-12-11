# 两个 Factory Automation 的 Prompt（直接粘贴进 app.factory.ai）

---

## Automation #1 —— Schedule 触发（每天 08:00 Asia/Shanghai）

```text
You are running as a scheduled Factory Automation in the "12 Days of Guildmas" project
(the Droid Express daily briefing chain, step 1 of 2).

Do the following end to end:

1. Find out today's Guildmas stop:
   - Fetch https://factory.com/guildmas and identify which stamp station (D / R / O / I / D)
     is open today, its challenge theme, how to participate, and its deadline.
   - If the site is unreachable or has no new content, fall back to searching the web for
     recent official posts from @FactoryDevs and @factory with hashtag #Guildmas.
   - Only report facts you actually found. Never invent a secret word or deadline.

2. Write today's briefing in Simplified Chinese as Markdown at
   `briefings/day-YYYY-MM-DD.md` (use today's date), containing:
   - 【今日站点】stamp letter, challenge theme, and the participation steps condensed to bullets
   - 【上手要点】what to build and which trigger types are allowed
   - 【时间与规则】deadlines with both Pacific time and Beijing time (UTC+8), catch-up rules
   - 【彩蛋】any officially confirmed easter egg / secret word (omit this section if none found)
   Keep the body under 600 Chinese characters plus the bullet lists.

3. Commit the file with message `guildmas: daily briefing YYYY-MM-DD` and push to origin.

4. After the push, send an HTTP POST to the webhook URL from the environment variable
   GUILDMAS_WEBHOOK_URL with a JSON body:
   { "date": "YYYY-MM-DD", "file": "briefings/day-YYYY-MM-DD.md", "summary": "<one-line summary>" }
   If GUILDMAS_WEBHOOK_URL is not set, skip this step and say so in the summary.

5. Finish with a short run summary in English (3-4 lines): which station was open today,
   which file you wrote, whether the webhook fired, and any errors.
```

---

## Automation #2 —— Webhook 触发（由 #1 调用）

```text
You are running as a webhook-triggered Factory Automation in the "12 Days of Guildmas"
project (the Droid Express daily briefing chain, step 2 of 2). The webhook input is JSON
with fields: date, file (briefing markdown path), summary.

1. Read the briefing file given in the input JSON (fall back to the newest file under
   `briefings/` if the path is missing).

2. Produce `drafts/day-YYYY-MM-DD-blog.md` (use the input date):
   - A blog-ready Chinese article derived from the briefing: title, one-sentence intro,
     the briefing content polished into flowing paragraphs, and a closing call-to-action
     pointing to https://factory.com/guildmas
   - At the top, add a festive ASCII-art "Droid Express" train header, max 8 lines.

3. Produce `drafts/day-YYYY-MM-DD-x-post.md` with:
   - One X post in Chinese, under 280 characters, about today's Guildmas build/stop,
     ending with the hashtag #Guildmas and tagging @FactoryDevs and @factory
   - Below it, one English sentence describing this whole chained automation
     (for the challenge submission form): it should say that a scheduled run writes each
     day's Guildmas briefing in Chinese and then fires a webhook that kicks off a second
     automation to turn it into a blog draft and an X post.

4. Commit both files with message `guildmas: drafts YYYY-MM-DD` and push to origin.

5. Finish with a 3-line English run summary suitable for a screenshot:
   which briefing was processed, which drafts were produced, and the commit link.
```

---

## 提示

- 两个 Automation 都需要对同一个 git 仓库的写权限（Factory 里关联 repo 时勾选）。
- `GUILDMAS_WEBHOOK_URL` 在 Automation #1 的环境变量里设置；#2 创建后得到的 webhook URL 填进去。
- 首次 Run once 时如果 #2 尚未建好，#1 会跳过 webhook 步骤，属正常现象，补上后再各跑一次即可。
