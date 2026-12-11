// 自动化 #1：抓取 factory.com/guildmas 当日站点信息，生成中文简报
import { writeFile, mkdir } from 'node:fs/promises';

const SITE = 'https://factory.com/guildmas';
const date = new Date().toISOString().slice(0, 10);
const file = `briefings/day-${date}.md`;

let body;
try {
  const res = await fetch(SITE, {
    headers: { 'user-agent': 'guildmas-briefing-bot' },
    signal: AbortSignal.timeout(20000),
  });
  const html = await res.text();
  body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 4000);
  if (!body) body = '（页面正文为空，可能由前端渲染，请人工查看官网）';
} catch (err) {
  body = `（抓取失败：${err.message}，请人工查看 ${SITE}）`;
}

const md = `# Guildmas 每日快车简报 · ${date}

## 今日站点
- 来源：${SITE}
- 日期：${date}（北京时间）

## 站点原文摘要
${body}

## 提醒
- 今日任务：用自动化完成「'Twas the Night」挑战并提交链接（Stamp D）
- 秘密词入口：factory.com/guildmas 的 Stamp R 站（彩蛋只写官方确认过的，不猜）
- 发帖记得带 #Guildmas 并 @FactoryDevs @factory

---
*Guildmas chained automation · step 1/2 · generated at ${new Date().toISOString()}*
`;

await mkdir('briefings', { recursive: true });
await writeFile(file, md, 'utf8');
console.log(`briefing written: ${file}`);
