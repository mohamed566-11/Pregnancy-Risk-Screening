"""
FastAPI Backend for Pregnancy Risk Screening Model

This is the main application file that:
1. Loads the pre-trained ML model at startup
2. Exposes REST API endpoints for predictions
3. Handles CORS for frontend communication
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os

from .schemas import PredictionInput, PredictionOutput, HealthCheckResponse
from .model_loader import model_instance


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event handler for model loading at startup.
    The model is loaded once when the application starts and stays in memory.
    """
    # Startup: Load the model
    model_path = os.getenv("MODEL_PATH", None)
    success = model_instance.load_model(model_path)
    
    if not success:
        print("⚠ WARNING: Model failed to load. Predictions will not work.")
    
    yield  # Application runs here
    
    # Shutdown: Cleanup if needed
    print("Application shutting down...")


# Create FastAPI application with metadata for documentation
app = FastAPI(
    title="Pregnancy Risk Screening API",
    description="""
    Medical screening API for assessing pregnancy risk levels.
    
    This API uses a pre-trained machine learning model to predict pregnancy risk
    based on maternal health indicators. The model is a scikit-learn Pipeline
    consisting of an imputer and Random Forest classifier.
    
    **Disclaimer**: This tool is for preliminary screening only and does not 
    replace professional medical consultation.
    """,
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS to allow frontend requests
# In production, replace "*" with specific frontend URL
allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,  # Frontend URL(s)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", response_model=HealthCheckResponse)
async def root():
    """
    Root endpoint - provides basic health check and model status.
    """
    return HealthCheckResponse(
        status="healthy",
        model_loaded=model_instance.is_loaded,
        message="Pregnancy Risk Screening API is running"
    )


@app.get("/health", response_model=HealthCheckResponse)
async def health_check():
    """
    Health check endpoint for monitoring and deployment verification.
    Returns model loading status.
    """
    return HealthCheckResponse(
        status="healthy" if model_instance.is_loaded else "degraded",
        model_loaded=model_instance.is_loaded,
        message="Model loaded and ready" if model_instance.is_loaded else "Model not loaded"
    )


@app.post("/predict", response_model=PredictionOutput)
async def predict(input_data: PredictionInput):
    """
    Main prediction endpoint for pregnancy risk screening.
    
    Accepts patient health data and returns risk classification with probability.
    
    **Input Fields:**
    - Age: Patient age (10-60 years)
    - Systolic BP: Systolic blood pressure (60-250 mmHg)
    - Diastolic: Diastolic blood pressure (40-150 mmHg)
    - BS: Blood sugar level (1-20 mmol/L)
    - Body Temp: Body temperature (35-42°C)
    - BMI: Body Mass Index (10-60)
    - Previous Complications: History of complications (0=No, 1=Yes)
    - Preexisting Diabetes: Pre-existing diabetes (0=No, 1=Yes)
    - Gestational Diabetes: Gestational diabetes (0=No, 1=Yes)
    - Mental Health: Mental health concerns (0=No, 1=Yes)
    - Heart Rate: Heart rate (40-200 bpm)
    
    **Returns:**
    - risk_label: "Low Risk" or "High Risk"
    - risk_probability: Probability of high risk (0-1)
    """
    
    # Check if model is loaded
    if not model_instance.is_loaded:
        raise HTTPException(
            status_code=503,
            detail="Model is not available. Please try again later."
        )
    
    try:
        # Convert Pydantic model to dictionary with aliases (original field names)
        # This ensures the feature names match what the model expects (NO Body Temp)
        features = {
            "Age": input_data.Age,
            "Systolic BP": input_data.Systolic_BP,
            "Diastolic": input_data.Diastolic,
            "BS": input_data.BS,
            "BMI": input_data.BMI,
            "Previous Complications": input_data.Previous_Complications,
            "Preexisting Diabetes": input_data.Preexisting_Diabetes,
            "Gestational Diabetes": input_data.Gestational_Diabetes,
            "Mental Health": input_data.Mental_Health,
            "Heart Rate": input_data.Heart_Rate
        }
        
        # Make prediction using the loaded model
        result = model_instance.predict(features)
        raw_probability = result["risk_probability"]  # Original probability from model
        
        # Apply 3-level screening thresholds (using RAW probability for classification)
        if raw_probability < 0.45:
            risk_level = "Low Risk"
            message = ("Based on the provided information, no immediate risk indicators were detected. "
                      "Routine follow-up is recommended. "
                      "This tool provides preliminary risk screening only and does not replace professional medical advice.")
        elif raw_probability < 0.75:
            risk_level = "Moderate Risk"
            message = ("Some factors suggest a potential elevation in risk. "
                      "Closer monitoring or consultation with a healthcare professional may be beneficial. "
                      "This tool provides preliminary risk screening only and does not replace professional medical advice.")
        else:
            risk_level = "High Risk"
            message = ("Several factors indicate a higher potential risk. "
                      "We strongly recommend consulting a healthcare professional for further evaluation. "
                      "This tool provides preliminary risk screening only and does not replace professional medical advice.")
        
        # Medical UX Guard: Cap display probability between 1% and 95%
        # This is standard practice in cardiology screening and oncology risk tools
        display_probability = min(max(raw_probability, 0.01), 0.95)
        display_probability = round(display_probability, 4)
        
        return PredictionOutput(
            risk_level=risk_level,
            risk_probability=display_probability,  # Capped for medical UX
            message=message
        )
        
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid input data: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction error: {str(e)}"
        )


# For local development with uvicorn
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
