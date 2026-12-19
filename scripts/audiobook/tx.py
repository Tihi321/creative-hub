import sys, os, subprocess, numpy as np
# model cache: set HF_HOME to reuse a downloaded small.en (e.g. taleidea\.claude\temp\align-models); else the default HF cache
# usage: python tx.py <audio.mp3> <start-seconds> <duration-seconds>
from faster_whisper import WhisperModel
path, start, dur = sys.argv[1], sys.argv[2], sys.argv[3]
raw = subprocess.run(["ffmpeg","-v","error","-ss",start,"-t",dur,"-i",path,"-f","s16le","-ac","1","-ar","16000","-"],capture_output=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32)/32768
m = WhisperModel("small.en", device="cpu", compute_type="int8")
segs,_ = m.transcribe(a, language="en")
for s in segs: print(f"[{float(start)+s.start:7.1f}] {s.text.strip()}")
