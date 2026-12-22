"""Subtítulos opcionales (.vtt) con el tiempo real de cada palabra."""

import json, re
from paths import PUBLIC_DIRECTORY, SCRIPTS, TIMELINE_DIRECTORY

CAPTIONS = PUBLIC_DIRECTORY / "captions"
CAPTIONS.mkdir(exist_ok=True)


def ts(t):
    return "%02d:%02d:%06.3f" % (t // 3600, t // 60 % 60, t % 60)


def trozos(tk, mx=74):
    # corta por frases y, si una es larga, por comas; máximo dos líneas de unos 42 caracteres
    fr = []
    c = []
    for w in tk:
        c.append(w)
        if re.search(r"[.?!]$", w[2]):
            fr.append(c)
            c = []
    if c:
        fr.append(c)
    out = []
    for f in fr:
        L = lambda q: len(" ".join(x[2] for x in q))
        pend = [f]
        while pend:
            q = pend.pop(0)
            if L(q) <= mx:
                out.append(q)
                continue
            best = min(
                range(2, len(q) - 1),
                key=lambda i: abs(L(q[:i]) - L(q) / 2)
                - (14 if re.search("[,:;]$", q[i - 1][2]) else 0)
                + (8 if len(q[i - 1][2]) < 4 else 0),
            )
            pend[:0] = [q[:best], q[best:]]
    jun = []
    for q in out:
        l = lambda q: len(" ".join(x[2] for x in q))
        if jun and l(jun[-1]) + l(q) < 48 and q[0][0] - jun[-1][-1][1] < 0.9:
            jun[-1] += q
        else:
            jun.append(list(q))
    return jun


def linea(s):
    if len(s) <= 42:
        return s
    w = s.split()
    i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - len(" ".join(w[i:]))))
    return " ".join(w[:i]) + "\n" + " ".join(w[i:])


def main():
    for sl in SCRIPTS:
        D = json.loads((TIMELINE_DIRECTORY / f"{sl}.json").read_text(encoding="utf-8"))
        cues = []
        for escena in D["E"]:
            cues += trozos([(w["a"], w["b"], w["t"]) for w in escena["w"]])
        o = ["WEBVTT", ""]
        for q, c in enumerate(cues):
            a = max(0, c[0][0] - 0.05)
            b = c[-1][1] + 0.35
            if q + 1 < len(cues):
                b = min(b, cues[q + 1][0][0] - 0.08)
            o += [f"{ts(a)} --> {ts(b)}", linea(" ".join(x[2] for x in c)), ""]
        (CAPTIONS / f"{sl}-narrativo.vtt").write_text("\n".join(o), encoding="utf-8", newline="\n")
        print(sl, len(cues), "subtítulos")


main()
