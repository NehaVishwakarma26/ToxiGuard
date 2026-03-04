from flask import Flask
from flask_cors import CORS

from config import HOST, PORT, DEBUG_MODE
from predict_routes import content_bp
# ==============================
# CREATE FLASK APP
# ==============================

app = Flask(__name__)

# Enable CORS for Chrome Extension
CORS(app, resources={r"/*": {"origins": "*"}})


# ==============================
# REGISTER ROUTES
# ==============================

app.register_blueprint(content_bp)


# ==============================
# START SERVER
# ==============================

if __name__ == "__main__":
    print("🚀 Starting Classifier model API...")
    print(f"🌍 Running on http://{HOST}:{PORT}")

    app.run(
        host=HOST,
        port=PORT,
        debug=DEBUG_MODE
    )