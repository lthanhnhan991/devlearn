-- Phase 12: Bài kiểm tra v2 (2–8 lựa chọn, gỡ mềm giữ lịch sử, ràng buộc module_id)

-- 1. Thêm created_at & retired_at cho questions; backfill dữ liệu cũ về epoch
ALTER TABLE "questions"
  ADD COLUMN "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN "retired_at" TIMESTAMPTZ(6);

UPDATE "questions" SET "created_at" = TIMESTAMPTZ 'epoch';

-- 2. Mở rộng position của options lên 0..7 (A..H) và chặn trùng vị trí trong cùng câu hỏi
ALTER TABLE "options" DROP CONSTRAINT IF EXISTS "options_pos_chk";
ALTER TABLE "options" ADD CONSTRAINT "options_pos_chk" CHECK ("position" BETWEEN 0 AND 7);
CREATE UNIQUE INDEX "options_question_id_position_key" ON "options"("question_id", "position");

-- 3. Chỉ mục phục vụ truy vấn câu hỏi đang hoạt động & lịch sử theo thời điểm nộp
CREATE INDEX "questions_exam_id_retired_at_position_idx" ON "questions"("exam_id", "retired_at", "position");
CREATE INDEX "questions_exam_active_idx" ON "questions"("exam_id", "position") WHERE "retired_at" IS NULL;

-- 4. Ràng buộc tối đa 1 bài cuối khóa/khóa (module_id IS NULL) và 1 bài/module (module_id IS NOT NULL)
CREATE UNIQUE INDEX "exams_one_final_per_course" ON "exams"("course_id") WHERE "module_id" IS NULL;
CREATE UNIQUE INDEX "exams_one_per_module" ON "exams"("module_id") WHERE "module_id" IS NOT NULL;
