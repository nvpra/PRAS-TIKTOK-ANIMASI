import math, random, wave
from pathlib import Path

out = Path("public")
out.mkdir(exist_ok=True)
rate = 44100
random.seed(12)

def make(name, freqs, duration=0.85, noise=0.0, sweep=None):
    frames = int(rate * duration)
    samples = []
    for i in range(frames):
        t = i / rate
        x = t / duration
        env = (1 - x) ** 2.2
        value = 0.0
        for f, amp in freqs:
            hz = (f + (sweep or 0) * x)
            value += amp * math.sin(2 * math.pi * hz * t)
        if noise:
            value += noise * (random.random() * 2 - 1)
        samples.append(max(-1, min(1, value * env * 0.72)))
    with wave.open(str(out / name), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(rate)
        wav.writeframes(b"".join(int(s * 32767).to_bytes(2, "little", signed=True) for s in samples))

make("sfx-1.wav", [(1150,.45),(1850,.2)], .28, .025)             # camera click
make("sfx-2.wav", [(660,.3),(990,.3),(1320,.2)], .75)             # coin/chime
make("sfx-3.wav", [(880,.25),(1320,.25),(1760,.18)], .9, .015)    # sparkle
make("sfx-4.wav", [(120,.2),(260,.22)], .85, .10, 500)            # rising whoosh
make("sfx-5.wav", [(520,.35),(780,.22)], .5, .025)                # soft pop
make("sfx-6.wav", [(220,.3),(440,.25),(880,.15)], .9, .02, 650)   # launch
make("sfx-7.wav", [(330,.25),(660,.3),(990,.18)], .72, .02)       # social pulse
make("sfx-8.wav", [(180,.25),(360,.25),(720,.2)], .95, .05, 420)  # money drop
make("sfx-9.wav", [(440,.25),(660,.25),(880,.2)], .8, .015)       # reset chime
make("sfx-10.wav", [(392,.25),(523,.25),(784,.22)], 1.1, .01)     # closing resolve
make("sfx-11.wav", [(523,.25),(659,.25),(1046,.22)], 1.2, .01) # final brand resolve
print("11 sound effects generated")
