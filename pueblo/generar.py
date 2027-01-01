import pathlib, subprocess, wave
from piper import PiperVoice, SynthesisConfig
r = pathlib.Path(__file__).parent; o = r/"audio"; o.mkdir(exist_ok=True)
v = PiperVoice.load("voz.onnx")
for ln in (r/"textos.txt").read_text(encoding="utf-8").splitlines():
    if not ln.strip(): continue
    i, q, t = (x.strip() for x in ln.split("|", 2))
    for k in (1, 2):
        w = o/f"{i}_{k}.wav"
        with wave.open(str(w), "wb") as f:
            v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale={"N":1.0,"A":1.08,"H":0.9}[q]))
        subprocess.run(["flac","-sf","--delete-input-file",str(w)], check=True)
