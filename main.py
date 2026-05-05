# ================================
# 1. IMPORT LIBRARIES
# ================================
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd


# ================================
# 2. LOAD TRAINED MODEL
# ================================
model = joblib.load("house_price_model.pkl")


# ================================
# 3. CREATE FASTAPI APP
# ================================
app = FastAPI()

# Add CORS support
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)


# ================================
# 4. INPUT SCHEMA
# ================================
class HouseInput(BaseModel):
    SquareFeet: float
    Bedrooms: int
    Bathrooms: int
    Neighborhood: str
    house_age: int


# ================================
# 5. ROOT ROUTE
# ================================
@app.get("/")
def home():
    return {"message": "House Price Prediction API is running 🚀"}


# ================================
# 6. PREDICTION ROUTE
# ================================
@app.post("/predict")
def predict(data: HouseInput):

    # 🔥 IMPORTANT: Apply same transformation as training
    log_sqft = np.log(data.SquareFeet)

    # Convert input to DataFrame (REQUIRED for pipeline)
    input_data = {
        'log_sqft': [log_sqft],
        'Bedrooms': [data.Bedrooms],
        'Bathrooms': [data.Bathrooms],
        'Neighborhood': [data.Neighborhood],
        'house_age': [data.house_age]
    }

    input_df = pd.DataFrame(input_data)

    # Make prediction
    prediction = model.predict(input_df)[0]

    # Create price range
    lower = prediction * 0.9
    upper = prediction * 1.1

    # Confidence (based on your model performance ~0.5–0.6)
    confidence = "Moderate"

    return {
        "predicted_price": round(float(prediction), 2),
        "price_range": [
            round(float(lower), 2),
            round(float(upper), 2)
        ],
        "confidence": confidence
    }