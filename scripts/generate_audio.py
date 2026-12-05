import asyncio, json, re, math
from pathlib import Path
import edge_tts
from mutagen.mp3 import MP3

root = Path(".")
public = root / "public"
public.mkdir(exist_ok=True)
scenes = json.loads((root / "scripts/narration-scenes.json").read_text(encoding="utf-8"))
durations, all_words = [], []

async def make_scene(index, text):
    target = public / f"narration-{index}.mp3"
    communicate = edge_tts.Communicate(text, "id-ID-ArdiNeural", rate="+0%")
    audio_parts, words = [], []
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_parts.append(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start = chunk["offset"] / 10_000_000
            length = chunk["duration"] / 10_000_000
            words.append({
                "text": chunk["text"],
                "start": round(start, 3),
                "end": round(start + length, 3)
            })
    target.write_bytes(b"".join(audio_parts))
    seconds = MP3(str(target)).info.length

    if not words:
        tokens = re.findall(r"\\S+", text)
        weights = [max(1, len(re.sub(r"[^\\w]", "", token))) for token in tokens]
        total = sum(weights) or 1
        cursor = 0.0
        for token, weight in zip(tokens, weights):
            start = seconds * cursor / total
            cursor += weight
            end = seconds * cursor / total
            words.append({"text": token, "start": round(start, 3), "end": round(end, 3)})

    # Gunakan durasi audio asli; jangan menambahkan jeda perkiraan per adegan.
    frames = math.ceil(seconds * 30)
    return frames, words, seconds

async def main():
    for i, text in enumerate(scenes, start=1):
        frames, words, seconds = await make_scene(i, text)
        durations.append(frames)
        all_words.append(words)
        print(f"Audio {i}: {seconds:.3f}s, {frames} frame, {len(words)} kata bertiming")
    (root / "src/narrationDurations.ts").write_text(
        "export const narrationDurations = " + json.dumps(durations, ensure_ascii=False) + " as const;\\n",
        encoding="utf-8"
    )
    (root / "src/narrationWords.ts").write_text(
        "export const narrationWords = " + json.dumps(all_words, ensure_ascii=False) + " as const;\\n",
        encoding="utf-8"
    )
    print(f"Audio dan timing kata selesai. Total: {sum(durations)/30:.3f}s")

asyncio.run(main())
