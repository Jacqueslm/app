#!/usr/bin/env node
/**
 * verify-cuts.mjs — does the picture actually change on the planned beats?
 *
 * For every planned cut it pulls 21 frames around that time in one ffmpeg pass,
 * then finds the frame boundary with the largest content change. A cut that
 * lands on the beat peaks at offset 0.
 *
 *   node verify-cuts.mjs video.mp4 plan-beats.json 30
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

function bin(kind) {
  const env = process.env[kind === "ffmpeg" ? "FFMPEG" : "FFPROBE"];
  if (env && fs.existsSync(env)) return env;
  const here = path.dirname(new URL(import.meta.url).pathname);
  const plat = process.platform, arch = process.arch;
  const sub = kind === "ffprobe"
    ? path.join("ffprobe-static", "bin", plat, arch, "ffprobe")
    : path.join("ffmpeg-static", "ffmpeg");
  for (const base of [path.join(here, "node_modules"), path.join(os.tmpdir(), "vidtools", "node_modules")]) {
    const p = path.join(base, sub);
    if (fs.existsSync(p)) return p;
  }
  const which = spawnSync("which", [kind], { encoding: "utf8" });
  return which.status === 0 ? which.stdout.trim() : kind;
}

const FFPROBE = bin("ffprobe");

export function measure(file, cuts, fps, ffmpeg = bin("ffmpeg"), win = 10) {
  const W = 160, H = 90;
  const dur = Number(spawnSync(FFPROBE, [
    "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file,
  ], { encoding: "utf8" }).stdout.trim());
  const totalFrames = Math.round(dur * fps);

  const centers = cuts.map((c) => Math.round(c * fps));
  const wanted = new Set();
  for (const center of centers) {
    for (let k = -win; k <= win; k++) {
      const f = center + k;
      if (f >= 1 && f < totalFrames) wanted.add(f);
    }
  }
  const sorted = [...wanted].sort((a, b) => a - b);
  const index = new Map(sorted.map((f, i) => [f, i]));
  const sel = sorted.map((n) => `eq(n\\,${n})`).join("+");

  const r = spawnSync(ffmpeg, [
    "-v", "error", "-i", file, "-an",
    "-vf", `select='${sel}',scale=${W}:${H},format=gray`,
    "-vsync", "0", "-f", "rawvideo", "-",
  ], { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr?.toString().slice(-1200));

  const size = W * H;
  const buf = r.stdout;
  const frames = [];
  for (let i = 0; i + size <= buf.length; i += size) frames.push(buf.subarray(i, i + size));
  const mad = (a, b) => {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
    return s / a.length;
  };

  const rows = [];
  for (const center of centers) {
    let best = { delta: 0, score: -1 };
    const local = [];
    for (let off = -win; off <= win; off++) {
      const f = center + off;
      const prev = index.get(f - 1), cur = index.get(f);
      if (prev === undefined || cur === undefined) continue;
      const score = mad(frames[prev], frames[cur]);
      local.push(score);
      if (score > best.score) best = { delta: off, score };
    }
    const mean = local.reduce((a, x) => a + x, 0) / Math.max(1, local.length);
    rows.push({
      cut: Number((center / fps).toFixed(3)),
      offset: best.delta,
      peak: Number(best.score.toFixed(2)),
      contrast: Number((best.score / Math.max(mean, 0.01)).toFixed(2)),
    });
  }

  const offs = rows.map((r) => Math.abs(r.offset)).sort((a, b) => a - b);
  return {
    cuts: rows.length,
    medianOffsetFrames: offs[Math.floor(offs.length / 2)],
    within1Frame: rows.filter((r) => Math.abs(r.offset) <= 1).length,
    within2Frames: rows.filter((r) => Math.abs(r.offset) <= 2).length,
    worstOffsetFrames: offs[offs.length - 1],
    rows,
  };
}

if (process.argv[1] && process.argv[1].endsWith("verify-cuts.mjs")) {
  const [, , file, jsonPath, fpsArg] = process.argv;
  if (!file || !jsonPath) {
    console.error("usage: node verify-cuts.mjs <video> <plan-beats.json> [fps]");
    process.exit(2);
  }
  const plan = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  console.log(JSON.stringify({ file, ...measure(file, plan.cuts, Number(fpsArg || 30)) }, null, 2));
}
