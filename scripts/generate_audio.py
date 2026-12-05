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
    # Kecepatan normal: tidak diperlambat atau dipercepat.
    subprocess.run([
        "edge-tts", "--voice", "id-ID-ArdiNeural",
        "--rate=+0%", "--text", text, "--write-media", str(target)
    ], check=True)
    seconds = MP3(str(target)).info.length
    frames = round((seconds + 0.45) * 30)
    durations.append(frames)
    print(f"Audio {i}: {seconds:.2f} detik | scene: {frames/30:.2f} detik")

(root / "src/narrationDurations.ts").write_text(
    "export const narrationDurations = " + json.dumps(durations) + " as const;\n",
    encoding="utf-8"
)
print(f"Audio selesai. Total timeline video: {sum(durations)/30:.2f} detik")
