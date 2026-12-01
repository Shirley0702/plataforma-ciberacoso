from __future__ import annotations

import json
import shutil
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps


WIDTH = 1280
HEIGHT = 720
FPS = 24
SILENCE_SECONDS = 0.45
ROOT = Path(__file__).resolve().parents[2]
TOOLS_DIRECTORY = Path(__file__).resolve().parent
MANIFEST_PATH = TOOLS_DIRECTORY / "manifest.json"
OUTPUT_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos"
AUDIO_DIRECTORY = OUTPUT_DIRECTORY / "audio"
CAPTIONS_DIRECTORY = OUTPUT_DIRECTORY / "captions"
RENDER_DIRECTORY = TOOLS_DIRECTORY / ".render"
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
    max_width: int,
) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""

    for word in words:
        candidate = f"{current} {word}".strip()
        bounds = draw.textbbox((0, 0), candidate, font=text_font)
        if current and bounds[2] - bounds[0] > max_width:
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
    fill: tuple[int, int, int, int] | tuple[int, int, int],
    max_width: int,
    spacing: int,
) -> int:
    x, y = position
    lines = fit_text_lines(draw, text, text_font, max_width)
    line_height = text_font.getbbox("Ag")[3] - text_font.getbbox("Ag")[1]
    for line in lines:
        draw.text((x, y), line, font=text_font, fill=fill)
        y += line_height + spacing
    return y


def prepare_artwork(path: Path, segment_index: int) -> Image.Image:
    source = Image.open(path).convert("RGB")
    center_x = [0.48, 0.52, 0.50, 0.46, 0.54][segment_index]
    artwork = ImageOps.fit(
        source,
        (WIDTH, HEIGHT),
        method=Image.Resampling.LANCZOS,
        centering=(center_x, 0.5),
    )
    return ImageEnhance.Color(artwork).enhance(0.92)


def create_slide(video: dict, segment: dict, index: int, destination: Path) -> None:
    artwork_path = ROOT / video["artwork"]
    canvas = prepare_artwork(artwork_path, index).convert("RGBA")

    shade = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    shade_pixels = shade.load()
    for x in range(WIDTH):
        normalized = x / WIDTH
        alpha = int(232 - 152 * min(normalized / 0.72, 1.0))
        for y in range(HEIGHT):
            vertical = 22 if y > HEIGHT * 0.76 else 0
            shade_pixels[x, y] = (10, 8, 24, min(242, alpha + vertical))
    canvas = Image.alpha_composite(canvas, shade)

    accent = hex_to_rgb(video["accent"])
    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle((54, 42, 482, 92), radius=25, fill=(*accent, 230))
    draw.text(
        (78, 55),
        video["module"].upper(),
        font=font(FONT_BOLD, 20),
        fill=(16, 10, 29, 255),
    )

    heading_font = font(FONT_BOLD, 43)
    body_font = font(FONT_REGULAR, 28)
    y = draw_wrapped_text(
        draw,
        (64, 142),
        segment["heading"],
        heading_font,
        (255, 255, 255, 255),
        600,
        8,
    )
    draw.rounded_rectangle((64, y + 26, 676, y + 162), radius=20, fill=(12, 10, 28, 205))
    draw.rectangle((64, y + 26, 72, y + 162), fill=(*accent, 255))
    draw_wrapped_text(
        draw,
        (96, y + 52),
        segment["on_screen"],
        body_font,
        (246, 244, 251, 255),
        548,
        7,
    )

    draw.text(
        (64, HEIGHT - 64),
        "CiberSegura · Contenido educativo original · Ecuador",
        font=font(FONT_REGULAR, 18),
        fill=(238, 234, 247, 225),
    )
    progress_x = WIDTH - 252
    for marker in range(5):
        marker_fill = (*accent, 255) if marker <= index else (255, 255, 255, 92)
        draw.rounded_rectangle(
            (progress_x + marker * 38, HEIGHT - 62, progress_x + 26 + marker * 38, HEIGHT - 50),
            radius=6,
            fill=marker_fill,
        )

    canvas.convert("RGB").save(destination, quality=95)


def wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as audio:
        return audio.getnframes() / audio.getframerate()


def combine_audio(video: dict, destination: Path) -> list[float]:
    sources = [
        AUDIO_DIRECTORY / f"{video['slug']}-{index + 1:02d}.wav"
        for index in range(len(video["segments"]))
    ]
    durations: list[float] = []

    with wave.open(str(sources[0]), "rb") as first:
        params = first.getparams()
        sample_rate = first.getframerate()
        sample_width = first.getsampwidth()
        channels = first.getnchannels()

    silence_frames = round(sample_rate * SILENCE_SECONDS)
    silence = b"\x00" * silence_frames * sample_width * channels

    with wave.open(str(destination), "wb") as combined:
        combined.setparams(params)
        for source in sources:
            with wave.open(str(source), "rb") as current:
                comparable = (
                    current.getnchannels(),
                    current.getsampwidth(),
                    current.getframerate(),
                    current.getcomptype(),
                )
                expected = (channels, sample_width, sample_rate, params.comptype)
                if comparable != expected:
                    raise ValueError(f"Formato de audio incompatible: {source}")
                combined.writeframes(current.readframes(current.getnframes()))
                duration = current.getnframes() / sample_rate
            combined.writeframes(silence)
            durations.append(duration + SILENCE_SECONDS)

    return durations


def timestamp(seconds: float) -> str:
    total_milliseconds = max(0, round(seconds * 1000))
    hours, remainder = divmod(total_milliseconds, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    whole_seconds, milliseconds = divmod(remainder, 1000)
    return f"{hours:02d}:{minutes:02d}:{whole_seconds:02d}.{milliseconds:03d}"


def write_captions(video: dict, durations: list[float], destination: Path) -> None:
    lines = ["WEBVTT", ""]
    start = 0.0
    for index, (segment, duration) in enumerate(zip(video["segments"], durations), start=1):
        end = start + duration - 0.12
        lines.extend(
            [
                str(index),
                f"{timestamp(start)} --> {timestamp(end)}",
                segment["narration"],
                "",
            ]
        )
        start += duration
    destination.write_text("\n".join(lines), encoding="utf-8")


def render_video(video: dict) -> dict:
    video_render_directory = RENDER_DIRECTORY / video["slug"]
    video_render_directory.mkdir(parents=True, exist_ok=True)
    slide_paths: list[Path] = []

    for index, segment in enumerate(video["segments"]):
        slide_path = video_render_directory / f"slide-{index + 1:02d}.png"
        create_slide(video, segment, index, slide_path)
        slide_paths.append(slide_path)

    combined_audio = video_render_directory / "narration.wav"
    durations = combine_audio(video, combined_audio)
    write_captions(
        video,
        durations,
        CAPTIONS_DIRECTORY / f"{video['slug']}.vtt",
    )

    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    command = [ffmpeg, "-y", "-hide_banner", "-loglevel", "error"]
    for slide_path, duration in zip(slide_paths, durations):
        command.extend(
            [
                "-loop",
                "1",
                "-framerate",
                str(FPS),
                "-t",
                f"{duration:.3f}",
                "-i",
                str(slide_path),
            ]
        )
    command.extend(["-i", str(combined_audio)])

    filters: list[str] = []
    video_labels: list[str] = []
    for index, duration in enumerate(durations):
        fade_out_start = max(0.0, duration - 0.32)
        filters.append(
            f"[{index}:v]scale={WIDTH}:{HEIGHT},"
            f"zoompan=z='min(zoom+0.00008,1.025)':"
            f"x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
            f"d=1:s={WIDTH}x{HEIGHT}:fps={FPS},"
            f"trim=duration={duration:.3f},setpts=PTS-STARTPTS,"
            f"fade=t=in:st=0:d=0.28,"
            f"fade=t=out:st={fade_out_start:.3f}:d=0.28[v{index}]"
        )
        video_labels.append(f"[v{index}]")
    filters.append(
        f"{''.join(video_labels)}concat=n={len(video_labels)}:v=1:a=0[vout]"
    )

    output_path = OUTPUT_DIRECTORY / f"{video['slug']}.mp4"
    command.extend(
        [
            "-filter_complex",
            ";".join(filters),
            "-map",
            "[vout]",
            "-map",
            f"{len(slide_paths)}:a",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "27",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "96k",
            "-shortest",
            "-movflags",
            "+faststart",
            str(output_path),
        ]
    )

    subprocess.run(command, check=True)
    return {
        "slug": video["slug"],
        "title": video["title"],
        "duration_seconds": round(sum(durations), 2),
        "size_bytes": output_path.stat().st_size,
        "video": output_path.relative_to(ROOT).as_posix(),
        "captions": (
            CAPTIONS_DIRECTORY / f"{video['slug']}.vtt"
        ).relative_to(ROOT).as_posix(),
    }


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)
    CAPTIONS_DIRECTORY.mkdir(parents=True, exist_ok=True)
    RENDER_DIRECTORY.mkdir(parents=True, exist_ok=True)

    results: list[dict] = []
    try:
        for position, video in enumerate(manifest["videos"], start=1):
            print(f"[{position}/{len(manifest['videos'])}] Renderizando {video['slug']}...", flush=True)
            result = render_video(video)
            results.append(result)
            print(
                f"    {result['duration_seconds']} s · "
                f"{result['size_bytes'] / (1024 * 1024):.2f} MB",
                flush=True,
            )

        (OUTPUT_DIRECTORY / "video-manifest.json").write_text(
            json.dumps(
                {
                    "project": manifest["project"],
                    "locale": manifest["locale"],
                    "videos": results,
                },
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
    finally:
        shutil.rmtree(RENDER_DIRECTORY, ignore_errors=True)
        for audio_file in AUDIO_DIRECTORY.glob("*.wav"):
            audio_file.unlink()

    print("Videos creados correctamente.", flush=True)


if __name__ == "__main__":
    main()
