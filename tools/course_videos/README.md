# Videos narrativos originales de CiberSegura

Fuente reproducible de los diez videos educativos: dos para cada uno de los cinco cursos.
Cada video anima las ilustraciones originales del curso, dura entre 2 y 3 minutos y usa
la voz neural de Ecuador.

## Diseño

- **Personajes:** siempre los de los atlas originales, los mismos de las actividades. No se redibujan.
- **Tipografía:** solo Inter, la de la plataforma, sin mayúsculas sostenidas, contornos ni emojis.
- **Un único rótulo:** abajo a la izquierda, con el mismo tamaño y la misma entrada en todas las escenas.
- **Color:** el acento de cada curso en su variante clara. Contraste mínimo WCAG AA sobre el velo oscuro.
- **Ritmo:** una idea por escena, una tarjeta de capítulo y una de repaso por video.
- **Encuadre:** `encaja` ajusta cada plano para no cortar las caras.
- **Subtítulos:** no van incrustados. Se activan con el botón CC del reproductor.
- **Audio:** la música queda unos 20 dB por debajo de la voz.

## Estructura

| Archivo | Función |
| --- | --- |
| `narrative_scripts.py` | Guiones, rótulos, posición de las cabezas y encuadres |
| `narrate.py` | Voz `es-EC-AndreaNeural` y tiempo de cada palabra |
| `upscale_scenes.py` | Separa los atlas 2×2 y amplía cada escena a 2560 × 1440 |
| `fix_illustration.py` | Retira la tercera mano de una ilustración |
| `eyelids.py`, `eyelid_fixes.py` | Pinta los ojos cerrados para los parpadeos |
| `timeline.py` | Une guiones y voz en la línea de tiempo |
| `captions.py` | Subtítulos WebVTT |
| `soundtrack.py` | Mezcla voz, efectos y música sintetizada |
| `stage/` | Animación en canvas y WebGL, con la fuente Inter Display (licencia OFL) |
| `render.cjs` | Dibuja los cuadros y compone el MP4 |

Los archivos intermedios quedan en `.narrative-render/`, que git ignora. Los resultados van a
`frontend/public/assets/course-videos/narrative/` (`videos/`, `captions/`, `posters/`).

## Regenerar

Requiere Python 3.11 o más nuevo, FFmpeg, Node y las dependencias de `frontend/` con Chromium de Playwright.
`narrate.py` envía el texto de los guiones al servicio de voz de Microsoft y necesita internet.

```powershell
cd tools/course_videos
py -3.11 -m pip install -r requirements.txt
py -3.11 narrate.py
py -3.11 upscale_scenes.py
py -3.11 fix_illustration.py
py -3.11 eyelids.py
py -3.11 timeline.py
py -3.11 captions.py
py -3.11 soundtrack.py
node render.cjs autoridad-limites
```

`render.cjs` usa el Chromium de Playwright; para usar otro, indica su ruta en `CHROMIUM_PATH`.
El último paso se repite con cada video: `autoridad-limites`, `autoridad-apoyo`, `pares-presion`,
`pares-apoyo`, `digital-consentimiento`, `digital-control`, `diversidad-derechos`, `diversidad-apoyo`,
`prevencion-phishing` y `prevencion-cuentas`.

## Especificación

- 1280 × 720, 30 FPS, H.264 y AAC, con reproducción progresiva.
- Si cambia un guion hay que borrar su voz en `.narrative-render/voice/` y repetir todos los pasos desde `narrate.py`.
- La dirección de cada video no debe cambiar: `video_url` forma parte de lo que invalida el avance guardado.
