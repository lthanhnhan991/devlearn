from dataclasses import dataclass
from app.core.pdf import PageText


@dataclass(frozen=True)
class TextChunk:
    page: int
    chunk_index: int
    text: str


def split_page(text: str, chunk_size: int = 800, chunk_overlap: int = 120) -> list[str]:
    clean = text.strip()
    if not clean:
        return []
    if len(clean) <= chunk_size:
        return [clean]

    safe_overlap = min(chunk_overlap, max(0, chunk_size // 2))
    pieces: list[str] = []
    start = 0
    length = len(clean)

    while start < length:
        end = min(start + chunk_size, length)
        if end < length:
            # Ưu tiên cắt tại dấu câu hoặc khoảng trắng gần cuối đoạn
            split_at = -1
            for sep in (". ", "\n", " "):
                pos = clean.rfind(sep, start + chunk_size // 2, end)
                if pos > split_at:
                    split_at = pos + (1 if sep != " " else 0)
            if split_at > start:
                end = split_at

        piece = clean[start:end].strip()
        if piece:
            pieces.append(piece)

        if end >= length:
            break
        start = max(end - safe_overlap, start + 1)

    return pieces


def chunk_pages(
    pages: list[PageText],
    chunk_size: int = 800,
    chunk_overlap: int = 120,
) -> list[TextChunk]:
    """Cắt đoạn theo từng trang, tuyệt đối không vượt ranh giới trang."""
    result: list[TextChunk] = []
    global_idx = 0

    for p in pages:
        for piece in split_page(p.text, chunk_size=chunk_size, chunk_overlap=chunk_overlap):
            result.append(TextChunk(page=p.page, chunk_index=global_idx, text=piece))
            global_idx += 1

    return result
