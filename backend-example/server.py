#!/usr/bin/env python3
"""
Simple Flask backend server for Buffalo Breed Recognition
This is an example backend that you can use for testing the mobile app.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import random
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create upload directory if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Mock breed data (same as in the mobile app)
MOCK_BREEDS = [
    {
        "name": "Murrah Buffalo",
        "description": "A high-yielding dairy buffalo breed known for its excellent milk production and adaptability to various climatic conditions.",
        "features": ["High milk yield", "Disease resistant", "Good temperament"],
        "milkYield": "2000-3000 liters per lactation",
        "origin": "Haryana, India"
    },
    {
        "name": "Nili-Ravi Buffalo",
        "description": "A dual-purpose buffalo breed valued for both milk and meat production, with distinctive white markings.",
        "features": ["Dual purpose", "Distinctive markings", "Hardy nature"],
        "milkYield": "1800-2500 liters per lactation",
        "origin": "Punjab, India"
    },
    {
        "name": "Surti Buffalo",
        "description": "A medium-sized buffalo breed known for its good milk quality and efficient feed conversion.",
        "features": ["Medium size", "Good feed conversion", "Quality milk"],
        "milkYield": "1500-2000 liters per lactation",
        "origin": "Gujarat, India"
    },
    {
        "name": "Mehsana Buffalo",
        "description": "A robust buffalo breed known for its strength and ability to work in agricultural fields.",
        "features": ["Strong build", "Work capability", "Good milk yield"],
        "milkYield": "1600-2200 liters per lactation",
        "origin": "Gujarat, India"
    },
    {
        "name": "Jaffarabadi Buffalo",
        "description": "A large-sized buffalo breed known for its massive body and high milk production potential.",
        "features": ["Large size", "High production potential", "Strong constitution"],
        "milkYield": "2000-2800 liters per lactation",
        "origin": "Gujarat, India"
    }
]

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def predict_breed(image_path):
    """
    Mock breed prediction function.
    In a real implementation, this would use a trained ML model.
    """
    # Simulate processing time
    import time
    time.sleep(0.5)
    
    # Return random breed for demo purposes
    breed = random.choice(MOCK_BREEDS)
    confidence = round(random.uniform(75, 95), 1)
    
    return {
        "breed": breed["name"],
        "confidence": confidence,
        "details": breed["description"],
        "features": breed["features"],
        "milkYield": breed["milkYield"],
        "origin": breed["origin"]
    }

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "message": "Buffalo Breed Recognition API is running"
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Main prediction endpoint"""
    try:
        # Check if image file is present
        if 'image' not in request.files:
            return jsonify({
                "error": "No image file provided"
            }), 400
        
        file = request.files['image']
        
        # Check if file is selected
        if file.filename == '':
            return jsonify({
                "error": "No file selected"
            }), 400
        
        # Check if file type is allowed
        if not allowed_file(file.filename):
            return jsonify({
                "error": "Invalid file type. Please upload PNG, JPG, or JPEG images."
            }), 400
        
        # Save the file
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Predict breed (mock implementation)
        result = predict_breed(filepath)
        
        # Clean up uploaded file
        try:
            os.remove(filepath)
        except OSError:
            pass  # File might already be deleted
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            "error": f"Internal server error: {str(e)}"
        }), 500

@app.route('/breeds', methods=['GET'])
def get_breeds():
    """Get list of all supported breeds"""
    return jsonify({
        "breeds": MOCK_BREEDS
    })

if __name__ == '__main__':
    print("🐃 Buffalo Breed Recognition API Server")
    print("=" * 40)
    print("Starting server on http://localhost:5000")
    print("Available endpoints:")
    print("  GET  /health  - Health check")
    print("  POST /predict - Predict buffalo breed")
    print("  GET  /breeds  - List all breeds")
    print("=" * 40)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
