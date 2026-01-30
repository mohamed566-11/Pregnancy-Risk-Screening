# Pregnancy Risk Screening Application

A production-ready web application for medical pregnancy risk screening using machine learning. This application provides a preliminary health assessment tool for maternal care professionals.

![Medical Screening Tool](https://img.shields.io/badge/Medical-Screening%20Tool-blue)
![Python](https://img.shields.io/badge/Python-3.9+-green)
![React](https://img.shields.io/badge/React-18+-61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688)

## 🏥 Overview

This application uses a pre-trained machine learning model (scikit-learn Pipeline with RandomForest) to predict pregnancy risk levels based on maternal health indicators.

### Features

- **Backend**: FastAPI REST API with model inference
- **Frontend**: React (Vite) with clean medical UI
- **ML Model**: Pre-trained scikit-learn Pipeline (imputer + RandomForest)
- **Input Validation**: Both client-side and server-side validation
- **CORS Support**: Ready for cross-origin deployment

## 📁 Project Structure

```
app/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py            # FastAPI application
│   │   ├── model_loader.py    # ML model loading & inference
│   │   └── schemas.py         # Pydantic validation schemas
│   ├── model/
│   │   └── stage1_screening_model.pkl  # Pre-trained model
│   ├── requirements.txt
│   └── README.md
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── services/          # API communication
│   │   ├── App.jsx            # Main application
│   │   └── index.css          # Global styles
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── README.md
├── stage1_screening_model.pkl # Original model file
└── README.md                  # This file
```

## 🚀 Quick Start (Local Development)

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm or yarn

### 1. Start the Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv
venv\Scripts\activate  # Windows
# OR
source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: **http://localhost:8000**
API docs at: **http://localhost:8000/docs**

### 2. Start the Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at: **http://localhost:5173**

## 📖 API Documentation

### Health Check

```http
GET /
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "message": "Model loaded and ready"
}
```

### Predict Risk

```http
POST /predict
Content-Type: application/json
```

**Request Body:**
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

**Response:**
```json
{
  "risk_label": "Low Risk",
  "risk_probability": 0.15
}
```

## 🎨 Input Fields & UI Colors

| Field | Card Color | Type | Valid Range |
|-------|------------|------|-------------|
| Age | Light Blue | Numeric | 10-60 years |
| Systolic BP | Light Green | Numeric | 60-250 mmHg |
| Diastolic | Light Green | Numeric | 40-150 mmHg |
| Blood Sugar (BS) | Light Orange | Numeric | 1-20 mmol/L |
| Body Temperature | Light Amber | Numeric | 35-42 °C |
| BMI | Light Purple | Numeric | 10-60 |
| Previous Complications | Light Pink | Toggle | 0 (No) / 1 (Yes) |
| Preexisting Diabetes | Light Red | Toggle | 0 (No) / 1 (Yes) |
| Gestational Diabetes | Light Red | Toggle | 0 (No) / 1 (Yes) |
| Mental Health | Light Yellow | Toggle | 0 (No) / 1 (Yes) |
| Heart Rate | Light Cyan | Numeric | 40-200 bpm |

## 🌐 Deployment

### Backend Deployment (Railway/Render/Fly.io)

1. Push your code to a Git repository
2. Connect repository to your platform
3. Set environment variables:
   - `ALLOWED_ORIGINS`: Your frontend URL(s), comma-separated
4. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`

**Example Dockerfile:**
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Configure:
   - Framework: **Vite**
   - Root Directory: **frontend**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add Environment Variable:
   - `VITE_API_URL`: Your backend URL (e.g., `https://your-api.railway.app`)
5. Deploy!

## ⚠️ Important Notes

### Medical Disclaimer

> **This tool is for preliminary screening only and does not replace medical consultation.** The results should be interpreted by qualified healthcare professionals.

### Model Information

- The model is a pre-trained scikit-learn Pipeline
- Contains: SimpleImputer + RandomForestClassifier
- **Do NOT retrain the model** - this application only loads and uses it for inference
- Model file: `backend/model/stage1_screening_model.pkl`

## 🔧 Environment Variables

### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| `MODEL_PATH` | Path to the .pkl model file | `./model/stage1_screening_model.pkl` |
| `ALLOWED_ORIGINS` | CORS allowed origins | `*` |

### Frontend

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |

## 📝 License

This project is for educational and medical screening purposes. Ensure compliance with medical software regulations in your jurisdiction.

---

Built with ❤️ for maternal healthcare
