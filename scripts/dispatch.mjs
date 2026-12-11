// 链式触发：向本仓库发 repository_dispatch 事件，唤起自动化 #2（webhook 触发）
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const date = new Date().toISOString().slice(0, 10);
// 注意：与 push 事件不同，repository_dispatch 即使使用 GITHUB_TOKEN 也能触发 workflow
//（GitHub 的例外条款）；外部系统调用 webhook 则需要 PAT（如 secrets.WORKFLOW_PAT）。
const token = process.env.WORKFLOW_PAT || process.env.GITHUB_TOKEN;

if (!owner || !token) {
  console.log('GITHUB_REPOSITORY / token 缺失，跳过 webhook 触发（链式仍由 workflow_run 完成）');
  process.exit(0);
}

const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/dispatches`, {
  method: 'POST',
  headers: {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
    'content-type': 'application/json',
  },
  body: JSON.stringify({
    event_type: 'guildmas-drafts',
    client_payload: { date, file: `briefings/day-${date}.md` },
  }),
});

// repository_dispatch 成功返回 204
console.log(`webhook dispatch -> ${res.status}`);
