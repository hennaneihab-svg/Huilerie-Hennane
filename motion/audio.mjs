import fs from 'node:fs';

/**
 * Generates a warm, restrained Mediterranean ambient score (48kHz stereo 16-bit WAV)
 * synchronized to the 5 scene transitions of the 20-second vertical launch film.
 */
export function generatePromoAudioWav(outputPath, durationSec = 20) {
  const sampleRate = 48000;
  const numChannels = 2;
  const numSamples = Math.floor(sampleRate * durationSec);
  const left = new Float32Array(numSamples);
  const right = new Float32Array(numSamples);

  // Scene hit timestamps (in seconds) matching promo-vertical.html
  const cues = [
    { t: 0.0, root: 146.83, chord: [146.83, 220.0, 293.66, 349.23] },  // D minor (1970 Sabra)
    { t: 3.8, root: 130.81, chord: [130.81, 196.0, 261.63, 329.63] },  // C major (Meule en pierre)
    { t: 8.0, root: 116.54, chord: [116.54, 174.61, 233.08, 293.66] }, // Bb major7 (Extraction a froid)
    { t: 12.2, root: 130.81, chord: [130.81, 196.0, 293.66, 329.63] }, // C add9 (Huile pure)
    { t: 16.2, root: 146.83, chord: [146.83, 220.0, 293.66, 369.99] }, // D major resolve (Signature)
  ];

  // Warm pad swells per scene
  for (let c = 0; c < cues.length; c++) {
    const cue = cues[c];
    const nextT = c < cues.length - 1 ? cues[c + 1].t : durationSec;
    const segLen = nextT - cue.t;
    const startIdx = Math.floor(cue.t * sampleRate);
    const endIdx = Math.min(numSamples, Math.floor((nextT + 1.2) * sampleRate));

    for (let i = startIdx; i < endIdx; i++) {
      const localT = (i - startIdx) / sampleRate;
      const attack = Math.min(1, localT / 0.85);
      const releaseStart = Math.max(0.5, segLen - 0.6);
      const release =
        localT > releaseStart ? Math.max(0, 1 - (localT - releaseStart) / 1.6) : 1;
      const env = attack * attack * (3 - 2 * attack) * (release * release);

      let sL = 0;
      let sR = 0;
      for (let k = 0; k < cue.chord.length; k++) {
        const f = cue.chord[k];
        const detuneL = 1 + (k - 1.5) * 0.0012;
        const detuneR = 1 - (k - 1.5) * 0.0012;
        const amp = k === 0 ? 0.22 : 0.11 / (k * 0.65);
        sL += Math.sin(2 * Math.PI * f * detuneL * localT) * amp;
        sR += Math.sin(2 * Math.PI * f * detuneR * localT) * amp;
        // Soft 2nd harmonic warmth
        sL += Math.sin(2 * Math.PI * f * 2 * detuneL * localT) * (amp * 0.16);
        sR += Math.sin(2 * Math.PI * f * 2 * detuneR * localT) * (amp * 0.16);
      }

      // Gentle plucked acoustic-like transient right at each scene handoff
      if (localT < 2.2) {
        const pluckEnv = Math.exp(-localT * 3.1) * Math.min(1, localT / 0.015);
        const fPluck = cue.chord[cue.chord.length - 1];
        const pluck =
          (Math.sin(2 * Math.PI * fPluck * localT) * 0.7 +
            Math.sin(2 * Math.PI * fPluck * 2 * localT) * 0.22 +
            Math.sin(2 * Math.PI * fPluck * 3 * localT) * 0.08) *
          pluckEnv *
          0.11;
        const pan = c % 2 === 0 ? 0.56 : 0.44;
        sL += pluck * pan;
        sR += pluck * (1 - pan);
      }

      left[i] += sL * env;
      right[i] += sR * env;
    }
  }

  // Master fade in/out + peak limiting around -3 dBFS (~ -16 LUFS)
  let peak = 0.001;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const fadeIn = Math.min(1, t / 0.4);
    const fadeOut = t > durationSec - 1.4 ? Math.max(0, (durationSec - t) / 1.4) : 1;
    const m = fadeIn * fadeOut * fadeOut;
    left[i] *= m;
    right[i] *= m;
    const a = Math.max(Math.abs(left[i]), Math.abs(right[i]));
    if (a > peak) peak = a;
  }

  const targetGain = 0.65 / peak;
  const dataSize = numSamples * numChannels * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * 2, 28);
  buffer.writeUInt16LE(numChannels * 2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, left[i] * targetGain));
    const r = Math.max(-1, Math.min(1, right[i] * targetGain));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outputPath, buffer);
}
