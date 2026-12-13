---
id: FILE_MAPPING
title: FILE_MAPPING — Tính năng → UI → API → Backend (CLIENT + hạ tầng)
type: log
status: living
tags: [mapping, traceability, client]
related: [workflow-solo-dev, FILE_MAPPING_ADMIN, PROGRESS, agent-rules, ui-screens-client, api-contracts, plan-00-overview, adr-016-manual-type-sync]
source: "Tổng hợp từ ui-screens-client + api-*"
updated: 2026-12-13
---
# FILE_MAPPING (CLIENT + hạ tầng)

Phần ADMIN: [[FILE_MAPPING_ADMIN]]. **Agent cập nhật cột Trạng thái khi xong từng giai đoạn** ([[agent-rules]]).

**Trạng thái** ([[workflow-solo-dev]]): `⬜ TODO` → `🎨 UI+Wire` → `🛠 BE done` → `✅ Đã test`. (`🚧` = làm dở)

## Quy ước đường dẫn (cấu trúc 3 dự án — [[architecture-repo-structure]])
| Tiền tố | Nghĩa | Đường dẫn thật |
|---|---|---|
| `W:` | Frontend (Next.js) | `frontend/src/` |
| `A:` | Backend (Express + Prisma) | `backend/src/` |
| `C:` | Kiểu dùng chung (DTO, Zod, `computeScore`, `seed-ids`…) | **nguồn:** `backend/src/types/` · **bản copy:** `frontend/src/types/` |
| `R:` | RAG service (Python) | `rag-service/app/` |

**Luật `C:`** ([[adr-016-manual-type-sync]]): chỉ sửa ở `backend/src/types/`, rồi `./sync-types.sh`, commit cả hai thư mục cùng lúc. Không sửa `frontend/src/types/`.

Mỗi tính năng `x` có: gọi API ở `W:services/http/x.http.ts` (`W:services/index.ts` chỉ re-export từ `http/`); hook `W:features/x/`; DTO nguồn `backend/src/types/dto/x.ts` (+ bản copy `frontend/src/types/dto/x.ts`). **Không có mock, không fixtures.**

## Mẫu hàng (sao chép khi thêm tính năng)
| ID | Tính năng (UC) | Màn | File page (UI) | Component chính | Service FE | API | Module BE | Prisma | Phase | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|
| CL-00 | *tên tính năng (UCxx)* | *Cxx* | `W:app/…/page.tsx` | `…` | `W:services/http/x.http.ts` | `METHOD /path` | `A:modules/x/` | `Model` | Pxx | ⬜ TODO |

## CLIENT (sinh viên)
| ID | Tính năng (UC) | Màn | File page (UI) | Component chính | Service FE | API | Module BE | Prisma | Phase | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|
| CL-01 | Đăng nhập SV (UC02) | C01 | `W:app/(auth)/login/page.tsx` | `LoginForm`, `AuthSplitLayout` | `auth.service.ts` | `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` | `A:modules/auth/` | User | P01 | ✅ Tested |
| CL-02 | Đăng ký SV (UC01) | C01 (tab) | `W:app/(auth)/login/page.tsx?tab=register` | `RegisterForm` | `auth.service.ts` | `POST /auth/register` | `A:modules/auth/` | User | P01 | ✅ Tested |
| CL-03 | Trang chủ (UC03) | C02 | `W:app/(client)/page.tsx` | `Navbar`, `Hero`, `StatStrip`, `TopicTile`, `CourseCard` | `catalog.service.ts` | `GET /public/stats`, `GET /courses?sort=popular` | `A:modules/public/`, `courses/` | Course, Enrollment, User | P02 | ✅ Tested |
| CL-04 | Danh mục + lọc/tìm (UC03) | C03 | `W:app/(client)/courses/page.tsx` | `CourseFilterSidebar`, `CourseCard`, `Pagination` | `catalog.service.ts` | `GET /courses` | `A:modules/courses/` | Course | P02 | ✅ Tested |
| CL-05 | Chi tiết khóa (UC03) | C04a/b | `W:app/(client)/courses/[courseId]/page.tsx` | `CourseInfoCard`, `EnrollPanel`, `ModuleAccordion`, `Tabs` | `catalog.service.ts` | `GET /courses/:id` | `A:modules/courses/` | Course, Module, Lesson, Exam | P02 | ✅ Tested |
| CL-06 | Đăng ký học (UC04) | C04a | (cùng CL-05) | `EnrollPanel` | `catalog.service.ts` | `POST /courses/:id/enroll` | `A:modules/enrollments/` | Enrollment | P02 | ✅ Tested |
| CL-07 | Màn học: cấu trúc + bài (UC04) | C05 | `W:app/(learn)/learn/[courseId]/lessons/[lessonId]/page.tsx` | `LearnHeader`, `LessonSidebar`, `LessonViewer` | `learning.service.ts` | `GET /courses/:id/learn`, `GET /lessons/:id` | `A:modules/progress/` | Lesson, LessonProgress | P03 | ✅ Đã test |
| CL-08 | Hoàn thành bài, tiến độ (UC04) | C05 | (cùng CL-07) | `CompleteButton`, `ProgressBar` | `learning.service.ts` | `POST /lessons/:id/complete` | `A:modules/progress/` | LessonProgress, Enrollment | P03 | ✅ Đã test |
| CL-09 | Khóa học của tôi (UC04) | C08 | `W:app/(client)/my-courses/page.tsx` | `MyCourseRow`, `LearningSummaryCard`, `Tabs` | `learning.service.ts` | `GET /me/courses`, `GET /me/learning-summary` | `A:modules/progress/` | Enrollment, Attempt | P03 | ✅ Đã test |
| CL-10 | Làm bài kiểm tra (UC05, UC16) | C06 | `W:app/(learn)/exams/[examId]/page.tsx` | `ExamHeader`, `ExamTimer`, `QuestionNavigator`, `OptionRadio` | `exam.http.ts` | `GET /exams/:id`, `GET /exams/:id/questions`, `POST /exams/:id/attempts` | `A:modules/exams/`, `attempts/` | Exam, Question, Option, Attempt, Answer | P05, P12 | ✅ Đã test (P12 ✅ v2) |
| CL-11 | Kết quả + xem lại (UC06) | C09 | `W:app/(client)/my-results/page.tsx`, `…/[attemptId]/page.tsx` | `ResultsTable`, `AttemptReview` | `exam.http.ts` | `GET /me/exam-results`, `GET /me/attempts/:id` | `A:modules/attempts/` | Attempt, Answer | P05, P12 | ✅ Đã test (P12 ✅ v2) |
| CL-12 | Trợ lý AI (UC07) | C07 | `W:app/(client)/ai/page.tsx` | `ChatPanel`, `MessageBubble`, `SourceLine` | `ai-chat.http.ts` | `GET /ai/courses`, `GET …/messages`, `POST …/ask` | `A:modules/ai-chat/` | AiMessage, AiDocument | P08 | ⛔ Đã gỡ (P11 ✅ Hoàn thành & Đã test) |
| CL-13 | Chủ đề động: tile + bộ lọc theo `topics` (UC03; [[adr-018-dynamic-topics]]) | C02, C03 | `W:app/(client)/page.tsx`, `W:app/(client)/courses/page.tsx` (điều chỉnh) | `TopicTile`, `CourseFilterSidebar`, `CourseCard` (màu `topic.color`) | `catalog.service.ts` | `GET /topics`, `GET /courses?topic=<slug>` | `A:modules/topics/`, `courses/` | Topic, Course | P02b (P02-T) | ✅ Tested |

## Hạ tầng & dịch vụ chung
| ID | Hạng mục | File chính | Phase | Trạng thái |
|---|---|---|---|---|
| IN-01 | Khung repo 3 dự án, npm scripts, lint/tsc, `.env*`, `.gitignore` | `.gitignore`, `backend/package.json`, `frontend/package.json`, `*/.env.example` | P00 | ✅ Đã test |
| IN-02 | Kiểu dùng chung (schema, labels, seed-ids, computeScore) + script đồng bộ | `C:*` (`backend/src/types/*` → `frontend/src/types/*`), `sync-types.sh` | P00 | ✅ Đã test |
| IN-03 | Prisma schema + migration + seed | `backend/prisma/*` | P00 | ✅ Đã test |
| IN-04 | Design tokens + `ui/` nguyên tử + shells | `W:components/ui`, `tailwind.config.ts` | P00 | ✅ Đã test |
| IN-05 | `apiClient`, `AuthContext`, guards; `services/index.ts` (barrel, **chỉ trỏ vào `http/`**) | `W:lib/*`, `W:services/index.ts` | P00–P01 | ✅ Đã test |
| IN-06 | Express skeleton: env, error handler, validate, authenticate | `A:middlewares/*`, `A:config/env.ts` | P00 | ✅ Đã test |
| IN-07 | RAG service: ingest / query / delete / health | `R:*` | P07 | ⛔ Đã gỡ (P11 ✅ Hoàn thành & Đã test) |
| IN-08 | `rag-client`, callback `/internal`, job quét treo | `A:lib/rag-client.ts`, `A:modules/internal/`, `A:jobs/*` | P08 | ⛔ Đã gỡ (P11 ✅ Hoàn thành & Đã test) |
| IN-09 | Cloudinary upload/destroy + multer | `A:lib/cloudinary.ts`, `A:middlewares/upload.ts` | P04 | ✅ Đã test |

> **2026-12-05**: cột Trạng thái được đồng bộ theo xác nhận của Tech Lead — P00–P05 đã hoàn thành và kiểm thử (CL-10, CL-11 → ✅ Đã test; IN-01…IN-04, IN-06 thuộc P00 → ✅ Đã test). Các dòng còn lại giữ nguyên.

> **2026-12-06**: IN-07 (RAG service, P07) → ✅ Đã test theo xác nhận của Tech Lead; callback tới `:4000` (IN-08) nối ở P08.

> **2026-12-07**: CL-12 (Trợ lý AI, C07) và IN-08 (`rag-client`, callback `/internal`, job quét treo) → ✅ Đã test theo xác nhận của Tech Lead (P08). Ghi chú: C07 chỉ dành cho `STUDENT`; biến callback của rag-service là `BACKEND_CALLBACK_BASE_URL`; migration P08 là `p08_ai_document_updated_at` (`AiMessage` đã có từ `init`).

> **2026-12-09**: CL-12 (Trợ lý AI), IN-07 (RAG service), IN-08 (`rag-client`/`/internal`/job quét treo) đổi sang **⛔ Gỡ ở P11** theo [[adr-022-remove-ai-rag]] ([[plan-phase-11-remove-ai]]); các dòng này **giữ lại làm lịch sử** (đã từng ✅ Đã test ở P07/P08). CL-06/CL-09 và `modules/exams|attempts` sẽ đổi theo [[plan-phase-12-exam-v2]] (2–8 lựa chọn, `EXAM_CONTENT_CHANGED`, xem lại theo thời điểm nộp).

> **2026-12-13**: **P11 ✅ Hoàn thành & Đã test** — CL-12 (Trợ lý AI), IN-07 (RAG service), IN-08 (`rag-client`/`/internal`/job quét treo) đã được gỡ khỏi mã nguồn (các dòng giữ làm lịch sử). **P12 ✅ Hoàn thành & Đã test** — CL-10 (C06) và CL-11 (C09) đã cập nhật theo Bài kiểm tra v2 (2–8 lựa chọn, `expectedQuestionIds` / `EXAM_CONTENT_CHANGED`, xem lại theo thời điểm nộp). Tech Lead nghiệm thu.
