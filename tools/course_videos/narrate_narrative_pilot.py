from __future__ import annotations

import argparse
import asyncio
import json
from pathlib import Path

import edge_tts


ROOT = Path(__file__).resolve().parents[2]
SCRIPT_PATH = (
    Path(__file__).resolve().parent
    / "narrative_pilot"
    / "authority_limits.json"
)
OUTPUT_DIRECTORY = (
    ROOT
    / "frontend"
    / "public"
    / "assets"
    / "course-videos"
    / "narrative-pilot"
    / "audio"
)


async def narrate(scene_number: int | None) -> None:
    data = json.loads(SCRIPT_PATH.read_text(encoding="utf-8"))
    OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)

    scenes = list(enumerate(data["scenes"], start=1))
    if scene_number is not None:
        scenes = [item for item in scenes if item[0] == scene_number]
        if not scenes:
            raise ValueError(f"No existe la escena {scene_number}.")

    for index, scene in scenes:
        output_path = OUTPUT_DIRECTORY / f"scene-{index:02d}.mp3"
        communication = edge_tts.Communicate(
            text=scene["narration"],
            voice=data["voice"],
            rate=data["rate"],
        )
        await communication.save(str(output_path))
        print(f"Narración creada: {output_path.name}", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--scene", type=int, help="Genera solo una escena.")
    arguments = parser.parse_args()
    asyncio.run(narrate(arguments.scene))


if __name__ == "__main__":
    main()
