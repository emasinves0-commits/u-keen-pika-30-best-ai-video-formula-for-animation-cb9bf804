import os

ENTRY = (
    "CHAR:sheet milo.png(front/side/back,3expr,scarf CU;palette #E8912D/#2E9E5B/#3A6EA5);"
    "BLOCK='Milo, small orange tabby, big green eyes, blue knitted scarf';seed77031 CFG6.5 IPAdapter.85."
    "TEMPLATE:'[BLOCK],[ACTION],[LIGHT],Pixar 3D,9:16 1080x1920,24fps,slow push-in' "
    "neg:morph,limbs,eye/scarf change,text."
    "FLOW:1 ComfyUI sheet 2 still/scene:reject drift BEFORE animate 3 AnimateDiff 5s motion.9 "
    "4 ElevenLabs milo-warm-01(stab.7 sim.85) 5 Suno piano motif seed9 "
    "6 Resolve:ONE rain+motif bed across cuts,12f fade,-14LUFS."
    "SOUND:rain -18dB continuous;piano 72bpm C:S1 bars1-4,S2 +chime bar5,S3 full;meow=same sample,duck-12dB."
    "LIGHT(only light varies):S1 6500K grey,S2 lantern 3200K,S3 3800K;one LUT."
    "S1 [BLOCK] alone,gentle rain,unlit lantern."
    "S2 [BLOCK] lantern ignites gold,rain=sparkles,looks up."
    "S3 [BLOCK] shares light,3 sheet friends(silhouettes,no new faces),one umbrella."
    "CARRY:last frame N=first N+1+sheet;QC:hex/seed/voice/LUFS=sheet or regen,"
    "change ONE variable(motion-.1),never from drifted frame."
)


def main():
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(ENTRY)


if __name__ == "__main__":
    main()
