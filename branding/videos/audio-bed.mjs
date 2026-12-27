import fs from 'node:fs';

/**
 * Generates an energetic, sunlit 112 BPM Maghrebi / Andalusian commercial groove
 * (48 kHz stereo PCM WAV) tailored for the 17.0s Huilerie Hennane flagship video:
 * - Warm resonant darbuka/bendir rhythm (doum-tek pulse + subtle handclaps)
 * - Bright acoustic Tlemcen oud motif in D Major / Mixolydian (celebratory & sunlit)
 * - Warm bouncy bassline entering on the Act 2 liquid-gold beat drop (8.5s)
 * - Smooth golden riser into 8.5s & graceful resonant chord resolve for the 14.0s-17.0s finale
 * Calibrated for ffmpeg loudnorm=I=-14:TP=-1.5:LRA=9.
 */
export function generateAdAudioWav(outputPath, durationSec = 17.0) {
  const sampleRate = 48000;
  const numSamples = Math.round(sampleRate * durationSec);
  const left = new Float32Array(numSamples);
  const right = new Float32Array(numSamples);

  const BPM = 112;
  const BEAT = 60 / BPM; // 0.535714s
  const HALF = BEAT / 2;

  // Deterministic PRNG for organic percussion/shaker noise (reproducible renders)
  let seed = 1970043;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  // Pre-build white-noise buffer for crisp darbuka teks, claps & shakers
  const noiseLen = sampleRate * 2;
  const noise = new Float32Array(noiseLen);
  for (let i = 0; i < noiseLen; i++) noise[i] = rand();

  // Helper to add a stereo sample safely
  const addStereo = (idx, lVal, rVal) => {
    if (idx < 0 || idx >= numSamples) return;
    left[idx] += lVal;
    right[idx] += rVal;
  };

  // 1. Resonant Bendir / Darbuka DOUM (warm organic skin pitch drop 108Hz -> 54Hz)
  function triggerDoum(tSec, gain = 0.42) {
    const start = Math.round(tSec * sampleRate);
    const len = Math.round(0.32 * sampleRate);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const dt = i / sampleRate;
      const freq = 54 + 58 * Math.exp(-dt * 26);
      phase += (2 * Math.PI * freq) / sampleRate;
      const env = Math.min(1, dt / 0.004) * Math.exp(-dt * 11.5);
      const click = Math.exp(-dt * 140) * noise[i % noiseLen] * 0.12;
      const s = (Math.sin(phase) * 0.92 + Math.sin(phase * 2.02) * 0.14 + click) * env * gain;
      addStereo(start + i, s, s);
    }
  }

  // 2. Crisp Darbuka TEK / Rim accent
  function triggerTek(tSec, gain = 0.22, pan = 0.18) {
    const start = Math.round(tSec * sampleRate);
    const len = Math.round(0.11 * sampleRate);
    const lG = 0.5 - pan * 0.5;
    const rG = 0.5 + pan * 0.5;
    for (let i = 0; i < len; i++) {
      const dt = i / sampleRate;
      const env = Math.min(1, dt / 0.002) * Math.exp(-dt * 38);
      const tone =
        Math.sin(2 * Math.PI * 640 * dt) * 0.45 +
        Math.sin(2 * Math.PI * 1480 * dt) * 0.35 +
        noise[i % noiseLen] * 0.45;
      const s = tone * env * gain;
      addStereo(start + i, s * lG * 2, s * rG * 2);
    }
  }

  // 3. Soft Mediterranean handclap / shaker layer
  function triggerClap(tSec, gain = 0.14, pan = -0.22) {
    const start = Math.round(tSec * sampleRate);
    const len = Math.round(0.095 * sampleRate);
    const lG = 0.5 - pan * 0.5;
    const rG = 0.5 + pan * 0.5;
    for (let i = 0; i < len; i++) {
      const dt = i / sampleRate;
      // Triple micro-burst for organic clap texture
      const burst =
        Math.exp(-Math.pow((dt - 0.006) / 0.004, 2)) +
        0.85 * Math.exp(-Math.pow((dt - 0.015) / 0.005, 2)) +
        0.95 * Math.exp(-dt * 32);
      const s = noise[(i + 512) % noiseLen] * burst * gain * 0.55;
      addStereo(start + i, s * lG * 2, s * rG * 2);
    }
  }

  // 4. Bright Andalusian / Tlemcen Oud Pluck (double-course shimmer)
  function triggerOud(tSec, freq, gain = 0.22, decayRate = 3.2, pan = 0.0) {
    const start = Math.round(tSec * sampleRate);
    const len = Math.round(Math.min(2.8, 7 / decayRate) * sampleRate);
    const lG = 0.5 - pan * 0.5;
    const rG = 0.5 + pan * 0.5;
    for (let i = 0; i < len; i++) {
      const dt = i / sampleRate;
      const atk = Math.min(1, dt / 0.007);
      const env = atk * Math.exp(-dt * decayRate);
      // Slight detuned double string (authentic oud course shimmer)
      const f2 = freq * 1.0018;
      const h1 = 0.52 * (Math.sin(2 * Math.PI * freq * dt) + Math.sin(2 * Math.PI * f2 * dt)) * 0.5;
      const h2 = 0.28 * Math.sin(2 * Math.PI * freq * 2 * dt) * Math.exp(-dt * 2.2);
      const h3 = 0.14 * Math.sin(2 * Math.PI * freq * 3 * dt) * Math.exp(-dt * 4.5);
      const h4 = 0.06 * Math.sin(2 * Math.PI * freq * 4 * dt) * Math.exp(-dt * 7.0);
      const pick = noise[i % noiseLen] * Math.exp(-dt * 220) * 0.14;
      const s = (h1 + h2 + h3 + h4 + pick) * env * gain;
      addStereo(start + i, s * lG * 2, s * rG * 2);
    }
  }

  // 5. Warm Acoustic Bass note
  function triggerBass(tSec, freq, durSec, gain = 0.24) {
    const start = Math.round(tSec * sampleRate);
    const len = Math.round(durSec * sampleRate);
    for (let i = 0; i < len; i++) {
      const dt = i / sampleRate;
      const atk = Math.min(1, dt / 0.015);
      const rel = Math.min(1, (durSec - dt) / 0.08);
      const env = atk * Math.max(0, rel) * Math.exp(-dt * 1.1);
      const s =
        (Math.sin(2 * Math.PI * freq * dt) * 0.8 +
          Math.sin(2 * Math.PI * freq * 2 * dt) * 0.2) *
        env *
        gain;
      addStereo(start + i, s, s);
    }
  }

  // 6. Golden Sun-Flash Swell / Liquid Shimmer Riser into key transitions
  function triggerRiser(endSec, durSec = 0.55, gain = 0.14) {
    const start = Math.round((endSec - durSec) * sampleRate);
    const len = Math.round(durSec * sampleRate);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const p = i / len;
      const freq = 260 + 820 * p * p;
      phase += (2 * Math.PI * freq) / sampleRate;
      const env = Math.pow(p, 2.2) * (1 - Math.max(0, (p - 0.94) / 0.06));
      const shimmer = (Math.sin(phase) * 0.5 + noise[(i * 3) % noiseLen] * 0.35) * env * gain;
      addStereo(start + i, shimmer * 0.95, shimmer * 1.05);
    }
  }

  // -------------------------------------------------------------------------
  // SCHEDULE PERCUSSION GROOVE (0.0s -> 14.0s, pulls back gracefully for Act 3 finale)
  // -------------------------------------------------------------------------
  const totalBeats = Math.floor(13.85 / BEAT);
  for (let b = 0; b <= totalBeats; b++) {
    const t = b * BEAT;
    const step = b % 4;
    const isAct2 = t >= 8.3;
    const energy = t < 1.8 ? 0.72 : isAct2 ? 1.05 : 0.9;

    // Classic Maghrebi/Andalusian syncopated pulse: DOUM on 1 & 2.5, TEK on 2, 3.5, 4
    if (step === 0) {
      triggerDoum(t, 0.40 * energy);
      triggerTek(t + HALF, 0.15 * energy, 0.2);
    } else if (step === 1) {
      triggerTek(t, 0.22 * energy, -0.18);
      if (t >= 1.6) triggerClap(t, 0.13 * energy, -0.22);
      triggerDoum(t + HALF, 0.34 * energy);
    } else if (step === 2) {
      triggerTek(t, 0.16 * energy, 0.25);
      triggerTek(t + HALF, 0.21 * energy, -0.2);
    } else if (step === 3) {
      triggerTek(t, 0.24 * energy, 0.16);
      if (t >= 1.6) triggerClap(t, 0.15 * energy, 0.22);
      triggerTek(t + HALF, 0.14 * energy, -0.15);
    }
  }

  // Decisive celebratory final DOUM on the Act 3 brand lock (14.0s)
  triggerDoum(8.50, 0.50);
  triggerDoum(11.20, 0.44);
  triggerDoum(14.00, 0.46);

  // Smooth golden risers right before the 3 major visual transitions
  triggerRiser(8.50, 0.55, 0.16);
  triggerRiser(11.20, 0.35, 0.11);
  triggerRiser(14.00, 0.45, 0.13);

  // -------------------------------------------------------------------------
  // SCHEDULE SUNNY TLEMCEN OUD MELODY (D Major / Mixolydian: D E F# G A B C# D)
  // -------------------------------------------------------------------------
  const N = {
    D3: 146.83, E3: 164.81, Fs3: 185.0, G3: 196.0, A3: 220.0, B3: 246.94,
    D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88, Cs5: 554.37, D5: 587.33, E5: 659.25, Fs5: 739.99,
  };

  const oudNotes = [
    // Act 1 Beat 1 (0.0s - 1.8s): Opening sunlit arpeggio
    { t: 0.05, f: N.D4, g: 0.24, d: 2.6, p: -0.18 },
    { t: 0.32, f: N.Fs4, g: 0.20, d: 3.0, p: 0.12 },
    { t: 0.58, f: N.A4, g: 0.24, d: 2.8, p: -0.10 },
    { t: 1.08, f: N.D5, g: 0.25, d: 2.4, p: 0.16 },
    { t: 1.48, f: N.A4, g: 0.18, d: 3.2, p: -0.14 },

    // Act 1 Beat 2 (1.8s - 3.6s): Facade reveal
    { t: 1.80, f: N.B4, g: 0.24, d: 2.6, p: 0.18 },
    { t: 2.15, f: N.A4, g: 0.20, d: 3.0, p: -0.12 },
    { t: 2.45, f: N.Fs4, g: 0.22, d: 2.8, p: 0.10 },
    { t: 2.95, f: N.G4, g: 0.22, d: 2.8, p: -0.16 },
    { t: 3.30, f: N.A4, g: 0.21, d: 3.0, p: 0.14 },

    // Act 1 Beat 3 (3.6s - 5.4s): Brisk courtyard walk
    { t: 3.60, f: N.D5, g: 0.25, d: 2.5, p: -0.18 },
    { t: 3.95, f: N.Cs5, g: 0.20, d: 3.0, p: 0.16 },
    { t: 4.28, f: N.B4, g: 0.22, d: 2.8, p: -0.10 },
    { t: 4.65, f: N.A4, g: 0.23, d: 2.6, p: 0.15 },
    { t: 5.05, f: N.Fs4, g: 0.21, d: 2.8, p: -0.14 },

    // Act 1 Beat 4 (5.4s - 6.8s): Whip glide past green gate
    { t: 5.40, f: N.G4, g: 0.22, d: 3.0, p: 0.18 },
    { t: 5.75, f: N.A4, g: 0.23, d: 2.8, p: -0.12 },
    { t: 6.10, f: N.B4, g: 0.24, d: 2.6, p: 0.14 },
    { t: 6.45, f: N.Cs5, g: 0.22, d: 2.8, p: -0.16 },

    // Act 1 Beat 5 (6.8s - 8.5s): Painted olive bottle slow-mo lock
    { t: 6.80, f: N.D5, g: 0.27, d: 2.0, p: 0.0 },
    { t: 7.35, f: N.A4, g: 0.21, d: 2.6, p: -0.18 },
    { t: 7.75, f: N.B4, g: 0.22, d: 2.6, p: 0.18 },
    { t: 8.12, f: N.Cs5, g: 0.24, d: 2.4, p: 0.0 },

    // Act 2 Beat 6 (8.5s - 11.2s): Liquid gold pour — full bright motif!
    { t: 8.50, f: N.D5, g: 0.30, d: 2.0, p: 0.0 },
    { t: 8.50, f: N.D4, g: 0.20, d: 2.2, p: -0.22 },
    { t: 8.95, f: N.Fs5, g: 0.24, d: 2.4, p: 0.20 },
    { t: 9.35, f: N.E5, g: 0.22, d: 2.6, p: -0.16 },
    { t: 9.75, f: N.D5, g: 0.24, d: 2.4, p: 0.14 },
    { t: 10.15, f: N.B4, g: 0.22, d: 2.6, p: -0.18 },
    { t: 10.55, f: N.A4, g: 0.24, d: 2.5, p: 0.16 },
    { t: 10.90, f: N.Cs5, g: 0.22, d: 2.6, p: -0.10 },

    // Act 2 Beat 7 (11.2s - 14.0s): Sunlit real bottles showcase
    { t: 11.20, f: N.D5, g: 0.28, d: 2.1, p: 0.0 },
    { t: 11.65, f: N.A4, g: 0.22, d: 2.6, p: -0.18 },
    { t: 12.05, f: N.B4, g: 0.24, d: 2.5, p: 0.18 },
    { t: 12.45, f: N.A4, g: 0.22, d: 2.6, p: -0.14 },
    { t: 12.85, f: N.Fs4, g: 0.24, d: 2.4, p: 0.12 },
    { t: 13.25, f: N.G4, g: 0.22, d: 2.6, p: -0.16 },
    { t: 13.60, f: N.A4, g: 0.25, d: 2.4, p: 0.10 },

    // Act 3 Brand Finale (14.0s - 17.0s): Warm resonant D Major 9 arpeggio resolve
    { t: 14.00, f: N.D4, g: 0.28, d: 1.15, p: -0.22 },
    { t: 14.04, f: N.A4, g: 0.24, d: 1.20, p: 0.20 },
    { t: 14.08, f: N.D5, g: 0.28, d: 1.10, p: 0.0 },
    { t: 14.48, f: N.Fs5, g: 0.20, d: 1.35, p: 0.22 },
    { t: 15.10, f: N.E5, g: 0.18, d: 1.45, p: -0.18 },
    { t: 15.55, f: N.D5, g: 0.26, d: 1.35, p: 0.0 },
  ];
  for (const n of oudNotes) {
    triggerOud(n.t, n.f, n.g, n.d, n.p);
  }

  // -------------------------------------------------------------------------
  // SCHEDULE WARM ACOUSTIC BASSLINE
  // -------------------------------------------------------------------------
  const bassNotes = [
    { t: 0.0, f: 73.42, d: 1.75, g: 0.20 },  // D2
    { t: 1.8, f: 98.00, d: 1.75, g: 0.21 },  // G2
    { t: 3.6, f: 110.0, d: 1.75, g: 0.21 },  // A2
    { t: 5.4, f: 98.00, d: 1.35, g: 0.21 },  // G2
    { t: 6.8, f: 110.0, d: 1.65, g: 0.22 },  // A2
    // Act 2 energetic bass bounce
    { t: 8.5, f: 73.42, d: 1.30, g: 0.27 },  // D2
    { t: 9.85, f: 123.47, d: 1.30, g: 0.25 },// B2
    { t: 11.2, f: 98.00, d: 1.35, g: 0.26 }, // G2
    { t: 12.6, f: 110.0, d: 1.35, g: 0.26 }, // A2
    // Act 3 warm sustain root
    { t: 14.0, f: 73.42, d: 2.85, g: 0.25 }, // D2
  ];
  for (const b of bassNotes) {
    triggerBass(b.t, b.f, b.d, b.g);
  }

  // Subtle sunny Mediterranean warm pad glue underneath (quiet, never muddy)
  const padFreqs = [
    { f: 146.83, amp: 0.045, pan: -0.2 }, // D3
    { f: 220.00, amp: 0.040, pan: 0.2 },  // A3
    { f: 369.99, amp: 0.025, pan: 0.0 },  // F#4 warm major glow
  ];
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const envIn = Math.min(1, t / 0.35);
    const envOut = Math.min(1, (durationSec - t) / 1.15);
    const masterEnv = Math.max(0, envIn * envOut);
    const swell = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.4 * t);

    let padL = 0;
    let padR = 0;
    for (const p of padFreqs) {
      const v = Math.sin(2 * Math.PI * p.f * t) * p.amp * swell;
      padL += v * (0.5 - p.pan * 0.5) * 2;
      padR += v * (0.5 + p.pan * 0.5) * 2;
    }

    left[i] = Math.tanh((left[i] + padL) * masterEnv * 1.15) * 0.82;
    right[i] = Math.tanh((right[i] + padR) * masterEnv * 1.15) * 0.82;
  }

  // Write 16-bit stereo PCM WAV
  const dataSize = numSamples * 4;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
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
