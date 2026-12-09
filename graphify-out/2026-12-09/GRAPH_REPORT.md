# Graph Report - Devlearn  (2026-12-09)

## Corpus Check
- 321 files · ~162,035 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: .drawio 11, (none) 6, .bin 4)

## Summary
- 2196 nodes · 5179 edges · 120 communities (89 shown, 31 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 119 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `93868593`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-content.service.ts
- AdminCoursesView.tsx
- cn
- deps.py
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- backend/src/types/constants.ts
- react
- guards.tsx
- backend/src/types/dto/admin-user.ts
- LoginView.tsx
- backend/src/types/dto/catalog.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- courses.routes.ts
- env.ts
- ExamView.tsx
- express
- express
- frontend/src/types/dto/admin-topic.ts
- AdminExamsRepository
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- cn
- AdminExamsView.tsx
- kb_lint.py
- react
- Button.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- course-students.service.ts
- ChatPanel.tsx
- ProgressRepository
- query.py
- frontend/package.json
- AiDocumentsRepository
- seed.ts
- prisma.ts
- buttonStyles
- LearnLessonView.tsx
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
- frontend/src/types/dto/admin-user.ts
- prisma@^6.19.3
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- auth/auth.service.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- next
- frontend/src/types/index.ts
- admin-courses.service.ts
- MyCoursesView.tsx
- api-client.ts
- AdminExamsController
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19
- AiAssistantView.tsx
- ingest_service.py
- embeddings.py
- Button
- AttemptReviewPageClient.tsx
- users.service.ts
- AdminStaffView.tsx
- admin-content.service.ts
- exams.routes.ts
- ai-chat.service.ts
- auth/auth.service.ts
- app.ts
- AdminCoursesRepository
- AdminCoursesView
- dashboard.service.ts
- upload.ts
- frontend/src/types/constants.ts
- backend/src/types/express.d.ts
- AdminExamStatsView.tsx
- ProgressController
- CourseStudentsTab.tsx
- StaffFormDialog.tsx
- public.service.ts
- ExamStatsRepository
- backend/src/types/dto/exam.ts
- admin-course-detail.http.ts
- admin-stats.http.ts
- backend/src/types/dto/auth.ts
- downloader.py
- exam-stats.routes.ts
- DashboardRepository
- AttemptsRepository
- CoursesRepository
- dashboard.controller.ts
- query_service.py
- useAuth
- AuthRepository
- UsersRepository
- AttemptsController
- frontend/src/types/errors.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 102 edges
2. `react` - 90 edges
3. `cn()` - 72 edges
4. `Role` - 66 edges
5. `next` - 46 edges
6. `express` - 45 edges
7. `useAuth()` - 35 edges
8. `AdminLessonsView()` - 34 edges
9. `buttonStyles()` - 34 edges
10. `Button()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `DashboardActor` --references--> `Role`  [EXTRACTED]
  backend/src/modules/dashboard/dashboard.service.ts → backend/src/types/constants.ts
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `GeminiEmbeddings` --uses--> `Settings`  [INFERRED]
  rag-service/app/core/embeddings.py → rag-service/app/config.py
- `query_course()` --uses--> `EmbeddingError`  [INFERRED]
  rag-service/app/api/query.py → rag-service/app/core/embeddings.py

## Import Cycles
- None detected.

## Communities (120 total, 31 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.16
Nodes (7): destroyFromCloudinary(), resolveCloudinaryResourceType(), IngestDispatcher, VectorCleaner, AdminContentService, AdminLessonDto, AppError

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.12
Nodes (14): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, COURSE_LEVELS, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, CreateCourseReq (+6 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (46): AdminCourseContentTabPage(), load(), AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson() (+38 more)

### Community 3 - "deps.py"
Cohesion: 0.15
Nodes (9): ServiceContainer, verify_key(), get_settings(), Settings, GeminiLlm, LlmError, CallbackClient, IngestService (+1 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (18): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+10 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.07
Nodes (29): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, AuthContextValue, authenticated(), AuthProvider() (+21 more)

### Community 6 - "backend/src/types/constants.ts"
Cohesion: 0.10
Nodes (29): ProgressService, progressService, ACTIVE_WINDOW_DAYS, ContentType, COURSE_LEVELS, COURSE_STATUSES, CourseLevel, CourseStatus (+21 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (32): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+24 more)

### Community 8 - "guards.tsx"
Cohesion: 0.17
Nodes (13): AdminStaffPage(), instant, instant, LearnLayout(), ADMIN_ROLES, AdminOnlyGuard(), GuardPlaceholder(), LoginPath (+5 more)

### Community 9 - "backend/src/types/dto/admin-user.ts"
Cohesion: 0.11
Nodes (21): StaffController, STAFF_ROLE_VALUES, STAFF_SELECT, StaffRecord, StaffRepository, staffRepository, StaffService, staffService (+13 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.15
Nodes (21): AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone, LoginView() (+13 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.09
Nodes (23): CoursesController, coursesController, coursesRepository, CoursesService, coursesService, CourseCardDto, courseCardDtoSchema, CourseDetailDto (+15 more)

### Community 12 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0 (+15 more)

### Community 14 - "devDependencies"
Cohesion: 0.08
Nodes (23): devDependencies, dotenv-cli@^11.1.0, supertest@^7.3.2, tsx@^4.23.15, @types/cookie-parser@^1.4.10, @types/cors@^2.8.19, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10 (+15 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "courses.routes.ts"
Cohesion: 0.14
Nodes (9): coursesRouter, EnrollmentsController, enrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, progressController (+1 more)

### Community 17 - "env.ts"
Cohesion: 0.23
Nodes (8): env, Env, envSchema, requireInternalKey(), safeEqual(), internalController, internalRouter, app

### Community 18 - "ExamView.tsx"
Cohesion: 0.12
Nodes (7): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions, ApiError

### Community 19 - "express"
Cohesion: 0.14
Nodes (17): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), adminContentController, adminCourseStudentsRouter, exportRateLimit() (+9 more)

### Community 20 - "express"
Cohesion: 0.17
Nodes (10): createUserRateLimiter(), UserRateLimitOptions, aiChatController, aiChatRouter, askRateLimit, PublicController, publicController, publicRouter (+2 more)

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.13
Nodes (15): ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema (+7 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.15
Nodes (11): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto, submitAnswerItemSchema (+3 more)

### Community 27 - "cn"
Cohesion: 0.13
Nodes (11): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), AdminCourseDetailLayout(), instant (+3 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.09
Nodes (34): AdminExamsView(), handleChangeStatus(), handleCreateExam(), handleDeleteExam(), handleDeleteQuestion(), handleSaveQuestion(), handleSaveSettings(), OPTION_LETTERS (+26 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "react"
Cohesion: 0.11
Nodes (22): AdminLessonPreviewViewProps, instant, MyResultsPage(), FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, isPdf() (+14 more)

### Community 31 - "Button.tsx"
Cohesion: 0.16
Nodes (12): ButtonProps, ButtonSize, ButtonStyleOptions, ButtonVariant, SIZE_CLASSES, Spinner(), VARIANT_CLASSES, ErrorStateProps (+4 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.20
Nodes (5): ExamsRepository, examsRepository, ExamsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "course-students.service.ts"
Cohesion: 0.07
Nodes (20): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES, CourseStudentsController, courseStudentsController, CourseStudentsRepository, courseStudentsRepository (+12 more)

### Community 37 - "ChatPanel.tsx"
Cohesion: 0.11
Nodes (28): AskError, ChatPanel(), handleKeyDown(), handleSend(), ChatPanelProps, WARNING_CODES, formatTime(), MessageBubble() (+20 more)

### Community 39 - "query.py"
Cohesion: 0.16
Nodes (12): get_container(), delete_course_vectors(), delete_document_vectors(), health(), ingest_document(), query_course(), HealthResponse, IngestRequest (+4 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "AiDocumentsRepository"
Cohesion: 0.08
Nodes (13): startStuckDocumentSweeper(), STUCK_AFTER_MS, SWEEP_INTERVAL_MS, sweepStuckDocuments(), AiDocumentsRepository, aiDocumentsRepository, InternalController, RagStatusCallbackReq (+5 more)

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.17
Nodes (11): prisma, ACTIVE_STATUSES, IDLE_STATUSES, CreateUserData, AdminCourseListFilter, ListCoursesParams, CourseCompletionRow, adminExamsRepository (+3 more)

### Community 44 - "buttonStyles"
Cohesion: 0.16
Nodes (13): CourseOverviewTab(), load(), formatDate(), AdminCourseDetailPage(), instant, NAV_LINKS, Navbar(), NavLinks() (+5 more)

### Community 45 - "LearnLessonView.tsx"
Cohesion: 0.05
Nodes (44): AdminPanelLayout(), instant, AuthLayout(), ClientLayout(), instant, LearnLessonPage(), PageProps, AdminShell() (+36 more)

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
Cohesion: 0.11
Nodes (13): AdminTopicsView(), fetchTopics(), handleConfirmDelete(), handleMove(), handleNameChange(), handleSubmit(), handleToggleActiveClick(), performToggleActive() (+5 more)

### Community 50 - "eslint.config.mjs"
Cohesion: 0.40
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "ai-documents.service.ts"
Cohesion: 0.10
Nodes (18): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), AiDocumentsController, AiDocumentsService, aiDocumentsService, toDto() (+10 more)

### Community 53 - "AiDocumentsManager.tsx"
Cohesion: 0.08
Nodes (40): AdminAiDocumentsPage(), instant, AdminCourseAiDocsTabPage(), instant, AiDocumentsManager(), handleDelete(), handleReingest(), handleUpload() (+32 more)

### Community 56 - "attempts.service.ts"
Cohesion: 0.26
Nodes (6): attemptsRepository, AttemptsService, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore()

### Community 57 - "frontend/src/types/dto/admin-user.ts"
Cohesion: 0.05
Nodes (61): AdminDashboardView(), DashboardSkeleton(), SCOPE_TEXT, AdminDashboardPage(), instant, ACTION_PREFIX, ActivityTable(), ActivityTableProps (+53 more)

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.11
Nodes (18): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authController (+10 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.22
Nodes (9): examStatsRepository, ExamStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsQuery, ExamStatsStudentRowDto, StudentAttemptsDto, AttemptReviewDto (+1 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.15
Nodes (19): AdminExamsService, adminExamsService, mapExamToDto(), Role, AdminExamDto, AdminExamRowDto, AdminOptionDto, AdminQuestionDto (+11 more)

### Community 67 - "next"
Cohesion: 0.08
Nodes (39): nextConfig, CoursesPage(), CoursesResults(), PageProps, FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData() (+31 more)

### Community 68 - "frontend/src/types/index.ts"
Cohesion: 0.10
Nodes (15): CourseDetailContent(), CourseDetailPage(), PageProps, StaffRow(), StaffTable(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps (+7 more)

### Community 69 - "admin-courses.service.ts"
Cohesion: 0.12
Nodes (15): AdminCoursesController, adminCoursesRepository, AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 70 - "MyCoursesView.tsx"
Cohesion: 0.24
Nodes (12): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCourseRowProps, MyCoursesView(), loadData() (+4 more)

### Community 71 - "api-client.ts"
Cohesion: 0.33
Nodes (9): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+1 more)

### Community 76 - "AiAssistantView.tsx"
Cohesion: 0.17
Nodes (15): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, AiAssistantPage(), instant (+7 more)

### Community 77 - "ingest_service.py"
Cohesion: 0.16
Nodes (9): chunk_pages(), split_page(), TextChunk, extract_pages(), NoTextLayerError, PageText, VectorStore, test_chunk_pages_never_crosses_page_boundary() (+1 more)

### Community 78 - "embeddings.py"
Cohesion: 0.14
Nodes (9): EmbeddingError, _extract_retry_delay(), _fake_vector(), _find_retry_delay(), GeminiEmbeddings, _is_rate_limited(), _is_retryable(), _short() (+1 more)

### Community 79 - "Button"
Cohesion: 0.14
Nodes (17): AdminDialog(), AdminDialogProps, ConfirmDialog(), ConfirmDialogProps, ResetPasswordDialog(), handleConfirm(), ResetPasswordDialogProps, ResetPasswordTarget (+9 more)

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.27
Nodes (10): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), OPTION_LETTERS (+2 more)

### Community 81 - "users.service.ts"
Cohesion: 0.14
Nodes (14): generateTemporaryPassword(), pick(), actorOf(), UsersController, AdminUserRecord, usersRepository, toAdminUserDto(), ADR-0020 (+6 more)

### Community 82 - "AdminStaffView.tsx"
Cohesion: 0.18
Nodes (15): AdminStaffView(), applyUpdate(), handleConfirmPending(), handleSave(), handleToggleStatus(), runInline(), setBusy(), Notice (+7 more)

### Community 83 - "admin-content.service.ts"
Cohesion: 0.14
Nodes (21): AiDocumentState, DocWithCourse, adminContentRepository, adminContentService, CONTENT_TYPES, DocStatus, AdminCourseStructureDto, AdminModuleDto (+13 more)

### Community 84 - "exams.routes.ts"
Cohesion: 0.28
Nodes (4): ExamsController, examsController, examsRouter, examsService

### Community 85 - "ai-chat.service.ts"
Cohesion: 0.06
Nodes (29): deleteWithRetry(), getBaseUrl(), internalHeaders(), ragClient, ragErrorCode(), RagHttpResult, RagIngestPayload, RagQueryPayload (+21 more)

### Community 86 - "auth/auth.service.ts"
Cohesion: 0.22
Nodes (10): signAuthToken(), hashPassword(), verifyPassword(), authRepository, AuthResult, AuthService, toUserDto(), LoginRequestDto (+2 more)

### Community 87 - "app.ts"
Cohesion: 0.18
Nodes (11): createApp(), errorHandler(), HttpError, notFoundHandler(), meAttemptsRouter, adminContentRouter, lessonsRouter, meRouter (+3 more)

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "dashboard.service.ts"
Cohesion: 0.17
Nodes (12): dashboardRepository, DashboardActor, DashboardService, dashboardService, DASHBOARD_ACTIVITY_TYPES, DASHBOARD_SCOPES, DashboardActivityDto, DashboardActivityType (+4 more)

### Community 91 - "upload.ts"
Cohesion: 0.22
Nodes (6): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, aiDocumentsController, adminAiDocumentsRouter

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.12
Nodes (24): ACTIVE_WINDOW_DAYS, ContentType, COURSE_STATUSES, CourseLevel, CourseStatus, EXAM_STATUSES, ExamStatus, INACTIVE_DAYS (+16 more)

### Community 95 - "AdminExamStatsView.tsx"
Cohesion: 0.13
Nodes (16): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+8 more)

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.31
Nodes (9): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+1 more)

### Community 100 - "StaffFormDialog.tsx"
Cohesion: 0.24
Nodes (14): FIELD_NAMES, FieldErrors, FieldName, isFieldName(), StaffFormDialog(), handleSubmit(), TextField(), ADMIN_USER_ERROR_MESSAGES (+6 more)

### Community 101 - "public.service.ts"
Cohesion: 0.31
Nodes (5): computeCompletionRate(), PublicRepository, publicRepository, PublicService, PublicStatsDto

### Community 103 - "backend/src/types/dto/exam.ts"
Cohesion: 0.20
Nodes (9): attemptsController, attemptsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema (+1 more)

### Community 104 - "admin-course-detail.http.ts"
Cohesion: 0.25
Nodes (9): downloadFileFromApi(), extractFilename(), getBaseUrl(), CourseStudentsMeta, CourseStudentsResponse, LearningStatus, CourseStudentRowDto, CourseStudentsExportQuery (+1 more)

### Community 105 - "admin-stats.http.ts"
Cohesion: 0.25
Nodes (9): ExamStatsMeta, ExamStatsResponse, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto, StudentAttemptItemDto (+1 more)

### Community 106 - "backend/src/types/dto/auth.ts"
Cohesion: 0.20
Nodes (9): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, STUDENT_CODE_PATTERN (+1 more)

### Community 107 - "downloader.py"
Cohesion: 0.39
Nodes (3): _assert_safe_https_url(), download_pdf(), DownloadError

### Community 108 - "exam-stats.routes.ts"
Cohesion: 0.20
Nodes (6): ExamStatsController, examStatsController, adminExamStatsRouter, ADR-0013, examStatsService, examStatsQuerySchema

### Community 113 - "dashboard.controller.ts"
Cohesion: 0.38
Nodes (3): DashboardController, dashboardController, adminDashboardRouter

### Community 114 - "query_service.py"
Cohesion: 0.52
Nodes (3): build_prompt(), ContextHit, _dedupe_sources()

### Community 115 - "useAuth"
Cohesion: 0.48
Nodes (6): EnrollPanel(), handleEnroll(), EnrollPanelProps, useAuth(), enrollCourse(), CourseEnrollmentStatusDto

### Community 119 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ADR-0018, ADR-0020

## Knowledge Gaps
- **15 isolated node(s):** `ADR-0018`, `ADR-0020`, `ADR-0020`, `ADR-0018`, `ADR-0020` (+10 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 713 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `express` to `backend/src/types/dto/admin-topic.ts`, `backend/src/types/constants.ts`, `backend/src/types/dto/admin-user.ts`, `backend/src/types/dto/catalog.ts`, `dependencies`, `courses.routes.ts`, `env.ts`, `express`, `backend/package.json`, `course-students.service.ts`, `AiDocumentsRepository`, `ai-documents.service.ts`, `auth/auth.service.ts`, `backend/src/types/dto/admin-exam.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `exams.routes.ts`, `ai-chat.service.ts`, `app.ts`, `upload.ts`, `backend/src/types/dto/exam.ts`, `exam-stats.routes.ts`, `dashboard.controller.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0020`, `ADR-0020` to the rest of the system?**
  _15 weakly-connected nodes found - possible missing edges._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12280701754385964 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `cn`, `auth-context.tsx`, `react`, `guards.tsx`, `LoginView.tsx`, `ExamView.tsx`, `cn`, `AdminExamsView.tsx`, `Button.tsx`, `ChatPanel.tsx`, `frontend/package.json`, `buttonStyles`, `LearnLessonView.tsx`, `dependencies`, `AdminTopicsView`, `AiDocumentsManager.tsx`, `frontend/src/types/dto/admin-user.ts`, `next`, `frontend/src/types/index.ts`, `MyCoursesView.tsx`, `AiAssistantView.tsx`, `Button`, `AttemptReviewPageClient.tsx`, `AdminStaffView.tsx`, `AdminCoursesView`, `AdminExamStatsView.tsx`, `CourseStudentsTab.tsx`, `StaffFormDialog.tsx`, `useAuth`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `admin-content.service.ts` to `backend/src/types/dto/admin-topic.ts`, `backend/src/types/constants.ts`, `backend/src/types/dto/admin-user.ts`, `backend/src/types/dto/catalog.ts`, `courses.routes.ts`, `env.ts`, `express`, `express`, `exams.service.ts`, `course-students.service.ts`, `AiDocumentsRepository`, `prisma.ts`, `ai-documents.service.ts`, `attempts.service.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`, `backend/src/types/dto/admin-exam.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `ai-chat.service.ts`, `auth/auth.service.ts`, `app.ts`, `upload.ts`, `UsersRepository`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `deps.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._