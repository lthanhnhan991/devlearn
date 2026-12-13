-- Phase 11 (ADR-022): gỡ hoàn toàn AI/RAG khỏi cơ sở dữ liệu.
--
-- CẢNH BÁO: migration này XÓA VĨNH VIỄN dữ liệu của hai bảng ai_messages và ai_documents.
-- Trước khi chạy trên DB thật (xem plan-phase-11-remove-ai.md, mục 0):
--   1. pg_dump -t ai_documents -t ai_messages <db> > backup_ai_YYYYMMDD.sql
--   2. SELECT count(*) FROM ai_messages;  SELECT count(*) FROM ai_documents;
--   3. SELECT count(*) FROM ai_documents WHERE lesson_id IS NULL;
--      (> 0: xuất file_url / file_public_id để dọn tệp mồ côi trên Cloudinary; không chặn migration)
-- PDF của bài học nằm ở lessons.file_url nên KHÔNG bị ảnh hưởng.
--
-- Khóa ngoại của hai bảng bị xóa cùng bảng; không bảng nào khác tham chiếu tới chúng.

DROP TABLE IF EXISTS ai_messages;
DROP TABLE IF EXISTS ai_documents;
DROP TYPE IF EXISTS "DocStatus";
