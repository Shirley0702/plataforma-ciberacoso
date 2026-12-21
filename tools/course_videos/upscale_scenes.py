"""Separa los atlas 2x2 y amplía cada escena a 2560x1440 con Real-ESRGAN (modelo anime) en CPU."""

import urllib.request
from paths import *
import zipfile, pickle, numpy as np, onnx, collections, sys, time, cv2, os
from onnx import helper as h, numpy_helper as nh, TensorProto as T


def load(p):
    z = zipfile.ZipFile(p)
    n = [x for x in z.namelist() if x.endswith("data.pkl")][0]
    root = n[:-8]

    class St:
        pass

    def rebuild(st, off, size, stride, *a):
        d = np.frombuffer(z.read(root + "data/" + st[2]), "<f4")
        return d[off : off + int(np.prod(size))].reshape(size)

    class U(pickle.Unpickler):
        def find_class(s, m, n):
            if n == "OrderedDict":
                return collections.OrderedDict
            if n == "_rebuild_tensor_v2":
                return rebuild
            if m == "torch" and n == "FloatStorage":
                return "f4"
            raise ValueError((m, n))

        def persistent_load(s, i):
            return i

    return U(z.open(n)).load()


MODEL = WORK_DIRECTORY / "RealESRGAN_x4plus_anime_6B.pth"
if not MODEL.exists():
    urllib.request.urlretrieve(
        "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.2.4/RealESRGAN_x4plus_anime_6B.pth", MODEL
    )
sd = load(MODEL)
sd = sd.get("params_ema", sd.get("params", sd))
nodes = []
ini = []
cnt = 0


def nn():
    global cnt
    cnt += 1
    return f"n{cnt}"


def op(t, i, **a):
    o = nn()
    nodes.append(h.make_node(t, i, [o], **a))
    return o


def conv(x, k):
    for s in ("weight", "bias"):
        ini.append(nh.from_array(np.array(sd[f"{k}.{s}"]), f"{k}.{s}"))
    return op("Conv", [x, k + ".weight", k + ".bias"], pads=[1] * 4)


lr = lambda x: op("LeakyRelu", [x], alpha=0.2)
ini += [nh.from_array(np.float32(0.2), "c2"), nh.from_array(np.float32([1, 1, 2, 2]), "sc")]


def rdb(x, k):
    xs = [x]
    for i in range(1, 5):
        xs.append(lr(conv(op("Concat", xs, axis=1) if i > 1 else x, f"{k}.conv{i}")))
    return op("Add", [op("Mul", [conv(op("Concat", xs, axis=1), f"{k}.conv5"), "c2"]), x])


f = conv("x", "conv_first")
b = f
for i in range(6):
    r = b
    for j in (1, 2, 3):
        r = rdb(r, f"body.{i}.rdb{j}")
    b = op("Add", [op("Mul", [r, "c2"]), b])
f = op("Add", [f, conv(b, "conv_body")])
for k in ("conv_up1", "conv_up2"):
    f = lr(
        conv(
            op(
                "Resize",
                [f, "", "sc"],
                mode="nearest",
                coordinate_transformation_mode="asymmetric",
                nearest_mode="floor",
            ),
            k,
        )
    )
o = conv(lr(conv(f, "conv_hr")), "conv_last")
g = h.make_graph(
    nodes,
    "g",
    [h.make_tensor_value_info("x", T.FLOAT, [1, 3, None, None])],
    [h.make_tensor_value_info(o, T.FLOAT, None)],
    ini,
)
m = h.make_model(g, opset_imports=[h.make_opsetid("", 17)])
m.ir_version = 9
onnx.save(m, str(WORK_DIRECTORY / "upscaler.onnx"))
import onnxruntime as ort

s = ort.InferenceSession(str(WORK_DIRECTORY / "upscaler.onnx"), providers=["CPUExecutionProvider"])

A = f"{ATLAS_DIRECTORY}/"
order = sys.argv[1:] or sorted(os.listdir(A))
for sl in order:
    for n in range(1, 17):
        out = f"{SCENE_DIRECTORY}/{sl}-{n:02d}.png"
        if os.path.exists(out):
            continue
        a = cv2.imread(A + f"{sl}/act-{(n-1)//4+1:02d}.png")
        q = (n - 1) % 4
        H, W = a.shape[0] // 2, a.shape[1] // 2
        x0, y0 = (q % 2) * (a.shape[1] - W), (q // 2) * (a.shape[0] - H)
        p = a[y0 + 2 : y0 + H - 2, x0 + 2 : x0 + W - 2]
        t = time.time()
        y = s.run(None, {"x": (p[:, :, ::-1].transpose(2, 0, 1)[None] / 255).astype("f4")})[0][0]
        y = (y.clip(0, 1) * 255).round().astype("u1").transpose(1, 2, 0)[:, :, ::-1]
        h2 = round(y.shape[1] * 9 / 16)
        d = (y.shape[0] - h2) // 2
        y = y[d : d + h2] if d > 0 else y
        cv2.imwrite(out + ".tmp.png", cv2.resize(y, (2560, 1440), interpolation=cv2.INTER_AREA))
        os.replace(out + ".tmp.png", out)
        print(sl, n, round(time.time() - t, 1), flush=True)
