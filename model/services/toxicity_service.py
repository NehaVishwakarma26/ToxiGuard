
from utils import clean_comment
from datetime import datetime

from models.toxic_model import predict_toxicity
from db.mongo import insert_comment
from utils import clean_comment


def analyze_and_store(data: dict):
    """
    Main business logic:
    1. Clean text
    2. Predict toxicity using ML model
    3. Store result in MongoDB
    4. Return prediction result
    """

    # ==============================
    # EXTRACT DATA FROM REQUEST
    # ==============================

    text = data.get("text", "")
    platform = data.get("platform", "unknown")
    source_link = data.get("source_link", None)
    extension_id = data.get("extensionId", "unknown")
    blur_enabled = data.get("blurEnabled", True)

    if not text:
        raise ValueError("Text cannot be empty")

    # ==============================
    # CLEAN TEXT
    # ==============================

    cleaned_text = clean_comment(text)

    # ==============================
    # ML PREDICTION
    # ==============================

    prediction = predict_toxicity(cleaned_text)

    # ==============================
    # PREPARE DOCUMENT FOR DB
    # ==============================

    document = {
        "text": text,
        "cleaned_text": cleaned_text,
        "is_toxic": prediction["is_toxic"],
        "categories": prediction["categories"],
        "probability_scores": prediction["probability_scores"],
        "platform": platform,
        "source_link": source_link,
        "extension_id": extension_id,
        "blur_enabled": blur_enabled,
        "created_at": datetime.utcnow()
    }

    # ==============================
    # STORE IN DATABASE (SAFE INSERT)
    # ==============================

    insert_comment(document)

    # ==============================
    # RETURN RESULT TO API
    # ==============================

    return prediction