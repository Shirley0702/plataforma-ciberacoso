# subtítulos opcionales (.vtt) con el tiempo real de cada palabra
import json, re
from paths import *
from narrative_scripts import V

CAPTIONS = PUBLIC_DIRECTORY / "captions"
CAPTIONS.mkdir(exist_ok=True)


# line:64% deja los subtítulos justo encima del rótulo, sin taparlo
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
    for sl, (ac, L) in V.items():
        D = json.load(open(TIMELINE_DIRECTORY / f"{sl}.json", encoding="utf-8"))
        cues = []
        for i, (e, x) in enumerate(zip(L, D["esc"])):
            b = json.load(open(VOICE_DIRECTORY / f"{sl}-{i:02d}.json", encoding="utf-8"))
            toks = e["t"].split()
            off = x["voz"] - x["corte"][0]
            tk = []
            j = 0
            for w in toks:
                n = 3 if "9-1-1" in w else 1
                g = b[j : j + n]
                j += n
                if not g:
                    raise SystemExit((sl, i, w, "sin tiempo"))
                tk.append((g[0][0] + off, g[-1][0] + g[-1][1] + off, w))
            if j != len(b):
                print("desfase", sl, i, len(b), j, [w[2] for w in b])
            cues += trozos(tk)
        o = ["WEBVTT", ""]
        for q, c in enumerate(cues):
            a = c[0][0] - 0.05
            b = c[-1][1] + 0.35
            if q + 1 < len(cues):
                b = min(b, cues[q + 1][0][0] - 0.08)
            o += [f"{ts(a)} --> {ts(b)} line:64%", linea(" ".join(x[2] for x in c)), ""]
        open(CAPTIONS / f"{sl}-narrativo.vtt", "w", encoding="utf-8").write("\n".join(o))
        print(sl, len(cues), max(len(x) for l in o for x in l.split("\n") if "-->" not in x))


main()
