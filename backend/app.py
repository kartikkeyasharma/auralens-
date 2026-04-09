from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Load model and data
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'model')
classifier = joblib.load(os.path.join(MODEL_DIR, 'classifier.pkl'))
vectorizer = joblib.load(os.path.join(MODEL_DIR, 'vectorizer.pkl'))
df_tools = pd.read_csv(os.path.join(MODEL_DIR, 'tools_lookup.csv'))

print("Model loaded successfully!")

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "AuraLens ML Backend is running",
        "endpoints": ["/predict", "/health"]
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    if not data or 'query' not in data:
        return jsonify({"error": "Missing 'query' field in request body"}), 400

    query = str(data['query']).strip()
    if len(query) < 3:
        return jsonify({"error": "Query too short. Please provide at least 3 characters."}), 400

    # Predict task type
    vec = vectorizer.transform([query])
    task_type = classifier.predict(vec)[0]
    confidence = float(classifier.predict_proba(vec).max())

    # Lookup best matching tool from dataset
    matches = df_tools[df_tools['task_type'] == task_type]

    if matches.empty:
        return jsonify({
            "query": query,
            "predicted_task_type": task_type,
            "confidence": round(confidence * 100, 2),
            "recommended_tool": "ChatGPT",
            "alternative_tool_1": "Claude AI",
            "alternative_tool_2": "Gemini",
            "reason": "General-purpose AI recommended for this task.",
            "category": "General"
        })

    top = matches.iloc[0]
    return jsonify({
        "query": query,
        "predicted_task_type": task_type,
        "confidence": round(confidence * 100, 2),
        "recommended_tool": top['recommended_tool'],
        "alternative_tool_1": top.get('alternative_tool_1', ''),
        "alternative_tool_2": top.get('alternative_tool_2', ''),
        "reason": top['reason'],
        "category": top['category']
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
