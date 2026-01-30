# Pregnancy Risk Screening API - Backend

FastAPI backend for the pregnancy risk screening machine learning model.

## Quick Start

### 1. Create Virtual Environment (Recommended)

```bash
python -m venv venv
venv\Scripts\activate  # Windows
# OR
source venv/bin/activate  # Linux/Mac
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: http://localhost:8000

## API Endpoints

### Health Check
- `GET /` - Root endpoint, returns API status
- `GET /health` - Health check with model status

### Prediction
- `POST /predict` - Make a risk prediction

**Request Body Example:**
```json
{
    "Age": 28,
    "Systolic BP": 120,
    "Diastolic": 80,
    "BS": 6.5,
    "Body Temp": 37.0,
    "BMI": 24.5,
    "Previous Complications": 0,
    "Preexisting Diabetes": 0,
    "Gestational Diabetes": 0,
    "Mental Health": 0,
    "Heart Rate": 75
}
```

**Response Example:**
```json
{
    "risk_label": "Low Risk",
    "risk_probability": 0.15
}
```

## API Documentation

Once running, access the interactive docs at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MODEL_PATH` | Path to the .pkl model file | `./model/stage1_screening_model.pkl` |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma-separated) | `*` |

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI application
│   ├── model_loader.py  # Model loading and inference
│   └── schemas.py       # Pydantic validation schemas
├── model/
│   └── stage1_screening_model.pkl  # Pre-trained model
├── requirements.txt
└── README.md
```

## Deployment

### Using Docker (Recommended for Production)

Create a `Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t pregnancy-risk-api .
docker run -p 8000:8000 pregnancy-risk-api
```

### Deploy to Railway/Render/Fly.io

1. Push your code to a Git repository
2. Connect your repository to the platform
3. Set the start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
4. Deploy!
