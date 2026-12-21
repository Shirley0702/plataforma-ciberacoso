# párpados cerrados: detecta el blanco de los ojos dentro de cada cabeza anotada en guion.py y pinta el párpado
import cv2, numpy as np, sys, os
from paths import *
from narrative_scripts import V

HR = str(SCENE_DIRECTORY / "%s-narrativo-%02d.png")
from eyelid_fixes import EXTRA, QUITA


def grupos(p, cx, cy, r):
    mn = p.min(2).astype(int)
    mx = p.max(2).astype(int)
    h, w = mn.shape
    m = ((mn > 150) & (mx - mn < 70)).astype("u1")
    k, l, st, ce = cv2.connectedComponentsWithStats(m)
    js = [
        j
        for j in range(1, k)
        if 0.0012 * r * r < st[j, 4] < 0.26 * r * r and np.hypot(ce[j][0] - cx, (ce[j][1] - cy) * 1.2) < 1.0 * r
    ]
    out = []
    while js:
        g = [js.pop()]
        ch = True
        while ch:
            ch = False
            for j in js[:]:
                if any(abs(ce[j][0] - ce[i][0]) < 0.30 * r and abs(ce[j][1] - ce[i][1]) < 0.16 * r for i in g):
                    g.append(j)
                    js.remove(j)
                    ch = True
        pts = np.argwhere(np.isin(l, g))[:, ::-1].astype("i4")
        x, y, a, b = cv2.boundingRect(pts)
        hull = cv2.convexHull(pts)
        q = np.zeros((h, w), "u1")
        cv2.fillConvexPoly(q, hull, 1)
        d = ((mx < 95) & (q > 0)).sum() / max(1, q.sum())
        bl = (m * q).sum() / max(1, q.sum())
        if 0.1 * r < a < 0.85 * r and 0.1 * r < b < 0.62 * r and d > 0.10 and bl > 0.12:
            out.append(dict(pts=pts, c=(x + a / 2, y + b / 2), w=a, h=b, d=d, s=q.sum()))
    return out


def elige(gs, cx, cy, r):
    gs = [g for g in gs if g["c"][1] < cy + 0.45 * r]
    best = None
    for i, a in enumerate(gs):
        for b in gs[i + 1 :]:
            dx = abs(a["c"][0] - b["c"][0])
            dy = abs(a["c"][1] - b["c"][1])
            R = max(a["h"], b["h"]) / min(a["h"], b["h"])
            if 0.2 * r < dx < 1.1 * r and dy < 0.4 * r and R < 1.9:
                s = (
                    dy / r
                    + 0.5 * (R - 1)
                    + 0.4 * abs((a["c"][0] + b["c"][0]) / 2 - cx) / r
                    - 0.8 * min(a["s"], b["s"]) / (r * r)
                )
                if best is None or s < best[0]:
                    best = (s, [a, b])
    if best:
        return best[1]
    return [max(gs, key=lambda g: g["s"])] if gs else []


def pinta(a, g, r):
    x, y, w, h = cv2.boundingRect(g["pts"])
    M = int(0.2 * r) + 12
    y0, x0 = max(0, y - M), max(0, x - M)
    p = a[y0 : y + h + M, x0 : x + w + M]
    m = np.zeros(p.shape[:2], "u1")
    cv2.fillConvexPoly(m, cv2.convexHull(g["pts"] - [x0, y0]), 1)
    e = max(4, int(0.055 * r))
    m = cv2.dilate(m, cv2.getStructuringElement(2, (2 * e + 1, 2 * e + 1)))
    mx = p.max(2).astype(int)
    mn = p.min(2).astype(int)
    z = int(0.12 * r) | 1
    ring = (cv2.dilate(m, np.ones((z * 2 + 1, z * 2 + 1), "u1")) > 0) & (m == 0) & (mx > 130) & (mx - mn > 50)
    if ring.sum() < 20:
        return False
    col = np.median(p[ring], 0)
    ys, xs = np.nonzero(m)
    l, rr, t, b = xs.min(), xs.max(), ys.min(), ys.max()
    A = cv2.GaussianBlur(m.astype("f4"), (0, 0), 1.4)[..., None]
    o = (p * (1 - A) + col * 0.96 * A).astype("u1").copy()
    q = np.linspace(l + 1, rr - 1, 30)
    yy = t + (b - t) * (0.60 + 0.26 * (1 - ((q - (l + rr) / 2) / ((rr - l) / 2)) ** 2))
    cv2.polylines(
        o,
        [np.round(np.stack([q, yy], 1) * 16).astype("i4")],
        False,
        (24, 16, 20),
        max(4, int(0.05 * r)),
        cv2.LINE_AA,
        4,
    )
    p[:] = o
    return True


def main(sl):
    todo = {}
    for e in V[sl][1]:
        for o in e["o"]:
            if len(o) < 4 or o[3] == "h":
                todo.setdefault(e["img"], {})[o[:2]] = o
    tiles = []
    for n, hs in sorted(todo.items()):
        f = HR % (sl, n)
        if not os.path.exists(f):
            print("falta", f)
            continue
        src = cv2.imread(f)
        a = src.copy()
        ok = 0
        for (x, y), o in hs.items():
            if (sl, n, x) in QUITA:
                continue
            X, Y, r = 5.12 * x, 5.12 * y, 5.12 * o[2]
            R = int(1.15 * r)
            x0, y0 = max(0, int(X) - R), max(0, int(Y) - R)
            p = src[y0 : int(Y) + R, x0 : int(X) + R]
            G = grupos(p, X - x0, Y - y0, r)
            if (sl, n, x) in EXTRA:
                gs = []
                K = 2.3 * r / 180
                ox, oy = max(0, X - 1.15 * r) - x0, max(0, Y - 1.15 * r) - y0
                for q in EXTRA[sl, n, x]:
                    ex, ey = ox + q[0] * K, oy + q[1] * K
                    if len(q) == 4:
                        t = np.linspace(0, 6.283, 24)
                        gs.append(
                            dict(
                                pts=np.round(
                                    np.stack([ex + q[2] * K * np.cos(t), ey + q[3] * K * np.sin(t)], 1)
                                ).astype("i4")
                            )
                        )
                    else:
                        g = [g for g in G if np.hypot(g["c"][0] - ex, g["c"][1] - ey) < 0.3 * r]
                        if g:
                            gs.append(min(g, key=lambda g: np.hypot(g["c"][0] - ex, g["c"][1] - ey)))
                        else:
                            print("sin ojo", sl, n, x, q)
            else:
                gs = elige(G, X - x0, Y - y0, r)
            for g in gs:
                g["pts"] = np.clip(g["pts"] + [x0, y0], 0, [2559, 1439]).astype("i4")
            c = sum(pinta(a, g, r) for g in gs)
            ok += c
            x0, y0 = int(max(0, X - 1.15 * r)), int(max(0, Y - 1.15 * r))
            cut = lambda i: cv2.resize(i[y0 : int(Y + 1.15 * r), x0 : int(X + 1.15 * r)], (180, 180))
            t = np.hstack([cut(src), cut(a)])
            cv2.putText(t, f"{n}:{x} {c}", (4, 16), 0, 0.55, (0, 0, 255), 2)
            tiles.append(t)
        if ok:
            cv2.imwrite(f"{EYELID_DIRECTORY}/{sl}-{n:02d}.jpg", a, [1, 94])
    while len(tiles) % 5:
        tiles.append(np.zeros((180, 360, 3), "u1"))
    cv2.imwrite(
        f"{EYELID_DIRECTORY}/_{sl}.jpg", cv2.vconcat([cv2.hconcat(tiles[i : i + 5]) for i in range(0, len(tiles), 5)])
    )


for s in sys.argv[1:] or V:
    main(s)
