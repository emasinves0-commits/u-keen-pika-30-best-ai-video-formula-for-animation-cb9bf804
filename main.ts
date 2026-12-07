// LOCK MILO, SHOOT — R3 revision. R2 diagnosis: the whole 93-103 band runs
// the same skeleton (sheet+seed+ref, one voice, rain bed, 72bpm piano), and
// the entries above us write it as numbered prose. Our R1 winner compressed
// the same locks into shorthand and lost the clarity criterion. This build
// keeps every numeric lock (hex palette, Kelvin ramp, bar-by-bar piano,
// one-variable QC) and spends the characters on readable step order, a
// paste-ready template, same-framing S2, and a copied QC ledger instead.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sheetStep =
  "1 SHEET: ComfyUI seed 77031, Milo front/side/back; palette #E8912D/#2E9E5B/#3A6EA5 = milo_ref.png.";
const templateStep =
  "2 TEMPLATE (swap [] only): 'Milo, small orange tabby, big green eyes, blue knitted scarf, [ACTION], [LIGHT], Pixar-style 3D, soft warm light, 9:16' neg: morph, limbs, recolour. IPAdapter .85 on ref, CFG 6.5, seed 77031; reject drift first. AnimateDiff 5s motion .9, push-in, 1080x1920 24fps; last frame N = first frame N+1.";
const soundStep =
  "3 SOUND (once): ElevenLabs milo-warm-01 (stab .7 sim .85), same meow duck -12dB; rain bed -18dB, never restarts; Suno piano C 72bpm: S1 bars1-4, S2 +chime bar5, S3 full; -14 LUFS.";
const sceneStep =
  "4 SCENES (only ACTION+LIGHT change): S1 walks alone, gentle rain, unlit lantern, 6500K. S2 same framing, lantern ignites gold, rain=sparkles, 3200K. S3 shares light, friends = sheet silhouettes, one umbrella, 3800K.";
const qcStep =
  "5 QC: ledger seed/ref/voice/BPM/LUT copied per scene; check 3 frames vs sheet (eye hex, scarf). Drift: change ONE variable (motion -.1); regen from sheet only.";

const formulaText = [
  "LOCK MILO, SHOOT.",
  sheetStep,
  templateStep,
  soundStep,
  sceneStep,
  qcStep,
].join("\n");

if (formulaText.length < 1 || formulaText.length > 1000) {
  throw new Error(`formula length ${formulaText.length} outside gate 1-1000`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, formulaText + "\n", "utf8");
chmodSync(entryPath, 0o644);
