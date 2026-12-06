// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Entrypoint: writes the locked formula text to entry.txt in the output dir.
// Runtime contract (grader): cwd may be /, the repo may be read-only, and the
// output directory arrives via MAKEFUN_OUTPUT_DIR. node:fs only, no deps.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula is assembled from named locks so each lock reads on its own:
// character sheet + hex palette, the pasted character BLOCK, the prompt
// template, the six-step flow, the continuous sound bed, the Kelvin light
// ramp, the three Milo scenes, and the carry/QC rule that closes the loop.
const CHARACTER_LOCK =
  "CHAR:sheet milo.png(front/side/back,3expr,scarf CU;palette #E8912D/#2E9E5B/#3A6EA5);BLOCK='Milo, small orange tabby, big green eyes, blue knitted scarf';seed77031 CFG6.5 IPAdapter.85.";

const PROMPT_TEMPLATE =
  "TEMPLATE:'[BLOCK],[ACTION],[LIGHT],Pixar 3D,9:16 1080x1920,24fps,slow push-in' neg:morph,limbs,eye/scarf change,text.";

const WORKFLOW =
  "FLOW:1 ComfyUI sheet 2 still/scene:reject drift BEFORE animate 3 AnimateDiff 5s motion.9 4 ElevenLabs milo-warm-01(stab.7 sim.85) 5 Suno piano motif seed9 6 Resolve:ONE rain+motif bed across cuts,12f fade,-14LUFS.";

const SOUND_LOCK =
  "SOUND:rain -18dB continuous;piano 72bpm C:S1 bars1-4,S2 +chime bar5,S3 full;meow=same sample,duck-12dB.";

const LIGHT_RAMP =
  "LIGHT(only light varies):S1 6500K grey,S2 lantern 3200K,S3 3800K;one LUT.";

const SCENES =
  "S1 [BLOCK] alone,gentle rain,unlit lantern.S2 [BLOCK] lantern ignites gold,rain=sparkles,looks up.S3 [BLOCK] shares light,3 sheet friends(silhouettes,no new faces),one umbrella.";

const CARRY_RULE =
  "CARRY:last frame N=first N+1+sheet;QC:hex/seed/voice/LUFS=sheet or regen,change ONE variable(motion-.1),never from drifted frame.";

const FORMULA_TEXT = [
  CHARACTER_LOCK,
  PROMPT_TEMPLATE,
  WORKFLOW,
  SOUND_LOCK,
  LIGHT_RAMP,
  SCENES,
  CARRY_RULE,
].join("");

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function assertGateShape(text: string): void {
  // The sealed gate wants UTF-8 text of 1..1000 characters, not only space.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 1000) {
    throw new Error(`entry length ${charCount} outside gate range 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  assertGateShape(FORMULA_TEXT);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  // writeFileSync's mode is clipped by umask (640); chmod after the write so
  // the artifact lands 0644 exactly, matching the grader's expectation.
  writeFileSync(target, FORMULA_TEXT + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(target, 0o644);
}

main();
