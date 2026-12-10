---
id: system-overview
title: Kiến trúc tổng thể — luồng đi của 3 dịch vụ
type: architecture
status: stable
tags: [architecture, services, flow]
related: [architecture-repo-structure, architecture-backend-layers, architecture-frontend, architecture-deployment-env, database-erd, api-contracts, adr-022-remove-ai-rag]
source: "Đồ án §2.2.1, §2.2.3, Hình 2-9, Hình 3-3..3-5"
updated: 2026-12-09
---
# Kiến trúc tổng thể

```mermaid
flowchart LR
  subgraph Browser
    FE["Next.js (frontend/)\nCLIENT + ADMIN"]
  end
  subgraph Local["Chạy trên máy local"]
    API["Express API (backend/)\nJWT · RBAC · nghiệp vụ"]
    PG[("PostgreSQL\nPrisma")]
  end
  CLD[("Cloudinary\nvideo · PDF")]

  FE -- "REST /api/v1 (cookie JWT)" --> API
  API --> PG
  API -- "upload / destroy" --> CLD
```

> Từ P11 ([[adr-022-remove-ai-rag]]) hệ thống chỉ còn **hai tiến trình** (backend, frontend); dịch vụ RAG, ChromaDB và Gemini đã bị gỡ.

## Nguyên tắc cốt lõi
1. **Backend là cổng duy nhất** xác thực JWT, kiểm quyền, và đọc/ghi PostgreSQL & Cloudinary. FE **không** gọi Cloudinary-admin trực tiếp.
2. **Contract-first**: schema zod ở `backend/src/types/` là nguồn sự thật cho FE/BE; FE dùng bản copy qua `sync-types.sh` ([[adr-016-manual-type-sync]]).
3. **Solo Dev, 3 bước**: UI & Wire API → Backend → Tech Lead tự test; không mock ([[adr-017-solo-dev-workflow]]).

## Quyền sở hữu dữ liệu
| Dữ liệu | Chủ sở hữu | Nơi lưu |
|---|---|---|
| Người dùng, khóa học, bài kiểm tra, kết quả, tiến độ | Backend | PostgreSQL |
| Video/PDF | Backend (qua Cloudinary) | Cloudinary |

## Luồng nghiệp vụ chính
| Luồng | Đặc tả | Sơ đồ gốc |
|---|---|---|
| Làm bài kiểm tra | [[concept-exam-scoring-attempts]] | Hình 3-5, 3-8 |

## Tổng hợp công nghệ
| Lớp | Công nghệ |
|---|---|
| Frontend | Next.js (App Router) · TypeScript · Tailwind CSS |
| Backend | Node.js · Express · TypeScript · Zod · Prisma |
| CSDL | PostgreSQL (Prisma) |
| File | Cloudinary |
| Auth | JWT (cookie httpOnly) · bcrypt |
| Hạ tầng dev | npm; chạy trực tiếp 2 tiến trình (backend, frontend) + PostgreSQL cài trên máy ([[architecture-deployment-env]]); Docker tùy chọn ở Phase 10 |
| Kiểm thử | Tech Lead tự test tay + lint/typecheck ([[testing-strategy]]) |

Vì sao chọn từng thứ: xem thư mục `03_DECISIONS` ([[adr-001-nextjs-app-router]] … [[adr-017-solo-dev-workflow]]).
