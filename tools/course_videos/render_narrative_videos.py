from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg


ROOT = Path(__file__).resolve().parents[2]
TOOLS_DIRECTORY = Path(__file__).resolve().parent
SCRIPT_DIRECTORY = TOOLS_DIRECTORY / "narrative_scripts"
PUBLIC_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos" / "narrative"
SCENE_DIRECTORY = PUBLIC_DIRECTORY / "scenes"
AUDIO_DIRECTORY = PUBLIC_DIRECTORY / "audio"
VIDEO_DIRECTORY = PUBLIC_DIRECTORY / "videos"
CAPTION_DIRECTORY = PUBLIC_DIRECTORY / "captions"
POSTER_DIRECTORY = PUBLIC_DIRECTORY / "posters"
RENDER_DIRECTORY = TOOLS_DIRECTORY / ".narrative-render"
MANIFEST_PATH = PUBLIC_DIRECTORY / "narrative-video-manifest.json"
PAUSE_SECONDS = 0.45
MINIMUM_DURATION = 7 * 60
MAXIMUM_DURATION = 10 * 60
EXPECTED_SCENES = 16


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


def load_videos(selected_slug: str | None) -> list[dict]:
    videos = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(SCRIPT_DIRECTORY.glob("*.json"))]
    if selected_slug:
        videos = [video for video in videos if video["slug"] == selected_slug]
        if not videos:
            raise ValueError(f"No existe el video {selected_slug}.")
    return videos


def create_captions(data: dict, durations: list[float]) -> Path:
    cues = ["WEBVTT", ""]
    elapsed = 0.0
    for index, (scene, duration) in enumerate(zip(data["scenes"], durations), start=1):
        spoken_duration = max(duration - PAUSE_SECONDS, 0.1)
        cues.extend((
            str(index),
            f"{timestamp(elapsed)} --> {timestamp(elapsed + spoken_duration)}",
            scene["narration"],
            "",
        ))
        elapsed += duration
    output_path = CAPTION_DIRECTORY / f"{data['slug']}.vtt"
    output_path.write_text("\n".join(cues), encoding="utf-8")
    return output_path


def render_video(data: dict) -> dict:
    slug = data["slug"]
    if len(data["scenes"]) != EXPECTED_SCENES:
        raise ValueError(f"{slug} debe contener {EXPECTED_SCENES} escenas.")
    render_directory = RENDER_DIRECTORY / slug
    shutil.rmtree(render_directory, ignore_errors=True)
    render_directory.mkdir(parents=True, exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    durations: list[float] = []
    audio_entries: list[str] = []
    frame_entries: list[str] = []
    source_audio_directory = AUDIO_DIRECTORY / slug
    source_scene_directory = SCENE_DIRECTORY / slug

    for index, scene in enumerate(data["scenes"], start=1):
        source_audio = source_audio_directory / f"scene-{index:02d}.mp3"
        source_image = source_scene_directory / scene["image"]
        if not source_audio.exists() or not source_image.exists():
            raise FileNotFoundError(f"Falta la escena o narración {slug}/{index}.")
        wav_path = render_directory / f"scene-{index:02d}.wav"
        run([
            ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", str(source_audio),
            "-af", f"apad=pad_dur={PAUSE_SECONDS}", "-ar", "48000", "-ac", "2",
            "-c:a", "pcm_s16le", str(wav_path),
        ])
        duration = wav_duration(wav_path)
        durations.append(duration)
        audio_entries.append(f"file '{wav_path.name}'")
        frame_entries.extend((f"file '{source_image.as_posix()}'", f"duration {duration:.4f}"))

    total_duration = sum(durations)
    if not MINIMUM_DURATION <= total_duration <= MAXIMUM_DURATION:
        raise ValueError(
            f"La duración de {slug} debe estar entre 7 y 10 minutos: {total_duration / 60:.2f} min."
        )
    audio_list = render_directory / "audio.txt"
    audio_list.write_text("\n".join(audio_entries) + "\n", encoding="utf-8")
    combined_audio = render_directory / "narration.wav"
    run([
        ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0",
        "-i", audio_list.name, "-c", "copy", combined_audio.name,
    ], cwd=render_directory)

    final_image = source_scene_directory / data["scenes"][-1]["image"]
    frame_entries.append(f"file '{final_image.as_posix()}'")
    frame_list = render_directory / "frames.txt"
    frame_list.write_text("\n".join(frame_entries) + "\n", encoding="utf-8")
    output_path = VIDEO_DIRECTORY / f"{slug}.mp4"
    run([
        ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0",
        "-i", str(frame_list), "-i", str(combined_audio),
        "-vf", "fps=30,scale=1280:720:flags=lanczos,format=yuv420p",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
        "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", str(output_path),
    ])

    poster_path = POSTER_DIRECTORY / f"{slug}.jpg"
    shutil.copy2(source_scene_directory / data["scenes"][0]["image"], poster_path)
    caption_path = create_captions(data, durations)
    shutil.rmtree(render_directory, ignore_errors=True)
    print(
        f"Video renderizado: {slug} · {total_duration / 60:.2f} min · "
        f"{output_path.stat().st_size / (1024 * 1024):.2f} MB",
        flush=True,
    )
    return {
        "slug": slug,
        "module": data["module"],
        "title": data["title"],
        "duration_seconds": round(total_duration, 2),
        "scene_count": EXPECTED_SCENES,
        "video": output_path.relative_to(ROOT).as_posix(),
        "captions": caption_path.relative_to(ROOT).as_posix(),
        "poster": poster_path.relative_to(ROOT).as_posix(),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", help="Renderiza únicamente el slug indicado.")
    parser.add_argument("--clean-audio", action="store_true", help="Elimina los audios MP3 intermedios.")
    arguments = parser.parse_args()
    if arguments.clean_audio:
        shutil.rmtree(AUDIO_DIRECTORY, ignore_errors=True)
        print("Audios intermedios eliminados.", flush=True)
        return
    for directory in (VIDEO_DIRECTORY, CAPTION_DIRECTORY, POSTER_DIRECTORY):
        directory.mkdir(parents=True, exist_ok=True)
    results = [render_video(video) for video in load_videos(arguments.only)]
    existing: dict[str, dict] = {}
    if MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        existing = {item["slug"]: item for item in manifest.get("videos", [])}
    for result in results:
        existing[result["slug"]] = result
    MANIFEST_PATH.write_text(
        json.dumps({
            "project": "CiberSegura",
            "locale": "es-EC",
            "format": "narrative-illustrated",
            "videos": [existing[key] for key in sorted(existing)],
        }, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    shutil.rmtree(RENDER_DIRECTORY, ignore_errors=True)


if __name__ == "__main__":
    main()
