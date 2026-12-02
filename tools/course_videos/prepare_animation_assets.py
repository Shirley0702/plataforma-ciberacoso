from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[2]
ASSET_ROOT = (
    ROOT
    / "frontend"
    / "public"
    / "assets"
    / "course-videos"
    / "animated"
    / "assets"
)
CHARACTER_ATLASES = ASSET_ROOT / "characters"
BACKGROUND_ATLASES = ASSET_ROOT / "background-atlases"
CHARACTER_OUTPUT = ASSET_ROOT / "character-poses"
BACKGROUND_OUTPUT = ASSET_ROOT / "backgrounds"


def split_cell(image: Image.Image, column: int, row: int) -> Image.Image:
    cell_width = image.width // 3
    cell_height = image.height // 2
    left = column * cell_width
    top = row * cell_height
    right = image.width if column == 2 else (column + 1) * cell_width
    bottom = image.height if row == 1 else (row + 1) * cell_height
    return image.crop((left, top, right, bottom))


def prepare_character_atlas(path: Path) -> None:
    image = Image.open(path).convert("RGBA")
    output_directory = CHARACTER_OUTPUT / path.stem
    output_directory.mkdir(parents=True, exist_ok=True)

    for index in range(6):
        cell = split_cell(image, index % 3, index // 3)
        alpha = cell.getchannel("A")
        visible = alpha.point(lambda value: 255 if value > 8 else 0)
        bounds = visible.getbbox()
        if bounds is None:
            raise ValueError(f"La pose {index + 1} de {path.name} está vacía.")
        left, top, right, bottom = bounds
        margin = 8
        cropped = cell.crop(
            (
                max(0, left - margin),
                max(0, top - margin),
                min(cell.width, right + margin),
                min(cell.height, bottom + margin),
            )
        )
        cropped.save(output_directory / f"pose-{index + 1:02d}.png")


def prepare_background_atlas(path: Path) -> None:
    image = Image.open(path).convert("RGB")
    output_directory = BACKGROUND_OUTPUT / path.stem
    output_directory.mkdir(parents=True, exist_ok=True)

    for index in range(6):
        cell = split_cell(image, index % 3, index // 3)
        border = max(2, min(cell.width, cell.height) // 100)
        without_separators = cell.crop(
            (border, border, cell.width - border, cell.height - border)
        )
        background = ImageOps.fit(
            without_separators,
            (1280, 720),
            method=Image.Resampling.LANCZOS,
            centering=(0.5, 0.5),
        )
        background.save(
            output_directory / f"background-{index + 1:02d}.jpg",
            quality=92,
            optimize=True,
        )


def main() -> None:
    character_atlases = sorted(CHARACTER_ATLASES.glob("*.png"))
    background_atlases = sorted(BACKGROUND_ATLASES.glob("*.png"))
    if len(character_atlases) != 5 or len(background_atlases) != 5:
        raise ValueError("Se requieren cinco atlas de personajes y cinco de fondos.")

    for path in character_atlases:
        prepare_character_atlas(path)
    for path in background_atlases:
        prepare_background_atlas(path)

    print("Activos preparados: 30 poses y 30 fondos.")


if __name__ == "__main__":
    main()
