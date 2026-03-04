import os

# ==============================
# DATABASE CONFIGURATION
# ==============================

# MongoDB Atlas URI
MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb+srv://wadhwaravi51:Newpassword123@cluster0.uodmn5t.mongodb.net/"
)

# Database and Collection Names
DB_NAME = "toxic_comments_db"
COLLECTION_NAME = "watch_sessions"


# ==============================
# MODEL CONFIGURATION
# ==============================

# HuggingFace Backbone Model
MODEL_NAME = "distilbert-base-uncased"

# Local Paths to Saved Model Files
TOKENIZER_PATH = "toxic_model_tokenizer"
MODEL_WEIGHTS_PATH = "toxic_model_backbone.pth"
THRESHOLD_FILE_PATH = "best_thresholds.json"

# Extra Features Dimension (must match training)
EXTRA_FEATURE_DIM = 7


# ==============================
# APPLICATION SETTINGS
# ==============================

# Flask Debug Mode
DEBUG_MODE = True

# API Server Host & Port
HOST = "0.0.0.0"
PORT = 5001


# ==============================
# INDEX CONFIGURATION
# ==============================

# Unique Index Fields for Duplicate Prevention
UNIQUE_INDEX_FIELDS = [ 
 ("extension_id", 1),
 ("title", 1),
 ("platform", 1),
 ("timestamp_start", 1),
 ("link", 1)
]
CONTENT_MODEL_PATH = "content_classifier"