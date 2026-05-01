from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "JANWE AI Assistant"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    OLLAMA_HOST: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3.2"
    class Config:
        env_file = ".env"

settings = Settings()
