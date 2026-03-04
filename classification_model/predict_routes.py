from flask import Blueprint, request, jsonify
from  content_classifier_service import classify_content 
from  db.mongo import insert_session_data, get_collection
# Create Blueprint
predict_bp = Blueprint("predict", __name__)


# ==============================
# HEALTH CHECK ROUTE
# ==============================

@predict_bp.route("/", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "message": "🚀 Classifier API is running!"
    })


# ==============================
# MAIN PREDICT ROUTE
# ==============================

# Create Blueprint
content_bp = Blueprint("content_bp", __name__)


@content_bp.route("/predict-content", methods=["POST"])
def predict_content():
    """
    API Endpoint:
    Receives text/title from client,
    runs content classification,
    returns prediction.
    """

    try:
        data = request.get_json()

        print("📥 Received data:", data)
        if not data or "title" not in data:
            return jsonify({
                "error": "Missing required field: titlex"
            }), 400

        title = data["title"]
        watch_time = data.get("watch_duration_seconds", 0)
        video_duration = data.get("video_duration_seconds", 0)
        watch_percentage = 0
        if video_duration > 0:
            watch_percentage = (watch_time / video_duration) * 100
        else:
            watch_percentage = 0

        # Call service layer
        result = classify_content(title)
        
        insert_session_data({
            "extension_id": data.get("extension_id", "unknown"),
            "title": title,
            "platform": data.get("platform", "unknown"),
            "link": data.get("url", "unknown"),
            "timestamp_start": data.get("timestamp_start", "unknown"),
            "watch_duration": data.get("watch_duration_seconds", "unknown"),
            "predicted_class_index": result["predicted_class_index"],
            "predicted_class_label": result["predicted_class_label"],
            "confidence": result["confidence"],
            "all_probabilities": result["all_probabilities"],
            "video_duration": data.get("video_duration_seconds", 0),
            "watch_percentage": watch_percentage,
            "content_type": data.get("content_type", "unknown")
        })
        return jsonify(result), 200

    except Exception as e:
        print("❌ Content API Error:", e)

        return jsonify({
            "error": "Internal Server Error",
            "details": str(e)
        }), 500