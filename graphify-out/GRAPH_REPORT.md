# Graph Report - Devlearn  (2026-12-07)

## Corpus Check
- 282 files · ~149,067 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: .drawio 11, (none) 6, .bin 4)

## Summary
- 1944 nodes · 4493 edges · 110 communities (80 shown, 30 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `98b7834e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-content.service.ts
- AdminCoursesView.tsx
- cn
- deps.py
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- ref_zod
- react
- Button.tsx
- course-students.routes.ts
- LoginView.tsx
- backend/src/types/dto/catalog.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- AppError
- app.ts
- ExamView.tsx
- express
- public.controller.ts
- frontend/src/types/dto/admin-topic.ts
- AdminExamsRepository
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- cn
- AdminExamsView.tsx
- kb_lint.py
- MyResultsView.tsx
- Button.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- course-students.service.ts
- ChatPanel.tsx
- ProgressRepository
- frontend/src/types/dto/learning.ts
- frontend/package.json
- AiDocumentsRepository
- seed.ts
- prisma.ts
- LearnLessonView.tsx
- react
- dependencies
- scripts
- allowScripts
- AdminTopicsView
- eslint.config.mjs
- vitest.config.ts
- ai-documents.service.ts
- AiDocumentsManager.tsx
- @types/node@^20
- prettier@^3.10.1
- attempts.service.ts
- (panel)/page.tsx
- prisma@^6.19.3
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- auth/auth.service.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
- backend/src/types/errors.ts
- MyCoursesView.tsx
- api-client.ts
- AdminExamsController
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19
- AdminStudentAttemptView.tsx
- (client)/courses/page.tsx
- CourseSkeletons.tsx
- rag-client.ts
- auth-context.tsx
- AdminCoursesController
- catalog.http.ts
- backend/src/types/dto/admin-content.ts
- express
- ai-chat.service.ts
- auth/auth.service.ts
- frontend/src/types/index.ts
- AdminCoursesRepository
- AdminCoursesView
- admin-exam.http.ts
- upload.ts
- frontend/src/types/constants.ts
- backend/src/types/constants.ts
- AdminExamStatsView.tsx
- courses.routes.ts
- CourseStudentsTab.tsx
- TopicsRepository
- nav.ts
- ExamStatsRepository
- TopicsController
- CourseOverviewTab.tsx
- ErrorState.tsx
- AiDocumentsController
- EnrollmentsRepository
- ExamStatsController

## God Nodes (most connected - your core abstractions)
1. `AppError` - 94 edges
2. `react` - 79 edges
3. `cn()` - 70 edges
4. `Role` - 58 edges
5. `next` - 45 edges
6. `express` - 39 edges
7. `AdminLessonsView()` - 34 edges
8. `buttonStyles()` - 34 edges
9. `useAuth()` - 33 edges
10. `ERROR_CODES` - 27 edges

## Surprising Connections (you probably didn't know these)
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `LearnExamDto` --references--> `ExamStatus`  [EXTRACTED]
  frontend/src/types/dto/learning.ts → frontend/src/types/constants.ts
- `fetchLesson()` --calls--> `getAdminLesson()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/[lessonId]/preview/AdminLessonPreviewView.tsx → frontend/src/services/http/admin-content.http.ts
- `RoleGuard()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/components/shared/RoleGuard.tsx → frontend/src/features/auth/auth-context.tsx

## Import Cycles
- None detected.

## Communities (110 total, 30 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.11
Nodes (17): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), IngestDispatcher, VectorCleaner (+9 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.14
Nodes (14): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq (+6 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (45): AdminCourseContentTabPage(), load(), AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson() (+37 more)

### Community 3 - "deps.py"
Cohesion: 0.05
Nodes (39): get_container(), ServiceContainer, verify_key(), delete_course_vectors(), delete_document_vectors(), health(), ingest_document(), query_course() (+31 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.12
Nodes (18): topicsController, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto (+10 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.09
Nodes (20): AuthContextValue, AuthState, AuthService, authHttp, AuthResponseData, getMe, authService, ROLES (+12 more)

### Community 6 - "ref_zod"
Cohesion: 0.19
Nodes (14): progressRepository, ProgressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto, LearningSummaryDto, LearnLessonDto (+6 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (34): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+26 more)

### Community 8 - "Button.tsx"
Cohesion: 0.14
Nodes (22): AdminPanelLayout(), instant, AiAssistantPage(), instant, instant, LearnLayout(), AiAssistantContent(), AiAssistantView() (+14 more)

### Community 9 - "course-students.routes.ts"
Cohesion: 0.20
Nodes (5): CourseStudentsController, courseStudentsController, courseStudentsService, courseStudentsExportQuerySchema, courseStudentsQuerySchema

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.06
Nodes (29): CoursesController, coursesController, CoursesRepository, coursesRepository, CoursesService, coursesService, PublicRepository, publicRepository (+21 more)

### Community 12 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0 (+15 more)

### Community 14 - "devDependencies"
Cohesion: 0.08
Nodes (23): devDependencies, dotenv-cli@^11.1.0, supertest@^7.3.2, tsx@^4.23.15, @types/cookie-parser@^1.4.10, @types/cors@^2.8.19, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10 (+15 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "AppError"
Cohesion: 0.18
Nodes (10): createUserRateLimiter(), UserRateLimitOptions, CourseStudentsService, EnrollmentsController, EnrollmentsService, enrollmentsService, EnrollResultDto, AppError (+2 more)

### Community 17 - "app.ts"
Cohesion: 0.10
Nodes (21): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), requireInternalKey() (+13 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "express"
Cohesion: 0.20
Nodes (14): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), uploadMiddleware, askRateLimit, aiDocumentsController (+6 more)

### Community 20 - "public.controller.ts"
Cohesion: 0.38
Nodes (3): PublicController, publicController, publicRouter

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.13
Nodes (16): ModuleAccordionProps, COURSE_LEVELS, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema, CourseLessonDetailDto (+8 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.15
Nodes (12): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto (+4 more)

### Community 27 - "cn"
Cohesion: 0.10
Nodes (11): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), AdminCourseDetailLayout(), instant (+3 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.13
Nodes (20): AdminExamsView(), handleChangeStatus(), handleCreateExam(), handleDeleteExam(), handleDeleteQuestion(), handleSaveQuestion(), handleSaveSettings(), OPTION_LETTERS (+12 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "MyResultsView.tsx"
Cohesion: 0.43
Nodes (6): instant, MyResultsPage(), formatSubmittedAt(), MyResultsView(), load(), getMyExamResults()

### Community 31 - "Button.tsx"
Cohesion: 0.10
Nodes (9): COLOR_PRESETS, ICON_MAP, ButtonProps, ButtonSize, ButtonStyleOptions, ButtonVariant, SIZE_CLASSES, Spinner() (+1 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.12
Nodes (12): ExamsRepository, examsRepository, ExamsService, examsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto (+4 more)

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "course-students.service.ts"
Cohesion: 0.10
Nodes (14): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES, CourseStudentsRepository, courseStudentsRepository, RawCourseStudentRow, slugifyFilename() (+6 more)

### Community 37 - "ChatPanel.tsx"
Cohesion: 0.09
Nodes (32): AskError, ChatPanel(), handleKeyDown(), handleSend(), ChatPanelProps, WARNING_CODES, formatTime(), MessageBubble() (+24 more)

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.22
Nodes (9): ContentType, LearnExamDto, LearnLessonDto, LearnModuleDto, MyCoursesQuery, myCoursesQuerySchema, topicDtoSchema, TopicRefDto (+1 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "AiDocumentsRepository"
Cohesion: 0.08
Nodes (12): startStuckDocumentSweeper(), STUCK_AFTER_MS, SWEEP_INTERVAL_MS, sweepStuckDocuments(), AiDocumentsRepository, aiDocumentsRepository, InternalController, RagStatusCallbackReq (+4 more)

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, SEED_IDS, ADR-0018, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.17
Nodes (11): prisma, ACTIVE_STATUSES, IDLE_STATUSES, CreateUserData, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams (+3 more)

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.10
Nodes (27): AuthLayout(), ClientLayout(), AdminShell(), AdminShellProps, AttemptReview(), formatDateTime(), OPTION_LETTERS, AuthSplitLayout() (+19 more)

### Community 45 - "react"
Cohesion: 0.10
Nodes (26): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, instant, LearnLessonPage() (+18 more)

### Community 46 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, next@16.4.6, react@19.3.0, react-dom@19.3.0, zod@^4.6.7, zod, react-dom

### Community 47 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, typecheck

### Community 48 - "allowScripts"
Cohesion: 0.40
Nodes (5): allowScripts, esbuild@0.28.2, prisma@6.19.3, @prisma/client@6.19.3, @prisma/engines@6.19.3

### Community 49 - "AdminTopicsView"
Cohesion: 0.21
Nodes (11): AdminTopicsView(), fetchTopics(), handleConfirmDelete(), handleMove(), handleNameChange(), handleSubmit(), handleToggleActiveClick(), performToggleActive() (+3 more)

### Community 50 - "eslint.config.mjs"
Cohesion: 0.40
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "ai-documents.service.ts"
Cohesion: 0.13
Nodes (19): isUuid(), AiDocumentsService, aiDocumentsService, AiDocumentState, DocWithCourse, toDto(), DOC_STATUSES, DocStatus (+11 more)

### Community 53 - "AiDocumentsManager.tsx"
Cohesion: 0.06
Nodes (51): AdminAiDocumentsPage(), instant, AdminCourseAiDocsTabPage(), instant, AiDocumentsManager(), handleDelete(), handleReingest(), handleUpload() (+43 more)

### Community 56 - "attempts.service.ts"
Cohesion: 0.14
Nodes (7): AttemptsRepository, attemptsRepository, AttemptsService, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore()

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.08
Nodes (24): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authController (+16 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.21
Nodes (13): examStatsController, ExamStatsService, examStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema (+5 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.14
Nodes (20): adminExamsController, AdminExamsService, adminExamsService, mapExamToDto(), Role, AdminExamDto, AdminExamRowDto, AdminOptionDto (+12 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.27
Nodes (12): FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), CourseCard(), StatStrip(), StatStripProps, TopicTile() (+4 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.25
Nodes (11): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+3 more)

### Community 69 - "backend/src/types/errors.ts"
Cohesion: 0.30
Nodes (6): AdminCoursesService, AdminCourseDto, AdminCourseListQuery, AdminCourseRowDto, CreateCourseReq, UpdateCourseReq

### Community 70 - "MyCoursesView.tsx"
Cohesion: 0.19
Nodes (15): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCourseRowProps, MyCoursesView(), loadData() (+7 more)

### Community 71 - "api-client.ts"
Cohesion: 0.22
Nodes (13): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+5 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.13
Nodes (19): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, AttemptReviewProps, ExamStatsMeta (+11 more)

### Community 77 - "(client)/courses/page.tsx"
Cohesion: 0.25
Nodes (6): CoursesPage(), CoursesResults(), PageProps, CourseFilterSidebar(), Pagination(), PaginationProps

### Community 78 - "CourseSkeletons.tsx"
Cohesion: 0.38
Nodes (8): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton(), SkeletonProps

### Community 79 - "rag-client.ts"
Cohesion: 0.19
Nodes (12): deleteWithRetry(), getBaseUrl(), internalHeaders(), ragClient, ragErrorCode(), RagHttpResult, RagIngestPayload, RagQueryPayload (+4 more)

### Community 80 - "auth-context.tsx"
Cohesion: 0.12
Nodes (20): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, inter, metadata, RootLayout(), EnrollPanel() (+12 more)

### Community 82 - "catalog.http.ts"
Cohesion: 0.28
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 83 - "backend/src/types/dto/admin-content.ts"
Cohesion: 0.23
Nodes (11): adminContentController, adminContentService, CONTENT_TYPES, createLessonReqSchema, createModuleReqSchema, ReorderLessonsReq, reorderLessonsReqSchema, ReorderModulesReq (+3 more)

### Community 84 - "express"
Cohesion: 0.14
Nodes (8): AttemptsController, attemptsController, meAttemptsRouter, attemptsService, ExamsController, examsController, examsRouter, submitAttemptReqSchema

### Community 85 - "ai-chat.service.ts"
Cohesion: 0.09
Nodes (17): AiChatController, aiChatController, AiChatRepository, aiChatRepository, AiChatService, aiChatService, parseSources(), toMessageDto() (+9 more)

### Community 86 - "auth/auth.service.ts"
Cohesion: 0.15
Nodes (11): signAuthToken(), hashPassword(), verifyPassword(), AuthRepository, authRepository, AuthResult, AuthService, toUserDto() (+3 more)

### Community 87 - "frontend/src/types/index.ts"
Cohesion: 0.17
Nodes (7): CourseFilterSidebarProps, ICON_MAP, TopicTileProps, TopicDto, LABELS, SEED_IDS, ADR-0018

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "admin-exam.http.ts"
Cohesion: 0.16
Nodes (15): ExamStatus, AdminExamDto, AdminExamRowDto, AdminOptionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema, CreateAdminExamReq (+7 more)

### Community 91 - "upload.ts"
Cohesion: 0.40
Nodes (3): ALLOWED_MIME_TYPES, storage, uploadDir

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.17
Nodes (17): CourseStudentsMeta, CourseStudentsResponse, ACTIVE_WINDOW_DAYS, COURSE_STATUSES, CourseLevel, CourseStatus, EXAM_STATUSES, INACTIVE_DAYS (+9 more)

### Community 93 - "backend/src/types/constants.ts"
Cohesion: 0.14
Nodes (19): adminCoursesController, adminCoursesService, ACTIVE_WINDOW_DAYS, COURSE_LEVELS, COURSE_STATUSES, CourseLevel, CourseStatus, EXAM_STATUSES (+11 more)

### Community 95 - "AdminExamStatsView.tsx"
Cohesion: 0.18
Nodes (13): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+5 more)

### Community 97 - "courses.routes.ts"
Cohesion: 0.16
Nodes (6): ProgressController, progressController, lessonsRouter, meRouter, progressService, myCoursesQuerySchema

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.31
Nodes (9): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+1 more)

### Community 101 - "nav.ts"
Cohesion: 0.20
Nodes (8): RoleGuard(), RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, Role, Express, Request

### Community 104 - "CourseOverviewTab.tsx"
Cohesion: 0.43
Nodes (6): CourseOverviewTab(), load(), formatDate(), AdminCourseDetailPage(), instant, getAdminCourseOverview()

### Community 105 - "ErrorState.tsx"
Cohesion: 0.38
Nodes (5): ErrorStateProps, FieldTone, INPUT_TONE_CLASSES, LABEL_CLASSES, TextFieldProps

## Knowledge Gaps
- **8 isolated node(s):** `ADR-0018`, `ADR-0018`, `ADR-0013`, `ADR-0018`, `ADR-0018` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 652 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `backend/src/types/dto/admin-topic.ts`, `ref_zod`, `backend/src/types/dto/catalog.ts`, `app.ts`, `express`, `exams.service.ts`, `course-students.service.ts`, `AiDocumentsRepository`, `ai-documents.service.ts`, `attempts.service.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/errors.ts`, `rag-client.ts`, `ai-chat.service.ts`, `auth/auth.service.ts`, `upload.ts`, `AiDocumentsController`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0018`, `ADR-0013` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `admin-content.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `react` connect `LearnLessonView.tsx` to `cn`, `react`, `Button.tsx`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/dto/catalog.ts`, `cn`, `AdminExamsView.tsx`, `MyResultsView.tsx`, `Button.tsx`, `ChatPanel.tsx`, `frontend/package.json`, `react`, `dependencies`, `AdminTopicsView`, `AiDocumentsManager.tsx`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `MyCoursesView.tsx`, `AdminStudentAttemptView.tsx`, `(client)/courses/page.tsx`, `auth-context.tsx`, `frontend/src/types/index.ts`, `AdminCoursesView`, `AdminExamStatsView.tsx`, `CourseStudentsTab.tsx`, `nav.ts`, `CourseOverviewTab.tsx`, `ErrorState.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `courses.routes.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/dto/admin-topic.ts`, `course-students.routes.ts`, `AiDocumentsRepository`, `backend/src/types/dto/catalog.ts`, `dependencies`, `AppError`, `app.ts`, `backend/src/types/dto/admin-content.ts`, `ai-documents.service.ts`, `ai-chat.service.ts`, `express`, `public.controller.ts`, `backend/package.json`, `backend/src/types/constants.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07547169811320754 - nodes in this community are weakly interconnected._