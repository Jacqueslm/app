#!/usr/bin/env node
/**
 * beatcut.mjs — build a music video that cuts on the song's actual beats.
 *
 *   node beatcut.mjs --song track.mp3 --clips ./clips --out ./artifacts/music-video
 *
 * Detects beats from the audio (spectral flux + tempo autocorrelation +
 * dynamic-programming beat tracking, then snaps each beat onto the nearest
 * real transient), plans shots that start and end on those beats, and renders
 * one 16:9 and one 9:16 file from the same cut plan.
 *
 * No fixed grid: shot lengths follow the music (2 beats on loud passages,
 * 4 on quiet ones), and every cut lands on a detected onset, quantized to the
 * nearest output frame so cuts never drift.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { measure } from "./verify-cuts.mjs";

/* ------------------------------------------------------------------ cli */

const argv = process.argv.slice(2);
const arg = (name, def = null) => {
  const i = argv.indexOf("--" + name);
  if (i === -1) return def;
  const v = argv[i + 1];
  return v === undefined || v.startsWith("--") ? true : v;
};
const flag = (name) => argv.includes("--" + name);

const SONG = arg("song");
const CLIPS = arg("clips");
const OUT = arg("out", "artifacts/music-video");
const FPS = Number(arg("fps", 30));
const SEED = Number(arg("seed", 7));
const FAST = Number(arg("fast-beats", 2)); // beats per shot, high energy
const SLOW = Number(arg("slow-beats", 4)); // beats per shot, low energy
const CRF = String(arg("crf", 19));
const PRESET = String(arg("preset", "veryfast"));
const TALL = String(arg("tall-mode", "blur")); // blur | crop
const MIN_SHOT = Number(arg("min-shot", 0.5));
const MAX_SHOT = Number(arg("max-shot", 3.6));
const VERIFY = !flag("no-verify");
const ANALYZE = flag("analyze");
const NAME = arg("name", null);

if (!SONG || !CLIPS || SONG === true || CLIPS === true) {
  console.error(`
usage: node beatcut.mjs --song <audio> --clips <dir|file,file> [options]

  --out DIR         output folder (default artifacts/music-video)
  --name STEM       output filename stem (default: song filename)
  --fps N           frame rate (default 30)
  --fast-beats N    beats per shot on loud sections (default 2)
  --slow-beats N    beats per shot on quiet sections (default 4)
  --min-shot S      shortest shot in seconds (default 0.5)
  --max-shot S      longest shot in seconds (default 3.6)
  --seed N          clip ordering seed (default 7)
  --crf N           x264 quality, lower = better (default 19)
  --preset NAME     x264 preset (default veryfast)
  --tall-mode M     9:16 framing: blur (fill behind) or crop (default blur)
  --analyze         print tempo/beats only, render nothing
  --no-verify       skip the cut-timing check
`);
  process.exit(2);
}

/* ------------------------------------------------------------ binaries */

function findBin(kind) {
  const env = process.env[kind === "ffmpeg" ? "FFMPEG" : "FFPROBE"];
  if (env && fs.existsSync(env)) return env;
  const here = path.dirname(new URL(import.meta.url).pathname);
  const plat = process.platform, arch = process.arch === "x64" ? "x64" : process.arch;
  const sub = kind === "ffprobe"
    ? [path.join("ffprobe-static", "bin", plat, arch, "ffprobe"), path.join("ffprobe-static", "bin", plat, arch, "ffprobe.exe")]
    : [path.join("ffmpeg-static", "ffmpeg"), path.join("ffmpeg-static", "ffmpeg.exe")];

  for (const base of [path.join(here, "node_modules"), path.join(os.tmpdir(), "vidtools", "node_modules")]) {
    for (const s of sub) {
      const p = path.join(base, s);
      if (fs.existsSync(p)) return p;
    }
  }
  const which = spawnSync("which", [kind], { encoding: "utf8" });
  if (which.status === 0 && which.stdout.trim()) return which.stdout.trim();
  console.error(`[beatcut] ${kind} not found. Run: npm install --prefix ${here}`);
  process.exit(3);
}

const FFMPEG = findBin("ffmpeg");
const FFPROBE = findBin("ffprobe");

/* -------------------------------------------------------------- helpers */

function run(bin, args, opts = {}) {
  const r = spawnSync(bin, args, { maxBuffer: 512 * 1024 * 1024, ...opts });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    const err = (r.stderr || "").toString().trim();
    throw new Error(`${path.basename(bin)} failed (${r.status})\n${err.slice(-2000)}`);
  }
  return r;
}

function probe(file) {
  const r = run(FFPROBE, [
    "-v", "error", "-print_format", "json",
    "-show_format", "-show_streams", file,
  ]);
  const j = JSON.parse(r.stdout.toString());
  const v = (j.streams || []).find((s) => s.codec_type === "video") || null;
  const a = (j.streams || []).find((s) => s.codec_type === "audio") || null;
  const dur = Number(j.format?.duration || v?.duration || a?.duration || 0);
  return { dur, v, a, format: j.format };
}

const mulberry32 = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rng = mulberry32(SEED * 2654435761 % 4294967296);

const fmt = (n, d = 3) => n.toFixed(d);

/* ---------------------------------------------------------------- audio */

const SR = 22050;

function decode(song) {
  const r = run(FFMPEG, [
    "-v", "error", "-i", song,
    "-ac", "1", "-ar", String(SR), "-f", "f32le", "-",
  ], { maxBuffer: 1024 * 1024 * 1024 });
  const buf = r.stdout;
  const n = Math.floor(buf.length / 4);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = buf.readFloatLE(i * 4);
  return out;
}

const FFT_N = 1024;
const HOP = 256;
const ENV_RATE = SR / HOP; // 86.13 frames per second

function fft(re, im, n) {
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let t = re[i]; re[i] = re[j]; re[j] = t;
      t = im[i]; im[i] = im[j]; im[j] = t;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len >> 1; k++) {
        const ur = re[i + k], ui = im[i + k];
        const jr = i + k + (len >> 1);
        const vr = re[jr] * cr - im[jr] * ci;
        const vi = re[jr] * ci + im[jr] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi;
        re[jr] = ur - vr; im[jr] = ui - vi;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = ncr;
      }
    }
  }
}

/** Spectral-flux onset envelope, half-wave rectified and z-scored. */
function onsetEnvelope(samples) {
  const win = new Float32Array(FFT_N);
  for (let i = 0; i < FFT_N; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / FFT_N);

  const frames = Math.max(0, Math.floor((samples.length - FFT_N) / HOP));
  const flux = new Float32Array(frames);
  const re = new Float32Array(FFT_N);
  const im = new Float32Array(FFT_N);
  const prev = new Float32Array(FFT_N / 2);
  const cur = new Float32Array(FFT_N / 2);

  // 43 Hz .. 11 kHz — skip DC and the very top where cymbals smear.
  const lo = 2, hi = FFT_N / 2;

  for (let f = 0; f < frames; f++) {
    const off = f * HOP;
    for (let i = 0; i < FFT_N; i++) {
      re[i] = samples[off + i] * win[i];
      im[i] = 0;
    }
    fft(re, im, FFT_N);
    let sum = 0;
    for (let k = lo; k < hi; k++) {
      cur[k] = Math.log1p(Math.hypot(re[k], im[k]) * 4);
      const d = cur[k] - prev[k];
      if (d > 0) sum += d;
    }
    flux[f] = sum;
    prev.set(cur);
  }

  // Remove the slow-moving average so sustained pads do not register.
  const w = Math.round(ENV_RATE * 0.45);
  const env = new Float32Array(frames);
  let mean = 0;
  for (let f = 0; f < frames; f++) mean += flux[f];
  mean /= Math.max(1, frames);
  const prefix = new Float64Array(frames + 1);
  for (let f = 0; f < frames; f++) prefix[f + 1] = prefix[f] + flux[f];
  for (let f = 0; f < frames; f++) {
    const a = Math.max(0, f - w), b = Math.min(frames, f + w + 1);
    const local = (prefix[b] - prefix[a]) / (b - a);
    env[f] = Math.max(0, flux[f] - Math.max(local, mean * 0.4));
  }

  let sq = 0;
  for (let f = 0; f < frames; f++) sq += env[f] * env[f];
  const sd = Math.sqrt(sq / Math.max(1, frames)) || 1;
  let peak = 0;
  for (let f = 0; f < frames; f++) {
    env[f] /= sd;
    if (env[f] > peak) peak = env[f];
  }
  const scale = peak > 0 ? 1 / peak : 1;
  for (let f = 0; f < frames; f++) env[f] *= scale;
  return env;
}

/** Tempo by autocorrelating the onset envelope, folded into 70–175 BPM. */
function estimateTempo(env) {
  const lagMin = Math.max(2, Math.round((ENV_RATE * 60) / 200));
  const lagMax = Math.round((ENV_RATE * 60) / 55);
  const scores = new Map();
  for (let lag = lagMin; lag <= lagMax; lag++) {
    let s = 0;
    for (let t = 0; t + lag < env.length; t++) s += env[t] * env[t + lag];
    scores.set(lag, s / (env.length - lag));
  }
  let bestLag = lagMin, best = -Infinity;
  for (const [lag, s] of scores) if (s > best) { best = s; bestLag = lag; }

  // Parabolic refinement around the winning lag.
  const a = scores.get(bestLag - 1), b = scores.get(bestLag), c = scores.get(bestLag + 1);
  let lag = bestLag;
  if (a !== undefined && c !== undefined && a - 2 * b + c !== 0) {
    lag = bestLag + (0.5 * (a - c)) / (a - 2 * b + c);
  }

  let bpm = (ENV_RATE * 60) / lag;
  while (bpm < 70) bpm *= 2;
  while (bpm > 175) bpm /= 2;
  return { bpm, period: lag };
}

/** Ellis-style dynamic-programming beat tracker. */
function trackBeats(env, period) {
  const T = env.length;
  const lambda = 9;
  const cum = new Float64Array(T);
  const back = new Int32Array(T).fill(-1);
  const tauMin = Math.max(2, Math.round(period * 0.55));
  const tauMax = Math.round(period * 1.8);

  for (let t = 0; t < T; t++) {
    let best = env[t];
    let bestIdx = -1;
    for (let tau = tauMin; tau <= tauMax; tau++) {
      const tx = t - tau;
      if (tx < 0) break;
      const ratio = tau / period;
      const score = cum[tx] - lambda * Math.log(ratio) * Math.log(ratio);
      if (score > best) { best = score; bestIdx = tx; }
    }
    cum[t] = best;
    back[t] = bestIdx;
  }

  // Last beat: strongest cumulative score in the final period.
  let end = T - 1;
  let endScore = -Infinity;
  for (let t = Math.max(0, T - Math.round(period * 1.1)); t < T; t++) {
    if (cum[t] > endScore) { endScore = cum[t]; end = t; }
  }
  const beats = [];
  let t = end;
  while (t >= 0) {
    beats.push((t * HOP) / SR);
    t = back[t];
  }
  beats.reverse();
  return beats;
}

/** Nudge each beat onto the nearest real transient (local onset peak). */
function snapBeats(env, beats, window = 0.07) {
  const w = Math.round(window * ENV_RATE);
  const out = [];
  for (const b of beats) {
    const f = Math.round(b * ENV_RATE);
    let bestF = f, best = -Infinity;
    for (let i = Math.max(0, f - w); i <= Math.min(env.length - 1, f + w); i++) {
      if (env[i] > best) { best = env[i]; bestF = i; }
    }
    out.push((bestF * HOP) / SR);
  }
  // Keep monotonic and at least 120 ms apart.
  const clean = [];
  for (const b of out) {
    if (!clean.length || b - clean[clean.length - 1] > 0.12) clean.push(b);
  }
  return clean;
}

function energyBetween(env, a, b) {
  const ia = Math.max(0, Math.round(a * ENV_RATE));
  const ib = Math.min(env.length, Math.round(b * ENV_RATE));
  let s = 0;
  for (let i = ia; i < ib; i++) s += env[i];
  return s / Math.max(1, ib - ia);
}

/* ---------------------------------------------------------------- shots */

function quantize(t) {
  return Math.round(t * FPS) / FPS;
}

function planShots(marks, env, duration) {
  const energy = [];
  for (let i = 0; i < marks.length - 1; i++) energy.push(energyBetween(env, marks[i], marks[i + 1]));
  const sorted = [...energy].sort((x, y) => x - y);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;

  const shots = [];
  let i = 0;
  while (i < marks.length - 1) {
    const step = energy[i] > median ? FAST : SLOW;
    let j = Math.min(i + step, marks.length - 1);
    while (marks[j] - marks[i] < MIN_SHOT && j < marks.length - 1) j++;
    while (marks[j] - marks[i] > MAX_SHOT && j > i + 1) j--;
    const start = marks[i], end = marks[j];
    if (end - start >= 0.2) shots.push({ start, end, energy: energy[i] > median });
    i = j;
  }

  // Absorb a runt tail shot into the one before it.
  const last = shots[shots.length - 1];
  if (last && duration - last.start < 0.32 && shots.length > 1) {
    const prev = shots[shots.length - 2];
    prev.end = last.end;
    shots.pop();
  }
  return shots;
}

/* ---------------------------------------------------------------- clips */

const VIDEO_EXT = /\.(mp4|mov|m4v|webm|mkv|avi|mpg|mpeg)$/i;

function listClips(spec) {
  let files = [];
  if (fs.statSync(spec).isDirectory()) {
    files = fs.readdirSync(spec).filter((f) => VIDEO_EXT.test(f)).sort()
      .map((f) => path.join(spec, f));
  } else {
    files = spec.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (!files.length) throw new Error(`no video clips found in ${spec}`);
  return files.map((f) => {
    const p = probe(f);
    if (!p.v) throw new Error(`not a video: ${f}`);
    return { path: f, dur: p.dur, w: p.v.width, h: p.v.height };
  });
}

function assign(clips, shots) {
  const deck = [...clips];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  let k = 0;
  const used = new Map();
  return shots.map((s) => {
    let clip = deck[k % deck.length];
    k++;
    const uses = (used.get(clip.path) || 0) + 1;
    used.set(clip.path, uses);
    const dur = s.end - s.start;
    const room = Math.max(0, clip.dur - dur - 0.1);
    const frac = ((uses * 0.37 + rng() * 0.35) % 1);
    const inPoint = quantize(room > 0 ? frac * room : 0);
    return { ...s, clip, in: inPoint };
  });
}

/* --------------------------------------------------------------- render */

function render(clipList, shots, song, totalFrames, width, height, outFile) {
  const duration = totalFrames / FPS;
  const inputs = [];
  const filters = [];
  const total = duration;
  const tall = height > width;

  shots.forEach((s, i) => {
    const dur = s.end - s.start;
    const loop = s.clip.dur < s.in + dur + 0.25;
    if (loop) inputs.push("-stream_loop", "-1");
    inputs.push("-i", s.clip.path);

    // Exact integer frame count per shot: sum(frames) == round(total * FPS), so
    // no shot can lose a partial frame and push later cuts behind the music.
    const nFrames = Math.round(s.end * FPS) - Math.round(s.start * FPS);
    const head = [
      `trim=start=${fmt(s.in, 4)}`,
      "setpts=PTS-STARTPTS",
      `fps=${FPS}`,
      `trim=end_frame=${nFrames}`,
      "setpts=PTS-STARTPTS",
    ];
    const grade =
      "eq=contrast=1.05:saturation=1.10:brightness=-0.005," +
      "unsharp=5:5:0.35:5:5:0.0,noise=alls=4:allf=t,format=yuv420p";

    if (!tall) {
      filters.push(`[${i}:v]${head.join(",")},` +
        `scale=${width}:${height}:force_original_aspect_ratio=increase,` +
        `crop=${width}:${height},setsar=1,${grade}[v${i}]`);
      return;
    }

    if (TALL === "crop") {
      filters.push(`[${i}:v]${head.join(",")},` +
        `scale=${width}:${height}:force_original_aspect_ratio=increase,` +
        `crop=${width}:${height},setsar=1,${grade}[v${i}]`);
      return;
    }

    // 9:16 from landscape: sharp full-width picture over a blurred fill, so the
    // subject is not a 1.8x upscale of a centre crop.
    const fgH = Math.round((width * 9) / 16);
    filters.push(
      `[${i}:v]${head.join(",")},split=2[s${i}a][s${i}b]`
    );
    filters.push(
      `[s${i}a]scale=${width}:${height}:force_original_aspect_ratio=increase,` +
      `crop=${width}:${height},gblur=sigma=40,eq=brightness=0.015:saturation=1.15[bg${i}]`
    );
    filters.push(
      `[s${i}b]scale=${width}:${fgH}:force_original_aspect_ratio=increase,` +
      `crop=${width}:${fgH}[fg${i}]`
    );
    filters.push(
      `[bg${i}][fg${i}]overlay=(W-w)/2:(H-h)/2,setsar=1,${grade}[v${i}]`
    );
  });

  filters.push(`${shots.map((_, i) => `[v${i}]`).join("")}concat=n=${shots.length}:v=1:a=0[cat]`);
  filters.push(
    `[cat]fade=t=in:st=0:d=0.5,fade=t=out:st=${fmt(Math.max(0, total - 0.9), 3)}:d=0.9[vout]`
  );

  const songIndex = shots.length;
  const args = [
    "-y", ...inputs, "-i", song,
    "-filter_complex", filters.join(";"),
    "-map", "[vout]", "-map", `${songIndex}:a`,
    "-c:v", "libx264", "-preset", PRESET, "-crf", CRF,
    "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p",
    "-r", String(FPS), "-g", String(FPS * 2),
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
    "-t", fmt(total, 3), "-movflags", "+faststart",
    outFile,
  ];
  run(FFMPEG, args);
  return outFile;
}

/** Frame-exact cut check: where the picture really changes vs. the plan. */
function measureCuts(file, planned) {
  const m = measure(file, planned, FPS, FFMPEG);
  return {
    planned: planned.length,
    medianOffsetFrames: m.medianOffsetFrames,
    medianOffsetMs: Math.round((m.medianOffsetFrames / FPS) * 1000),
    within1Frame: m.within1Frame,
    worstOffsetFrames: m.worstOffsetFrames,
  };
}

/* ----------------------------------------------------------------- main */

const t0 = Date.now();
const songInfo = probe(SONG);
const duration = songInfo.dur;
if (!songInfo.a) throw new Error("song has no audio stream");
console.log(`[beatcut] song ${path.basename(SONG)} — ${fmt(duration, 2)}s`);

const samples = decode(SONG);
console.log(`[beatcut] decoded ${(samples.length / SR).toFixed(2)}s @ ${SR} Hz`);

const env = onsetEnvelope(samples);
const { bpm } = estimateTempo(env);
const rawBeats = trackBeats(env, (ENV_RATE * 60) / bpm);
const beats = snapBeats(env, rawBeats).filter((b) => b > 0.05 && b < duration - 0.05);
console.log(`[beatcut] tempo ${bpm.toFixed(1)} BPM, ${beats.length} beats detected`);

if (ANALYZE) {
  const gaps = beats.slice(1).map((b, i) => b - beats[i]);
  gaps.sort((a, b) => a - b);
  const gapsOut = [10, 50, 90].map((p) => gaps[Math.floor((gaps.length - 1) * (p / 100))]);
  console.log(JSON.stringify({
    song: SONG, duration: Number(duration.toFixed(3)), bpm: Number(bpm.toFixed(2)),
    beats: beats.length,
    beatGapMs: { p10: Math.round(gapsOut[0] * 1000), p50: Math.round(gapsOut[1] * 1000), p90: Math.round(gapsOut[2] * 1000) },
    firstBeats: beats.slice(0, 12).map((b) => Number(b.toFixed(3))),
  }, null, 2));
  process.exit(0);
}

// Cut marks: 0, every beat, end. Quantized to the output frame grid so the
// render never drifts away from the music.
const marks = [0];
for (const b of beats) {
  const q = quantize(b);
  if (q > marks[marks.length - 1] + 0.12 && q < duration - 0.12) marks.push(q);
}
marks.push(quantize(duration));

// A gap with no detected beat (ambient intro, breakdown) has nothing to cut on,
// so split it evenly rather than holding one shot for ten seconds.
for (let i = marks.length - 2; i >= 0; i--) {
  const gap = marks[i + 1] - marks[i];
  if (gap > MAX_SHOT * 1.5) {
    const parts = Math.ceil(gap / MAX_SHOT);
    const step = gap / parts;
    const extra = [];
    for (let k = 1; k < parts; k++) extra.push(quantize(marks[i] + k * step));
    marks.splice(i + 1, 0, ...extra);
  }
}

const shots = planShots(marks, env, marks[marks.length - 1]);
const clips = listClips(CLIPS);
const plan = assign(clips, shots);

const stem = NAME || path.basename(SONG).replace(/\.[^.]+$/, "");
fs.mkdirSync(OUT, { recursive: true });

const wide = path.join(OUT, `${stem}-16x9.mp4`);
const tall = path.join(OUT, `${stem}-9x16.mp4`);

console.log(`[beatcut] ${plan.length} shots, ${clips.length} clips — rendering 16:9 ${wide}`);
const totalFrames = Math.round(marks[marks.length - 1] * FPS);
const tRender = Date.now();
render(clips, plan, SONG, totalFrames, 1920, 1080, wide);
console.log(`[beatcut] 16:9 done in ${((Date.now() - tRender) / 1000).toFixed(0)}s — rendering 9:16`);
render(clips, plan, SONG, totalFrames, 1080, 1920, tall);

const plannedCuts = plan.slice(1).map((s) => s.start);
const report = {
  song: SONG,
  duration: Number(duration.toFixed(3)),
  bpm: Number(bpm.toFixed(2)),
  beats: beats.length,
  shots: plan.length,
  meanShot: Number((plan.reduce((a, s) => a + (s.end - s.start), 0) / plan.length).toFixed(3)),
  outputs: [wide, tall],
  cuts: plannedCuts,
};
if (VERIFY) {
  report.verify = { wide: measureCuts(wide, plannedCuts), tall: measureCuts(tall, plannedCuts) };
}
fs.writeFileSync(path.join(OUT, `${stem}-beats.json`), JSON.stringify(report, null, 2));

console.log(`[beatcut] ${JSON.stringify(report.verify || {}, null, 2)}`);
for (const f of [wide, tall]) {
  const p = probe(f);
  console.log(
    `[beatcut] ${path.basename(f)}  ${p.v.width}x${p.v.height}  ${fmt(p.dur, 2)}s  ` +
    `${(fs.statSync(f).size / 1048576).toFixed(1)} MB  audio=${p.a?.codec_name}`
  );
}
console.log(`[beatcut] total ${((Date.now() - t0) / 1000).toFixed(0)}s`);
