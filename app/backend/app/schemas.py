"""
Pydantic schemas for request validation and response formatting.
Defines the exact structure of input data for the pregnancy risk screening model.
"""

from pydantic import BaseModel, Field, field_validator
from typing import Literal


class PredictionInput(BaseModel):
    """
    Input schema for pregnancy risk prediction.
    All fields are required and must be within medically valid ranges.
    """
    
    # Demographic field
    Age: float = Field(
        ..., 
        ge=10, 
        le=60, 
        description="Patient age in years (10-60)"
    )
    
    # Blood pressure fields
    Systolic_BP: float = Field(
        ..., 
        ge=60, 
        le=250, 
        alias="Systolic BP",
        description="Systolic blood pressure in mmHg (60-250)"
    )
    Diastolic: float = Field(
        ..., 
        ge=40, 
        le=150, 
        description="Diastolic blood pressure in mmHg (40-150)"
    )
    
    # Metabolic fields
    BS: float = Field(
        ..., 
        ge=1, 
        le=20, 
        description="Blood sugar level in mmol/L (1-20)"
    )
    BMI: float = Field(
        ..., 
        ge=10, 
        le=60, 
        description="Body Mass Index (10-60)"
    )
    
    # History fields - binary (0 or 1)
    Previous_Complications: int = Field(
        ..., 
        ge=0, 
        le=1, 
        alias="Previous Complications",
        description="History of previous pregnancy complications (0=No, 1=Yes)"
    )
    Preexisting_Diabetes: int = Field(
        ..., 
        ge=0, 
        le=1, 
        alias="Preexisting Diabetes",
        description="Pre-existing diabetes status (0=No, 1=Yes)"
    )
    Gestational_Diabetes: int = Field(
        ..., 
        ge=0, 
        le=1, 
        alias="Gestational Diabetes",
        description="Gestational diabetes status (0=No, 1=Yes)"
    )
    Mental_Health: int = Field(
        ..., 
        ge=0, 
        le=1, 
        alias="Mental Health",
        description="Mental health concerns (0=No, 1=Yes)"
    )
    
    # Vital signs
    Heart_Rate: float = Field(
        ..., 
        ge=40, 
        le=200, 
        alias="Heart Rate",
        description="Heart rate in beats per minute (40-200)"
    )
    
    class Config:
        # Allow both alias and field name for flexibility
        populate_by_name = True
        # Example for API documentation
        json_schema_extra = {
            "example": {
                "Age": 28,
                "Systolic BP": 120,
                "Diastolic": 80,
                "BS": 6.5,
                "BMI": 24.5,
                "Previous Complications": 0,
                "Preexisting Diabetes": 0,
                "Gestational Diabetes": 0,
                "Mental Health": 0,
                "Heart Rate": 75
            }
        }


class PredictionOutput(BaseModel):
    """
    Output schema for pregnancy risk prediction.
    Returns the 3-level risk classification, probability, and medical guidance message.
    """
    risk_level: Literal["Low Risk", "Moderate Risk", "High Risk"] = Field(
        ..., 
        description="3-level risk classification based on screening thresholds"
    )
    risk_probability: float = Field(
        ..., 
        ge=0, 
        le=1, 
        description="Probability of risk (0-1)"
    )
    message: str = Field(
        ...,
        description="Medical guidance message based on risk level"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "risk_level": "Low Risk",
                "risk_probability": 0.35,
                "message": "Based on the provided information, no immediate risk indicators were detected. Routine follow-up is recommended. This tool provides preliminary risk screening only and does not replace professional medical advice."
            }
        }


class HealthCheckResponse(BaseModel):
    """Response schema for health check endpoint."""
    status: str
    model_loaded: bool
    message: str
