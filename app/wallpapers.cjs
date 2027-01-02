// Finds the wallpapers Wallpaper Engine has on this computer. Nothing is changed or copied.
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const run = (exe, args) => new Promise((done) => execFile(exe, args, { windowsHide: true, timeout: 8000 }, (err, out) => done(err ? '' : String(out))));
const TYPES = { '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime', '.m4v': 'video/mp4', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const typeOf = (file) => TYPES[path.extname(file).toLowerCase()];

/** Steam can keep games on several drives, and lists them in a file of its own. */
async function libraries() {
  const roots = process.env.FRIENDMEET_STEAM ? [process.env.FRIENDMEET_STEAM] : [
    /SteamPath\s+REG_SZ\s+(.+)/.exec(await run('reg', ['query', 'HKCU\\Software\\Valve\\Steam', '/v', 'SteamPath']))?.[1].trim(),
    process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Steam'),
  ].filter(Boolean);
  const found = new Map();
  for (const root of roots) {
    found.set(path.resolve(root).toLowerCase(), path.resolve(root));
    try {
      for (const [, p] of fs.readFileSync(path.join(root, 'steamapps', 'libraryfolders.vdf'), 'utf8').matchAll(/"path"\s+"([^"]+)"/g)) { const dir = path.resolve(p.replace(/\\\\/g, '\\')); found.set(dir.toLowerCase(), dir); }
    } catch { /* only one */ }
  }
  return [...found.values()].map((dir) => path.join(dir, 'steamapps'));
}
/** A file named inside a wallpaper, as long as it really is inside it. */
function inside(dir, name) {
  if (typeof name !== 'string' || !name) return null;
  const file = path.resolve(dir, name);
  return file.startsWith(dir + path.sep) && typeOf(file) && fs.existsSync(file) ? file : null;
}
let known = new Map();
let engine = null;
async function list() {
  known = new Map();
  engine = null;
  for (const apps of await libraries()) {
    const home = path.join(apps, 'common', 'wallpaper_engine');
    for (const exe of ['wallpaper64.exe', 'wallpaper32.exe']) if (!engine && fs.existsSync(path.join(home, exe))) engine = path.join(home, exe);
    for (const folder of [path.join(apps, 'workshop', 'content', '431960'), path.join(home, 'projects', 'myprojects'), path.join(home, 'projects', 'defaultprojects')]) {
      let names = [];
      try { names = fs.readdirSync(folder); } catch { continue; }
      for (const name of names) {
        const dir = path.join(folder, name);
        try {
          const project = JSON.parse(fs.readFileSync(path.join(dir, 'project.json'), 'utf8').replace(/^\uFEFF/, ''));
          const preview = inside(dir, project.preview);
          const file = String(project.type).toLowerCase() === 'video' ? inside(dir, project.file) : null;
          if (preview || file) known.set(name, { id: name, title: String(project.title ?? name).slice(0, 120), preview, file, project: path.join(dir, 'project.json'), added: fs.statSync(dir).mtimeMs });
        } catch { /* not a wallpaper */ }
      }
    }
  }
  return {
    found: Boolean(engine) || known.size > 0,
    list: [...known.values()].sort((a, b) => b.added - a.added).map((w) => ({ id: w.id, title: w.title, moves: Boolean(w.file), preview: Boolean(w.preview), type: typeOf(w.file ?? w.preview) })),
  };
}
const find = async (id) => { if (!known.size) await list(); return known.get(id); };
/** The one on the desktop right now, if it can be told. */
async function current() {
  if (!engine) await list();
  if (!engine) return null;
  const at = path.resolve((await run(engine, ['-control', 'getWallpaper'])).trim().replace(/^"|"$/g, '') || '.').toLowerCase();
  return [...known.values()].find((w) => at.startsWith(path.dirname(w.project).toLowerCase() + path.sep))?.id ?? null;
}

/** Answers fm-wallpaper://w/<id>/<file|preview>, and nothing else. */
async function serve(request) {
  const [, id, which] = new URL(request.url).pathname.split('/');
  const w = await find(decodeURIComponent(id ?? ''));
  const file = w && (which === 'preview' ? w.preview ?? w.file : w.file ?? w.preview);
  if (!file) return new Response('', { status: 404 });
  const { size } = await fs.promises.stat(file);
  const headers = { 'Content-Type': typeOf(file), 'Accept-Ranges': 'bytes', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-cache' };
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '');
  const start = range ? Number(range[1]) : 0;
  const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  if (range) headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
  const { Readable } = require('node:stream');
  return new Response(Readable.toWeb(fs.createReadStream(file, { start, end })), { status: range ? 206 : 200, headers: { ...headers, 'Content-Length': String(end - start + 1) } });
}

// Most wallpapers are drawn by Wallpaper Engine itself. Those play in a window of its own, which the app then shows.
const WINDOW = 'FRIENDMEET background';
async function play(id, x, y) {
  const w = await find(id);
  if (!w || !engine) return false;
  await run(engine, ['-control', 'openWallpaper', '-file', w.project, '-playInWindow', WINDOW, '-width', '1920', '-height', '1080', '-x', String(x), '-y', String(y), 'borderless']);
  return true;
}
const stop = () => (engine ? run(engine, ['-control', 'closeWallpaper', '-location', WINDOW]) : Promise.resolve());
module.exports = { list, current, serve, play, stop, WINDOW };
