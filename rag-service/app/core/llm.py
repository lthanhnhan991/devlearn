import asyncio
from google import genai
from google.genai import types
from app.config import Settings
from app.prompts import NOT_FOUND_SENTINEL


class LlmError(Exception):
    pass


class GeminiLlm:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        self._client = (
            None
            if settings.RAG_FAKE_PROVIDER or not settings.GEMINI_API_KEY
            else genai.Client(api_key=settings.GEMINI_API_KEY)
        )

    async def generate(self, prompt: str) -> str:
        if self._settings.RAG_FAKE_PROVIDER:
            if "NGỮ CẢNH:\n\n" in prompt:
                return NOT_FOUND_SENTINEL
            return "Đây là câu trả lời thử nghiệm (RAG_FAKE_PROVIDER=true) dựa trên tài liệu khóa học."

        if self._client is None:
            raise LlmError("Thiếu GEMINI_API_KEY để sinh câu trả lời.")

        delays = [1.0, 2.0]
        last_exc: Exception | None = None

        for attempt in range(len(delays) + 1):
            try:
                resp = await asyncio.to_thread(
                    self._client.models.generate_content,
                    model=self._settings.GEMINI_LLM_MODEL,
                    contents=prompt,
                    config=types.GenerateContentConfig(temperature=0.2),
                )
                return (resp.text or "").strip()
            except Exception as exc:
                last_exc = exc
                if attempt < len(delays):
                    await asyncio.sleep(delays[attempt])

        raise LlmError(f"Gọi Gemini LLM thất bại: {last_exc}")
