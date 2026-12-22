"""Mezcla de un video: voz, efectos pedidos por las escenas y música original. Uso: soundtrack.py [slug ...]"""

import json, subprocess, sys, wave
import numpy as np
from paths import EFFECTS_DIRECTORY, SCRIPTS, SOUND_DIRECTORY, TIMELINE_DIRECTORY, VOICE_DIRECTORY

# Con varios videos, o ninguno, se mezcla cada uno en su propio proceso
if len(sys.argv) != 2:
    trabajos = [subprocess.Popen([sys.executable, __file__, slug]) for slug in sys.argv[1:] or SCRIPTS]
    sys.exit(max(trabajo.wait() for trabajo in trabajos))

SR = 48000
pi2 = 2 * np.pi
sl = sys.argv[1]
D = json.load(open(TIMELINE_DIRECTORY / f"{sl}.json", encoding="utf-8"))
E = D["E"]
EV = json.load(open(EFFECTS_DIRECTORY / f"{sl}.json"))
N = int(D["dur"] * SR)
rng = np.random.default_rng(7)
V, FX, M = [np.zeros(N, "f4") for _ in range(3)]
T = lambda d: np.arange(int(d * SR)) / SR


def add(b, x, at, g=1):
    i = int(at * SR)
    if i < 0:
        x = x[-i:]
        i = 0
    if i < N:
        x = x[: N - i]
        b[i : i + len(x)] += (g * x).astype("f4")


dec = lambda f: np.frombuffer(
    subprocess.run(
        ["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        capture_output=True,
        check=True,
    ).stdout,
    "<f4",
)


def ruido(d, k):
    return np.convolve(rng.standard_normal(int(d * SR)), np.ones(k) / k, "same") * np.sqrt(k) * 0.5


def whoosh(d=0.5):
    t = T(d)
    return ruido(d, 20) * np.sin(np.pi * t / d) ** 2


def pop(f=520):
    t = T(0.12)
    return np.sin(pi2 * (f * t + f * 2.5 * t * t)) * np.exp(-t * 34)


def golpe(f=80, k=9):
    t = T(0.6)
    return np.sin(pi2 * (f * t - f * 0.35 * t * t)) * np.exp(-t * k)


def nota(f, d=1.4, k=3):
    t = T(d)
    return (
        (np.sin(pi2 * f * t) + 0.3 * np.sin(2 * pi2 * f * t) + 0.1 * np.sin(3 * pi2 * f * t))
        * np.exp(-t * k)
        * np.minimum(1, t / 0.004)
    )


def clic(k=110):
    t = T(0.06)
    return ruido(0.06, 3) * np.exp(-t * k)


def metal():
    t = T(1.2)
    return sum(np.sin(pi2 * f * t) * np.exp(-t * (4 + i * 1.4)) for i, f in enumerate([196, 311, 523, 787, 1240])) / 3


def vibra(d=0.55):
    t = T(d)
    return np.convolve(np.sign(np.sin(pi2 * 150 * t)) * np.minimum(1, (d - t) / 0.05), np.ones(60) / 60, "same") * 0.5


def mez(*p):
    n = max(int(a * SR) + len(x) for x, a, g in p)
    o = np.zeros(n)
    for x, a, g in p:
        i = int(a * SR)
        o[i : i + len(x)] += x * g
    return o


def raya():
    t = T(0.28)
    return ruido(0.28, 8) * np.sin(np.pi * t / 0.28)


PENTA = [523, 587, 659, 784, 880, 1047]
CONT = {}


def fx(tipo):
    n = CONT[tipo] = CONT.get(tipo, -1) + 1
    return {
        "pop": lambda: pop(430 + n % 5 * 45) * 0.06,
        "bien": lambda: mez((nota(1047, 0.8, 5), 0, 0.035), (nota(1319, 0.8, 5), 0.08, 0.035)),
        "mal": lambda: mez((nota(233, 0.5, 8), 0, 0.055), (nota(220, 0.6, 7), 0.11, 0.055)),
        "golpe": lambda: golpe(100, 13) * 0.22,
        "paso": lambda: whoosh() * 0.04,
        "raya": lambda: raya() * 0.05,
        "luz": lambda: mez((nota(PENTA[n % 6], 0.9, 5), 0, 0.04), (clic(), 0, 0.15)),
        "nota": lambda: nota(PENTA[n % 6], 1.4, 3) * 0.04,
        "foto": lambda: mez((clic(60), 0, 0.3), (clic(), 0.07, 0.25)),
        "puerta": lambda: mez((golpe(70, 10), 0, 0.2), (whoosh(0.6), 0.05, 0.045)),
        "clic": lambda: clic() * 0.32,
        "tecla": lambda: clic(160) * 0.18,
        "lapiz": lambda: mez(*[(raya(), i * 0.13, 0.03) for i in range(3)]),
        "hoja": lambda: whoosh(0.22) * 0.05,
        "tiza": lambda: mez((clic(), 0, 0.18), (raya(), 0.04, 0.035)),
        "vibra": lambda: mez((vibra(0.22), 0, 0.06), (vibra(0.22), 0.32, 0.06)),
        "grave": lambda: golpe(52, 4) * 0.3,
        "metal": lambda: metal() * 0.05,
        "llave": lambda: mez((nota(1568, 0.4, 12), 0, 0.022), (nota(2093, 0.4, 14), 0.05, 0.018)),
        "alarma": lambda: mez(*[(nota([740, 622][i % 2], 0.3, 8), i * 0.2, 0.045) for i in range(4)]),
        "aviso": lambda: mez((nota(784, 0.6, 6), 0, 0.045), (nota(988, 0.7, 6), 0.12, 0.045)),
        "basura": lambda: mez((raya(), 0, 0.06), (golpe(90, 12), 0.18, 0.2)),
    }[tipo]()


vis = []
for tipo, a, g in sorted(EV, key=lambda e: e[1]):
    if tipo == "paso" and a < 0.5:
        continue
    # nunca más de tres efectos casi juntos: el resto baja
    cerca = sum(1 for b in vis if a - b < 0.25)
    vis.append(a)
    add(FX, fx(tipo), a, g * (1 if cerca < 3 else 0.45))
for e in E:
    x = dec(VOICE_DIRECTORY / f"{e['k']}.wav").copy()
    f = int(0.02 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    v = x[np.abs(x) > 0.01]
    add(V, x * (0.13 / np.sqrt(np.mean(v**2))), e["voz"])
# música: tensa mientras dura el conflicto y luminosa desde que el personaje actúa
GIRO = {
    "autoridad-limites": 8,
    "autoridad-apoyo": 2,
    "digital-consentimiento": 6,
    "digital-control": 8,
    "diversidad-apoyo": 2,
    "diversidad-derechos": 4,
    "pares-apoyo": 2,
    "pares-presion": 9,
    "prevencion-cuentas": 3,
    "prevencion-phishing": 4,
}
TONO = {"autoridad": 0, "digital": -2, "diversidad": 2, "pares": -3, "prevencion": 3}
tr = 2 ** (TONO[sl.split("-")[0]] / 12)
par = sl.endswith(("apoyo", "derechos", "cuentas"))
bt = 60 / (92 if par else 86) * 2
gi = E[GIRO[sl]]["a"]
fin = E[-1]["a"]
t = 0
k = 0
men = [(220, 261.6, 329.6), (174.6, 220, 261.6), (146.8, 220, 293.7), (164.8, 207.7, 246.9)]
may = [(174.6, 220, 261.6), (196, 246.9, 293.7), (261.6, 329.6, 392), (220, 261.6, 329.6)]
may2 = [(261.6, 329.6, 392), (196, 246.9, 293.7), (220, 261.6, 329.6), (174.6, 220, 261.6)]
PAT = [[0, 2, 1, 2], [0, 1, 2, 1], [2, 1, 0, 1], [0, 2, 2, 1]]
while t < D["dur"]:
    B = men if t < gi else (may if (k // 8) % 2 == 0 else may2)
    ch = B[k % 4] if t < fin + 3 else (261.6, 329.6, 392)
    ch = [f * tr for f in ch]
    q = T(bt + 0.7)
    env = np.minimum(1, q / 0.3) * np.minimum(1, (bt + 0.7 - q) / 0.7)
    add(
        M,
        sum(np.sin(pi2 * f * q + 0.6 * np.sin(pi2 * f * 1.003 * q)) + 0.6 * np.sin(pi2 * f / 2 * q) for f in ch) * env,
        t,
        0.012,
    )
    pat = PAT[(k // 4) % 4]
    for j in range(4):
        add(M, nota(ch[pat[j]] * 2, 0.9, 5), t + j * bt / 4, 0.02)
    if t >= gi and k % 2 == 0:
        add(M, nota(ch[2] * 4, 1.2, 4), t + bt * 0.75, 0.008)
    seco = (k // 4) % 5 == 4 or gi - bt * 2 < t < gi
    if t > 3 and not seco and t < fin + 2:
        add(M, golpe(52, 8), t, 0.12)
        add(M, golpe(52, 10), t + bt * 0.5, 0.075)
        for h in ([0.25, 0.75] if t < gi else [0.25, 0.5, 0.75, 0.875]):
            add(M, clic(), t + bt * h, 0.04)
    t += bt
    k += 1
hab = np.convolve((np.abs(V[::480]) > 0.012).astype("f4"), np.ones(35) / 35, "same")
duck = np.interp(np.arange(N), np.arange(len(hab)) * 480, 1 - 0.45 * np.minimum(1, hab * 1.6))
m = V + (FX + M) * duck
f = int(1.2 * SR)
m[-f:] *= np.linspace(1, 0, f)
m[:4800] *= np.linspace(0, 1, 4800)
r = lambda x: 20 * np.log10(np.sqrt(np.mean(x**2)) + 1e-9)
print(sl, "voz−música %.1f dB, pico %.2f" % (20 * np.log10(0.13) - r(M * duck), np.abs(m).max()))
m = np.tanh(m * 1.25) / 1.02
o = wave.open(str(SOUND_DIRECTORY / f"{sl}.wav"), "wb")
o.setnchannels(1)
o.setsampwidth(2)
o.setframerate(SR)
o.writeframes((np.clip(m, -1, 1) * 32767).astype("<i2").tobytes())
