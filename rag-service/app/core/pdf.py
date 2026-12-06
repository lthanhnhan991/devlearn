import io
from dataclasses import dataclass
from pypdf import PdfReader


class NoTextLayerError(Exception):
    pass


@dataclass(frozen=True)
class PageText:
    page: int  # 1-based
    text: str


def extract_pages(pdf_bytes: bytes) -> list[PageText]:
    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
    except Exception as exc:
        raise NoTextLayerError(f"Không thể đọc cấu trúc PDF: {exc}") from exc

    pages: list[PageText] = []
    for idx, page in enumerate(reader.pages, start=1):
        raw = page.extract_text() or ""
        cleaned = " ".join(raw.split()).strip()
        if cleaned:
            pages.append(PageText(page=idx, text=cleaned))

    if not pages:
        raise NoTextLayerError("Tài liệu PDF không có lớp văn bản (có thể là PDF ảnh quét).")

    return pages
