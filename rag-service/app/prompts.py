from dataclasses import dataclass

NOT_FOUND_SENTINEL = "__NOT_FOUND__"
NOT_FOUND_MESSAGE = "Tôi không tìm thấy thông tin này trong tài liệu của khóa học."


@dataclass(frozen=True)
class ContextHit:
    document_id: str
    file_name: str
    page: int
    text: str
    similarity: float


def build_prompt(question: str, hits: list[ContextHit]) -> str:
    context_lines: list[str] = []
    for idx, hit in enumerate(hits, start=1):
        context_lines.append(
            f"[{idx}] (tài liệu: {hit.file_name}, trang {hit.page}) {hit.text}"
        )
    context_block = "\n".join(context_lines)

    return (
        "Bạn là trợ lý học tập của khóa học. Chỉ trả lời dựa trên phần NGỮ CẢNH bên dưới.\n"
        f"Nếu NGỮ CẢNH không đủ thông tin, trả lời đúng một chuỗi: {NOT_FOUND_SENTINEL}\n"
        "Trả lời ngắn gọn, đúng chuyên môn, bằng tiếng Việt; giữ nguyên thuật ngữ/mã nguồn.\n"
        "NGỮ CẢNH:\n"
        f"{context_block}\n\n"
        f"CÂU HỎI: {question}"
    )
