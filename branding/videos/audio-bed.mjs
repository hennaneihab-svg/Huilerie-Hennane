import fs from 'node:fs';

/**
 * Generates a warm, restrained Mediterranean harmonic acoustic bed (48 kHz stereo PCM WAV)
 * inspired by Tlemcen modal warmth (D Hijaz/Dorian drone + gentle plucked acoustic overtones)
 * calibrated for ffmpeg `loudnorm=I=-14:TP=-1.5:LRA=9`.
 */
export function generateAdAudioWav(outputPath, durationSec = 10.0) {
  const sampleRate = 48000;
  const numSamples = Math.round(sampleRate * durationSec);
  const left = new Float32Array(numSamples);
  const right = new Float32Array(numSamples);

  // Warm D-minor / Mediterranean modal frequencies (D2, A2, D3, F3, A3, E4)
  const padFreqs = [
    { f: 73.42, amp: 0.16, pan: 0.0 },   // D2 deep foundation
    { f: 110.0, amp: 0.12, pan: -0.15 }, // A2 warm fifth
    { f: 146.83, amp: 0.11, pan: 0.15 }, // D3 root
    { f: 174.61, amp: 0.07, pan: -0.25 },// F3 gentle minor third
    { f: 220.0, amp: 0.06, pan: 0.25 },  // A3 shimmer
  ];

  // Soft plucked oud-like accent notes aligned to visual beat cuts
  const plucks = durationSec <= 10.5
    ? [
        { t: 0.15, f: 293.66, amp: 0.18 }, // D4 opening
        { t: 1.50, f: 329.63, amp: 0.13 }, // E4
        { t: 3.00, f: 349.23, amp: 0.17 }, // F4 Beat 2
        { t: 4.50, f: 440.00, amp: 0.18 }, // A4 Beat 3 (presses)
        { t: 5.60, f: 392.00, amp: 0.12 }, // G4
        { t: 6.70, f: 349.23, amp: 0.16 }, // F4 Beat 4 (tanks)
        { t: 8.05, f: 293.66, amp: 0.20 }, // D4 Brand Outro resolution
      ]
    : [
        { t: 0.15, f: 293.66, amp: 0.18 },
        { t: 1.90, f: 329.63, amp: 0.13 },
        { t: 3.80, f: 349.23, amp: 0.17 },
        { t: 5.60, f: 440.00, amp: 0.18 },
        { t: 7.00, f: 392.00, amp: 0.12 },
        { t: 8.20, f: 349.23, amp: 0.16 },
        { t: 9.85, f: 293.66, amp: 0.20 },
      ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const envIn = Math.min(1, t / 0.45);
    const envOut = Math.min(1, (durationSec - t) / 0.95);
    const masterEnv = Math.max(0, envIn * envOut);

    let l = 0;
    let r = 0;

    // Warm breathing pad
    const swell = 0.86 + 0.14 * Math.sin(2 * Math.PI * 0.25 * t);
    for (const p of padFreqs) {
      const s =
        Math.sin(2 * Math.PI * p.f * t) * 0.8 +
        Math.sin(2 * Math.PI * p.f * 2 * t + 0.3) * 0.2;
      const v = s * p.amp * swell;
      l += v * (0.5 - p.pan * 0.5);
      r += v * (0.5 + p.pan * 0.5);
    }

    // Gentle plucked acoustic/oud harmonics
    for (const n of plucks) {
      const dt = t - n.t;
      if (dt < 0 || dt > 2.6) continue;
      const atk = Math.min(1, dt / 0.014);
      const decay = Math.exp(-dt * 2.4);
      const harmonic =
        Math.sin(2 * Math.PI * n.f * dt) * 0.65 +
        Math.sin(2 * Math.PI * n.f * 2 * dt) * 0.25 * Math.exp(-dt * 3.5) +
        Math.sin(2 * Math.PI * n.f * 3 * dt) * 0.10 * Math.exp(-dt * 5.0);
      const val = harmonic * n.amp * atk * decay;
      l += val * 0.52;
      r += val * 0.48;
    }

    left[i] = Math.tanh(l * masterEnv * 1.4) * 0.72;
    right[i] = Math.tanh(r * masterEnv * 1.4) * 0.72;
  }

  // Write 16-bit stereo PCM WAV
  const dataSize = numSamples * 4;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const ls = Math.max(-1, Math.min(1, left[i]));
    const rs = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(ls * 32767), offset);
    buf.writeInt16LE(Math.round(rs * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outputPath, buf);
}
