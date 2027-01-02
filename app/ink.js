// Draws the marks people make on a shared screen. Used in the app and in the see-through window over the real screen.
(() => {
  const LAST = 4000;
  const FADE = 1000;
  /** marks: { points: [x, y, x, y…] from 0 to 1, colour, name, at }. box: where the picture is. Gives back the marks still showing. */
  globalThis.paintInk = (canvas, marks, box, now) => {
    const ratio = globalThis.devicePixelRatio || 1;
    const [w, h] = [Math.round(canvas.clientWidth * ratio), Math.round(canvas.clientHeight * ratio)];
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const g = canvas.getContext('2d');
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    const left = marks.filter((m) => now - m.at < LAST);
    const size = Math.max(3, box.width / 260);
    g.lineCap = g.lineJoin = 'round';
    const named = new Set();
    for (const m of [...left].reverse()) {
      const at = (i) => [box.left + m.points[i] * box.width, box.top + m.points[i + 1] * box.height];
      const end = m.points.length - 2;
      g.globalAlpha = Math.min(1, (LAST - (now - m.at)) / FADE);
      g.beginPath();
      g.moveTo(...at(0));
      for (let i = 2; i < end; i += 2) { const [x, y] = at(i); const [nx, ny] = at(i + 2); g.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2); }
      g.lineTo(...at(end));
      // A dark edge, so it shows on any picture.
      g.strokeStyle = '#0009'; g.lineWidth = size + 3; g.stroke();
      g.strokeStyle = m.colour; g.lineWidth = size; g.stroke();
      if (named.has(m.name)) continue;
      named.add(m.name);
      g.font = '600 13px system-ui, sans-serif';
      const wide = g.measureText(m.name).width + 12;
      const [x, y] = at(end);
      const [tx, ty] = [Math.min(x + 10, box.left + box.width - wide), Math.min(y + 10, box.top + box.height - 22)];
      g.fillStyle = m.colour; g.beginPath(); g.roundRect(tx, ty, wide, 22, 7); g.fill();
      g.fillStyle = '#10262d'; g.textBaseline = 'middle'; g.fillText(m.name, tx + 6, ty + 11.5);
    }
    return left;
  };
})();
