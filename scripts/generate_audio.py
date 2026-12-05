import json, math, subprocess
from pathlib import Path
from gtts import gTTS
from mutagen.mp3 import MP3
from faster_whisper import WhisperModel
root=Path("."); public=root/"public"; public.mkdir(exist_ok=True)
videos=json.loads((root/"scripts/production.json").read_text(encoding="utf-8"))
model=WhisperModel("base",device="cpu",compute_type="int8")
all_durations=[]; all_words=[]
for vi,v in enumerate(videos,1):
 ds=[]; ws=[]
 for si,text in enumerate(v["lines"],1):
  p=public/f"video-{vi}-narration-{si}.mp3"
  gTTS(text=text,lang="id",slow=False).save(str(p))
  temp=p.with_suffix(".fast.mp3")
  subprocess.run(["ffmpeg","-y","-i",str(p),"-filter:a","atempo=1.25","-vn",str(temp)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  temp.replace(p)
  seconds=MP3(str(p)).info.length
  segments,_=model.transcribe(str(p),language="id",word_timestamps=True,vad_filter=False,beam_size=5,initial_prompt=text,condition_on_previous_text=False)
  words=[]
  for seg in segments:
   for w in (seg.words or []):
    t=w.word.strip()
    if t: words.append({"text":t,"start":round(max(0,w.start),3),"end":round(max(w.start+0.02,w.end),3)})
  if not words: raise RuntimeError(f"Timestamp kosong: {vi}/{si}")
  ds.append(math.ceil(seconds*30)); ws.append(words)
  print(f"Scene {si}: {seconds:.2f}s, {len(words)} kata")
 all_durations.append(ds); all_words.append(ws)
(root/"src/narrationDurations.ts").write_text("export const narrationDurations = "+json.dumps(all_durations,ensure_ascii=False)+" as const;\n")
(root/"src/narrationWords.ts").write_text("export const narrationWords = "+json.dumps(all_words,ensure_ascii=False)+" as const;\n")
data=[{"id":v["id"],"compositionId":v["compositionId"],"title":v["title"],"scenes":[{"title":s[0],"kicker":s[1],"subtitle":s[2],"color":s[3],"tag":s[4]} for s in v["scenes"]]} for v in videos]
(root/"src/videoData.ts").write_text("export const videos = "+json.dumps(data,ensure_ascii=False)+" as const;\n")
print("Audio narasi dan caption kata demi kata selesai.")
