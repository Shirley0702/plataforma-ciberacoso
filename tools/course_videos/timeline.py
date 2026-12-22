"""Une la voz con el guion: tiempos de cada palabra, grupos de texto en pantalla y duración de cada escena."""

import json, re, sys
from paths import LINES as VOZ, SCRIPTS, TIMELINE_DIRECTORY, VOICE_DIRECTORY

FLOJAS = set(
    "a al ante con de del desde el en la las lo los un una y o que se su sus no ni para por si sin es mi te le les me tu muy más como cada".split()
)


def grupos(W):
    cl, g = [], []
    for w in W:
        g.append(w)
        if re.search(r"[.,?:;!]$", w["t"]):
            cl.append(g)
            g = []
    if g:
        cl.append(g)
    L = lambda g: len(" ".join(w["t"] for w in g))
    u = []
    for g in cl:
        if u and L(u[-1]) + L(g) <= 30 and not re.search(r"[.?!]$", u[-1][-1]["t"]):
            u[-1] = u[-1] + g
        else:
            u.append(g)
    out = []

    def parte(g):
        if L(g) <= 36:
            out.append(g)
            return
        m = min(
            range(1, len(g)), key=lambda i: abs(L(g[:i]) - L(g[i:])) + (14 if g[i - 1]["t"].lower() in FLOJAS else 0)
        )
        parte(g[:m])
        parte(g[m:])

    for g in u:
        parte(g)
    return out


# pausa entre escenas, en segundos (1.0 si no se indica)
PAUSA = {"diversidad-derechos": 1.1}


def arma(sl):
    ks = [k for k in VOZ if k.startswith(sl + "-")]
    CL = [x["clave"] for x in SCRIPTS[sl]]
    a = 0
    E = []
    TX = []
    falta = 0
    for i, k in enumerate(ks):
        tk = VOZ[k].split()
        f = VOICE_DIRECTORY / f"{k}.json"
        if f.exists():
            w = json.load(open(f))
        else:
            falta += 1
            x = 0.6
            w = []
            for t in tk:
                d = 0.09 + 0.052 * len(t)
                w.append([x, d, t])
                x += d + 0.03 + (0.65 if t[-1] in ".?" else 0.3 if t[-1] in ",:" else 0)
        assert len(w) == len(tk), k
        off = a + (0.75 if i == 0 else 0.42) - w[0][0]
        W = [dict(t=t, a=round(off + x[0], 3), b=round(off + x[0] + x[1], 3)) for t, x in zip(tk, w)]
        cs = CL[i].split()
        n = [j for j in range(len(W)) if [x["t"] for x in W[j : j + len(cs)]] == cs]
        assert n, (k, CL[i])
        for j in range(len(cs)):
            W[n[0] + j]["k"] = 1
        # nueve, uno, uno → 9-1-1 en pantalla
        P = []
        j = 0
        while j < len(W):
            if W[j]["t"] == "nueve,":
                P.append(dict(t="9-1-1" + W[j + 2]["t"][3:], a=W[j]["a"], b=W[j + 2]["b"], k=1))
                j += 3
            else:
                P.append(W[j])
                j += 1
        b = round(P[-1]["b"] + (2.4 if i == len(ks) - 1 else PAUSA.get(sl, 1.0)), 2)
        gs = grupos(P)
        for j, g in enumerate(gs):
            TX.append(dict(w=g, a=g[0]["a"], b=round(gs[j + 1][0]["a"] - 0.1 if j + 1 < len(gs) else b - 0.1, 3)))
        E.append(dict(k=k, a=round(a, 3), b=b, voz=round(off, 3), w=W))
        a = b
    json.dump(
        dict(slug=sl, dur=a, E=E, L=TX),
        open(TIMELINE_DIRECTORY / f"{sl}.json", "w", encoding="utf-8"),
        ensure_ascii=False,
    )
    return a, falta, TX


if __name__ == "__main__":
    for sl in sys.argv[1:] or SCRIPTS:
        a, f, TX = arma(sl)
        print(sl, round(a, 1), "s; sin voz", f)
        if len(sys.argv) > 1:
            print(" / ".join(" ".join(w["t"] for w in g["w"]) for g in TX))
