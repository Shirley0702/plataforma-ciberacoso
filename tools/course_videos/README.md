# Videos animados originales de CiberSegura

Este directorio contiene la fuente reproducible de diez videos educativos propios:
dos para cada uno de los cinco módulos. La propuesta audiovisual utiliza personajes
originales, escenarios universitarios ilustrados, narración continua y cambios de
plano para explicar cada tema mediante una historia, no mediante diapositivas.

Los archivos todavía no están conectados al curso. Esta etapa permite revisar y
aprobar primero el contenido audiovisual antes de modificar las experiencias.

## Piloto narrativo en revisión

El rediseño narrativo elimina completamente los textos incrustados, tarjetas,
contadores, barras de progreso y movimientos continuos de cámara. El primer piloto
utiliza 16 escenas ilustradas, una voz neural ecuatoriana y cortes que avanzan con
la historia. Los subtítulos permanecen en un archivo WebVTT separado y no aparecen
impresos sobre la imagen.

Para regenerar este piloto:

```powershell
py -3.11 -m pip install -r tools/course_videos/requirements.txt
py -3.11 tools/course_videos/prepare_narrative_pilot_assets.py
py -3.11 tools/course_videos/narrate_narrative_pilot.py
py -3.11 tools/course_videos/render_narrative_pilot.py
```

El piloto se conserva separado de los diez videos anteriores hasta recibir la
aprobación visual y de voz. Después de esa aprobación, el mismo formato se aplicará
a los cinco módulos.

## Catálogo

| Módulo | Videos | Duración total aproximada |
| --- | ---: | ---: |
| Autoridad | 2 | 18 minutos |
| Pares | 2 | 18 minutos |
| Seguridad digital | 2 | 18 minutos |
| Diversidad | 2 | 18 minutos |
| Prevención | 2 | 18 minutos |

Cada video contiene 14 capítulos narrativos y 42 escenas visuales. La duración
individual se valida automáticamente y debe permanecer entre 7 y 10 minutos.

## Estructura

- `scripts/`: guiones narrativos y planificación visual por capítulo.
- `prepare_animation_assets.py`: separa los atlas originales en poses y fondos.
- `narrate_animated_videos.ps1`: genera la narración temporal en español.
- `render_animated_videos.py`: compone video, audio, movimiento, póster y subtítulos.
- `frontend/public/assets/course-videos/animated/`: resultados y recursos visuales.

## Regenerar

Desde la raíz del repositorio, en Windows:

```powershell
py -3.11 tools/course_videos/prepare_animation_assets.py
powershell -NoProfile -ExecutionPolicy Bypass -File tools/course_videos/narrate_animated_videos.ps1
py -3.11 tools/course_videos/render_animated_videos.py
py -3.11 tools/course_videos/render_animated_videos.py --clean-audio
```

También se puede renderizar únicamente un video:

```powershell
py -3.11 tools/course_videos/render_animated_videos.py --only autoridad-limites-animado
```

## Especificación

- Duración: entre 7 y 10 minutos por video.
- Resolución: 1280 × 720, relación 16:9.
- Video: H.264, MP4, 15 FPS y reproducción progresiva.
- Audio: AAC y narración en español latinoamericano.
- Accesibilidad: archivo WebVTT con 14 bloques de subtítulos por video.
- Identidad: paleta diferenciada para cada módulo.
- Contenido: guiones, personajes e ilustraciones originales para CiberSegura.
