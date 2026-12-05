import json, subprocess
from pathlib import Path
from mutagen.mp3 import MP3

root = Path(".")
public = root / "public"
public.mkdir(exist_ok=True)
scenes = json.loads((root / "scripts/narration-scenes.json").read_text(encoding="utf-8"))
durations = []
for i, text in enumerate(scenes, start=1):
    target = public / f"narration-{i}.mp3"
    subprocess.run([
        "edge-tts", "--voice", "id-ID-ArdiNeural", "--rate", "-18%",
        "--text", text, "--write-media", str(target)
    ], check=True)
    seconds = MP3(str(target)).info.length
    # Tambahkan jeda singkat agar perpindahan antarkalimat tidak terasa terburu-buru.
    frames = round((seconds + 0.65) * 30)
    durations.append(frames)
    print(f"Scene {i}: {seconds:.2f}s suara, {frames} frame termasuk jeda")
(root / "src/narrationDurations.ts").write_text(
    "export const narrationDurations = " + json.dumps(durations) + " as const;\n",
    encoding="utf-8"
)
print("Total durasi:", sum(durations) / 30, "detik")
