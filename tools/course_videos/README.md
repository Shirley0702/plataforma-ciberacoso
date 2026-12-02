# Videos narrativos originales de CiberSegura

Este directorio contiene la fuente reproducible de diez videos educativos propios:
dos para cada uno de los cinco módulos. Todos siguen el formato narrativo aprobado:
historias ilustradas, personajes consistentes, escenarios universitarios ecuatorianos
y voz neural de Ecuador.

Los videos no contienen textos incrustados, tarjetas, contadores, barras de progreso
ni movimientos continuos de cámara. Los subtítulos WebVTT son archivos separados y
el reproductor puede mostrarlos únicamente cuando el usuario los activa.

## Catálogo

| Módulo | Videos | Duración total aproximada |
| --- | ---: | ---: |
| Relaciones de autoridad | 2 | 14,5 minutos |
| Convivencia entre pares | 2 | 14,5 minutos |
| Seguridad digital | 2 | 15 minutos |
| Diversidad y respeto | 2 | 15 minutos |
| Prevención digital | 2 | 15,5 minutos |

Cada video contiene 16 escenas y dura entre 7 y 10 minutos. El catálogo completo
suma aproximadamente 75 minutos.

## Estructura

- `scripts/`: contenido pedagógico base de los cinco módulos.
- `narrative_scripts/`: guiones finales sincronizados con las 16 escenas.
- `build_narrative_scripts.py`: construye los nueve guiones derivados.
- `prepare_narrative_assets.py`: separa cada atlas 2×2 en cuatro escenas 16:9.
- `narrate_narrative_videos.py`: genera la voz `es-EC-AndreaNeural`.
- `render_narrative_videos.py`: compone video, audio, póster y subtítulos.
- `frontend/public/assets/course-videos/narrative/`: recursos y resultados finales.

## Regenerar

Desde la raíz del repositorio:

```powershell
py -3.11 -m pip install -r tools/course_videos/requirements.txt
py -3.11 tools/course_videos/build_narrative_scripts.py
py -3.11 tools/course_videos/prepare_narrative_assets.py
py -3.11 tools/course_videos/narrate_narrative_videos.py
py -3.11 tools/course_videos/render_narrative_videos.py
py -3.11 tools/course_videos/render_narrative_videos.py --clean-audio
```

Para procesar únicamente un video:

```powershell
py -3.11 tools/course_videos/prepare_narrative_assets.py --only autoridad-limites-narrativo
py -3.11 tools/course_videos/narrate_narrative_videos.py --only autoridad-limites-narrativo
py -3.11 tools/course_videos/render_narrative_videos.py --only autoridad-limites-narrativo
```

## Especificación

- Duración: entre 7 y 10 minutos por video.
- Resolución: 1280 × 720, relación 16:9.
- Video: H.264, MP4, 30 FPS y reproducción progresiva.
- Audio: AAC, voz neural ecuatoriana y ritmo conversacional.
- Accesibilidad: 16 bloques de subtítulos WebVTT por video.
- Visual: 16 escenas completas sin texto o interfaz incrustada.
- Contenido: guiones, personajes e ilustraciones originales para CiberSegura.
