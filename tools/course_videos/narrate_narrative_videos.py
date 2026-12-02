from __future__ import annotations

import argparse
import asyncio
import json
from pathlib import Path

import edge_tts


ROOT = Path(__file__).resolve().parents[2]
SCRIPT_DIRECTORY = Path(__file__).resolve().parent / "narrative_scripts"
AUDIO_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos" / "narrative" / "audio"


def load_videos(selected_slug: str | None) -> list[dict]:
    videos = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(SCRIPT_DIRECTORY.glob("*.json"))]
    if selected_slug:
        videos = [video for video in videos if video["slug"] == selected_slug]
        if not videos:
            raise ValueError(f"No existe el video {selected_slug}.")
    return videos


async def narrate_video(
    video: dict,
    scene_number: int | None,
    semaphore: asyncio.Semaphore,
) -> None:
    output_directory = AUDIO_DIRECTORY / video["slug"]
    output_directory.mkdir(parents=True, exist_ok=True)
    scenes = list(enumerate(video["scenes"], start=1))
    if scene_number is not None:
        scenes = [item for item in scenes if item[0] == scene_number]
        if not scenes:
            raise ValueError(f"No existe la escena {scene_number}.")
    for index, scene in scenes:
        output_path = output_directory / f"scene-{index:02d}.mp3"
        async with semaphore:
            communication = edge_tts.Communicate(
                text=scene["narration"],
                voice=video["voice"],
                rate=video["rate"],
            )
            await communication.save(str(output_path))
        print(f"Narración creada: {video['slug']}/{output_path.name}", flush=True)


async def narrate(selected_slug: str | None, scene_number: int | None) -> None:
    semaphore = asyncio.Semaphore(3)
    await asyncio.gather(*(
        narrate_video(video, scene_number, semaphore)
        for video in load_videos(selected_slug)
    ))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", help="Narra únicamente el slug indicado.")
    parser.add_argument("--scene", type=int, help="Genera solo una escena.")
    arguments = parser.parse_args()
    if arguments.scene is not None and not arguments.only:
        parser.error("--scene requiere --only.")
    asyncio.run(narrate(arguments.only, arguments.scene))


if __name__ == "__main__":
    main()
