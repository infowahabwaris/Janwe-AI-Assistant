import subprocess
import requests
from loguru import logger
import asyncio
import sys

class OllamaManager:
    def __init__(self):
        self.process = None
        self.port = 11434
        self.model = "tinyllama"
        
    async def start(self) -> bool:
        # Kill stray ollama processes to prevent hanging (Windows only)
        if sys.platform == "win32":
            try:
                subprocess.run(["taskkill", "/f", "/im", "ollama.exe"], capture_output=True)
                await asyncio.sleep(1)
            except:
                pass
                
        if await self.check_status():
            return True
        try:
            self.process = subprocess.Popen(["ollama", "serve"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            await asyncio.sleep(3)
            return await self.check_status()
        except:
            return False
        
    @staticmethod
    async def check_status() -> bool:
        try:
            response = await asyncio.to_thread(
                requests.get, "http://localhost:11434/api/tags", timeout=2
            )
            return response.status_code == 200
        except:
            return False
            
    async def generate(self, prompt: str) -> str:
        try:
            response = await asyncio.to_thread(
                requests.post,
                f"http://localhost:{self.port}/api/generate",
                json={"model": self.model, "prompt": prompt, "stream": False},
                timeout=120
            )
            response_json = response.json()
            if "error" in response_json:
                return f"System Error: {response_json['error']}"
            return response_json.get("response", "No response")
        except Exception as e:
            logger.error(f"Ollama generation failed: {e}")
            return f"Exception: {str(e)}"
            
    async def stop(self):
        if self.process:
            self.process.terminate()
