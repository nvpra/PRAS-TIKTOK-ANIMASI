import asyncio, json, math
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
    communicate = edge_tts.Communicate(text, "id-ID-ArdiNeural", rate="+0%", boundary="WordBoundary")
    audio_parts, words = [], []
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_parts.append(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start = chunk["offset"] / 10_000_000
            length = chunk["duration"] / 10_000_000
            words.append({"text": chunk["text"], "start": round(start, 3), "end": round(start + length, 3)})
    target.write_bytes(b"".join(audio_parts))
    seconds = MP3(str(target)).info.length

    if not words:
        raise RuntimeError(f"Audio {index}: Edge TTS tidak menghasilkan timestamp kata; render dihentikan agar caption tidak memakai perkiraan.")

    # Durasi adegan mengikuti durasi audio; tidak ada jeda perkiraan tambahan.
    frames = math.ceil(seconds * 30)
    return frames, words, seconds

async def main():
    for i, text in enumerate(scenes, start=1):
        frames, words, seconds = await make_scene(i, text)
        durations.append(frames)
        all_words.append(words)
        print(f"Audio {i}: {seconds:.3f}s, {frames} frame, {len(words)} kata bertiming")
    (root / "src/narrationDurations.ts").write_text(
        "export const narrationDurations = " + json.dumps(durations, ensure_ascii=False) + " as const;\n",
        encoding="utf-8"
    )
    (root / "src/narrationWords.ts").write_text(
        "export const narrationWords = " + json.dumps(all_words, ensure_ascii=False) + " as const;\n",
        encoding="utf-8"
    )
    print(f"Audio dan timing kata selesai. Total: {sum(durations)/30:.3f}s")

asyncio.run(main())
