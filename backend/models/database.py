import sqlite3
import json
from datetime import datetime, date
from backend.config import Config

def get_db_connection():
    """Returns a SQLite connection with Row factory enabled."""
    conn = sqlite3.connect(Config.DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def init_db():
    """Initializes the database schema if tables do not exist."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Student Profile table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS student_profiles (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL DEFAULT 'Explorer',
                age_group TEXT NOT NULL,
                knowledge_level TEXT NOT NULL,
                tool_familiarity TEXT NOT NULL,
                interests TEXT NOT NULL,
                learning_goal TEXT NOT NULL,
                learning_style TEXT NOT NULL,
                language TEXT NOT NULL DEFAULT 'en',
                current_streak INTEGER NOT NULL DEFAULT 1,
                last_active_date TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
        """)
        
        # Automatic Migration: check if language column exists in existing tables
        cursor.execute("PRAGMA table_info(student_profiles)")
        cols = [col["name"] for col in cursor.fetchall()]
        if "language" not in cols:
            cursor.execute("ALTER TABLE student_profiles ADD COLUMN language TEXT NOT NULL DEFAULT 'en'")

        # Lesson Progress table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS lesson_progress (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id TEXT NOT NULL,
                module_id INTEGER NOT NULL,
                completed INTEGER NOT NULL DEFAULT 0,
                completed_at TEXT,
                UNIQUE(student_id, module_id),
                FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
            )
        """)
        
        # Quiz Attempts table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS quiz_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id TEXT NOT NULL,
                module_id INTEGER NOT NULL,
                score INTEGER NOT NULL,
                total_questions INTEGER NOT NULL,
                percentage REAL NOT NULL,
                passed INTEGER NOT NULL,
                answers_json TEXT,
                attempted_at TEXT NOT NULL,
                FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
            )
        """)
        
        # Project Progress table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS project_progress (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id TEXT NOT NULL,
                project_id TEXT NOT NULL,
                completed INTEGER NOT NULL DEFAULT 0,
                completed_steps_json TEXT NOT NULL DEFAULT '[]',
                last_updated_at TEXT NOT NULL,
                UNIQUE(student_id, project_id),
                FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
            )
        """)
        
        # Activity Log table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS activity_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id TEXT NOT NULL,
                activity_type TEXT NOT NULL,
                title TEXT NOT NULL,
                description TEXT,
                created_at TEXT NOT NULL,
                FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
            )
        """)
        
        # Seed default guest student profile if not exists
        cursor.execute("SELECT id FROM student_profiles WHERE id = 'guest-student'")
        if not cursor.fetchone():
            now_iso = datetime.utcnow().isoformat()
            today_iso = datetime.utcnow().date().isoformat()
            cursor.execute("""
                INSERT INTO student_profiles (
                    id, name, age_group, knowledge_level, tool_familiarity,
                    interests, learning_goal, learning_style, language, current_streak,
                    last_active_date, created_at, updated_at
                )
                VALUES ('guest-student', 'Guest Explorer', '13-15', 'Beginner', 'Never used', 'Technology', 'Understand AI', 'Mixed', 'en', 1, ?, ?, ?)
            """, (today_iso, now_iso, now_iso))

        conn.commit()

def ensure_student_exists(cursor, student_id: str, language: str = 'en'):
    """Ensures a student profile exists in DB to prevent foreign key errors."""
    cursor.execute("SELECT id FROM student_profiles WHERE id = ?", (student_id,))
    if not cursor.fetchone():
        now_iso = datetime.utcnow().isoformat()
        today_iso = datetime.utcnow().date().isoformat()
        cursor.execute("""
            INSERT INTO student_profiles (
                id, name, age_group, knowledge_level, tool_familiarity,
                interests, learning_goal, learning_style, language, current_streak,
                last_active_date, created_at, updated_at
            )
            VALUES (?, 'Explorer', '13-15', 'Beginner', 'Never used', 'Technology', 'Understand AI', 'Mixed', ?, 1, ?, ?, ?)
        """, (student_id, language, today_iso, now_iso, now_iso))

def log_activity(student_id: str, activity_type: str, title: str, description: str = ""):
    """Helper to record student activity timestamped."""
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            ensure_student_exists(cursor, student_id)
            cursor.execute(
                """
                INSERT INTO activity_logs (student_id, activity_type, title, description, created_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (student_id, activity_type, title, description, datetime.utcnow().isoformat())
            )
            conn.commit()
    except Exception as e:
        print(f"Error logging activity: {e}")

def update_student_streak(student_id: str):
    """Calculates and updates learning streak based on today's activity."""
    today = date.today().isoformat()
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            ensure_student_exists(cursor, student_id)
            cursor.execute("SELECT current_streak, last_active_date FROM student_profiles WHERE id = ?", (student_id,))
            row = cursor.fetchone()
            if not row:
                return 1
            
            streak = row["current_streak"] or 1
            last_date_str = row["last_active_date"]
            
            if not last_date_str:
                streak = 1
            elif last_date_str == today:
                # Already active today, streak remains unchanged
                pass
            else:
                last_date = date.fromisoformat(last_date_str)
                delta = (date.today() - last_date).days
                if delta == 1:
                    streak += 1
                elif delta > 1:
                    streak = 1
            
            cursor.execute(
                "UPDATE student_profiles SET current_streak = ?, last_active_date = ? WHERE id = ?",
                (streak, today, student_id)
            )
            conn.commit()
            return streak
    except Exception as e:
        print(f"Error updating streak: {e}")
        return 1

