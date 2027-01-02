const $ = (id) => document.getElementById(id);
function draw(v) {
  $('joined').hidden = !v.address;
  $('sharing').hidden = Boolean(v.address);
  $('google').hidden = Boolean(v.address);
  $('backups').hidden = Boolean(v.address);
  const { folder, chosen, list } = v.backups;
  $('backup-folder').textContent = folder;
  $('backup-tip').hidden = chosen;
  const when = (b) => new Date(b.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  $('backup-last').textContent = list.length ? `Last backup: ${when(list[0])}` : 'No backups in this folder yet.';
  const picked = $('backup-pick').value;
  $('backup-pick').replaceChildren(...list.map((b) => new Option(when(b), b.name)));
  if (list.some((b) => b.name === picked)) $('backup-pick').value = picked;
  $('go-back').hidden = !list.length;
  $('address').textContent = v.address ?? '';
  $('share-off').hidden = Boolean(v.share);
  $('share-on').hidden = !v.share;
  $('share').textContent = v.share ?? '';
  $('redirect').textContent = v.redirect;
  $('google-on').hidden = !v.google;
  $('version').textContent = v.version;
}
async function ask(button, name, value) {
  button.disabled = true;
  try { const r = await window.settings.ask(name, value); draw(r.view); return r; } finally { button.disabled = false; }
}
function note(text, link) {
  $('share-note').replaceChildren();
  if (!text) return;
  const p = document.createElement('p');
  p.append(text);
  if (link) { const a = document.createElement('a'); a.href = link.href; a.target = '_blank'; a.textContent = link.text; p.append(' ', a); }
  $('share-note').append(p);
}
const PROBLEMS = {
  missing: settings.mac ? ['On a Mac this needs the version of Tailscale without a window, set up in Terminal. It\'s easier to run your group from a Windows PC, and join it from this Mac.', { href: 'https://tailscale.com/docs/concepts/macos-variants', text: 'Read about Tailscale on a Mac' }]
    : ['Tailscale isn\'t installed yet. Install it, sign in, then choose Turn on again.', { href: 'https://tailscale.com/download/windows', text: 'Download Tailscale' }],
  'signed-out': ['Tailscale is installed but not connected. Open it from the icons near the clock, sign in, then choose Turn on again.'],
  'needs-yes': ['Tailscale needs your OK on the page that opened in your browser. Choose Enable there, then choose Turn on again.'],
};
window.settings.onWaiting(() => note('A Tailscale page opened in your browser. Choose Enable there, and this will finish by itself.'));
$('turn-on').addEventListener('click', async () => {
  note('Turning on…');
  const r = await ask($('turn-on'), 'share-on');
  note(...(r.error ? [r.error] : r.problem ? PROBLEMS[r.problem] ?? [`Tailscale couldn't turn this on. It said: ${r.details}`] : ['']));
});
$('turn-off').addEventListener('click', async () => { await ask($('turn-off'), 'share-off'); note('Turned off. Friends on other computers can\'t connect now.'); });
$('use-mine').addEventListener('click', () => ask($('use-mine'), 'use-mine'));
function form(id, name, value) {
  $(id).addEventListener('submit', async (e) => {
    e.preventDefault();
    const error = $(id).querySelector('.error');
    const done = $(id).querySelector('.done');
    error.hidden = true;
    const r = await ask($(id).querySelector('button'), name, value());
    error.textContent = r.error ?? '';
    error.hidden = !r.error;
    if (done) done.hidden = Boolean(r.error);
    if (!r.error) $(id).reset();
  });
}
form('join', 'join', () => $('link').value);
const sayBackup = (text) => { $('backup-note').textContent = text; };
$('back-up').addEventListener('click', async () => { sayBackup('Backing up…'); const r = await ask($('back-up'), 'back-up'); sayBackup(r.error ?? 'Backed up.'); });
$('backup-choose').addEventListener('click', async () => { const r = await ask($('backup-choose'), 'backup-folder'); sayBackup(r.error ?? (r.changed ? 'Saved. The first backup there starts in a few seconds.' : '')); if (r.changed) setTimeout(() => window.settings.ask('view').then((v) => draw(v.view)), 9000); });
$('go-back').addEventListener('submit', async (e) => { e.preventDefault(); sayBackup(''); const r = await ask($('go-back').querySelector('button'), 'go-back', $('backup-pick').value); sayBackup(r.error ?? (r.wentBack ? 'Done. FRIENDMEET is back to how it was then.' : '')); });
form('google-form', 'google', () => ({ id: $('id').value, secret: $('secret').value }));
function updateReady(state) {
  const ready = Boolean(state) && state !== 'installer';
  $('restart').hidden = !ready;
  $('check').hidden = ready;
  return ready ? `Version ${state} is ready.` : state ? 'The newest version needs a new installer. Ask whoever gave you FRIENDMEET for it.' : '';
}
$('check').addEventListener('click', async () => {
  $('update-note').textContent = 'Checking…';
  const r = await ask($('check'), 'check-updates');
  $('update-note').textContent = r.error ?? (updateReady(r.update) || 'You have the newest version.');
});
$('restart').addEventListener('click', () => ask($('restart'), 'restart'));
window.settings.ask('view').then((r) => draw(r.view));

if (settings.mac) document.getElementById('tray-where').textContent = 'in the menu bar. To stop it, click its icon there and choose Quit.';
