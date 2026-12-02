import json
from datetime import datetime
from pathlib import Path
from flask import Blueprint, request, jsonify
from backend.models.database import get_db_connection, log_activity, update_student_streak, ensure_student_exists

quizzes_bp = Blueprint("quizzes", __name__, url_prefix="/api/quizzes")
DEFAULT_STUDENT_ID = "guest-student"

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

def load_quizzes(lang: str = "en"):
    lang = (lang or "en").lower().strip()
    file_map = {
        "hi": DATA_DIR / "quizzes_hi.json",
        "pa": DATA_DIR / "quizzes_pa.json",
        "en": DATA_DIR / "quizzes.json"
    }
    path = file_map.get(lang, file_map["en"])
    if not path.exists():
        path = file_map["en"]
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

@quizzes_bp.route("/<int:module_id>", methods=["GET"])
def get_quiz(module_id: int):
    lang = request.args.get("lang", "en")
    quizzes = load_quizzes(lang)
    quiz_data = quizzes.get(str(module_id))
    
    if not quiz_data:
        return jsonify({"error": f"No quiz found for Module {module_id}"}), 404

    # Sanitize questions for client (do not reveal answers before submission)
    client_questions = []
    for q in quiz_data["questions"]:
        client_questions.append({
            "id": q["id"],
            "question": q["question"],
            "options": q["options"]
        })

    return jsonify({
        "module_id": module_id,
        "title": quiz_data["title"],
        "passing_percentage": quiz_data["passing_percentage"],
        "total_questions": len(client_questions),
        "questions": client_questions,
        "language": lang
    })

@quizzes_bp.route("/<int:module_id>/submit", methods=["POST"])
def submit_quiz(module_id: int):
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    user_answers = data.get("answers", []) # e.g. [1, 0, 1]
    lang = data.get("lang") or request.args.get("lang", "en")

    quizzes = load_quizzes(lang)
    quiz_data = quizzes.get(str(module_id))

    if not quiz_data:
        return jsonify({"error": f"No quiz found for Module {module_id}"}), 404

    questions = quiz_data["questions"]
    total = len(questions)
    correct_count = 0
    feedback = []

    for i, q in enumerate(questions):
        user_choice = user_answers[i] if i < len(user_answers) else None
        is_correct = (user_choice == q["correct_index"])
        if is_correct:
            correct_count += 1
        
        feedback.append({
            "question_id": q["id"],
            "question": q["question"],
            "options": q["options"],
            "user_choice": user_choice,
            "correct_choice": q["correct_index"],
            "is_correct": is_correct,
            "explanation": q["explanation"]
        })

    percentage = round((correct_count / total) * 100, 1) if total > 0 else 0
    passed = percentage >= quiz_data.get("passing_percentage", 70)
    now_iso = datetime.utcnow().isoformat()

    # Save attempt in database
    conn = get_db_connection()
    cursor = conn.cursor()
    ensure_student_exists(cursor, student_id)
    cursor.execute("""
        INSERT INTO quiz_attempts (
            student_id, module_id, score, total_questions, percentage, passed, answers_json, attempted_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (student_id, module_id, correct_count, total, percentage, 1 if passed else 0, json.dumps(user_answers), now_iso))
    
    # If passed, also ensure lesson progress is marked as completed
    if passed:
        cursor.execute("""
            INSERT INTO lesson_progress (student_id, module_id, completed, completed_at)
            VALUES (?, ?, 1, ?)
            ON CONFLICT(student_id, module_id) DO UPDATE SET
                completed = 1,
                completed_at = COALESCE(lesson_progress.completed_at, excluded.completed_at)
        """, (student_id, module_id, now_iso))

    conn.commit()
    conn.close()

    update_student_streak(student_id)
    log_activity(
        student_id,
        "quiz_submitted",
        f"Quiz Attempted: Module {module_id}",
        f"Score: {correct_count}/{total} ({percentage}%). Result: {'PASSED' if passed else 'RETRY RECOMMENDED'}."
    )

    if lang == "hi":
        recommendation = (
            "शानदार महारत! आप मुख्य सिद्धांतों को अच्छी तरह समझते हैं। आप अगली चुनौती के लिए तैयार हैं।"
            if passed else
            f"आपने {percentage}% स्कोर किया है। हम ऊपर दिए गए उदाहरणों और स्पष्टीकरणों की समीक्षा करने और पुनः प्रयास करने की सलाह देते हैं।"
        )
    elif lang == "pa":
        recommendation = (
            "ਸ਼ਾਨਦਾਰ ਮੁਹਾਰਤ! ਤੁਸੀਂ ਮੁੱਖ ਸਿਧਾਂਤਾਂ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਮਝਦੇ ਹੋ। ਤੁਸੀਂ ਅਗਲੀ ਚੁਣੌਤੀ ਲਈ ਤਿਆਰ ਹੋ।"
            if passed else
            f"ਤੁਸੀਂ {percentage}% ਸਕੋਰ ਕੀਤਾ ਹੈ। ਅਸੀਂ ਉੱਪਰ ਦਿੱਤੀਆਂ ਉਦਾਹਰਣਾਂ ਅਤੇ ਵਿਆਖਿਆਵਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰਨ ਅਤੇ ਆਪਣੀ ਸਮਝ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਨ ਲਈ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰਨ ਦੀ ਸਿਫਾਰਸ਼ ਕਰਦੇ ਹਾਂ।"
        )
    else:
        recommendation = (
            "Great mastery! You understand the key principles. You are ready for the next challenge."
            if passed else
            f"You scored {percentage}%. We recommend reviewing the worked examples and explanations above, then retrying to strengthen your recall."
        )

    return jsonify({
        "success": True,
        "module_id": module_id,
        "score": correct_count,
        "total_questions": total,
        "percentage": percentage,
        "passed": passed,
        "feedback": feedback,
        "recommendation": recommendation,
        "attempted_at": now_iso,
        "language": lang
    })

@quizzes_bp.route("/history", methods=["GET"])
def get_quiz_history():
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, module_id, score, total_questions, percentage, passed, attempted_at
        FROM quiz_attempts
        WHERE student_id = ?
        ORDER BY attempted_at DESC
        LIMIT 20
    """, (student_id,))
    attempts = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({"history": attempts})
