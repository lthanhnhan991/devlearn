# Graph Report - Devlearn  (2026-12-05)

## Corpus Check
- 185 files · ~117,004 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .drawio 11, (none) 6, .example 1)

## Summary
- 1299 nodes · 2762 edges · 68 communities (50 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b34c491c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppError
- AdminCoursesView.tsx
- cn
- MyCoursesView.tsx
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- progress.service.ts
- react
- Button.tsx
- cn
- LoginView.tsx
- backend/src/types/dto/catalog.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- backend/src/types/errors.ts
- app.ts
- api-client.ts
- express
- express
- frontend/src/types/constants.ts
- auth/auth.service.ts
- (client)/page.tsx
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- AdminCoursesView.tsx
- @prisma/client
- kb_lint.py
- react
- AdminLessonsView.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- frontend/src/types/index.ts
- AdminCoursesRepository
- exams.routes.ts
- frontend/src/types/dto/learning.ts
- frontend/package.json
- backend/src/types/dto/exam.ts
- seed.ts
- upload.ts
- LearnLessonView.tsx
- react
- dependencies
- scripts
- allowScripts
- AttemptsRepository
- eslint.config.mjs
- vitest.config.ts
- backend/src/types/dto/common.ts
- frontend/src/types/dto/common.ts
- @types/node@^20
- prettier@^3.10.1
- attempts.service.ts
- (panel)/page.tsx
- prisma@^6.19.3
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- sync-types.sh
- TextField.tsx
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19

## God Nodes (most connected - your core abstractions)
1. `react` - 56 edges
2. `AppError` - 51 edges
3. `cn()` - 48 edges
4. `next` - 37 edges
5. `AdminLessonsView()` - 34 edges
6. `useAuth()` - 33 edges
7. `Role` - 30 edges
8. `express` - 25 edges
9. `AdminContentRepository` - 24 edges
10. `buttonStyles()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `fetchLesson()` --calls--> `getAdminLesson()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/[lessonId]/preview/AdminLessonPreviewView.tsx → frontend/src/services/http/admin-content.http.ts
- `RoleGuard()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/components/shared/RoleGuard.tsx → frontend/src/features/auth/auth-context.tsx
- `authenticate()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middlewares/authenticate.ts → backend/src/types/errors.ts
- `requireRole()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middlewares/authenticate.ts → backend/src/types/errors.ts

## Import Cycles
- None detected.

## Communities (68 total, 18 thin omitted)

### Community 0 - "AppError"
Cohesion: 0.05
Nodes (52): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), AdminContentService, adminContentService (+44 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.12
Nodes (16): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+8 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (45): AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson(), handleMoveModule(), handleRemoveFile() (+37 more)

### Community 3 - "MyCoursesView.tsx"
Cohesion: 0.19
Nodes (15): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCourseRowProps, MyCoursesView(), loadData() (+7 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (18): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+10 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.07
Nodes (29): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, AuthContextValue, authenticated(), AuthProvider() (+21 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.06
Nodes (20): ProgressController, ProgressRepository, progressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto (+12 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (35): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+27 more)

### Community 8 - "Button.tsx"
Cohesion: 0.11
Nodes (21): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, ErrorState(), ADMIN_NAV_GROUPS (+13 more)

### Community 9 - "cn"
Cohesion: 0.13
Nodes (12): InfoBanner(), InfoBannerProps, UserMenu(), Alert(), AlertProps, AlertTone, TONE_CLASSES, PaginationProps (+4 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.07
Nodes (24): coursesController, CoursesRepository, coursesRepository, CoursesService, coursesService, COURSE_LEVELS, CourseCardDto, courseCardDtoSchema (+16 more)

### Community 12 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0 (+15 more)

### Community 14 - "devDependencies"
Cohesion: 0.08
Nodes (23): devDependencies, dotenv-cli@^11.1.0, supertest@^7.3.2, tsx@^4.23.15, @types/cookie-parser@^1.4.10, @types/cors@^2.8.19, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10 (+15 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "backend/src/types/errors.ts"
Cohesion: 0.12
Nodes (9): CoursesController, coursesRouter, EnrollmentsController, enrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService (+1 more)

### Community 17 - "app.ts"
Cohesion: 0.19
Nodes (11): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), progressController (+3 more)

### Community 18 - "api-client.ts"
Cohesion: 0.08
Nodes (19): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions, ApiEnvelope, ApiErrorEnvelope (+11 more)

### Community 19 - "express"
Cohesion: 0.16
Nodes (14): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), AttemptsController, attemptsController, meAttemptsRouter (+6 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "frontend/src/types/constants.ts"
Cohesion: 0.07
Nodes (40): AdminTopicsView(), fetchTopics(), handleConfirmDelete(), handleMove(), handleNameChange(), handleSubmit(), handleToggleActive(), COLOR_PRESETS (+32 more)

### Community 22 - "auth/auth.service.ts"
Cohesion: 0.07
Nodes (31): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signAuthToken(), signToken, verifyToken, hashPassword() (+23 more)

### Community 23 - "(client)/page.tsx"
Cohesion: 0.05
Nodes (63): CourseDetailContent(), CourseDetailPage(), PageProps, CoursesPage(), CoursesResults(), PageProps, FeaturedTopicsData(), HomePage() (+55 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.08
Nodes (30): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, instant, MyResultsPage(), AttemptReview(), AttemptReviewProps (+22 more)

### Community 27 - "AdminCoursesView.tsx"
Cohesion: 0.09
Nodes (7): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), LEVEL_OPTIONS, AdminCoursesPage(), instant

### Community 28 - "@prisma/client"
Cohesion: 0.27
Nodes (7): prisma, CreateUserData, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams, @prisma/client

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "react"
Cohesion: 0.21
Nodes (14): AuthLayout(), ClientLayout(), AuthSplitLayout(), ClientShell(), ClientShellProps, NavbarShellFallback(), NAV_LINKS, Navbar() (+6 more)

### Community 31 - "AdminLessonsView.tsx"
Cohesion: 0.16
Nodes (15): AdminCourseDetailPlaceholderPage(), instant, EnrollPanel(), handleEnroll(), EnrollPanelProps, ButtonProps, ButtonSize, ButtonStyleOptions (+7 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.20
Nodes (5): ExamsRepository, examsRepository, ExamsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 38 - "exams.routes.ts"
Cohesion: 0.28
Nodes (4): ExamsController, examsController, examsRouter, examsService

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.25
Nodes (7): ContentType, LearnLessonDto, LearnModuleDto, MyCoursesQuery, myCoursesQuerySchema, topicDtoSchema, topicRefDtoSchema

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "backend/src/types/dto/exam.ts"
Cohesion: 0.25
Nodes (7): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema, submitAttemptReqSchema

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "upload.ts"
Cohesion: 0.14
Nodes (12): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, authController, authRouter, loginLimiter, registerLimiter (+4 more)

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.17
Nodes (16): instant, LearnLessonPage(), PageProps, LearnHeader(), LearnHeaderProps, LearnLessonView(), handleComplete(), loadData() (+8 more)

### Community 45 - "react"
Cohesion: 0.24
Nodes (10): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, extractYouTubeId(), LessonViewer() (+2 more)

### Community 46 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, zod@^4.6.7, zod, react-dom

### Community 47 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, typecheck

### Community 48 - "allowScripts"
Cohesion: 0.40
Nodes (5): allowScripts, esbuild@0.28.2, prisma@6.19.3, @prisma/client@6.19.3, @prisma/engines@6.19.3

### Community 50 - "eslint.config.mjs"
Cohesion: 0.40
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "backend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 53 - "frontend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 56 - "attempts.service.ts"
Cohesion: 0.20
Nodes (9): attemptsRepository, AttemptsService, attemptsService, AttemptReviewDto, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore() (+1 more)

### Community 69 - "TextField.tsx"
Cohesion: 0.38
Nodes (5): ErrorStateProps, FieldTone, INPUT_TONE_CLASSES, LABEL_CLASSES, TextFieldProps

## Knowledge Gaps
- **6 isolated node(s):** `ADR-0018`, `ADR-0008`, `ADR-0018`, `ADR-0018`, `ADR-0018` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 477 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `cn`, `MyCoursesView.tsx`, `TextField.tsx`, `auth-context.tsx`, `react`, `frontend/package.json`, `Button.tsx`, `LoginView.tsx`, `cn`, `LearnLessonView.tsx`, `react`, `dependencies`, `api-client.ts`, `frontend/src/types/constants.ts`, `(client)/page.tsx`, `frontend/src/types/dto/exam.ts`, `AdminCoursesView.tsx`, `AdminLessonsView.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0008`, `ADR-0018` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.05418227215980025 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `exams.service.ts`, `backend/src/types/dto/admin-topic.ts`, `progress.service.ts`, `upload.ts`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `express`, `auth/auth.service.ts`, `attempts.service.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `AppError`, `backend/src/types/dto/admin-topic.ts`, `exams.routes.ts`, `progress.service.ts`, `upload.ts`, `dependencies`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `express`, `auth/auth.service.ts`, `backend/package.json`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07910014513788098 - nodes in this community are weakly interconnected._