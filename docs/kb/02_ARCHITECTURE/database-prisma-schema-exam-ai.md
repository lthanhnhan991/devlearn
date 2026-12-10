---
id: database-prisma-schema-exam-ai
title: Prisma schema (2/2) — bài kiểm tra, câu hỏi, lượt làm
type: database
status: stable
tags: [prisma, schema, exam]
related: [database-erd, database-prisma-schema, concept-exam-scoring-attempts, concept-exam-lifecycle, adr-023-exam-v2-soft-retire-history, adr-022-remove-ai-rag, plan-phase-11-remove-ai, plan-phase-12-exam-v2]
source: "Đồ án §3.1.2"
updated: 2026-12-09
---
# Prisma schema — phần 2/2

> Nối tiếp [[database-prisma-schema]] (cùng một file `schema.prisma`, **thêm dần theo phase** — lịch ở [[database-erd]]).

| Model trong file này | Phase | Trạng thái |
|---|---|---|
| `Exam`, `Question`, `Option` | P02 | ✅ |
| `Attempt`, `Answer` | P05 | ✅ |
| `Question.createdAt/retiredAt`, `Option` unique, chỉ mục `exams` từng phần | **P12** | ⬜ (migration `p12_exam_v2`) |
| ~~`AiDocument`, `AiMessage`, `DocStatus`~~ | P04/P08 → **gỡ ở P11** | ⬜ (migration `p11_remove_ai`, [[adr-022-remove-ai-rag]]) |

```prisma
// ───────────── Exams ─────────────
model Exam {
  id              String     @id @default(uuid()) @db.Uuid
  courseId        String     @map("course_id") @db.Uuid
  moduleId        String?    @map("module_id") @db.Uuid          // null = kiểm tra cuối khóa (tối đa 1/khóa); có giá trị: tối đa 1/module — chỉ mục unique từng phần ở SQL (P12)
  title           String     @db.VarChar(200)
  durationMinutes Int        @map("duration_minutes")
  passScore       Decimal    @default(5) @map("pass_score") @db.Decimal(4, 2)
  status          ExamStatus @default(DRAFT)

  course    Course     @relation(fields: [courseId], references: [id], onDelete: Cascade)
  module    Module?    @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  questions Question[]
  attempts  Attempt[]

  @@index([courseId])
  @@index([moduleId])
  @@map("exams")
}

model Question {
  id       String @id @default(uuid()) @db.Uuid
  examId   String @map("exam_id") @db.Uuid
  content  String @db.Text
  position Int
  createdAt DateTime  @default(now()) @map("created_at") @db.Timestamptz(6)   // + P12 (dữ liệu cũ = epoch)
  retiredAt DateTime? @map("retired_at") @db.Timestamptz(6)                    // + P12: null = đang dùng

  exam    Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  options Option[]
  answers Answer[]

  @@index([examId, position])
  @@index([examId, retiredAt, position])                                       // + P12
  @@map("questions")
}

model Option {
  id         String  @id @default(uuid()) @db.Uuid
  questionId String  @map("question_id") @db.Uuid
  content    String  @db.Text
  isCorrect  Boolean @default(false) @map("is_correct")
  position   Int                                                  // 0..7 ⇒ A..H (P12; trước đó 0..3)

  question Question @relation(fields: [questionId], references: [id], onDelete: Cascade)
  answers  Answer[]

  @@index([questionId, position])
  @@unique([questionId, position])                                // + P12
  @@map("options")
}

// ───────────── Attempts ─────────────
model Attempt {
  id             String   @id @default(uuid()) @db.Uuid
  examId         String   @map("exam_id") @db.Uuid
  studentId      String   @map("student_id") @db.Uuid
  attemptNo      Int      @map("attempt_no")
  correctCount   Int      @map("correct_count")
  totalQuestions Int      @map("total_questions")
  score          Decimal  @db.Decimal(4, 2)
  submittedAt    DateTime @default(now()) @map("submitted_at") @db.Timestamptz(6)

  exam    Exam     @relation(fields: [examId], references: [id], onDelete: Restrict)
  student User     @relation(fields: [studentId], references: [id], onDelete: Restrict)
  answers Answer[]

  @@unique([examId, studentId, attemptNo])
  @@index([examId])
  @@index([studentId])
  @@map("attempts")
}

model Answer {
  id         String @id @default(uuid()) @db.Uuid
  attemptId  String @map("attempt_id") @db.Uuid
  questionId String @map("question_id") @db.Uuid
  optionId   String @map("option_id") @db.Uuid

  attempt  Attempt  @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  question Question @relation(fields: [questionId], references: [id], onDelete: Restrict)
  option   Option   @relation(fields: [optionId], references: [id], onDelete: Restrict)

  @@unique([attemptId, questionId])
  @@index([attemptId])
  @@map("answers")
}
```

## Ghi chú
- Dùng `Restrict` ở `Attempt → Exam/User` và `Answer → Question/Option` để **không mất lịch sử** (xem [[database-erd]]).
- `Option.isCorrect` **không bao giờ** được select khi phục vụ đề thi cho SV — repository có hai hàm riêng: `findQuestionsForTaking()` (loại `isCorrect`) và `findQuestionsWithKey()`.
- Ràng buộc CHECK và chỉ mục unique từng phần (`options_one_correct_per_question`) thêm bằng SQL thô trong migration — Prisma chưa mô tả được.
- **P12 — SQL thô trong migration `p12_exam_v2`** (Prisma không mô tả được): `UPDATE questions SET created_at = TIMESTAMPTZ 'epoch'` (câu hiện có đã có mặt ở mọi lượt nộp cũ); `options_pos_chk` đổi thành `CHECK (position BETWEEN 0 AND 7)`; `CREATE UNIQUE INDEX exams_one_final_per_course ON exams (course_id) WHERE module_id IS NULL`; `CREATE UNIQUE INDEX exams_one_per_module ON exams (module_id) WHERE module_id IS NOT NULL`; `CREATE INDEX questions_exam_active_idx ON questions (exam_id, position) WHERE retired_at IS NULL`; `CREATE UNIQUE INDEX options_question_position_uq ON options (question_id, position)`. Kiểm trước khi chạy (phải 0 dòng): trùng bài cuối khóa/khóa, trùng bài/module, trùng `(question_id, position)`.
- **Số lựa chọn 2–8 không ép được bằng CHECK** (cần đếm bảng con) — ép ở zod/service/UI; DB chỉ chặn `position` ngoài 0..7 và trùng vị trí. `options_one_correct_per_question` (tối đa 1 đáp án đúng/câu) giữ nguyên.
- **Câu đã phơi bày là bất biến**; `Answer → Question/Option` vẫn `Restrict` (câu đã có `answers` không bao giờ bị xóa cứng) — [[adr-023-exam-v2-soft-retire-history]].
- Các repository chỉ chọn câu `retired_at IS NULL` khi phục vụ đề/chấm điểm; truy vấn xem lại theo thời điểm nộp ở [[concept-exam-scoring-attempts]].
- Phần tài liệu/hội thoại AI (`ai_documents`, `ai_messages`, `DocStatus`) sẽ **bị gỡ khỏi schema** ở P11 (target state của KB) ([[adr-022-remove-ai-rag]]).
