# Resultados del clasificador de revisión de texto

Este documento resume la evaluación del modelo que usa la función de revisión de
texto (`backend/apps/text_review/ml/`). Los valores se reproducen con:

```bash
cd backend
python manage.py train_text_review_model
```

El entrenamiento es determinista (`RANDOM_STATE = 20261029`), por lo que el
mismo conjunto de datos produce las mismas cifras. Versión del modelo:
`spanish-text-review-v3`.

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

## Selección del algoritmo (conjunto de validación)

Se compararon tres modelos con el mismo preprocesamiento. Se eligió el de mayor
F1 para la clase `attention`, con recall y exactitud como criterios de desempate.

| Algoritmo | Exactitud | Precisión | Recall | F1 |
| --- | ---: | ---: | ---: | ---: |
| Regresión logística | 0,758 | 0,769 | 0,732 | 0,750 |
| Complement Naive Bayes | 0,758 | 0,744 | 0,780 | 0,762 |
| **SGD con pérdida logística** | **0,788** | **0,783** | **0,793** | **0,788** |

## Resultado final (conjunto de prueba, no usado en el entrenamiento)

El modelo elegido se reentrena con entrenamiento + validación y se evalúa una
sola vez sobre el conjunto de prueba.

| Métrica (clase `attention`) | Valor |
| --- | ---: |
| Exactitud | 0,765 |
| Precisión | 0,806 |
| Recall | 0,699 |
| F1 | 0,748 |

Matriz de confusión (filas = clase real, columnas = predicción):

| | Predicho `attention` | Predicho `neutral` |
| --- | ---: | ---: |
| Real `attention` | 58 | 25 |
| Real `neutral` | 14 | 69 |

## Interpretación y limitaciones

- El modelo deja sin marcar alrededor de 3 de cada 10 textos con señales de
  ciberacoso (recall 0,70). Por eso la plataforma presenta el resultado como
  orientativo y, cuando no detecta señales, recomienda igualmente buscar apoyo
  si la persona se sintió incómoda o insegura.
- La precisión (0,81) indica que la mayoría de los textos marcados sí contienen
  señales, lo que reduce alertas innecesarias.
- El conjunto es pequeño (826 textos) y combina datos reales con ejemplos del
  dominio; los resultados pueden variar con lenguaje regional o jerga no
  representada.
- El umbral de decisión es 0,55 sobre la probabilidad de `attention`
  (`classify_text`). Bajarlo aumentaría el recall a costa de la precisión.
- El texto revisado no se guarda en la base de datos; solo se registran la
  clasificación, la puntuación y la cantidad de caracteres.

El análisis exploratorio del conjunto (distribución, longitudes y términos más
frecuentes por clase) está en `backend/apps/text_review/data/eda_report.json`.
