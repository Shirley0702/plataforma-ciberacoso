"""Rutas compartidas por las etapas de producción de los videos."""

import json
from pathlib import Path

TOOL_DIRECTORY = Path(__file__).resolve().parent
ROOT = TOOL_DIRECTORY.parents[1]
PUBLIC_DIRECTORY = ROOT / "frontend" / "public" / "assets" / "course-videos" / "narrative"
WORK_DIRECTORY = TOOL_DIRECTORY / ".narrative-render"
VOICE_DIRECTORY = WORK_DIRECTORY / "voice"
TIMELINE_DIRECTORY = WORK_DIRECTORY / "timelines"
EFFECTS_DIRECTORY = WORK_DIRECTORY / "effects"
SOUND_DIRECTORY = WORK_DIRECTORY / "sound"

for directory in (VOICE_DIRECTORY, TIMELINE_DIRECTORY, EFFECTS_DIRECTORY, SOUND_DIRECTORY):
    directory.mkdir(parents=True, exist_ok=True)

# {slug: [{"texto": frase que se narra, "clave": palabra que se resalta}, ...]}
SCRIPTS = json.loads((TOOL_DIRECTORY / "scripts.json").read_text(encoding="utf-8"))
LINES = {f"{slug}-{i:02d}": line["texto"] for slug, lines in SCRIPTS.items() for i, line in enumerate(lines)}
