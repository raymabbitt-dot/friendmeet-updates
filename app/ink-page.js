const canvas = document.querySelector('canvas');
let marks = [];
let running = false;
function frame() {
  marks = globalThis.paintInk(canvas, marks, { left: 0, top: 0, width: innerWidth, height: innerHeight }, Date.now());
  running = marks.length > 0;
  if (running) requestAnimationFrame(frame);
}
window.ink.onInk((m) => {
  const old = marks.find((x) => x.id === m.id);
  if (old) { old.points.push(...m.points); old.at = Date.now(); } else marks.push({ ...m, at: Date.now() });
  if (!running) { running = true; requestAnimationFrame(frame); }
});
