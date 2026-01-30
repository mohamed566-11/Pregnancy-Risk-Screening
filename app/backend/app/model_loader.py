"""
Model loader module for the pregnancy risk screening model.
Handles loading the pre-trained scikit-learn pipeline and making predictions.
"""

import pickle
import joblib
import os
from pathlib import Path
import pandas as pd
import numpy as np
from typing import Optional
import traceback


class ModelLoader:
    """
    Singleton-like class to load and manage the ML model.
    Loads the model once at startup and reuses it for all predictions.
    """
    
    def __init__(self):
        self.model = None
        self.model_path: Optional[Path] = None
        self.is_loaded: bool = False
        
        # Define the exact feature names expected by the model
        # These must match the training data column names (WITHOUT Body Temperature)
        self.feature_names = [
            "Age",
            "Systolic BP",
            "Diastolic",
            "BS",
            "BMI",
            "Previous Complications",
            "Preexisting Diabetes",
            "Gestational Diabetes",
            "Mental Health",
            "Heart Rate"
        ]
    
    def load_model(self, model_path: str = None) -> bool:
        """
        Load the pre-trained model from the specified path.
        
        Args:
            model_path: Path to the .pkl model file. If None, uses default path.
            
        Returns:
            bool: True if model loaded successfully, False otherwise.
        """
        try:
            if model_path is None:
                # Default path relative to backend directory - NEW MODEL without Body Temp
                base_dir = Path(__file__).parent.parent
                model_path = base_dir / "model" / "stage1_screening_model_no_temp.pkl"
            else:
                model_path = Path(model_path)
            
            self.model_path = model_path
            
            if not model_path.exists():
                raise FileNotFoundError(f"Model file not found at: {model_path}")
            
            # Try loading with joblib first (recommended for scikit-learn)
            try:
                self.model = joblib.load(model_path)
                print(f"✓ Model loaded successfully using joblib from: {model_path}")
            except Exception as joblib_error:
                print(f"   Joblib loading failed: {joblib_error}")
                print("   Trying pickle with encoding...")
                # Fallback to pickle with encoding
                with open(model_path, "rb") as f:
                    try:
                        self.model = pickle.load(f, encoding='latin1')
                        print(f"✓ Model loaded using pickle (latin1) from: {model_path}")
                    except Exception as first_error:
                        # If latin1 fails, try default encoding
                        f.seek(0)
                        try:
                            self.model = pickle.load(f)
                            print(f"✓ Model loaded using pickle (default) from: {model_path}")
                        except Exception:
                            # If all fail, raise the original error
                            raise joblib_error
            
            self.is_loaded = True
            return True
            
        except Exception as e:
            print(f"✗ Error loading model: {str(e)}")
            print(f"   Model path attempted: {self.model_path}")
            traceback.print_exc()
            self.is_loaded = False
            return False
    
    def predict(self, features: dict) -> dict:
        """
        Make a prediction using the loaded model.
        
        Args:
            features: Dictionary containing all required feature values.
            
        Returns:
            Dictionary with risk_label and risk_probability.
            
        Raises:
            ValueError: If model is not loaded.
        """
        if not self.is_loaded or self.model is None:
            raise ValueError("Model is not loaded. Call load_model() first.")
        
        # Convert input dictionary to DataFrame with correct column order
        # The model expects features in a specific order matching training data (NO Body Temp)
        df = pd.DataFrame([{
            "Age": features.get("Age"),
            "Systolic BP": features.get("Systolic BP"),
            "Diastolic": features.get("Diastolic"),
            "BS": features.get("BS"),
            "BMI": features.get("BMI"),
            "Previous Complications": features.get("Previous Complications"),
            "Preexisting Diabetes": features.get("Preexisting Diabetes"),
            "Gestational Diabetes": features.get("Gestational Diabetes"),
            "Mental Health": features.get("Mental Health"),
            "Heart Rate": features.get("Heart Rate")
        }])
        
        # Ensure column order matches training
        df = df[self.feature_names]
        
        # Get prediction class (0 = Low Risk, 1 = High Risk)
        prediction = self.model.predict(df)[0]
        
        # Get probability of high risk class
        # The Pipeline returns probabilities for both classes [P(Low), P(High)]
        probabilities = self.model.predict_proba(df)[0]
        high_risk_probability = float(probabilities[1])  # Index 1 for High Risk class
        
        # Map prediction to label
        risk_label = "High Risk" if prediction == 1 else "Low Risk"
        
        return {
            "risk_label": risk_label,
            "risk_probability": round(high_risk_probability, 4)
        }


# Global model instance - loaded once at application startup
model_instance = ModelLoader()
