from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os
import traceback

app = Flask(__name__)
CORS(app)

# Load model and features once
MODEL_PATH = "model/dropout_model.pkl"
FEATURES_PATH = "model/features.pkl"

if not os.path.exists(MODEL_PATH) or not os.path.exists(FEATURES_PATH):
    print(f"Error: Model files not found in model/ directory.")
    exit(1)

model = joblib.load(MODEL_PATH)
features_list = joblib.load(FEATURES_PATH)

print(f"ML Service started. Loaded {len(features_list)} features.")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        print(f"Prediction Request Data: {data}")
        
        # Helper to convert various types to bool
        def to_bool(val):
            if isinstance(val, bool): return val
            if isinstance(val, str): return val.lower() in ['yes', 'true', '1', 'y']
            return bool(val)

        # Create a dictionary with default values for missing data
        input_dict = {
            'disability_status': int(to_bool(data.get('disability_status', False))),
            'attendance_percentage': float(data.get('attendance_percentage', 0)),
            'family_income': int(data.get('family_income', 0)),
            'cgpa': float(data.get('cgpa', 0))
        }
        
        # Convert to DataFrame
        df = pd.DataFrame([input_dict])
        
        # Ensure correct column order
        df = df[features_list]
        
        # Get score
        prediction_score = model.predict(df)[0]
        
        return jsonify({"risk": round(float(prediction_score), 2)})

    except Exception as e:
        print("--- Traceback Error ---")
        traceback.print_exc()
        print(f"Prediction Error: {str(e)}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Start the server on port 5000 as requested
    app.run(host='0.0.0.0', port=5000)
