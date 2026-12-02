from flask import Blueprint, request, jsonify
from backend.services.ai_service import AIProviderError, AIService
from backend.config import Config
from backend.models.database import get_db_connection, log_activity, update_student_streak, ensure_student_exists

chat_bp = Blueprint("chat", __name__, url_prefix="/api/chat")
DEFAULT_STUDENT_ID = "guest-student"

@chat_bp.route("/status", methods=["GET"])
def get_chat_status():
    active = Config.get_active_provider()
    key_available = {
        "gemini": bool(Config.GEMINI_API_KEY),
        "openai": bool(Config.OPENAI_API_KEY),
        "anthropic": bool(Config.ANTHROPIC_API_KEY),
    }.get(active, active == "demo")
    return jsonify({
        "provider": active,
        "is_demo_mode": active == "demo",
        "is_configured": key_available,
        "supported_providers": ["demo", "gemini", "openai", "anthropic"],
        "supported_languages": ["en", "hi", "pa"],
        "message": (
            "Demo mode active (no API keys required)"
            if active == "demo"
            else f"Live AI Provider '{active}' is selected."
            if key_available
            else f"AI Provider '{active}' is selected, but its API key is missing."
        )
    })

@chat_bp.route("", methods=["POST"])
def send_chat_message():
    data = request.get_json() or {}
    messages = data.get("messages", [])
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    client_lang = data.get("language")

    if not messages:
        return jsonify({"error": "No messages provided"}), 400

    # Fetch student profile for contextual mentoring
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM student_profiles WHERE id = ?", (student_id,))
    row = cursor.fetchone()
    conn.close()

    profile = dict(row) if row else {
        "id": student_id,
        "age_group": "13-15",
        "knowledge_level": "Beginner",
        "interests": "Technology",
        "learning_goal": "Understand AI",
        "language": "en"
    }

    if client_lang and client_lang in ["en", "hi", "pa"]:
        profile["language"] = client_lang

    # Call AI Service
    try:
        result = AIService.generate_response(messages, profile)
    except AIProviderError as exc:
        return jsonify({"error": str(exc), "provider": exc.provider}), exc.status_code

    # Update streak & log activity
    update_student_streak(student_id)
    log_activity(
        student_id,
        "chat_mentorship",
        "Mentorship with Nova",
        "Sent a message to Nova."
    )

    return jsonify(result)
