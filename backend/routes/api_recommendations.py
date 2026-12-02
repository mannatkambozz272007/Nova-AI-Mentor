from flask import Blueprint, request, jsonify
from backend.services.personalization import PersonalizationEngine
from backend.models.database import get_db_connection

recommendations_bp = Blueprint("recommendations", __name__, url_prefix="/api/recommendations")
DEFAULT_STUDENT_ID = "guest-student"

@recommendations_bp.route("", methods=["GET"])
def get_recommendations():
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang")
    try:
        data = PersonalizationEngine.get_recommendations(student_id, lang=lang)
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@recommendations_bp.route("/dashboard", methods=["GET"])
def get_dashboard_summary():
    student_id = request.args.get("student_id", DEFAULT_STUDENT_ID)
    lang = request.args.get("lang")
    
    # Recommendations & badges
    rec_data = PersonalizationEngine.get_recommendations(student_id, lang=lang)

    # Recent activities
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT activity_type, title, description, created_at
        FROM activity_logs
        WHERE student_id = ?
        ORDER BY created_at DESC
        LIMIT 6
    """, (student_id,))
    recent_activities = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({
        **rec_data,
        "recent_activities": recent_activities
    })
