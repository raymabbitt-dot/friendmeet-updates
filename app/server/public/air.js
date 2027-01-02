// Strong noise suppression only understands sound up to 8 kHz and drops the rest, which makes voices dull.
// This lets the microphone's own highs back in, as far as the sound just below them was judged to be voice.
// Inputs: the highs, the band below them before cleaning, and the same band after cleaning.
registerProcessor('air', class extends AudioWorkletProcessor {
  before = 1e-9;
  after = 0;
  gain = 0;
  process([[high], [raw], [clean]], [[out]]) {
    if (!high || !raw || !clean) return true;
    for (let i = 0; i < out.length; i++) {
      // About 10 ms of memory.
      this.before += (raw[i] * raw[i] - this.before) * 0.002;
      this.after += (clean[i] * clean[i] - this.after) * 0.002;
      const want = Math.min(1, this.after / (this.before + 1e-9));
      this.gain += (want - this.gain) * (want > this.gain ? 0.005 : 0.001);
      // The filter that picks out the highs turns them upside down where they meet the voice, so turn them back.
      out[i] = -high[i] * this.gain;
    }
    return true;
  }
});
