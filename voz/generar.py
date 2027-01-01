"""Lee voz/textos.txt (id|personaje|texto) y crea voz/audio/<id>.flac"""
import pathlib, subprocess, wave
from piper import PiperVoice, SynthesisConfig

VEL = {"N": 0.92, "G": 1.0, "P": 1.02, "K": 1.08, "A": 1.0}
raiz = pathlib.Path(__file__).parent
out = raiz / "audio"
out.mkdir(exist_ok=True)
v = PiperVoice.load("voz.onnx")
for ln in (raiz / "textos.txt").read_text(encoding="utf-8").splitlines():
    if not ln.strip() or ln.startswith("#"):
        continue
    i, quien, texto = (x.strip() for x in ln.split("|", 2))
    w = out / f"{i}.wav"
    with wave.open(str(w), "wb") as f:
        v.synthesize_wav(texto, f, syn_config=SynthesisConfig(length_scale=VEL.get(quien, 0.95)))
    subprocess.run(["flac", "-sf", "--delete-input-file", str(w)], check=True)
    print(i, texto)
