# voz + efectos suaves + música sintetizada; la música queda 20 dB por debajo de la voz (WCAG 1.4.7)
import numpy as np, wave, json, subprocess, sys
from paths import *
from narrative_scripts import V

SR = 48000


def T(d):
    return np.arange(int(d * SR)) / SR


def dec(f):
    return np.frombuffer(
        subprocess.run(
            ["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True
        ).stdout,
        "<f4",
    )


def mezcla(sl):
    D = json.load(open(TIMELINE_DIRECTORY / f"{sl}.json", encoding="utf-8"))
    N = int(D["dur"] * SR)
    rng = np.random.default_rng(1)
    voice = np.zeros(N, "f4")
    fx = np.zeros(N, "f4")
    mus = np.zeros(N, "f4")

    def add(b, x, at, g=1):
        i = int(at * SR)
        if i < 0 or i >= N:
            return
        x = x[: N - i]
        b[i : i + len(x)] += (g * x).astype("f4")

    def note(f, d=1.2):
        t = T(d)
        return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 3.4)

    def whoosh(d=0.6):
        t = T(d)
        n = np.convolve(rng.standard_normal(len(t)), np.ones(24) / 24, "same") * 3
        return n * np.sin(np.pi * t / d) ** 2

    def thud():
        t = T(0.4)
        return np.sin(2 * np.pi * (95 * t - 60 * t * t)) * np.exp(-t * 11)

    capt = [e["a"] for e in D["esc"] if e.get("cap")][0]
    for i, e in enumerate(D["esc"]):
        x = dec(f"{VOICE_DIRECTORY}/{sl}-{i:02d}.mp3")
        a, b = e["corte"]
        p = max(0, a - 0.06)
        x = x[int(p * SR) : int((b + 0.22) * SR)].copy()
        f = int(0.02 * SR)
        x[:f] *= np.linspace(0, 1, f)
        x[-3 * f :] *= np.linspace(1, 0, 3 * f)
        add(voice, x, e["voz"] - (a - p))
        if i:
            add(fx, whoosh(), e["a"] - 0.25, 0.03)
        if e.get("l"):
            add(fx, note(523.3 if e["a"] < capt else 659.3), e["a"] + 0.45, 0.04)
        if e.get("cap"):
            add(fx, thud(), e["a"] + 0.25, 0.13)
        if e.get("rec"):
            s = min(1, (e["b"] - e["a"]) / 7.15)
            for q in (0.05, 0.8, 1.55):
                add(fx, thud(), e["a"] + q * s, 0.1)
            add(fx, note(784), e["a"] + 4.6 * s, 0.06)
        if e.get("esp") == "tel":
            q = (e["b"] - e["a"]) * 0.38
            for j in range(16):
                t = T(0.13)
                add(
                    fx,
                    np.sin(2 * np.pi * ((400 + j * 35) * (t + 2.2 * t * t))) * np.exp(-t * 32),
                    e["a"] + q + 2.4 * (j / 16) ** 0.7,
                    0.03,
                )
    bt = 2.05
    for k in range(int(D["dur"] / bt) + 1):
        t0 = k * bt
        if t0 < 9:
            ch = [(261.6, 329.6, 392), (220, 261.6, 329.6)][k % 2]
        elif t0 < capt:
            ch = [(220, 261.6, 329.6), (174.6, 220, 261.6), (146.8, 220, 293.7), (164.8, 207.7, 246.9)][k % 4]
        else:
            ch = [(261.6, 329.6, 392), (174.6, 261.6, 349.2), (196, 246.9, 392), (261.6, 329.6, 523.3)][k % 4]
        t = T(bt + 0.5)
        env = np.minimum(1, t / 0.35) * np.minimum(1, (bt + 0.5 - t) / 0.5)
        add(
            mus,
            sum(np.sin(2 * np.pi * f / 2 * t) + 0.3 * np.sin(2 * np.pi * f * t + 0.4 * np.sin(5 * t)) for f in ch)
            * env,
            t0,
            0.0085,
        )
        for q in range(4):
            add(mus, note(ch[q % 3] * 2, 0.6), t0 + q * bt / 4, 0.009)
    v = voice[np.abs(voice) > 0.01]
    voice *= 0.115 / np.sqrt(np.mean(v**2))
    m = voice + fx + mus
    f = int(0.9 * SR)
    m[-f:] *= np.linspace(1, 0, f)
    pk = np.abs(m).max()
    m *= 0.92 / pk
    o = wave.open(str(SOUND_DIRECTORY / f"{sl}.wav"), "wb")
    o.setnchannels(1)
    o.setsampwidth(2)
    o.setframerate(SR)
    o.writeframes((m * 32767).astype("<i2").tobytes())
    print(sl, "pico", round(float(pk), 2), "voz/musica dB", round(20 * np.log10(0.115 / np.sqrt(np.mean(mus**2))), 1))


if __name__ == "__main__":
    for s in sys.argv[1:] or V:
        mezcla(s)
