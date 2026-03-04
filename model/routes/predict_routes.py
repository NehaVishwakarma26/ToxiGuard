from flask import Blueprint, request, jsonify
from services.toxicity_service import analyze_and_store
# Create Blueprint
predict_bp = Blueprint("predict", __name__)


# ==============================
# HEALTH CHECK ROUTE
# ==============================

@predict_bp.route("/", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "message": "🚀 Toxic Comment Classifier API is running!"
    })


# ==============================
# MAIN PREDICT ROUTE
# ==============================

@predict_bp.route("/predict", methods=["POST"])
def predict():
    """
    API Endpoint:
    Receives comment text from Chrome Extension,
    runs toxicity analysis, stores result, returns prediction.
    """

    try:
        data = request.get_json()

        if not data or "text" not in data:
            return jsonify({
                "error": "Missing required field: text"
            }), 400

        # Call Service Layer
        result = analyze_and_store(data)

        return jsonify(result), 200

    except ValueError as ve:
        return jsonify({
            "error": str(ve)
        }), 400

    except Exception as e:
        print("❌ API Error:", e)

        return jsonify({
            "error": "Internal Server Error",
            "details": str(e)
        }), 500
    



    """
    API Endpoint:
    Receives text/title from client,
    runs content classification,
    returns prediction.
    """

    try:
        data = request.get_json()

        if not data or "text" not in data:
            return jsonify({
                "error": "Missing required field: text"
            }), 400

        text = data["text"]

        # Call service layer
        result = classify_content(text)

        return jsonify(result), 200

    except Exception as e:
        print("❌ Content API Error:", e)

        return jsonify({
            "error": "Internal Server Error",
            "details": str(e)
        }), 500