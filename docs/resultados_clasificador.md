# Resultados del clasificador de revisión de texto

Este documento resume la evaluación del modelo que usa la función de revisión de
texto (`backend/apps/text_review/ml/`). Los valores se reproducen con:

```bash
cd backend
python manage.py train_text_review_model
```

El entrenamiento es determinista (`RANDOM_STATE = 20261029`), por lo que el
mismo conjunto de datos produce las mismas cifras. Versión del modelo:
`spanish-text-review-v4`.

## Conjunto de datos

| Fuente | Registros | Uso |
| --- | ---: | --- |
| CLANDESTINO 0.0.1 (Microsoft, licencia MIT), filtrado | 706 | Ejemplos reales en español |
| Ejemplos de escenarios elaborados para el dominio | 120 | Amenazas indirectas, presión, exposición y repetición |
| **Total** | **826** | 413 `attention` / 413 `neutral` (balanceado) |

Del archivo original de CLANDESTINO (9.998 registros) se excluyeron 1.625 textos
generados por IA, 6.479 con datos personales y 979 ambiguos; de los candidatos
restantes se exportaron 353 por clase para mantener el balance.

División estratificada: 495 entrenamiento (60 %), 165 validación (20 %) y 166
prueba (20 %).

## Ajuste de parámetros (conjunto de entrenamiento)

Cada algoritmo se ajustó con validación cruzada de cinco particiones, usando solo
los 495 textos de entrenamiento. La búsqueda se repite con
`python manage.py tune_text_review_model`.

| Algoritmo | Valores probados | Elegido | F1 medio |
| --- | --- | --- | ---: |
| Regresión logística | C: 1, 3, 10, 30 | 10 | 0,748 |
| Complement Naive Bayes | alpha: 0,1, 0,3, 0,6, 1 | 0,1 | 0,764 |
| SGD con pérdida logística | alpha: 0,00003, 0,0001, 0,0003, 0,001 | 0,0003 | 0,748 |

## Selección del algoritmo y del umbral (conjunto de validación)

Se compararon los tres modelos ajustados, midiendo la misma decisión que recibe
el participante: se marca un texto si el modelo llega al umbral o si contiene una
señal explícita (por ejemplo, una amenaza). Para cada modelo se probaron umbrales
de 0,40 a 0,60 y se tomó el de mayor F1 con una precisión mínima de 0,75.

| Algoritmo | Umbral | Exactitud | Precisión | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Regresión logística | 0,50 | 0,794 | 0,779 | 0,817 | 0,798 |
| **Complement Naive Bayes** | **0,60** | **0,812** | **0,807** | **0,817** | **0,812** |
| SGD con pérdida logística | 0,50 | 0,800 | 0,810 | 0,780 | 0,795 |

## Resultado final (conjunto de prueba, no usado en el entrenamiento)

El modelo elegido se reentrena con entrenamiento + validación y se evalúa sobre
el conjunto de prueba, que no interviene en ninguna elección de esta versión. El
mismo conjunto ya se había usado para informar la versión anterior.

| Métrica (clase `attention`) | Solo el modelo | Plataforma (modelo + señales explícitas) |
| --- | ---: | ---: |
| Exactitud | 0,771 | **0,783** |
| Precisión | 0,800 | **0,790** |
| Recall | 0,723 | **0,771** |
| F1 | 0,759 | **0,780** |

La versión 3, medida también como plataforma, tenía el mismo F1 (0,780) con
recall 0,747 y precisión 0,816: esta versión deja pasar algo menos de textos con
señales a cambio de algunas alertas más.

Matriz de confusión de la plataforma (filas = clase real, columnas = predicción):

| | Predicho `attention` | Predicho `neutral` |
| --- | ---: | ---: |
| Real `attention` | 64 | 19 |
| Real `neutral` | 17 | 66 |

## Interpretación y limitaciones

- El modelo deja sin marcar alrededor de 1 de cada 4 textos con señales de
  ciberacoso (recall 0,77). Por eso la plataforma presenta el resultado como
  orientativo y, cuando no detecta señales, recomienda igualmente buscar apoyo
  si la persona se sintió incómoda o insegura.
- La precisión (0,79) indica que la mayoría de los textos marcados sí contienen
  señales, lo que reduce alertas innecesarias.
- El conjunto es pequeño (826 textos) y combina datos reales con ejemplos del
  dominio; los resultados pueden variar con lenguaje regional o jerga no
  representada.
- El umbral de decisión es 0,60 sobre la puntuación de `attention`
  (`classify_text`) y queda guardado con el modelo. Bajarlo aumentaría el recall a
  costa de la precisión.
- Algunas frases amables o bromas («te mato si no vienes a mi fiesta») todavía se
  marcan: el modelo reconoce palabras, no intenciones.
- El texto revisado no se guarda en la base de datos; solo se registran la
  clasificación, la puntuación y la cantidad de caracteres.

El análisis exploratorio del conjunto (distribución, longitudes y términos más
frecuentes por clase) está en `backend/apps/text_review/data/eda_report.json`.
