# ================================
# 1. IMPORT LIBRARIES
# ================================
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor

import joblib


# ================================
# 2. LOAD DATASET
# ================================
df = pd.read_csv("housing_price_dataset.csv")  # same folder


# ================================
# 3. SELECT REQUIRED COLUMNS
# ================================
df = df[['SquareFeet', 'Bedrooms', 'Bathrooms', 'Neighborhood', 'YearBuilt', 'Price']]
df = df.dropna()


# ================================
# 4. FEATURE ENGINEERING
# ================================

# Convert YearBuilt → house_age
current_year = 2025
df['house_age'] = current_year - df['YearBuilt']

# Log transform for better learning
df['log_sqft'] = np.log(df['SquareFeet'])

# Drop original YearBuilt
df = df.drop(columns=['YearBuilt'])


# ================================
# 5. REMOVE OUTLIERS
# ================================

# Remove extreme 1%
df = df[df['SquareFeet'] < df['SquareFeet'].quantile(0.99)]
df = df[df['Price'] < df['Price'].quantile(0.99)]


# ================================
# 6. DEFINE FEATURES & TARGET
# ================================
X = df[['log_sqft', 'Bedrooms', 'Bathrooms', 'Neighborhood', 'house_age']]
y = df['Price']


# ================================
# 7. PREPROCESSING
# ================================
categorical_features = ['Neighborhood']
numerical_features = ['log_sqft', 'Bedrooms', 'Bathrooms', 'house_age']

preprocessor = ColumnTransformer(
    transformers=[
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features),
        ('num', 'passthrough', numerical_features)
    ]
)


# ================================
# 8. MODEL (RANDOM FOREST)
# ================================
model = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('regressor', RandomForestRegressor(
        n_estimators=200,
        max_depth=10,
        random_state=42
    ))
])


# ================================
# 9. TRAIN TEST SPLIT
# ================================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# ================================
# 10. TRAIN MODEL
# ================================
model.fit(X_train, y_train)


# ================================
# 11. EVALUATION
# ================================
y_pred = model.predict(X_test)

print("Model Performance:")
print(f"R2 Score: {r2_score(y_test, y_pred):.2f}")
print(f"MAE: {mean_absolute_error(y_test, y_pred):.2f}")


# ================================
# 12. SAVE MODEL
# ================================
joblib.dump(model, "house_price_model.pkl")
print("Model saved successfully!")


# ================================
# 13. TEST SAMPLE
# ================================
sample = pd.DataFrame({
    'log_sqft': [np.log(2000)],
    'Bedrooms': [3],
    'Bathrooms': [2],
    'Neighborhood': ['Urban'],  # must match dataset
    'house_age': [10]
})

prediction = model.predict(sample)
print(f"Sample Predicted Price: {prediction[0]:.2f}")