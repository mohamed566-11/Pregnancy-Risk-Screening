"""
Create a simple mock model for testing the API
This will help us test the frontend/backend integration
"""

import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from pathlib import Path

# Create a simple mock RandomForest model
print("Creating mock model for testing...")

# Create the pipeline components
imputer = SimpleImputer(strategy='mean')
classifier = RandomForestClassifier(n_estimators=10, random_state=42)

# Create pipeline
model = Pipeline([
    ('imputer', imputer),
    ('classifier', classifier)
])

# Create some dummy training data (11 features)
np.random.seed(42)
X_dummy = np.random.randn(100, 11)  # 100 samples, 11 features
y_dummy = np.random.randint(0, 2, 100)  # Binary classification: 0 or 1

# Train the model on dummy data
model.fit(X_dummy, y_dummy)

# Save the model
model_path = Path(__file__).parent.parent / "model" / "stage1_screening_model.pkl"
joblib.dump(model, model_path)

print(f"✓ Mock model saved to: {model_path}")
print("This is a test model for API testing only - not for real predictions!")
