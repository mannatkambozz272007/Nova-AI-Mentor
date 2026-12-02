
import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

env_path = BASE_DIR / ".env"
if env_path.exists():
    load_dotenv(env_path, override=True)


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "ai-guide-secret-key-dev-2026")
    DEBUG = os.getenv("DEBUG", "True").lower() in ("true", "1", "t")
    PORT = int(os.getenv("PORT", 5000))

    # AI Provider configuration
    AI_PROVIDER = os.getenv("AI_PROVIDER", "gemini").lower().strip()

    # Read API keys using environment variable names
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
    GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip()
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
    ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "").strip()

    # SQLite Database
    DB_NAME = os.getenv("DATABASE_PATH", "ai_guide.db")
    DATABASE_PATH = str(BASE_DIR / DB_NAME)

    @classmethod
    def get_active_provider(cls):
        """Return the requested provider; missing credentials are reported at request time."""
        return cls.AI_PROVIDER
