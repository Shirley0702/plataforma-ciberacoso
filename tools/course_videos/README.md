# Videos animados de CiberSegura

Fuente reproducible de los diez videos educativos: dos para cada uno de los cinco cursos.
Son animaciones propias dibujadas por código, duran entre 4 y 5 minutos y las narra una voz joven en español.

## Diseño

- **Una frase, una imagen:** cada frase del guion tiene su propia escena animada, casi siempre una metáfora
  (una caja fuerte para el gestor de contraseñas, un anzuelo para el correo falso).
- **Texto:** las palabras aparecen arriba al ritmo de la voz. Solo la palabra clave va en el recuadro azul.
- **Personajes:** Killa, Mateo, Ana, Sam y Diego conservan su aspecto y su ropa en todos los videos.
  Miden unas seis cabezas, con hombros, cintura, codos y manos. Las medidas están en `CUERPO` (`stage/characters.js`).
- **Fondos:** la universidad de día, con textura. `L.suave` desenfoca el lugar para explicar algo con calma.
  La noche (`L.noche`, `L.cuarto`) queda solo para el peligro, el miedo o lo que de verdad ocurre de noche,
  y el patio atardece (`L.patio` con `k` bajo) en los momentos tensos.
- **Sonido:** cada objeto pide su efecto. La música es tensa hasta que el personaje actúa y después se aclara.
- **Subtítulos:** no van incrustados. Se activan con el botón CC del reproductor.

## Estructura

| Archivo | Función |
| --- | --- |
| `scripts.json` | Guion de cada escena y la palabra que se resalta |
| `voice/referencia.wav` | Voz sintética de referencia, creada para el proyecto. No es la de una persona real |
| `narrate.py` | Graba cada frase con esa voz (Qwen3-TTS, licencia Apache 2.0) |
| `align.py` | Escucha cada frase, avisa si no coincide con el guion y guarda el tiempo de cada palabra |
| `timeline.py` | Une guion y voz en la línea de tiempo |
| `captions.py` | Subtítulos WebVTT |
| `stage/engine.js` | Pinceles, luces, textura y cámara |
| `stage/characters.js` | Personajes: medidas del cuerpo, ropa, manos, caminar y silla de ruedas |
| `stage/toolkit.js` | Lugares, objetos, iconos, poses y tiempos |
| `stage/campus.js` | El campus: entrada principal, facultades, estudiantes de fondo y cielo |
| `stage/videos/` | Las escenas de cada video, una función por frase |
| `stage/pieces.js` | Las imágenes de las actividades: 145 dibujos de piezas y dos escenas para Inicio, con el mismo estilo |
| `pieces.cjs` | Guarda esas imágenes en `pieces/`, en WebP |
| `preview.cjs` | Hoja de contactos para revisar sin renderizar |
| `effects.cjs` | Lista de efectos de sonido que piden las escenas |
| `soundtrack.py` | Mezcla voz, efectos y música sintetizada |
| `render.cjs` | Dibuja los cuadros y compone los MP4 y las portadas |

Los archivos intermedios quedan en `.narrative-render/`, que git ignora. Los resultados van a
`frontend/public/assets/course-videos/narrative/` (`videos/`, `captions/`, `posters/`, `pieces/`).
La fuente es Inter Display (licencia OFL).

## Regenerar

Requiere Python 3.11 o más nuevo, FFmpeg, Node y las dependencias de `frontend/` con Chromium de Playwright.
La primera vez, `narrate.py` y `align.py` descargan sus modelos de Hugging Face. Todo lo demás funciona sin internet.

```powershell
cd tools/course_videos
py -3.11 -m pip install -r requirements.txt
py -3.11 narrate.py
py -3.11 align.py
py -3.11 timeline.py
py -3.11 captions.py
node effects.cjs
py -3.11 soundtrack.py
node render.cjs
```

`timeline.py`, `effects.cjs`, `soundtrack.py` y `render.cjs` aceptan nombres de video para no repetir los diez:
`node render.cjs prevencion-phishing`. Para usar otro Chromium, indica su ruta en `CHROMIUM_PATH`.

Si solo cambian los dibujos, bastan `timeline.py` y `render.cjs`: sin una mezcla nueva en `.narrative-render/sound/`,
el video conserva el sonido que ya tenía.

Las imágenes de las actividades no dependen de la voz ni de los tiempos y tardan segundos:
`node pieces.cjs`, o `node pieces.cjs pares/toolkit` para una sola actividad. El número de cada una es la
posición de su tarjeta en `course_units.py`; las que sobran cierran la actividad.

## Especificación

- 1280 × 720, 30 FPS, H.264 y AAC, con reproducción progresiva.
- Si cambia un guion hay que borrar su voz en `.narrative-render/voice/` y sus tramos en
  `.narrative-render/segments/`, y repetir todos los pasos.
- La dirección de cada video no debe cambiar: `video_url` forma parte de lo que invalida el avance guardado.
