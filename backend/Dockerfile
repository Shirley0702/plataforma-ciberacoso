FROM python:3.15-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    TEXT_REVIEW_MODEL_PATH=/app/model_artifacts/text_review_classifier.joblib

WORKDIR /app

COPY requirements.txt constraints.txt ./
RUN pip install --no-cache-dir -c constraints.txt -r requirements.txt

COPY . .

# Archivos estáticos del panel administrativo (servidos por WhiteNoise) y
# modelo de clasificación entrenado una sola vez durante la construcción.
RUN python manage.py collectstatic --noinput \
    && python manage.py train_text_review_model \
    && useradd --system --uid 10001 --home-dir /app app \
    && mkdir -p /app/media \
    && chown -R app:app /app/media /app/model_artifacts

USER app

EXPOSE 8000
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
