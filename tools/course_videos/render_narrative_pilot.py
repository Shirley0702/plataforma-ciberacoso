from __future__ import annotations

import json
import shutil
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg


ROOT = Path(__file__).resolve().parents[2]
SCRIPT_PATH = (
    Path(__file__).resolve().parent
    / "narrative_pilot"
    / "authority_limits.json"
)
PUBLIC_DIRECTORY = (
    ROOT
    / "frontend"
    / "public"
    / "assets"
    / "course-videos"
    / "narrative-pilot"
)
SCENE_DIRECTORY = PUBLIC_DIRECTORY / "scenes"
AUDIO_DIRECTORY = PUBLIC_DIRECTORY / "audio"
VIDEO_DIRECTORY = PUBLIC_DIRECTORY / "videos"
CAPTION_DIRECTORY = PUBLIC_DIRECTORY / "captions"
POSTER_DIRECTORY = PUBLIC_DIRECTORY / "posters"
RENDER_DIRECTORY = Path(__file__).resolve().parent / ".narrative-render"
PAUSE_SECONDS = 0.45
MINIMUM_DURATION = 7 * 60
MAXIMUM_DURATION = 10 * 60


def run(command: list[str], cwd: Path | None = None) -> None:
    subprocess.run(command, cwd=cwd, check=True)


def wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as audio:
        return audio.getnframes() / audio.getframerate()


def timestamp(seconds: float) -> str:
    milliseconds = round(seconds * 1000)
    hours, remainder = divmod(milliseconds, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    secs, millis = divmod(remainder, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"


def create_captions(data: dict, durations: list[float]) -> None:
    cues = ["WEBVTT", ""]
    elapsed = 0.0
    for index, (scene, duration) in enumerate(
        zip(data["scenes"], durations),
        start=1,
    ):
        spoken_duration = max(duration - PAUSE_SECONDS, 0.1)
        cues.extend(
            (
                str(index),
                f"{timestamp(elapsed)} --> {timestamp(elapsed + spoken_duration)}",
                scene["narration"],
                "",
            )
        )
        elapsed += duration

    output_path = CAPTION_DIRECTORY / f"{data['slug']}.vtt"
    output_path.write_text("\n".join(cues), encoding="utf-8")


def main() -> None:
    data = json.loads(SCRIPT_PATH.read_text(encoding="utf-8"))
    shutil.rmtree(RENDER_DIRECTORY, ignore_errors=True)
    RENDER_DIRECTORY.mkdir(parents=True, exist_ok=True)
    for directory in (VIDEO_DIRECTORY, CAPTION_DIRECTORY, POSTER_DIRECTORY):
        directory.mkdir(parents=True, exist_ok=True)

    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    durations: list[float] = []
    audio_entries: list[str] = []
    frame_entries: list[str] = []

    for index, scene in enumerate(data["scenes"], start=1):
        source_audio = AUDIO_DIRECTORY / f"scene-{index:02d}.mp3"
        source_image = SCENE_DIRECTORY / scene["image"]
        if not source_audio.exists() or not source_image.exists():
            raise FileNotFoundError(f"Falta la escena o narración {index}.")

        wav_path = RENDER_DIRECTORY / f"scene-{index:02d}.wav"
        run(
            [
                ffmpeg,
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-i",
                str(source_audio),
                "-af",
                f"apad=pad_dur={PAUSE_SECONDS}",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-c:a",
                "pcm_s16le",
                str(wav_path),
            ]
        )
        duration = wav_duration(wav_path)
        durations.append(duration)
        audio_entries.append(f"file '{wav_path.name}'")
        frame_entries.extend(
            (
                f"file '{source_image.as_posix()}'",
                f"duration {duration:.4f}",
            )
        )

    total_duration = sum(durations)
    if not MINIMUM_DURATION <= total_duration <= MAXIMUM_DURATION:
        raise ValueError(
            f"La duración debe estar entre 7 y 10 minutos: "
            f"{total_duration / 60:.2f} min."
        )

    audio_list = RENDER_DIRECTORY / "audio.txt"
    audio_list.write_text("\n".join(audio_entries) + "\n", encoding="utf-8")
    combined_audio = RENDER_DIRECTORY / "narration.wav"
    run(
        [
            ffmpeg,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            audio_list.name,
            "-c",
            "copy",
            combined_audio.name,
        ],
        cwd=RENDER_DIRECTORY,
    )

    frame_entries.append(
        f"file '{(SCENE_DIRECTORY / data['scenes'][-1]['image']).as_posix()}'"
    )
    frame_list = RENDER_DIRECTORY / "frames.txt"
    frame_list.write_text("\n".join(frame_entries) + "\n", encoding="utf-8")

    output_path = VIDEO_DIRECTORY / f"{data['slug']}.mp4"
    run(
        [
            ffmpeg,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(frame_list),
            "-i",
            str(combined_audio),
            "-vf",
            "fps=30,scale=1280:720:flags=lanczos,format=yuv420p",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "22",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-shortest",
            "-movflags",
            "+faststart",
            str(output_path),
        ]
    )

    poster_path = POSTER_DIRECTORY / f"{data['slug']}.jpg"
    shutil.copy2(SCENE_DIRECTORY / data["scenes"][0]["image"], poster_path)
    create_captions(data, durations)
    shutil.rmtree(RENDER_DIRECTORY, ignore_errors=True)
    print(
        f"Piloto renderizado: {total_duration / 60:.2f} min · "
        f"{output_path.stat().st_size / (1024 * 1024):.2f} MB",
        flush=True,
    )


if __name__ == "__main__":
    main()
