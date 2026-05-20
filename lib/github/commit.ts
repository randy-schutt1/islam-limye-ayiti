import "server-only";

const GITHUB_API = "https://api.github.com";

type CommitFileOpts = {
  owner: string;
  repo: string;
  branch: string;
  path: string;
  content: string; // raw UTF-8 text
  message: string;
};

export async function commitFileToGithub(opts: CommitFileOpts): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");

  const { owner, repo, branch, path, content, message } = opts;
  const url = `${GITHUB_API}/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`;

  // Check if file already exists (for sha)
  const headRes = await fetch(`${url}?ref=${encodeURIComponent(branch)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });
  let existingSha: string | undefined;
  if (headRes.ok) {
    const data = (await headRes.json()) as { sha?: string };
    existingSha = data.sha;
  } else if (headRes.status !== 404) {
    const text = await headRes.text().catch(() => "");
    throw new Error(`GitHub HEAD ${headRes.status}: ${text}`);
  }

  const body = {
    message,
    content: Buffer.from(content, "utf8").toString("base64"),
    branch,
    ...(existingSha ? { sha: existingSha } : {}),
  };

  const putRes = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!putRes.ok) {
    const text = await putRes.text().catch(() => "");
    throw new Error(`GitHub PUT ${putRes.status}: ${text}`);
  }
}
