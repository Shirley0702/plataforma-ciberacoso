"""Rutas compartidas por las etapas de producción de los videos."""

from pathlib import Path

TOOL_DIRECTORY = Path(__file__).resolve().parent
ROOT = TOOL_DIRECTORY.parents[1]
PUBLIC_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos" / "narrative"
ATLAS_DIRECTORY = PUBLIC_DIRECTORY / "atlases"
WORK_DIRECTORY = TOOL_DIRECTORY / ".narrative-render"
SCENE_DIRECTORY = WORK_DIRECTORY / "scenes"
EYELID_DIRECTORY = WORK_DIRECTORY / "eyelids"
VOICE_DIRECTORY = WORK_DIRECTORY / "voice"
TIMELINE_DIRECTORY = WORK_DIRECTORY / "timelines"
SOUND_DIRECTORY = WORK_DIRECTORY / "sound"

for directory in (SCENE_DIRECTORY, EYELID_DIRECTORY, VOICE_DIRECTORY, TIMELINE_DIRECTORY, SOUND_DIRECTORY):
    directory.mkdir(parents=True, exist_ok=True)
