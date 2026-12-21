# une los guiones con la duración real de cada frase y escribe la línea de tiempo de cada video
import json, os, subprocess, sys
from paths import *
from narrative_scripts import V

RIE = {
    ("autoridad-limites", 6),
    ("pares-apoyo", 9),
    ("diversidad-derechos", 9),
    *[("pares-presion", n) for n in (1, 3, 4, 7, 16)],
}
S = 2.56
PAUSA = 0.62


def dur(f):
    return float(
        subprocess.run(
            ["ffprobe", "-v", "0", "-show_entries", "format=duration", "-of", "csv=p=0", f],
            capture_output=True,
            text=True,
        ).stdout
    )


def habla(k, txt):
    f = f"{VOICE_DIRECTORY}/{k}"
    if os.path.exists(f + ".json"):
        w = json.load(open(f + ".json"))
        return w[0][0], w[-1][0] + w[-1][1]
    return 0.1, 0.1 + len(txt) / 14.5


def main():
    for sl, (ac, L) in V.items():
        foco = {e["img"]: [e["f"][0] * S, e["f"][1] * S, e["f"][2]] for e in reversed(L) if e.get("f")}
        t = 0
        esc = []
        for i, e in enumerate(L):
            n = e["img"]
            a0, b0 = habla(f"{sl}-{i:02d}", e["t"])
            ent = 0.45 if i else 0.8
            d = ent + (b0 - a0) + PAUSA + (0.25 if e.get("cap") else 0)
            if e.get("rec"):
                d = max(d, 6.6)
            if e.get("cap"):
                d = max(d, 3.6)
            if i == len(L) - 1:
                d += 1.4
            h = [
                [round(o[0] * S, 1), round(o[1] * S, 1), round(o[2] * S, 1), o[3] if len(o) > 3 else ""] for o in e["o"]
            ]
            if not h:
                h = []
            k = EYELID_DIRECTORY / f"{sl}-{n:02d}.jpg"
            x = dict(
                n=n,
                a=round(t, 3),
                b=round(t + d, 3),
                voz=round(t + ent, 3),
                corte=[a0, b0],
                ojos=h,
                f=foco.get(n) if not e.get("f") else [e["f"][0] * S, e["f"][1] * S, e["f"][2]],
                l=e["l"],
                k=k.as_uri() if k.exists() else None,
                rie=(sl, n) in RIE,
            )
            for q in ("cap", "esp", "fijo", "semanas", "frase"):
                if e.get(q):
                    x[q] = e[q]
            if e.get("rec"):
                x["rec"] = [dict(n=m, txt=s, f=foco.get(m, [640, 360, 1.3])) for m, s in e["rec"]]
                c = e["cara"]
                x["cara"] = [c[0]] + [v * S for v in c[1:]]
            esc.append(x)
            t += d
        json.dump(
            dict(
                slug=sl,
                ac=ac,
                dur=round(t, 3),
                hr=f"{SCENE_DIRECTORY.as_uri()}/{sl}-narrativo-",
                foto=(TOOL_DIRECTORY / "stage" / "phone-photo.jpg").as_uri() if sl == "pares-presion" else None,
                esc=esc,
            ),
            open(TIMELINE_DIRECTORY / f"{sl}.json", "w", encoding="utf-8"),
            ensure_ascii=False,
        )
        print(sl, round(t, 1))


if __name__ == "__main__":
    main()
