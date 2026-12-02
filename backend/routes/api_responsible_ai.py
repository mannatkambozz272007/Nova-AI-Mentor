import json
from pathlib import Path
from flask import Blueprint, request, jsonify

responsible_bp = Blueprint("responsible_ai", __name__, url_prefix="/api/responsible-ai")

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

def load_responsible_topics(lang: str = "en"):
    lang = (lang or "en").lower().strip()
    file_map = {
        "hi": DATA_DIR / "responsible_ai_hi.json",
        "pa": DATA_DIR / "responsible_ai_pa.json",
        "en": DATA_DIR / "responsible_ai.json"
    }
    path = file_map.get(lang, file_map["en"])
    if not path.exists():
        path = file_map["en"]
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

@responsible_bp.route("", methods=["GET"])
def get_topics():
    lang = request.args.get("lang", "en")
    topics = load_responsible_topics(lang)
    return jsonify({"topics": topics, "language": lang})
