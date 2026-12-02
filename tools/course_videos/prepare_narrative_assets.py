from __future__ import annotations

import argparse
import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
SCRIPT_DIRECTORY = Path(__file__).resolve().parent / "narrative_scripts"
PUBLIC_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos" / "narrative"
ATLAS_DIRECTORY = PUBLIC_DIRECTORY / "atlases"
SCENE_DIRECTORY = PUBLIC_DIRECTORY / "scenes"
OUTPUT_SIZE = (1280, 720)
EXPECTED_SCENES = 16


def load_videos(selected_slug: str | None) -> list[dict]:
    videos = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(SCRIPT_DIRECTORY.glob("*.json"))]
    if selected_slug:
        videos = [video for video in videos if video["slug"] == selected_slug]
        if not videos:
            raise ValueError(f"No existe el video {selected_slug}.")
    return videos


def split_atlases(video: dict) -> None:
    slug = video["slug"]
    source_directory = ATLAS_DIRECTORY / slug
    output_directory = SCENE_DIRECTORY / slug
    output_directory.mkdir(parents=True, exist_ok=True)
    scene_number = 1
    for atlas_path in sorted(source_directory.glob("act-*.png")):
        with Image.open(atlas_path) as atlas:
            atlas = atlas.convert("RGB")
            midpoint_x = atlas.width // 2
            midpoint_y = atlas.height // 2
            boxes = (
                (0, 0, midpoint_x, midpoint_y),
                (midpoint_x, 0, atlas.width, midpoint_y),
                (0, midpoint_y, midpoint_x, atlas.height),
                (midpoint_x, midpoint_y, atlas.width, atlas.height),
            )
            for box in boxes:
                scene = atlas.crop(box).resize(OUTPUT_SIZE, Image.Resampling.LANCZOS)
                output_path = output_directory / f"scene-{scene_number:02d}.jpg"
                scene.save(output_path, quality=92, optimize=True, progressive=True)
                scene_number += 1

    actual_scenes = scene_number - 1
    if actual_scenes != EXPECTED_SCENES:
        raise ValueError(f"{slug} requiere {EXPECTED_SCENES} escenas y tiene {actual_scenes}.")
    if len(video["scenes"]) != EXPECTED_SCENES:
        raise ValueError(f"El guion {slug} no contiene 16 escenas.")
    print(f"Escenas preparadas: {slug} ({actual_scenes})", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", help="Prepara únicamente el slug indicado.")
    arguments = parser.parse_args()
    for video in load_videos(arguments.only):
        split_atlases(video)


if __name__ == "__main__":
    main()
