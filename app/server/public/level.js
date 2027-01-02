// Brings a microphone to a comfortable loudness without squashing the voice. The browser's own way of doing this turns
// quiet words up as they are said, which flattens speech and makes the background swell. This learns how loud someone
// usually talks, moves slowly, and holds still while they're silent. Peaks are caught just before they would distort.
const TARGET = -21.5; // dB, averaged over speech
const MOST = 28;
const CEILING = 0.89;
const dB = (power) => 10 * Math.log10(power + 1e-10);
registerProcessor('level', class extends AudioWorkletProcessor {
  sum = 0; n = 0;
  floor = -60;
  voice = null;
  heard = 0; // seconds of speech so far
  want = 0;
  gain = 0;
  ahead = new Float32Array(Math.round(sampleRate * 0.005));
  at = 0;
  limit = 1;
  hold = 0;
  process([[mic]], [[out]]) {
    if (!mic) return true;
    for (const s of mic) this.sum += s * s;
    this.n += mic.length;
    if (this.n >= sampleRate / 50) {
      const level = dB(this.sum / this.n), step = this.n / sampleRate;
      this.sum = this.n = 0;
      // The quietest recent sound is the background. It may only creep up.
      this.floor = level < this.floor ? Math.max(-80, this.floor + (level - this.floor) * 0.2) : this.floor + 2 * step;
      if (level > -65 && level > this.floor + 12) {
        const power = 10 ** (level / 10);
        this.heard += step;
        // Quick to find the level at first, then steady.
        this.voice = this.voice === null ? power : this.voice + (power - this.voice) * Math.min(1, step / Math.min(4, Math.max(0.4, this.heard)));
        this.want = Math.min(MOST, Math.max(-9, TARGET - dB(this.voice)));
        const fast = this.heard < 3 ? 14 : this.want < this.gain ? 4 : 2.5; // dB a second
        this.gain += Math.max(-fast * step, Math.min(fast * step, this.want - this.gain));
      }
    }
    const times = 10 ** (this.gain / 20);
    for (let i = 0; i < out.length; i++) {
      const now = mic[i] * times;
      const need = Math.abs(now) > CEILING ? CEILING / Math.abs(now) : 1;
      // Comes down within the 5 ms this looks ahead, and lets go over a fifth of a second.
      if (need <= this.hold || this.left <= 0) { if (need < 1 || this.left <= 0) { this.hold = need; this.left = this.ahead.length + 1; } }
      this.left--;
      this.limit += (Math.min(this.hold, 1) - this.limit) * (this.hold < this.limit ? 0.025 : 0.0001);
      out[i] = Math.max(-0.98, Math.min(0.98, this.ahead[this.at] * this.limit));
      this.ahead[this.at] = now;
      this.at = (this.at + 1) % this.ahead.length;
    }
    return true;
  }
  left = 0;
});
