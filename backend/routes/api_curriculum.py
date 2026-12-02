from datetime import datetime
from flask import Blueprint, request, jsonify
from backend.services.personalization import load_curriculum
from backend.models.database import get_db_connection, log_activity, update_student_streak, ensure_student_exists

curriculum_bp = Blueprint("curriculum", __name__, url_prefix="/api/curriculum")
DEFAULT_STUDENT_ID = "guest-student"

@curriculum_bp.route("", methods=["GET"])
def get_all_modules():
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang", "en")
    curriculum = load_curriculum(lang)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT module_id, completed, completed_at FROM lesson_progress WHERE student_id = ?", (student_id,))
    progress_rows = {row["module_id"]: {"completed": bool(row["completed"]), "completed_at": row["completed_at"]} for row in cursor.fetchall()}
    conn.close()

    result = []
    for module in curriculum:
        m_id = module["id"]
        status = progress_rows.get(m_id, {"completed": False, "completed_at": None})
        result.append({
            **module,
            "completed": status["completed"],
            "completed_at": status["completed_at"]
        })

    return jsonify({"modules": result, "language": lang})

@curriculum_bp.route("/<int:module_id>", methods=["GET"])
def get_module_details(module_id: int):
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang", "en")
    curriculum = load_curriculum(lang)
    module = next((m for m in curriculum if m["id"] == module_id), None)

    if not module:
        return jsonify({"error": f"Module {module_id} not found"}), 404

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT completed, completed_at FROM lesson_progress WHERE student_id = ? AND module_id = ?", (student_id, module_id))
    row = cursor.fetchone()
    conn.close()

    is_completed = bool(row["completed"]) if row else False
    completed_at = row["completed_at"] if row else None

    return jsonify({
        **module,
        "completed": is_completed,
        "completed_at": completed_at,
        "language": lang
    })

@curriculum_bp.route("/<int:module_id>/complete", methods=["POST"])
def toggle_module_complete(module_id: int):
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    completed = data.get("completed", True)
    lang = data.get("lang", "en")

    now_iso = datetime.utcnow().isoformat() if completed else None

    conn = get_db_connection()
    cursor = conn.cursor()
    ensure_student_exists(cursor, student_id)
    cursor.execute("""
        INSERT INTO lesson_progress (student_id, module_id, completed, completed_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(student_id, module_id) DO UPDATE SET
            completed = excluded.completed,
            completed_at = excluded.completed_at
    """, (student_id, module_id, 1 if completed else 0, now_iso))
    conn.commit()
    conn.close()

    if completed:
        update_student_streak(student_id)
        curriculum = load_curriculum(lang)
        mod_title = next((m["title"] for m in curriculum if m["id"] == module_id), f"Module {module_id}")
        log_activity(student_id, "lesson_completed", f"Lesson Finished: {mod_title}", f"Successfully completed core objectives for {mod_title}.")

    return jsonify({
        "success": True,
        "module_id": module_id,
        "completed": completed,
        "completed_at": now_iso
    })
