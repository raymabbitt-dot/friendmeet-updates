const el = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const name = query.get('name') || 'Someone';
const [whole, pad] = [query.has('whole'), query.has('pad')];
el('question').textContent = whole ? `Let ${name} control your computer?` : `Let ${name} use their controller here?`;
el('who').textContent = `${name} is controlling your computer`;
el('about').textContent = whole ? "They'll be able to click and type anywhere on your computer, as if they were sitting at it. Only allow someone you trust. You can stop it at any time."
  : 'It works like an Xbox controller plugged into your computer, so they can play your game. They get no mouse or keyboard. You can stop it at any time.';
el('less').hidden = !(whole && pad);
el('yes').hidden = !whole;
el('pad').hidden = !pad;
if (!whole) el('pad').classList.add('main');
for (const id of ['yes', 'pad', 'no', 'stop', 'driver']) el(id).addEventListener('click', () => window.panel.say(id));
// It can appear right under a click that was meant for something else.
setTimeout(() => { el('yes').disabled = el('pad').disabled = false; }, 1000);
window.panel.onStart((shortcut, what) => { if (what === 'pad') el('who').textContent = `${name} has a controller on your computer`; el('asking').hidden = true; el('controlling').hidden = false; el('keys').hidden = !shortcut; });
window.panel.onPad((state) => { el('needs').hidden = state !== 'driver'; el('controlling').classList.toggle('has-more', state === 'driver'); });
