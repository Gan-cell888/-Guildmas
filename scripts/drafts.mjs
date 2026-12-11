// 自动化 #2（webhook 触发）：读取最新简报，产出博客草稿 + X 帖子
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';

const train = [
  '        ____',
  '  DROID |____|__[_]_ [_]_',
  '       /   |____|____|____\\',
  '      *    *    *    *    *   ~ Merry Guildmas ~',
].join('\n');

const files = (await readdir('briefings').catch(() => []))
  .filter((f) => f.startsWith('day-') && f.endsWith('.md'))
  .sort();
if (!files.length) {
  console.log('没有找到简报，跳过');
  process.exit(0);
}

const latest = files[files.length - 1];
const date = latest.slice(4, 14);
const briefing = await readFile(`briefings/${latest}`, 'utf8');

await mkdir('drafts', { recursive: true });

const blog = `# Guildmas 每日快车简报 · ${date}

\`\`\`
${train}
\`\`\`

> 由链式自动化自动生成：定时任务抓取当日站点，webhook 唤起本任务完成排版。

${briefing.replace(/^# .*$/m, '').trim()}

---

*去 factory.com/guildmas 看看今天开到哪一站了 🚂*
`;
await writeFile(`drafts/day-${date}-blog.md`, blog, 'utf8');

const xPost = `# X 帖子草稿 · ${date}

🎄🚂 每天早上，链式 Factory Automation 自动把当日 #Guildmas 站点写成中文简报，
再由 webhook 唤起第二个自动化生成博客草稿和帖子——Droid Express 在我睡觉时自己跑。
@FactoryDevs @factory

---

提交表单用的一句话（英文）：

A chained Factory Automation: a scheduled run fetches that day's Guildmas stop and writes
a Chinese briefing to my repo, then fires a webhook that kicks off a second automation to
turn it into a blog draft and an X post.
`;
await writeFile(`drafts/day-${date}-x-post.md`, xPost, 'utf8');

console.log(`drafts written for ${date} (from ${latest})`);
