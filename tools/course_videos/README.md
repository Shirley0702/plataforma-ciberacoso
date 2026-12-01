# Videos educativos originales de CiberSegura

Este directorio contiene la fuente reproducible de diez videos propios: dos para cada uno de los cinco módulos. Los videos se generan con ilustraciones originales, narración en español y subtítulos WebVTT.

Los archivos todavía no están conectados al curso. Esta etapa permite revisar primero el contenido audiovisual, tal como se solicitó.

## Regenerar

Desde la raíz del repositorio:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tools/course_videos/narrate_videos.ps1
python tools/course_videos/render_videos.py
```

El render elimina los audios intermedios al terminar. Los MP4 quedan en `frontend/public/assets/course-videos/` y los subtítulos en `frontend/public/assets/course-videos/captions/`.

## Especificación

- Resolución: 1280 × 720, relación 16:9.
- Video: H.264, formato MP4 y reproducción progresiva.
- Audio: narración en español latinoamericano.
- Accesibilidad: subtítulos WebVTT separados.
- Contenido: guiones e ilustraciones originales creados específicamente para CiberSegura.
