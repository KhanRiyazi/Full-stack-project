from pydantic_settings import BaseSettings
import os

class Settings(BaseSettings):
    PROJECT_NAME: str = "Student Digital Card System"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database - Auto-detect: PostgreSQL on Render, SQLite locally
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./student_db.db")
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-here")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # ML Model
    ML_MODEL_PATH: str = "./ml_models"
    
    # Data Export
    DATA_EXPORT_PATH: str = "./data_exports"
    
    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()

# Create necessary directories
os.makedirs(settings.ML_MODEL_PATH, exist_ok=True)
os.makedirs(settings.DATA_EXPORT_PATH, exist_ok=True)