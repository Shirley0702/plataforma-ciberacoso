"""Escucha cada frase, comprueba que diga el guion y guarda el tiempo de cada palabra."""

import json, sys, re, os, subprocess, unicodedata, difflib
import numpy as np
from paths import LINES as D, VOICE_DIRECTORY
from faster_whisper import WhisperModel

SR = 16000
dec = lambda f: np.frombuffer(
    subprocess.run(
        ["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True
    ).stdout,
    "<f4",
)
nor = lambda s: re.sub("[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
m = WhisperModel(
    os.environ.get("MOD", "small"), device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("H", "4"))
)
for k in sys.argv[1:] or list(D):
    f = VOICE_DIRECTORY / f"{k}.wav"
    if not os.path.exists(f) or (
        os.path.exists(VOICE_DIRECTORY / f"{k}.json")
        and os.path.getmtime(VOICE_DIRECTORY / f"{k}.json") > os.path.getmtime(f)
    ):
        continue
    x = dec(f)
    e = np.array([np.sqrt((x[i : i + 160] ** 2).mean()) for i in range(0, len(x) - 160, 160)])
    v = np.where(e > 0.04 * np.percentile(e, 95))[0]
    ini, fin = v[0] * 0.01, (v[-1] + 1) * 0.01
    tk = D[k].split()
    s, _ = m.transcribe(
        x,
        language="es",
        beam_size=3,
        word_timestamps=True,
        condition_on_previous_text=False,
        hotwords="Killa Mateo Ana Sam Diego",
    )
    W = [(w.word.strip(), w.start, w.end) for q in s for w in q.words]
    A = [nor(t) for t in tk]
    B = [nor(w[0]) for w in W]
    T = [None] * len(tk)
    bad = []
    for op, a, b, c, d in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == "equal" or (op == "replace" and b - a == d - c):
            for i in range(b - a):
                T[a + i] = [W[c + i][1], W[c + i][2]]
        if op != "equal":
            bad.append((" ".join(tk[a:b]), " ".join(w[0] for w in W[c:d])))
    T[0] = [ini, (T[0] or [0, ini + 0.2])[1]]
    T[-1] = [(T[-1] or [fin - 0.3, 0])[0], fin]
    i = 0
    while i < len(T):
        if T[i] is None:
            j = i
            while T[j] is None:
                j += 1
            a, b = T[i - 1][1], T[j][0]
            for q in range(i, j):
                T[q] = [a + (b - a) * (q - i) / (j - i), a + (b - a) * (q - i + 1) / (j - i)]
            i = j
        i += 1
    json.dump(
        [[round(a, 3), round(max(0.02, b - a), 3), t] for (a, b), t in zip(T, tk)],
        open(VOICE_DIRECTORY / f"{k}.json", "w"),
        ensure_ascii=False,
    )
    r = round(len(D[k]) / (fin - ini), 1)
    print(k, round(fin - ini, 1), "s", r, "car/s", "!!" if not 10 < r < 19 else "", bad or "", flush=True)
