import json
from datetime import datetime
from flask import Blueprint, request, jsonify
from backend.services.personalization import load_projects
from backend.models.database import get_db_connection, log_activity, update_student_streak, ensure_student_exists

projects_bp = Blueprint("projects", __name__, url_prefix="/api/projects")
DEFAULT_STUDENT_ID = "guest-student"

@projects_bp.route("", methods=["GET"])
def get_all_projects():
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang", "en")
    projects = load_projects(lang)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT project_id, completed, completed_steps_json, last_updated_at FROM project_progress WHERE student_id = ?", (student_id,))
    progress_rows = {
        row["project_id"]: {
            "completed": bool(row["completed"]),
            "completed_steps": json.loads(row["completed_steps_json"]),
            "last_updated_at": row["last_updated_at"]
        } for row in cursor.fetchall()
    }
    conn.close()

    result = []
    for p in projects:
        p_id = p["id"]
        status = progress_rows.get(p_id, {"completed": False, "completed_steps": [], "last_updated_at": None})
        result.append({
            **p,
            "completed": status["completed"],
            "completed_steps": status["completed_steps"],
            "last_updated_at": status["last_updated_at"]
        })

    return jsonify({"projects": result, "language": lang})

@projects_bp.route("/<project_id>", methods=["GET"])
def get_project_detail(project_id: str):
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang", "en")
    projects = load_projects(lang)
    project = next((p for p in projects if p["id"] == project_id), None)

    if not project:
        return jsonify({"error": f"Project {project_id} not found"}), 404

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT completed, completed_steps_json, last_updated_at FROM project_progress WHERE student_id = ? AND project_id = ?", (student_id, project_id))
    row = cursor.fetchone()
    conn.close()

    completed = bool(row["completed"]) if row else False
    completed_steps = json.loads(row["completed_steps_json"]) if row else []
    last_updated_at = row["last_updated_at"] if row else None

    return jsonify({
        **project,
        "completed": completed,
        "completed_steps": completed_steps,
        "last_updated_at": last_updated_at,
        "language": lang
    })

@projects_bp.route("/<project_id>/step", methods=["POST"])
def toggle_project_step(project_id: str):
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    step_number = data.get("step_number")
    completed = data.get("completed", True)

    if step_number is None:
        return jsonify({"error": "step_number is required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    ensure_student_exists(cursor, student_id)
    cursor.execute("SELECT completed_steps_json FROM project_progress WHERE student_id = ? AND project_id = ?", (student_id, project_id))
    row = cursor.fetchone()

    steps = set(json.loads(row["completed_steps_json"])) if row else set()

    if completed:
        steps.add(step_number)
    else:
        steps.discard(step_number)

    steps_list = sorted(list(steps))
    now_iso = datetime.utcnow().isoformat()

    cursor.execute("""
        INSERT INTO project_progress (student_id, project_id, completed, completed_steps_json, last_updated_at)
        VALUES (?, ?, 0, ?, ?)
        ON CONFLICT(student_id, project_id) DO UPDATE SET
            completed_steps_json = excluded.completed_steps_json,
            last_updated_at = excluded.last_updated_at
    """, (student_id, project_id, json.dumps(steps_list), now_iso))
    conn.commit()
    conn.close()

    update_student_streak(student_id)
    return jsonify({
        "success": True,
        "project_id": project_id,
        "step_number": step_number,
        "completed": completed,
        "completed_steps": steps_list
    })

@projects_bp.route("/<project_id>/complete", methods=["POST"])
def complete_project(project_id: str):
    data = request.get_json() or {}
    student_id = data.get("student_id", DEFAULT_STUDENT_ID)
    completed = data.get("completed", True)
    lang = data.get("lang") or request.args.get("lang", "en")

    projects = load_projects(lang)
    project = next((p for p in projects if p["id"] == project_id), None)
    if not project:
        return jsonify({"error": f"Project {project_id} not found"}), 404

    total_steps = len(project.get("steps", []))
    all_steps = list(range(1, total_steps + 1)) if completed else []
    now_iso = datetime.utcnow().isoformat()

    conn = get_db_connection()
    cursor = conn.cursor()
    ensure_student_exists(cursor, student_id)
    cursor.execute("""
        INSERT INTO project_progress (student_id, project_id, completed, completed_steps_json, last_updated_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(student_id, project_id) DO UPDATE SET
            completed = excluded.completed,
            completed_steps_json = excluded.completed_steps_json,
            last_updated_at = excluded.last_updated_at
    """, (student_id, project_id, 1 if completed else 0, json.dumps(all_steps), now_iso))
    conn.commit()
    conn.close()

    if completed:
        update_student_streak(student_id)
        log_activity(
            student_id,
            "project_completed",
            f"Project Completed: {project['title']}",
            f"Successfully built and verified all steps for {project['title']}."
        )

    if lang == "hi":
        msg = f"बधाई हो! आपने '{project['title']}' पूरा कर लिया है!"
    elif lang == "pa":
        msg = f"ਵਧਾਈਆਂ! ਤੁਸੀਂ '{project['title']}' ਮੁਕੰਮਲ ਕਰ ਲਿਆ ਹੈ!"
    else:
        msg = f"Congratulations! You completed '{project['title']}'!"

    return jsonify({
        "success": True,
        "project_id": project_id,
        "completed": completed,
        "completed_steps": all_steps,
        "message": msg
    })
