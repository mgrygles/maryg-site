FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/app.py .
COPY app/config.py .
COPY app/services/ ./services/
COPY app/templates/ ./templates/
COPY app/static/ ./static/

CMD ["python", "app.py"]
