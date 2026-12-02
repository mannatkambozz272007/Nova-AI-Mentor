import uuid
from datetime import datetime
from flask import Blueprint, request, jsonify
from backend.models.database import get_db_connection, log_activity, update_student_streak

profile_bp = Blueprint("profile", __name__, url_prefix="/api/profile")

DEFAULT_STUDENT_ID = "guest-student"

@profile_bp.route("", methods=["GET"])
@profile_bp.route("/<student_id>", methods=["GET"])
def get_profile(student_id=DEFAULT_STUDENT_ID):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM student_profiles WHERE id = ?", (student_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        return jsonify({
            "exists": False,
            "profile": None,
            "message": "No profile found. Please complete onboarding."
        }), 200

    profile = dict(row)
    return jsonify({
        "exists": True,
        "profile": profile
    }), 200

@profile_bp.route("", methods=["POST"])
def save_profile():
    data = request.get_json() or {}
    
    student_id = data.get("id", DEFAULT_STUDENT_ID).strip() or DEFAULT_STUDENT_ID
    name = data.get("name", "Student Explorer").strip()
    age_group = data.get("age_group", "").strip()
    knowledge_level = data.get("knowledge_level", "").strip()
    tool_familiarity = data.get("tool_familiarity", "Never used").strip()
    interests = data.get("interests", "Technology").strip()
    learning_goal = data.get("learning_goal", "Understand AI").strip()
    learning_style = data.get("learning_style", "Mixed").strip()
    language = data.get("language", "en").strip().lower()
    if language not in ["en", "hi", "pa"]:
        language = "en"

    # Input validation
    if age_group not in ["13-15", "16-18"]:
        return jsonify({"error": "Age group must be '13-15' or '16-18'"}), 400
    
    if knowledge_level not in ["Beginner", "Intermediate", "Advanced"]:
        return jsonify({"error": "Knowledge level must be Beginner, Intermediate, or Advanced"}), 400

    now_iso = datetime.utcnow().isoformat()

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM student_profiles WHERE id = ?", (student_id,))
    existing = cursor.fetchone()

    if existing:
        cursor.execute("""
            UPDATE student_profiles
            SET name = ?, age_group = ?, knowledge_level = ?, tool_familiarity = ?,
                interests = ?, learning_goal = ?, learning_style = ?, language = ?, updated_at = ?
            WHERE id = ?
        """, (name, age_group, knowledge_level, tool_familiarity, interests, learning_goal, learning_style, language, now_iso, student_id))
    else:
        cursor.execute("""
            INSERT INTO student_profiles (
                id, name, age_group, knowledge_level, tool_familiarity,
                interests, learning_goal, learning_style, language, current_streak,
                last_active_date, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
        """, (student_id, name, age_group, knowledge_level, tool_familiarity, interests, learning_goal, learning_style, language, datetime.utcnow().date().isoformat(), now_iso, now_iso))

    conn.commit()
    conn.close()

    update_student_streak(student_id)
    log_activity(student_id, "profile_updated", "Learner Profile Saved", f"Profile set with {knowledge_level} level, language '{language}', and goal: {learning_goal}")

    return jsonify({
        "success": True,
        "student_id": student_id,
        "language": language,
        "message": "Learner profile successfully saved!"
    }), 201

@profile_bp.route("/language", methods=["POST"])
def set_language():
    """Quick update of student learning language from switcher."""
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    language = data.get("language", "en").strip().lower()

    if language not in ["en", "hi", "pa"]:
        return jsonify({"error": "Language must be 'en', 'hi', or 'pa'"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    from backend.models.database import ensure_student_exists
    ensure_student_exists(cursor, student_id, language)

    now_iso = datetime.utcnow().isoformat()
    cursor.execute("""
        UPDATE student_profiles
        SET language = ?, updated_at = ?
        WHERE id = ?
    """, (language, now_iso, student_id))
    conn.commit()
    conn.close()

    log_activity(student_id, "language_changed", f"Language Switched to {language.upper()}", f"Preferred learning language updated to {language}")

    return jsonify({
        "success": True,
        "student_id": student_id,
        "language": language,
        "message": f"Language preference updated to {language}"
    })

@profile_bp.route("/demo", methods=["POST"])
def setup_demo_profile():
    """Sets up a rich demo profile for testing."""
    student_id = DEFAULT_STUDENT_ID
    now_iso = datetime.utcnow().isoformat()
    today_iso = datetime.utcnow().date().isoformat()

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT OR REPLACE INTO student_profiles (
            id, name, age_group, knowledge_level, tool_familiarity,
            interests, learning_goal, learning_style, language, current_streak,
            last_active_date, created_at, updated_at
        )
        VALUES (?, 'Alex Rivera', '16-18', 'Intermediate', 'Casual (ChatGPT/Claude)', 'Technology, Environment', 'Build AI projects', 'Practice', 'en', 3, ?, ?, ?)
    """, (student_id, today_iso, now_iso, now_iso))

    # Seed 2 completed lessons
    cursor.execute("INSERT OR REPLACE INTO lesson_progress (student_id, module_id, completed, completed_at) VALUES (?, 1, 1, ?)", (student_id, now_iso))
    cursor.execute("INSERT OR REPLACE INTO lesson_progress (student_id, module_id, completed, completed_at) VALUES (?, 2, 1, ?)", (student_id, now_iso))

    # Seed 1 quiz attempt (100% on module 1)
    cursor.execute("""
        INSERT INTO quiz_attempts (student_id, module_id, score, total_questions, percentage, passed, answers_json, attempted_at)
        VALUES (?, 1, 3, 3, 100.0, 1, '[1,0,1]', ?)
    """, (student_id, now_iso))

    conn.commit()
    conn.close()

    log_activity(student_id, "demo_seeded", "Demo Profile Initialized", "Alex Rivera's sample learning profile loaded.")

    return jsonify({
        "success": True,
        "student_id": student_id,
        "message": "Sample student profile loaded with initial progress and streak!"
    })

@profile_bp.route("/reset", methods=["POST"])
def reset_profile():
    """Clears all student data for testing/resetting state."""
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM activity_logs WHERE student_id = ?", (student_id,))
    cursor.execute("DELETE FROM quiz_attempts WHERE student_id = ?", (student_id,))
    cursor.execute("DELETE FROM lesson_progress WHERE student_id = ?", (student_id,))
    cursor.execute("DELETE FROM project_progress WHERE student_id = ?", (student_id,))
    cursor.execute("DELETE FROM student_profiles WHERE id = ?", (student_id,))
    conn.commit()
    conn.close()

    return jsonify({"success": True, "message": "All student data cleared."})
