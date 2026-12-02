from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
SOURCE_DIRECTORY = (
    ROOT
    / "frontend"
    / "public"
    / "assets"
    / "course-videos"
    / "narrative-pilot"
    / "atlases"
)
OUTPUT_DIRECTORY = SOURCE_DIRECTORY.parent / "scenes"
OUTPUT_SIZE = (1280, 720)


def main() -> None:
    OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)
    scene_number = 1

    for atlas_path in sorted(SOURCE_DIRECTORY.glob("act-*.png")):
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
                output_path = OUTPUT_DIRECTORY / f"scene-{scene_number:02d}.jpg"
                scene.save(output_path, quality=92, optimize=True, progressive=True)
                scene_number += 1

    if scene_number != 17:
        raise ValueError("El piloto requiere exactamente 16 escenas.")

    print(f"Escenas narrativas creadas: {scene_number - 1}")


if __name__ == "__main__":
    main()
