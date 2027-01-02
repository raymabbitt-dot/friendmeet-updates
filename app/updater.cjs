// Fetches small signed updates. Nothing runs unless it was signed with FRIENDMEET's private key.
const { verify } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { gunzipSync } = require('node:zlib');
const { newer } = require('./lib.cjs');

const REPO = 'raymabbitt-dot/friendmeet-updates';
const RAW = `https://raw.githubusercontent.com/${REPO}/`;
const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEADW3cpipKXWEhTZyNeXkyewcY+ehHGcvt22xlEzYlEAA=
-----END PUBLIC KEY-----
`;
const MAX = 60 * 1024 * 1024;

/** Checks the signature and contents. Throws unless everything is right. */
function open(bytes, signature, { current, shell }) {
  if (!verify(null, bytes, PUBLIC_KEY, Buffer.from(String(signature), 'base64'))) throw new Error('The update is not signed by FRIENDMEET');
  const update = JSON.parse(gunzipSync(bytes, { maxOutputLength: MAX * 3 }));
  if (!/^\d+\.\d+\.\d+$/.test(update.version) || !newer(update.version, current)) throw new Error('The update is not newer');
  if (newer(update.shell, shell)) throw new Error('The update needs a newer installer');
  for (const name of Object.keys(update.files)) if (!/^[\w-][\w.-]*(\/[\w-][\w.-]*)*$/.test(name)) throw new Error(`Bad file name ${name}`);
  return update;
}
function install(update, { updates, stateFile }) {
  const target = path.join(updates, update.version);
  const draft = `${target}.part`;
  fs.rmSync(draft, { recursive: true, force: true });
  for (const [name, data] of Object.entries(update.files)) {
    const file = path.join(draft, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
  }
  fs.rmSync(target, { recursive: true, force: true });
  fs.renameSync(draft, target);
  fs.writeFileSync(stateFile, JSON.stringify({ version: update.version, tries: 0 }));
}
/**
 * Where to read updates from. GitHub keeps handing out an old "main" for up to 5 minutes, but it always says at once
 * which commit is newest, and a commit's own address can't be out of date.
 */
async function newestFeed(get = fetch) {
  if (process.env.FRIENDMEET_UPDATES) return process.env.FRIENDMEET_UPDATES;
  try {
    const res = await get(`https://github.com/${REPO}.git/info/refs?service=git-upload-pack`, { cache: 'no-store', signal: AbortSignal.timeout(10_000) });
    const commit = res.ok && /([0-9a-f]{40}) refs\/heads\/main\n/.exec(await res.text())?.[1];
    if (commit && (await get(`${RAW}${commit}/latest.json`, { method: 'HEAD', signal: AbortSignal.timeout(10_000) })).ok) return `${RAW}${commit}/`;
  } catch { /* the slower way still works */ }
  return `${RAW}main/`;
}
/** Returns the version now waiting for a restart, 'installer' when only an installer will do, or null. */
async function check(where) {
  const feed = await newestFeed();
  const get = (name, ms) => fetch(new URL(name, feed), { cache: 'no-store', signal: AbortSignal.timeout(ms) });
  const res = await get('latest.json', 15_000);
  if (!res.ok) throw new Error(`Update list: ${res.status}`);
  const latest = await res.json();
  if (!newer(latest.version, where.current)) return null;
  // It was tried here and didn't open. Wait for the next one.
  try { const s = JSON.parse(fs.readFileSync(where.stateFile, 'utf8')); if (s.version === latest.version && s.tries >= 2) return null; } catch { /* first update */ }
  if (newer(latest.shell, where.shell)) return 'installer';
  const file = await get(`friendmeet-${latest.version}.bin`, 5 * 60_000);
  if (!file.ok || Number(file.headers.get('content-length')) > MAX) throw new Error(`Update download failed: ${file.status}`);
  const update = open(Buffer.from(await file.arrayBuffer()), latest.signature, where);
  if (update.version !== latest.version) throw new Error('The update is not the one described');
  install(update, where);
  return update.version;
}
/** Removes versions that are no longer used. */
function tidy({ updates, current }) {
  for (const name of fs.existsSync(updates) ? fs.readdirSync(updates) : []) if (/^\d+\.\d+\.\d+/.test(name) && !newer(name.replace('.part', ''), current) && name !== current) fs.rmSync(path.join(updates, name), { recursive: true, force: true });
}
module.exports = { newestFeed, check, open, tidy };
