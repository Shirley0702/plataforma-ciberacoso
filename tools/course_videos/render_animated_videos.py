from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont


WIDTH = 1280
HEIGHT = 720
FPS = 15
SILENCE_SECONDS = 1.4
SHOTS_PER_CHAPTER = 3
MINIMUM_DURATION = 7 * 60
MAXIMUM_DURATION = 10 * 60
ROOT = Path(__file__).resolve().parents[2]
TOOLS_DIRECTORY = Path(__file__).resolve().parent
SCRIPTS_DIRECTORY = TOOLS_DIRECTORY / "scripts"
OUTPUT_ROOT = (
    ROOT
    / "frontend"
    / "public"
    / "assets"
    / "course-videos"
    / "animated"
)
ASSET_ROOT = OUTPUT_ROOT / "assets"
AUDIO_DIRECTORY = OUTPUT_ROOT / "audio"
VIDEO_DIRECTORY = OUTPUT_ROOT / "videos"
CAPTIONS_DIRECTORY = OUTPUT_ROOT / "captions"
POSTERS_DIRECTORY = OUTPUT_ROOT / "posters"
RENDER_DIRECTORY = TOOLS_DIRECTORY / ".animated-render"
FONT_REGULAR = Path("C:/Windows/Fonts/segoeui.ttf")
FONT_BOLD = Path("C:/Windows/Fonts/segoeuib.ttf")


def font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size=size)


def hex_to_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[index : index + 2], 16) for index in (0, 2, 4))


def fit_text_lines(
    draw: ImageDraw.ImageDraw,
    text: str,
    text_font: ImageFont.FreeTypeFont,
    maximum_width: int,
) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        bounds = draw.textbbox((0, 0), candidate, font=text_font)
        if current and bounds[2] - bounds[0] > maximum_width:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines


def draw_wrapped_text(
    draw: ImageDraw.ImageDraw,
    position: tuple[int, int],
    text: str,
    text_font: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int, int],
    maximum_width: int,
    spacing: int = 8,
) -> int:
    x, y = position
    lines = fit_text_lines(draw, text, text_font, maximum_width)
    line_bounds = text_font.getbbox("Ag")
    line_height = line_bounds[3] - line_bounds[1]
    for line in lines:
        draw.text((x, y), line, font=text_font, fill=fill)
        y += line_height + spacing
    return y


def add_character(
    canvas: Image.Image,
    module_key: str,
    pose_number: int,
    side: str,
    height: int,
) -> None:
    sprite_path = (
        ASSET_ROOT
        / "character-poses"
        / module_key
        / f"pose-{pose_number + 1:02d}.png"
    )
    sprite = Image.open(sprite_path).convert("RGBA")
    scale = height / sprite.height
    sprite = sprite.resize(
        (round(sprite.width * scale), height),
        Image.Resampling.LANCZOS,
    )
    x = 54 if side == "left" else WIDTH - sprite.width - 54
    y = HEIGHT - sprite.height - 22

    shadow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    shadow_sprite = Image.new("RGBA", sprite.size, (7, 4, 18, 0))
    shadow_sprite.putalpha(sprite.getchannel("A").point(lambda value: value * 120 // 255))
    shadow.alpha_composite(shadow_sprite, (x + 14, y + 18))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    canvas.alpha_composite(shadow)
    canvas.alpha_composite(sprite, (x, y))


def draw_signal_icon(
    draw: ImageDraw.ImageDraw,
    center: tuple[int, int],
    accent: tuple[int, int, int],
    variant: int,
) -> None:
    x, y = center
    draw.ellipse((x - 58, y - 58, x + 58, y + 58), fill=(*accent, 225))
    if variant == 0:
        draw.rounded_rectangle((x - 29, y - 10, x + 29, y + 32), radius=8, outline=(18, 12, 34, 255), width=8)
        draw.arc((x - 22, y - 42, x + 22, y + 8), 180, 360, fill=(18, 12, 34, 255), width=8)
    elif variant == 1:
        draw.line((x - 32, y, x - 8, y + 25, x + 38, y - 28), fill=(18, 12, 34, 255), width=10, joint="curve")
    else:
        draw.ellipse((x - 29, y - 29, x + 29, y + 29), outline=(18, 12, 34, 255), width=8)
        draw.line((x, y - 8, x, y + 29), fill=(18, 12, 34, 255), width=8)
        draw.ellipse((x - 5, y - 24, x + 5, y - 14), fill=(18, 12, 34, 255))


def create_slide(
    video: dict,
    chapter: dict,
    chapter_index: int,
    variant: int,
    destination: Path,
) -> None:
    background_number = (chapter["background"] + variant) % 6
    background_path = (
        ASSET_ROOT
        / "backgrounds"
        / video["module_key"]
        / f"background-{background_number + 1:02d}.jpg"
    )
    background = Image.open(background_path).convert("RGB")
    background = ImageEnhance.Color(background).enhance(0.86)
    background = ImageEnhance.Brightness(background).enhance(0.76)
    canvas = background.convert("RGBA")
    accent = hex_to_rgb(video["accent"])
    secondary = hex_to_rgb(video["secondary"])

    veil = Image.new("RGBA", canvas.size, (13, 9, 27, 48))
    canvas = Image.alpha_composite(canvas, veil)
    side = "left" if (chapter_index + variant) % 2 == 0 else "right"
    pose_number = (chapter["pose"] + variant) % 6
    character_height = [596, 552, 510][variant]
    add_character(canvas, video["module_key"], pose_number, side, character_height)

    draw = ImageDraw.Draw(canvas)
    panel_left = 548 if side == "left" else 58
    panel_right = WIDTH - 58 if side == "left" else 732
    panel_top = [104, 142, 118][variant]
    panel_bottom = [500, 518, 528][variant]
    draw.rounded_rectangle(
        (panel_left, panel_top, panel_right, panel_bottom),
        radius=30,
        fill=(17, 12, 35, 225),
        outline=(*accent, 255),
        width=3,
    )
    draw.rounded_rectangle(
        (panel_left + 24, panel_top + 24, panel_left + 250, panel_top + 66),
        radius=20,
        fill=(*accent, 245),
    )
    draw.text(
        (panel_left + 45, panel_top + 34),
        video["module"].upper(),
        font=font(FONT_BOLD, 16),
        fill=(17, 12, 35, 255),
    )

    if variant == 0:
        draw_wrapped_text(
            draw,
            (panel_left + 34, panel_top + 102),
            chapter["heading"],
            font(FONT_BOLD, 39),
            (255, 255, 255, 255),
            panel_right - panel_left - 68,
            7,
        )
    elif variant == 1:
        draw_signal_icon(
            draw,
            (panel_left + 96, panel_top + 140),
            secondary,
            chapter_index % 3,
        )
        draw_wrapped_text(
            draw,
            (panel_left + 178, panel_top + 105),
            chapter["on_screen"],
            font(FONT_BOLD, 32),
            (255, 255, 255, 255),
            panel_right - panel_left - 212,
            8,
        )
    else:
        draw.text(
            (panel_left + 38, panel_top + 105),
            "IDEA CLAVE",
            font=font(FONT_BOLD, 22),
            fill=(*secondary, 255),
        )
        draw_wrapped_text(
            draw,
            (panel_left + 38, panel_top + 154),
            chapter["on_screen"],
            font(FONT_BOLD, 34),
            (255, 255, 255, 255),
            panel_right - panel_left - 76,
            9,
        )

    draw.rounded_rectangle((0, HEIGHT - 48, WIDTH, HEIGHT), radius=0, fill=(13, 9, 27, 228))
    progress = (chapter_index + (variant + 1) / SHOTS_PER_CHAPTER) / 14
    draw.rectangle((0, HEIGHT - 7, round(WIDTH * progress), HEIGHT), fill=(*accent, 255))
    draw.text(
        (28, HEIGHT - 36),
        "CiberSegura · Video educativo original",
        font=font(FONT_REGULAR, 17),
        fill=(242, 238, 249, 235),
    )
    draw.text(
        (WIDTH - 132, HEIGHT - 36),
        f"{chapter_index + 1}/14",
        font=font(FONT_BOLD, 17),
        fill=(*secondary, 255),
    )
    canvas.convert("RGB").save(destination, quality=94)


def wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as audio:
        return audio.getnframes() / audio.getframerate()


def combine_audio(video: dict, destination: Path) -> list[float]:
    sources = [
        AUDIO_DIRECTORY / f"{video['slug']}-{index + 1:02d}.wav"
        for index in range(len(video["chapters"]))
    ]
    missing = [str(path) for path in sources if not path.exists()]
    if missing:
        raise FileNotFoundError(f"Faltan narraciones: {missing}")

    with wave.open(str(sources[0]), "rb") as first:
        params = first.getparams()
        sample_rate = first.getframerate()
        sample_width = first.getsampwidth()
        channels = first.getnchannels()
    silence = b"\x00" * round(sample_rate * SILENCE_SECONDS) * sample_width * channels
    durations: list[float] = []

    with wave.open(str(destination), "wb") as combined:
        combined.setparams(params)
        for source in sources:
            with wave.open(str(source), "rb") as current:
                current_params = (
                    current.getnchannels(),
                    current.getsampwidth(),
                    current.getframerate(),
                    current.getcomptype(),
                )
                expected = (channels, sample_width, sample_rate, params.comptype)
                if current_params != expected:
                    raise ValueError(f"Formato de audio incompatible: {source}")
                frames = current.readframes(current.getnframes())
                duration = current.getnframes() / sample_rate
            combined.writeframes(frames)
            combined.writeframes(silence)
            durations.append(duration + SILENCE_SECONDS)
    return durations


def timestamp(seconds: float) -> str:
    milliseconds_total = max(0, round(seconds * 1000))
    hours, remainder = divmod(milliseconds_total, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    seconds_whole, milliseconds = divmod(remainder, 1000)
    return f"{hours:02d}:{minutes:02d}:{seconds_whole:02d}.{milliseconds:03d}"


def write_captions(video: dict, durations: list[float], destination: Path) -> None:
    lines = ["WEBVTT", ""]
    start = 0.0
    for index, (chapter, duration) in enumerate(zip(video["chapters"], durations), start=1):
        end = start + duration - SILENCE_SECONDS / 2
        lines.extend(
            [
                str(index),
                f"{timestamp(start)} --> {timestamp(end)}",
                chapter["narration"],
                "",
            ]
        )
        start += duration
    destination.write_text("\n".join(lines), encoding="utf-8")


def load_videos() -> list[dict]:
    videos: list[dict] = []
    for script_path in sorted(SCRIPTS_DIRECTORY.glob("*.json")):
        videos.extend(json.loads(script_path.read_text(encoding="utf-8")))
    return videos


def render_video(video: dict) -> dict:
    print(f"Renderizando {video['slug']}...", flush=True)
    video_render_directory = RENDER_DIRECTORY / video["slug"]
    shutil.rmtree(video_render_directory, ignore_errors=True)
    video_render_directory.mkdir(parents=True, exist_ok=True)

    combined_audio = video_render_directory / "narration.wav"
    chapter_durations = combine_audio(video, combined_audio)
    total_duration = sum(chapter_durations)
    if not MINIMUM_DURATION <= total_duration <= MAXIMUM_DURATION:
        raise ValueError(
            f"{video['slug']} dura {total_duration:.2f} s; debe quedar entre "
            f"{MINIMUM_DURATION} y {MAXIMUM_DURATION} s."
        )

    slide_entries: list[tuple[Path, float]] = []
    shot_index = 0
    for chapter_index, (chapter, chapter_duration) in enumerate(
        zip(video["chapters"], chapter_durations)
    ):
        shot_duration = chapter_duration / SHOTS_PER_CHAPTER
        for variant in range(SHOTS_PER_CHAPTER):
            shot_index += 1
            slide_path = video_render_directory / f"slide-{shot_index:03d}.jpg"
            create_slide(video, chapter, chapter_index, variant, slide_path)
            slide_entries.append((slide_path, shot_duration))

    poster_path = POSTERS_DIRECTORY / f"{video['slug']}.jpg"
    shutil.copy2(slide_entries[0][0], poster_path)
    write_captions(
        video,
        chapter_durations,
        CAPTIONS_DIRECTORY / f"{video['slug']}.vtt",
    )

    concat_lines: list[str] = []
    for slide_path, duration in slide_entries:
        concat_lines.append(f"file '{slide_path.name}'")
        concat_lines.append(f"duration {duration:.4f}")
    concat_lines.append(f"file '{slide_entries[-1][0].name}'")
    (video_render_directory / "slides.txt").write_text(
        "\n".join(concat_lines) + "\n",
        encoding="utf-8",
    )

    output_path = VIDEO_DIRECTORY / f"{video['slug']}.mp4"
    command = [
        imageio_ffmpeg.get_ffmpeg_exe(),
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        "slides.txt",
        "-i",
        "narration.wav",
        "-vf",
        (
            f"fps={FPS},scale=1344:756:flags=lanczos,"
            "crop=1280:720:x='32+18*sin(t/6)':y='18+10*cos(t/7)',"
            "format=yuv420p"
        ),
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "27",
        "-c:a",
        "aac",
        "-b:a",
        "112k",
        "-shortest",
        "-movflags",
        "+faststart",
        str(output_path),
    ]
    subprocess.run(command, cwd=video_render_directory, check=True)
    print(
        f"  {total_duration / 60:.2f} min · "
        f"{output_path.stat().st_size / (1024 * 1024):.2f} MB · "
        f"{len(slide_entries)} escenas",
        flush=True,
    )
    return {
        "slug": video["slug"],
        "module": video["module"],
        "title": video["title"],
        "duration_seconds": round(total_duration, 2),
        "scene_count": len(slide_entries),
        "size_bytes": output_path.stat().st_size,
        "video": output_path.relative_to(ROOT).as_posix(),
        "captions": (
            CAPTIONS_DIRECTORY / f"{video['slug']}.vtt"
        ).relative_to(ROOT).as_posix(),
        "poster": poster_path.relative_to(ROOT).as_posix(),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", help="Renderiza únicamente el slug indicado.")
    parser.add_argument(
        "--clean-audio",
        action="store_true",
        help="Elimina los WAV intermedios después de validar los MP4.",
    )
    arguments = parser.parse_args()

    if arguments.clean_audio:
        if AUDIO_DIRECTORY.exists():
            shutil.rmtree(AUDIO_DIRECTORY)
        print("Audios intermedios eliminados.", flush=True)
        return

    for directory in (
        VIDEO_DIRECTORY,
        CAPTIONS_DIRECTORY,
        POSTERS_DIRECTORY,
        RENDER_DIRECTORY,
    ):
        directory.mkdir(parents=True, exist_ok=True)

    videos = load_videos()
    if arguments.only:
        videos = [video for video in videos if video["slug"] == arguments.only]
        if not videos:
            raise ValueError(f"No existe el video {arguments.only}.")

    results = [render_video(video) for video in videos]
    manifest_path = OUTPUT_ROOT / "animated-video-manifest.json"
    existing: dict[str, dict] = {}
    if manifest_path.exists():
        previous = json.loads(manifest_path.read_text(encoding="utf-8"))
        existing = {item["slug"]: item for item in previous.get("videos", [])}
    for result in results:
        existing[result["slug"]] = result
    manifest_path.write_text(
        json.dumps(
            {
                "project": "CiberSegura",
                "locale": "es-EC",
                "format": "animated-longform",
                "videos": [existing[key] for key in sorted(existing)],
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    shutil.rmtree(RENDER_DIRECTORY, ignore_errors=True)
    print("Render animado finalizado.", flush=True)


if __name__ == "__main__":
    main()
