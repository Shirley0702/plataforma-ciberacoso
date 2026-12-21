"""Graba cada frase con la voz es-EC-AndreaNeural y guarda el tiempo de cada palabra."""

import asyncio
import json

import edge_tts
from narrative_scripts import V
from paths import VOICE_DIRECTORY as out

data = {
    f"{slug}-{index:02d}": scene["t"].replace("9-1-1", "nueve, uno, uno")
    for slug, (_, scenes) in V.items()
    for index, scene in enumerate(scenes)
}
sem = asyncio.Semaphore(4)


async def one(name, text):
    mp3, js = out / (name + ".mp3"), out / (name + ".json")
    if mp3.exists() and js.exists() and mp3.stat().st_size > 2000:
        return
    async with sem:
        for n in range(5):
            try:
                words, audio = [], b""
                async for c in edge_tts.Communicate(
                    text, "es-EC-AndreaNeural", rate="+0%", boundary="WordBoundary"
                ).stream():
                    if c["type"] == "audio":
                        audio += c["data"]
                    elif c["type"] == "WordBoundary":
                        words.append([c["offset"] / 1e7, c["duration"] / 1e7, c["text"]])
                if len(audio) < 2000:
                    raise RuntimeError("audio vacio")
                mp3.write_bytes(audio)
                js.write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
                return
            except Exception as e:
                if n == 4:
                    raise
                await asyncio.sleep(3 * (n + 1))


async def main():
    await asyncio.gather(*(one(k, v) for k, v in data.items()))


asyncio.run(main())
print("LISTO", len(list(out.glob("*.mp3"))), "de", len(data))
