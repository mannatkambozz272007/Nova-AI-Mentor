import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from backend.config import Config
from backend.models.database import init_db

# Import Blueprints
from backend.routes.api_profile import profile_bp
from backend.routes.api_curriculum import curriculum_bp
from backend.routes.api_quizzes import quizzes_bp
from backend.routes.api_projects import projects_bp
from backend.routes.api_recommendations import recommendations_bp
from backend.routes.api_chat import chat_bp
from backend.routes.api_responsible_ai import responsible_bp

def create_app():
    # Setup frontend static folder if built
    dist_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
    
    app = Flask(__name__, static_folder=dist_dir if os.path.exists(dist_dir) else None)
    app.config.from_object(Config)

    # Enable CORS for frontend Vite dev server (port 5173) and local development
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize SQLite database
    init_db()

    # Register Blueprints
    app.register_blueprint(profile_bp)
    app.register_blueprint(curriculum_bp)
    app.register_blueprint(quizzes_bp)
    app.register_blueprint(projects_bp)
    app.register_blueprint(recommendations_bp)
    app.register_blueprint(chat_bp)
    app.register_blueprint(responsible_bp)

    @app.route("/api/health", methods=["GET"])
    def health_check():
        return jsonify({
            "status": "healthy",
            "app": "AI Guide — From AI User to AI Creator",
            "active_ai_provider": Config.get_active_provider(),
            "database": "sqlite_ready"
        })

    # Serve built frontend in production if dist exists
    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve_frontend(path):
        if app.static_folder and os.path.exists(os.path.join(app.static_folder, path)) and path != "":
            return send_from_directory(app.static_folder, path)
        if app.static_folder and os.path.exists(os.path.join(app.static_folder, "index.html")):
            return send_from_directory(app.static_folder, "index.html")
        return jsonify({
            "message": "AI Guide API Backend is running.",
            "api_endpoints": [
                "/api/health",
                "/api/profile",
                "/api/curriculum",
                "/api/quizzes",
                "/api/projects",
                "/api/recommendations",
                "/api/chat",
                "/api/responsible-ai"
            ]
        })

    return app

if __name__ == "__main__":
    app = create_app()
    port = Config.PORT
    print(f"Starting AI Guide backend on port {port}...")
    app.run(host="0.0.0.0", port=port, debug=Config.DEBUG)
