import json
import torch
import torch.nn as nn
import numpy as np
from transformers import AutoTokenizer, AutoModel

from config import (
    MODEL_NAME,
    TOKENIZER_PATH,
    MODEL_WEIGHTS_PATH,
    THRESHOLD_FILE_PATH,
    EXTRA_FEATURE_DIM
)

# ==============================
# DEVICE SETUP
# ==============================

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"🔹 Using device: {device}")


# ==============================
# MODEL CLASS DEFINITION
# ==============================

LABEL_COLS = [
    "toxic",
    "severe_toxic",
    "obscene",
    "threat",
    "insult",
    "identity_hate"
]


class ToxicClassifier(nn.Module):
    def __init__(self, model_name, extra_dim, num_labels=len(LABEL_COLS), dropout_p=0.25):
        super().__init__()

        self.backbone = AutoModel.from_pretrained(model_name)
        hidden_size = self.backbone.config.hidden_size

        self.dropout = nn.Dropout(dropout_p)
        self.fc1 = nn.Linear(hidden_size + extra_dim, 256)
        self.act = nn.ReLU()
        self.out = nn.Linear(256, num_labels)

    def forward(self, input_ids, attention_mask, extra):
        outputs = self.backbone(input_ids=input_ids, attention_mask=attention_mask)

        last_hidden = (
            outputs.last_hidden_state
            if hasattr(outputs, "last_hidden_state")
            else outputs[0]
        )

        cls_emb = last_hidden[:, 0, :]
        x = torch.cat([cls_emb, extra], dim=1)

        x = self.dropout(x)
        x = self.fc1(x)
        x = self.act(x)
        logits = self.out(x)

        return logits


# ==============================
# LOAD TOKENIZER & MODEL (ONCE)
# ==============================

print("🔹 Loading tokenizer and model...")

try:
    tokenizer = AutoTokenizer.from_pretrained(TOKENIZER_PATH)

    model = ToxicClassifier(MODEL_NAME, EXTRA_FEATURE_DIM)
    model.load_state_dict(torch.load(MODEL_WEIGHTS_PATH, map_location=device))

    model.to(device)
    model.eval()

    # Load thresholds
    with open(THRESHOLD_FILE_PATH) as f:
        THRESHOLDS = np.array(json.load(f)["thresholds"])

    print("✅ Toxicity model loaded successfully!")

except Exception as e:
    print("❌ Error loading model:", e)
    raise e


# ==============================
# PREDICTION FUNCTION
# ==============================

def predict_toxicity(text: str):
    """
    Predict toxicity categories for given text.
    Returns structured result dictionary.
    """

    # Tokenize text
    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    )

    # Placeholder extra features (must match training dimension)
    extra = torch.zeros((1, EXTRA_FEATURE_DIM), dtype=torch.float32)

    inputs = {k: v.to(device) for k, v in inputs.items()}
    extra = extra.to(device)

    with torch.no_grad():
        logits = model(**inputs, extra=extra)

        probs = torch.sigmoid(logits).cpu().numpy()[0]
        preds = (probs > THRESHOLDS).astype(int)

    toxic_categories = [
        LABEL_COLS[i] for i in range(len(LABEL_COLS)) if preds[i] == 1
    ]

    return {
        "is_toxic": len(toxic_categories) > 0,
        "categories": toxic_categories,
        "probability_scores": {
            LABEL_COLS[i]: float(probs[i]) for i in range(len(LABEL_COLS))
        }
    }