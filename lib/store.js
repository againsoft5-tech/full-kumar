// Messages are stored as one JSON file each. No database.
// With GITHUB_REPO and GITHUB_TOKEN set, the files live in that (private) repo.
// Without them, local development writes to .data/messages/.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';

const DIR = 'messages';
const LOCAL = path.join(process.cwd(), '.data', DIR);
const ID = /^\d{13}-[a-f0-9]{8}$/;
const SHOW = 100;

function useGitHub() {
  if (process.env.GITHUB_REPO && process.env.GITHUB_TOKEN) return true;
  // Vercel's disk is temporary, so saving there would silently lose messages.
  if (process.env.VERCEL) throw new Error('GITHUB_REPO and GITHUB_TOKEN are not set');
  return false;
}

function github(url, { raw, ...options } = {}) {
  return fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}${url}`, {
    ...options,
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
    },
  });
}

const fail = res => new Error(`GitHub request failed (${res.status})`);

export async function saveMessage(data) {
  const now = Date.now();
  const id = `${now}-${randomBytes(4).toString('hex')}`;
  const json = JSON.stringify({ ...data, date: new Date(now).toISOString() }, null, 2);

  if (!useGitHub()) {
    await fs.mkdir(LOCAL, { recursive: true });
    await fs.writeFile(path.join(LOCAL, `${id}.json`), json);
    return;
  }
  const body = JSON.stringify({ message: 'New contact message', content: Buffer.from(json).toString('base64') });
  // Two messages arriving together can collide (409), so try a few times.
  for (let attempt = 1; ; attempt++) {
    const res = await github(`/contents/${DIR}/${id}.json`, { method: 'PUT', body });
    if (res.ok) return;
    if (res.status !== 409 || attempt === 3) throw fail(res);
    await new Promise(done => setTimeout(done, 500 * attempt));
  }
}

async function listFiles() {
  if (!useGitHub()) {
    return fs.readdir(LOCAL).catch(e => { if (e.code === 'ENOENT') return []; throw e; });
  }
  const res = await github(`/contents/${DIR}`);
  if (res.ok) return (await res.json()).map(f => f.name);
  // 404 means "no messages yet", but only if the repo itself is reachable.
  if (res.status === 404 && (await github('')).ok) return [];
  throw fail(res);
}

// Newest first.
export async function listMessages() {
  const ids = (await listFiles()).map(n => n.replace(/\.json$/, '')).filter(n => ID.test(n)).sort().reverse();
  const messages = await Promise.all(ids.slice(0, SHOW).map(async id => {
    let text;
    if (useGitHub()) {
      const res = await github(`/contents/${DIR}/${id}.json`, { raw: true });
      if (!res.ok) throw fail(res);
      text = await res.text();
    } else {
      text = await fs.readFile(path.join(LOCAL, `${id}.json`), 'utf8');
    }
    return { id, ...JSON.parse(text) };
  }));
  return { messages, total: ids.length };
}

export async function deleteMessage(id) {
  if (!ID.test(id)) return;
  if (!useGitHub()) {
    await fs.rm(path.join(LOCAL, `${id}.json`), { force: true });
    return;
  }
  const url = `/contents/${DIR}/${id}.json`;
  const found = await github(url);
  if (found.status === 404) return;
  if (!found.ok) throw fail(found);
  const { sha } = await found.json();
  const res = await github(url, { method: 'DELETE', body: JSON.stringify({ message: 'Delete contact message', sha }) });
  if (!res.ok) throw fail(res);
}
