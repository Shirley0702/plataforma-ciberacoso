from paths import *

# la ilustración digital-consentimiento 14 traía una tercera mano sobre la campana central: se reemplaza por chaqueta y perilla de vidrio
import cv2, numpy as np

f = str(SCENE_DIRECTORY / "digital-consentimiento-narrativo-14.png")
a = cv2.imread(f)
X, Y = 1040, 500
p = a[Y : Y + 380, X : X + 620].copy()
q = cv2.resize(p, None, fx=4, fy=4, interpolation=3)
P = lambda *v: (np.array(v, float) * 4).round().astype("i4")
navy = tuple(int(v) for v in np.median(p[60:100, 410:450].reshape(-1, 3), 0))
sh = tuple(int(v) for v in np.median(p[222:240, 165:190].reshape(-1, 3), 0))
cy = tuple(int(v) for v in np.median(p[60:100, 310:330].reshape(-1, 3), 0))
K = (24, 16, 20)


def fill(v, c):
    cv2.fillPoly(q, [P(*v)], c, cv2.LINE_AA)


def ln(v, w):
    cv2.polylines(q, [P(*v)], False, K, w * 4, cv2.LINE_AA)


fill([(205, 192), (222, 176), (240, 150), (262, 290), (195, 285), (190, 235)], sh)
fill([(236, 132), (345, 128), (352, 120), (420, 140), (450, 170), (470, 215), (462, 262), (430, 300), (262, 300)], navy)
fill([(238, 130), (262, 132), (276, 300), (256, 300)], cy)
ln([(236, 128), (246, 200), (256, 300)], 6)
ln([(262, 132), (270, 200), (277, 300)], 6)
ln([(262, 132), (300, 128), (346, 128)], 8)
ln([(385, 140), (412, 182), (424, 235), (420, 275)], 5)
q = cv2.resize(q, (620, 380), interpolation=cv2.INTER_AREA)
# campana: se recupera de la imagen original por debajo de su borde
src = p
m = np.zeros((380, 620), "u1")
cv2.circle(m, (293, 559), 289, 255, -1)
ed = cv2.GaussianBlur(m, (0, 0), 1)[..., None] / 255.0
q = (q * (1 - ed) + src * ed).astype("u1")
# borde blanco y negro del tope de la campana + perilla
Q = cv2.resize(q, None, fx=4, fy=4, interpolation=3)


def el(c, ax, col, w=-1):
    cv2.ellipse(Q, (c[0] * 4, c[1] * 4), (ax[0] * 4, ax[1] * 4), 0, 0, 360, col, w if w < 0 else w * 4, cv2.LINE_AA)


cv2.ellipse(Q, (293 * 4, 559 * 4), (300 * 4, 300 * 4), 0, 252, 297, K, 9 * 4, cv2.LINE_AA)
cv2.ellipse(Q, (293 * 4, 559 * 4), (291 * 4, 291 * 4), 0, 252, 297, (250, 248, 246), 9 * 4, cv2.LINE_AA)
g = (214, 206, 200)
el((290, 276), (66, 13), K)
el((290, 275), (58, 8), g)
cv2.fillPoly(Q, [P((262, 240), (318, 240), (308, 274), (272, 274))], K, cv2.LINE_AA)
cv2.fillPoly(Q, [P((270, 242), (310, 242), (301, 270), (279, 270))], g, cv2.LINE_AA)
el((290, 224), (48, 30), K)
el((290, 223), (41, 23), g)
el((274, 214), (12, 6), (250, 250, 250))
q = cv2.resize(Q, (620, 380), interpolation=cv2.INTER_AREA)
a[Y : Y + 380, X : X + 620] = q
cv2.imwrite(f, a)
