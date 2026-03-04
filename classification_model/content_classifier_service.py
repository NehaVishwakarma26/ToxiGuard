import torch
import torch.nn.functional as F
from transformers import AutoTokenizer, AutoModelForSequenceClassification

from config import CONTENT_MODEL_PATH

# -----------------------------
# 1. Device Setup
# -----------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# -----------------------------
# 2. Load Tokenizer
# -----------------------------
# Since model trained on bert-base-uncased
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")

# -----------------------------
# 3. Load Model
# -----------------------------
model = AutoModelForSequenceClassification.from_pretrained(
    CONTENT_MODEL_PATH,
    local_files_only=True
)

model.to(device)
model.eval()

print("✅ Content Classifier Model Loaded")


# -----------------------------
# 4. Prediction Function
# -----------------------------
def classify_content(text: str):
    """
    Classify content into categories using fine-tuned BERT model.
    """
    
    # Step 1 — Tokenize input
    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    )

    inputs = {k: v.to(device) for k, v in inputs.items()}

    # Step 2 — Run inference
    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits

    # Step 3 — Convert to probabilities
    probs = F.softmax(logits, dim=1).cpu().numpy()[0]

    # Step 4 — Get predicted class
    predicted_class = int(probs.argmax())
    class_list=["Educational / Productive","Entertainment","Neutral","Negative/Toxic"]
    return {
        "text": text,
        "predicted_class_label": class_list[predicted_class],
        "predicted_class_index": predicted_class,
        "confidence": float(probs[predicted_class]),
        "all_probabilities": probs.tolist()
    }