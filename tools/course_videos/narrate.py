"""Graba cada frase con la voz de referencia. Uso: narrate.py [frases por tanda] [frase ...]

Omite las frases ya grabadas: para repetir una, borra su .wav y cambia la variable SEED.
"""

import os
import sys

import soundfile as sf
import torch
from paths import LINES, TOOL_DIRECTORY, VOICE_DIRECTORY
from qwen_tts import Qwen3TTSModel

REFERENCIA = (
    "Un día descubre que alguien sigue su ubicación sin que ella lo sepa. Nadie le preguntó si estaba de acuerdo. "
    "Recuerda los buenos momentos... y también los enojos cuando no responde. Por eso le cuesta verlo. "
    "Killa se siente culpable y cansada. Pero la culpa no es suya."
)


def main():
    tanda = int(sys.argv[1]) if len(sys.argv) > 1 else 4
    pedidas = sys.argv[2:] or list(LINES)
    faltan = sorted((k for k in pedidas if not (VOICE_DIRECTORY / f"{k}.wav").exists()), key=lambda k: len(LINES[k]))
    if not faltan:
        return
    modelo = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.bfloat16)
    voz = modelo.create_voice_clone_prompt(
        ref_audio=str(TOOL_DIRECTORY / "voice" / "referencia.wav"), ref_text=REFERENCIA
    )
    for i in range(0, len(faltan), tanda):
        claves = faltan[i : i + tanda]
        torch.manual_seed(int(os.environ.get("SEED", 11)) + i)
        # «Killa» se escribe «Quilla» solo para que la voz la pronuncie bien
        textos = [LINES[k].replace("Killa", "Quilla") for k in claves]
        audios, frecuencia = modelo.generate_voice_clone(
            text=textos, language=["Spanish"] * len(textos), voice_clone_prompt=voz
        )
        for clave, audio in zip(claves, audios):
            temporal = VOICE_DIRECTORY / f"{clave}.tmp.wav"
            sf.write(temporal, audio, frecuencia)
            os.replace(temporal, VOICE_DIRECTORY / f"{clave}.wav")
        print(f"{i + len(claves)}/{len(faltan)}", flush=True)


main()
