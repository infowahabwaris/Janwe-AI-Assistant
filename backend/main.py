import asyncio
import sys
import signal
from contextlib import asynccontextmanager
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from loguru import logger
from typing import Dict, Any
import uvicorn

from janwe_app.core.config import settings
from janwe_app.core.ollama_manager import OllamaManager
from janwe_app.core.websocket_manager import ConnectionManager
from janwe_app.api.routes import chat, voice, automation, seo, admin, system
from janwe_app.services.task_monitor import TaskMonitor
from janwe_app.database.database import engine, Base

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting JANWE Backend...")
    Base.metadata.create_all(bind=engine)
    ollama_manager = OllamaManager()
    await ollama_manager.start()
    app.state.ollama_manager = ollama_manager
    task_monitor = TaskMonitor()
    await task_monitor.start()
    yield
    logger.info("Shutting down JANWE Backend...")
    await app.state.ollama_manager.stop()
    await task_monitor.stop()

app = FastAPI(title="JANWE AI Assistant", version="1.0.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
manager = ConnectionManager()
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
app.include_router(voice.router, prefix="/api/voice", tags=["voice"])
app.include_router(automation.router, prefix="/api/automation", tags=["automation"])
app.include_router(seo.router, prefix="/api/seo", tags=["seo"])
app.include_router(admin.router, prefix="/api/admin", tags=["admin"])
app.include_router(system.router, prefix="/api/system", tags=["system"])

@app.get("/")
async def root(): return {"message": "JANWE AI Assistant API", "status": "running"}

@app.get("/health")
async def health_check(): return {"status": "healthy", "ollama": await OllamaManager.check_status(), "websocket": len(manager.active_connections)}

@app.websocket("/ws/{client_id}")
async def websocket_endpoint(websocket: WebSocket, client_id: str):
    await manager.connect(websocket, client_id)
    try:
        while True:
            data = await websocket.receive_json()
            await manager.handle_message(client_id, data)
            
            prompt = data.get("content", "")
            if prompt:
                response = await app.state.ollama_manager.generate(prompt)
                await manager.send_message(client_id, {
                    "type": "chat_response",
                    "content": response
                })
    except WebSocketDisconnect:
        manager.disconnect(client_id)

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=False, log_level="info")
