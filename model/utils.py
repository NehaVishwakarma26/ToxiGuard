import html
import re
def clean_comment(text):
    if not isinstance(text, str): 
        return ""
    text = html.unescape(text)
    text = re.sub(r"http\S+|www\S+", " ", text)
    text = re.sub(r"[^A-Za-z0-9!?.,'’]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text.lower()
