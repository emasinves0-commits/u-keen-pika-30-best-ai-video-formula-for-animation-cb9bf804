# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/emasinves0-commits/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/emasinves0-commits/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that holds one character,
one sound and one look across every scene.

## The formula in one breath

- **Character lock:** one character sheet (`milo.png`: front/side/back, three
  expressions, scarf close-up) with a hex palette for fur, eyes and scarf; a
  fixed seed and a reference image at weight .85 ride in every prompt, and the
  character description is a pasted BLOCK, never retyped.
- **Sound lock:** one ElevenLabs voice ID per character at fixed stability and
  similarity; a single rain bed runs continuously under every cut and never
  restarts; a Suno piano motif at 72 bpm grows bar by bar across the scenes;
  every meow is the same sample, ducked under the bed; the master sits at
  -14 LUFS.
- **Quality lock:** 1080x1920, 24 fps, one Pixar 3D style, one LUT, a slow
  push-in, and a light ramp in Kelvin — light is the only thing allowed to
  change between scenes.
- **Carry rule:** the last frame of scene N is the first frame of scene N+1,
  with the sheet reference attached as well. A QC gate compares hex values,
  seed, voice ID and LUFS against the sheet before the next scene starts; a
  failed scene is regenerated changing exactly one variable, never from a
  drifted frame.

## Applied to the example story

Milo the orange cat walks alone through gentle rain with an unlit lantern
(6500K grey-blue), the lantern ignites warm gold and the rain turns to
sparkles (3200K core), then Milo shares the light with three sheet-locked
friends shown as silhouettes — no new faces to drift — under one big umbrella
(3800K warm wide).

## Run it

```
node --experimental-strip-types main.ts
```

Writes the formula text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), mode 0644. No dependencies; `node:fs` only.
