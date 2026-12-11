// 链式触发：向本仓库发 repository_dispatch 事件，唤起自动化 #2（webhook 触发）
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const date = new Date().toISOString().slice(0, 10);
// 注意：GITHUB_TOKEN 发出的事件不会再触发 workflow；外部 webhook 演示需要配置 secrets.WORKFLOW_PAT。
// 不配 PAT 也没关系——workflow 2 的 workflow_run 触发器会兜底完成链式。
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
