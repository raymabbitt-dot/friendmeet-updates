// Small decisions kept apart from Electron so they can be tested.
exports.inviteAddress = (text) => {
  let url;
  try { url = new URL(String(text).trim()); } catch { return null; }
  const local = ['localhost', '127.0.0.1'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) return null;
  if (url.username || url.password) return null;
  return { origin: url.origin, path: /^\/invite\/[\w-]{1,40}$/.test(url.pathname) ? url.pathname : '/' };
};
/** Whether version a comes after version b. */
exports.newer = (a, b) => {
  const [x, y] = [a, b].map((v) => String(v).split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};
exports.googleCode = (argv) => {
  for (const a of argv) { const m = /^friendmeet:\/\/google\/([\w-]{43})\/?$/.exec(a); if (m) return m[1]; }
  return null;
};
exports.shareProblem = ({ code, out }) => {
  if (code === 0 && /Available on the internet/i.test(out)) return null;
  return /login\.tailscale\.com/.test(out) ? 'needs-yes' : 'failed';
};
/** Opens the window where it was left, unless that screen is gone. */
exports.placeWindow = (was, areas) => {
  const usual = { width: 1280, height: 820 };
  if (!was || !['x', 'y', 'width', 'height'].every((k) => Number.isFinite(was[k]))) return usual;
  const size = { width: Math.round(Math.min(8000, Math.max(400, was.width))), height: Math.round(Math.min(8000, Math.max(500, was.height))) };
  // Enough of the title bar has to be in reach to drag it.
  const reachable = areas.some((a) => Math.min(was.x + size.width, a.x + a.width) - Math.max(was.x, a.x) >= 120 && was.y >= a.y - 10 && was.y <= a.y + a.height - 60);
  return reachable ? { x: Math.round(was.x), y: Math.round(was.y), ...size } : usual;
};
