# Graph Report - Devlearn  (2026-12-09)

## Corpus Check
- 333 files · ~169,414 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: .drawio 11, (none) 6, .bin 4)

## Summary
- 2303 nodes · 5483 edges · 127 communities (96 shown, 31 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 121 edges (avg confidence: 0.87)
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
- auth.http.ts
- progress.service.ts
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
- authenticate.ts
- express
- frontend/src/types/dto/admin-topic.ts
- AdminExamsRepository
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- frontend/src/types/index.ts
- AdminExamsView.tsx
- kb_lint.py
- services/index.ts
- StaffTable.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- backend/src/types/constants.ts
- ChatPanel.tsx
- ProgressRepository
- query.py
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
- students.service.ts
- AdminDashboardView.tsx
- backend/src/types/dto/admin-exam.ts
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- auth/auth.service.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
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
- AdminStaffView.tsx
- AttemptReviewPageClient.tsx
- users.service.ts
- frontend/src/types/dto/admin-user.ts
- admin-content.service.ts
- exam-stats.service.ts
- ai-chat.service.ts
- auth/auth.service.ts
- app.ts
- AdminCoursesRepository
- AdminCoursesView
- dashboard.service.ts
- upload.ts
- frontend/src/types/constants.ts
- backend/src/types/express.d.ts
- CourseStudentsService
- progress.controller.ts
- CourseStudentsTab.tsx
- CourseStudentsRepository
- (client)/courses/page.tsx
- ExamStatsRepository
- backend/src/types/dto/exam.ts
- frontend/src/types/dto/admin-student.ts
- admin-stats.http.ts
- backend/src/types/dto/auth.ts
- downloader.py
- ExamStatsController
- users.controller.ts
- AttemptsRepository
- nav.ts
- StudentsRepository
- query_service.py
- Skeleton
- file-validation.ts
- catalog.http.ts
- AttemptsController
- frontend/src/types/errors.ts
- AiDocumentsController
- csv.ts
- TopicTile.tsx
- frontend/src/types/seed-ids.ts
- typescript@^6.0.3
- vitest@^5.1.0

## God Nodes (most connected - your core abstractions)
1. `AppError` - 107 edges
2. `react` - 94 edges
3. `cn()` - 76 edges
4. `Role` - 69 edges
5. `next` - 48 edges
6. `express` - 47 edges
7. `buttonStyles()` - 38 edges
8. `useAuth()` - 37 edges
9. `AdminLessonsView()` - 34 edges
10. `ERROR_CODES` - 33 edges

## Surprising Connections (you probably didn't know these)
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/students/students.routes.ts → backend/src/types/errors.ts
- `GeminiEmbeddings` --uses--> `Settings`  [INFERRED]
  rag-service/app/core/embeddings.py → rag-service/app/config.py
- `VectorStore` --uses--> `ContextHit`  [INFERRED]
  rag-service/app/core/store.py → rag-service/app/prompts.py
- `ServiceContainer` --uses--> `GeminiEmbeddings`  [INFERRED]
  rag-service/app/api/deps.py → rag-service/app/core/embeddings.py

## Import Cycles
- None detected.

## Communities (127 total, 31 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.22
Nodes (6): destroyFromCloudinary(), resolveCloudinaryResourceType(), IngestDispatcher, VectorCleaner, AdminContentService, AdminLessonDto

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.14
Nodes (14): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq (+6 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (39): AdminCourseContentTabPage(), load(), AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson() (+31 more)

### Community 3 - "deps.py"
Cohesion: 0.15
Nodes (9): ServiceContainer, verify_key(), get_settings(), Settings, GeminiLlm, LlmError, CallbackClient, IngestService (+1 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (19): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+11 more)

### Community 5 - "auth.http.ts"
Cohesion: 0.18
Nodes (8): AuthContextValue, AuthState, AuthService, AuthResponseData, getMe, LoginRequestDto, RegisterRequestDto, UserDto

### Community 6 - "progress.service.ts"
Cohesion: 0.19
Nodes (13): progressRepository, ProgressService, ContentType, CompleteResultDto, LearnExamDto, LearningSummaryDto, LearnLessonDto, LearnModuleDto (+5 more)

### Community 7 - "react"
Cohesion: 0.12
Nodes (36): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+28 more)

### Community 8 - "guards.tsx"
Cohesion: 0.09
Nodes (28): AdminStaffPage(), instant, AdminStudentsPage(), instant, AiAssistantPage(), instant, instant, LearnLayout() (+20 more)

### Community 9 - "backend/src/types/dto/admin-user.ts"
Cohesion: 0.11
Nodes (21): StaffController, STAFF_ROLE_VALUES, STAFF_SELECT, StaffRecord, StaffRepository, staffRepository, StaffService, staffService (+13 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.05
Nodes (32): CoursesController, coursesController, CoursesRepository, coursesRepository, ListCoursesParams, CoursesService, coursesService, PublicController (+24 more)

### Community 12 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0 (+13 more)

### Community 14 - "devDependencies"
Cohesion: 0.09
Nodes (21): devDependencies, eslint@^10.15.0, prisma@^6.19.3, supertest@^7.3.2, @types/cookie-parser@^1.4.10, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10, @types/multer@^2.3.0 (+13 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "courses.routes.ts"
Cohesion: 0.16
Nodes (7): EnrollmentsController, enrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, EnrollResultDto

### Community 17 - "env.ts"
Cohesion: 0.13
Nodes (13): env, Env, envSchema, AUTH_COOKIE_NAME, AuthJwtPayload, signToken, verifyToken, requireInternalKey() (+5 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.23
Nodes (10): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), attemptsController, meAttemptsRouter, studentsController, adminStudentsRouter (+2 more)

### Community 20 - "express"
Cohesion: 0.17
Nodes (10): createUserRateLimiter(), UserRateLimitOptions, aiChatController, aiChatRouter, askRateLimit, DashboardController, dashboardController, adminDashboardRouter (+2 more)

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.12
Nodes (17): EnrollPanelProps, ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, CourseEnrollmentStatusDto, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema (+9 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, dotenv-cli@^11.1.0, tsx@^4.23.15, @types/cors@^2.8.19, keywords, license, main (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.15
Nodes (12): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto (+4 more)

### Community 27 - "frontend/src/types/index.ts"
Cohesion: 0.05
Nodes (40): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), CourseOverviewTab(), load() (+32 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.06
Nodes (43): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+35 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "services/index.ts"
Cohesion: 0.13
Nodes (17): instant, MyResultsPage(), inter, metadata, RootLayout(), formatSubmittedAt(), MyResultsView(), load() (+9 more)

### Community 31 - "StaffTable.tsx"
Cohesion: 0.11
Nodes (28): StaffFormDialogProps, StaffChanges, StaffRow(), StaffRowProps, StaffTable(), StaffTableProps, DataStatus, LoadFailure (+20 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.13
Nodes (9): ExamsController, examsController, ExamsRepository, examsRepository, examsRouter, ExamsService, examsService, ExamInfoDto (+1 more)

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "backend/src/types/constants.ts"
Cohesion: 0.14
Nodes (20): courseStudentsService, RawAdminStudentRow, studentsService, ACTIVE_WINDOW_DAYS, COURSE_LEVELS, COURSE_STATUSES, CourseLevel, CourseStatus (+12 more)

### Community 37 - "ChatPanel.tsx"
Cohesion: 0.13
Nodes (22): ChatPanel(), handleKeyDown(), handleSend(), formatTime(), MessageBubble(), PendingMessageBubble(), QuestionBubble(), SourceLine() (+14 more)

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
Cohesion: 0.23
Nodes (8): prisma, ACTIVE_STATUSES, IDLE_STATUSES, CreateUserData, adminContentRepository, courseStudentsRepository, AdminCourseListFilter, @prisma/client

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.11
Nodes (26): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, instant, LearnLessonPage() (+18 more)

### Community 45 - "react"
Cohesion: 0.10
Nodes (24): AdminPanelLayout(), instant, AuthLayout(), ClientLayout(), AdminShell(), AdminShellProps, AuthSplitLayout(), ClientShell() (+16 more)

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
Cohesion: 0.11
Nodes (22): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), AiDocumentsService, aiDocumentsService, AiDocumentState, DocWithCourse (+14 more)

### Community 53 - "AiDocumentsManager.tsx"
Cohesion: 0.06
Nodes (52): AdminAiDocumentsPage(), instant, AdminCourseAiDocsTabPage(), instant, AiDocumentsManager(), handleDelete(), handleReingest(), handleUpload() (+44 more)

### Community 56 - "students.service.ts"
Cohesion: 0.10
Nodes (16): StudentsController, studentsRepository, StudentsService, ACTIVITY_TYPES, ActivityType, AdminStudentRowDto, AdminStudentsExportQuery, adminStudentsExportQuerySchema (+8 more)

### Community 57 - "AdminDashboardView.tsx"
Cohesion: 0.12
Nodes (24): AdminDashboardView(), DashboardSkeleton(), SCOPE_TEXT, AdminDashboardPage(), instant, ACTION_PREFIX, ActivityTable(), ActivityTableProps (+16 more)

### Community 58 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.19
Nodes (15): adminExamsRepository, adminExamsService, ExamStatus, AdminExamRowDto, AdminOptionDto, adminQuestionOptionInputSchema, adminQuestionUpsertReqSchema, CreateAdminExamReq (+7 more)

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.13
Nodes (13): getAuthCookieOptions(), getClearAuthCookieOptions(), AuthController, authController, loginLimiter, registerLimiter, courseStudentsController, adminCourseStudentsRouter (+5 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.39
Nodes (4): ExamStatsService, AdminAttemptReviewDto, AttemptReviewDto, isPassed()

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.22
Nodes (7): AdminExamsService, mapExamToDto(), Role, AdminExamDto, AdminQuestionDto, AdminQuestionUpsertReq, AppError

### Community 67 - "(client)/page.tsx"
Cohesion: 0.29
Nodes (11): FeaturedTopicsData(), HomePage(), StatStripData(), StatStripSkeleton(), TopicGridSkeleton(), StatStrip(), StatStripProps, TopicTile() (+3 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.26
Nodes (10): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, ModuleAccordion() (+2 more)

### Community 69 - "admin-courses.service.ts"
Cohesion: 0.12
Nodes (15): AdminCoursesController, adminCoursesRepository, AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 70 - "MyCoursesView.tsx"
Cohesion: 0.24
Nodes (12): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCourseRowProps, MyCoursesView(), loadData() (+4 more)

### Community 71 - "api-client.ts"
Cohesion: 0.24
Nodes (11): apiClient, ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions (+3 more)

### Community 76 - "AiAssistantView.tsx"
Cohesion: 0.16
Nodes (14): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, ErrorState(), ErrorStateProps (+6 more)

### Community 77 - "ingest_service.py"
Cohesion: 0.16
Nodes (9): chunk_pages(), split_page(), TextChunk, extract_pages(), NoTextLayerError, PageText, VectorStore, test_chunk_pages_never_crosses_page_boundary() (+1 more)

### Community 78 - "embeddings.py"
Cohesion: 0.14
Nodes (9): EmbeddingError, _extract_retry_delay(), _fake_vector(), _find_retry_delay(), GeminiEmbeddings, _is_rate_limited(), _is_retryable(), _short() (+1 more)

### Community 79 - "AdminStaffView.tsx"
Cohesion: 0.05
Nodes (69): AdminStaffView(), applyUpdate(), handleConfirmPending(), handleSave(), handleToggleStatus(), runInline(), setBusy(), Notice (+61 more)

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.31
Nodes (8): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), formatDateTime(), OPTION_LETTERS, getMyAttempt()

### Community 81 - "users.service.ts"
Cohesion: 0.15
Nodes (12): generateTemporaryPassword(), pick(), AdminUserRecord, notFound(), USER_SELECT, UsersRepository, usersRepository, toAdminUserDto() (+4 more)

### Community 82 - "frontend/src/types/dto/admin-user.ts"
Cohesion: 0.12
Nodes (16): ROLES, USER_STATUSES, createStaffReqSchema, fullNameSchema, ListStaffQuery, listStaffQuerySchema, updateUserReqSchema, AuthResponseDto (+8 more)

### Community 83 - "admin-content.service.ts"
Cohesion: 0.15
Nodes (16): adminContentService, CONTENT_TYPES, AdminCourseStructureDto, AdminModuleDto, CreateLessonReq, createLessonReqSchema, CreateModuleReq, createModuleReqSchema (+8 more)

### Community 84 - "exam-stats.service.ts"
Cohesion: 0.23
Nodes (10): examStatsController, examStatsRepository, examStatsService, ADR-0013, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto (+2 more)

### Community 85 - "ai-chat.service.ts"
Cohesion: 0.06
Nodes (29): deleteWithRetry(), getBaseUrl(), internalHeaders(), ragClient, ragErrorCode(), RagHttpResult, RagIngestPayload, RagQueryPayload (+21 more)

### Community 86 - "auth/auth.service.ts"
Cohesion: 0.14
Nodes (12): signAuthToken(), hashPassword(), verifyPassword(), AuthRepository, authRepository, AuthResult, AuthService, authService (+4 more)

### Community 87 - "app.ts"
Cohesion: 0.11
Nodes (20): allowedOrigins, createApp(), MUTATING_METHODS, requireRole(), errorHandler(), HttpError, notFoundHandler(), authRouter (+12 more)

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "dashboard.service.ts"
Cohesion: 0.10
Nodes (15): computeCompletionRate(), CourseCompletionRow, DashboardRepository, dashboardRepository, DashboardActor, DashboardService, publicRepository, DASHBOARD_ACTIVITY_TYPES (+7 more)

### Community 91 - "upload.ts"
Cohesion: 0.16
Nodes (10): multer@^2.5.0, ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, aiDocumentsController, adminAiDocumentsRouter, adminContentController (+2 more)

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.13
Nodes (22): ACTIVE_WINDOW_DAYS, ContentType, COURSE_LEVELS, COURSE_STATUSES, CourseLevel, CourseStatus, ExamStatus, LEARNING_STATUSES (+14 more)

### Community 95 - "CourseStudentsService"
Cohesion: 0.21
Nodes (3): CourseStudentsController, CourseStudentsService, slugifyFilename()

### Community 97 - "progress.controller.ts"
Cohesion: 0.16
Nodes (6): ProgressController, progressController, lessonsRouter, meRouter, progressService, myCoursesQuerySchema

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.12
Nodes (15): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, CourseStudentsMeta (+7 more)

### Community 100 - "CourseStudentsRepository"
Cohesion: 0.17
Nodes (4): CourseStudentsRepository, RawCourseStudentRow, LearningStatus, StudentProfileEnrollmentDto

### Community 101 - "(client)/courses/page.tsx"
Cohesion: 0.26
Nodes (8): CoursesPage(), CoursesResults(), PageProps, PopularCoursesData(), CourseCard(), CourseFilterSidebar(), Pagination(), listCourses()

### Community 103 - "backend/src/types/dto/exam.ts"
Cohesion: 0.17
Nodes (12): attemptsRepository, attemptsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema (+4 more)

### Community 104 - "frontend/src/types/dto/admin-student.ts"
Cohesion: 0.17
Nodes (12): LearningStatus, ACTIVITY_TYPES, ActivityType, AdminStudentsExportQuery, adminStudentsExportQuerySchema, AdminStudentsQuery, adminStudentsQuerySchema, AdminStudentSummaryDto (+4 more)

### Community 105 - "admin-stats.http.ts"
Cohesion: 0.20
Nodes (12): AttemptReviewProps, ExamStatsMeta, ExamStatsResponse, getAdminExamStats(), AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema (+4 more)

### Community 106 - "backend/src/types/dto/auth.ts"
Cohesion: 0.17
Nodes (11): ROLES, AuthResponseDto, authResponseSchema, emailSchema, loginRequestSchema, passwordSchema, registerFormSchema, RegisterFormValues (+3 more)

### Community 107 - "downloader.py"
Cohesion: 0.39
Nodes (3): _assert_safe_https_url(), download_pdf(), DownloadError

### Community 110 - "users.controller.ts"
Cohesion: 0.25
Nodes (7): actorOf(), UsersController, usersController, adminUsersRouter, UserActor, usersService, updateUserReqSchema

### Community 112 - "nav.ts"
Cohesion: 0.20
Nodes (8): RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, Role, AdminUserDto, Express, Request

### Community 114 - "query_service.py"
Cohesion: 0.52
Nodes (3): build_prompt(), ContextHit, _dedupe_sources()

### Community 115 - "Skeleton"
Cohesion: 0.42
Nodes (7): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseDetailSkeleton(), CourseGridSkeleton(), Skeleton(), SkeletonProps

### Community 116 - "file-validation.ts"
Cohesion: 0.36
Nodes (7): isPdfMagic(), isVideoMagic(), MP4_FTYP, PDF_MAGIC, readHeaderBytes(), validateUploadedFile(), WEBM_MAGIC

### Community 117 - "catalog.http.ts"
Cohesion: 0.29
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 118 - "AttemptsController"
Cohesion: 0.22
Nodes (3): AttemptsController, AttemptsService, ExamResultRowDto

### Community 119 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ADR-0018, ADR-0020

### Community 121 - "csv.ts"
Cohesion: 0.60
Nodes (4): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES

### Community 122 - "TopicTile.tsx"
Cohesion: 0.50
Nodes (4): CourseFilterSidebarProps, ICON_MAP, TopicTileProps, TopicDto

## Knowledge Gaps
- **17 isolated node(s):** `ADR-0013`, `ADR-0019`, `ADR-0020`, `ADR-0013`, `ADR-0018` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 749 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `backend/src/types/dto/admin-exam.ts` to `admin-content.service.ts`, `backend/src/types/dto/admin-topic.ts`, `progress.service.ts`, `backend/src/types/dto/admin-user.ts`, `backend/src/types/dto/catalog.ts`, `courses.routes.ts`, `env.ts`, `authenticate.ts`, `express`, `exams.service.ts`, `backend/src/types/constants.ts`, `AiDocumentsRepository`, `ai-documents.service.ts`, `students.service.ts`, `backend/src/types/dto/admin-exam.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `exam-stats.service.ts`, `ai-chat.service.ts`, `auth/auth.service.ts`, `app.ts`, `upload.ts`, `CourseStudentsService`, `backend/src/types/dto/exam.ts`, `file-validation.ts`, `AiDocumentsController`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `ADR-0013`, `ADR-0019`, `ADR-0020` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `backend/src/types/dto/admin-topic.ts`, `backend/src/types/dto/admin-user.ts`, `backend/src/types/dto/catalog.ts`, `dependencies`, `courses.routes.ts`, `env.ts`, `authenticate.ts`, `backend/package.json`, `exams.service.ts`, `backend/src/types/constants.ts`, `AiDocumentsRepository`, `ai-documents.service.ts`, `students.service.ts`, `backend/src/types/dto/admin-exam.ts`, `auth/auth.service.ts`, `admin-courses.service.ts`, `admin-content.service.ts`, `exam-stats.service.ts`, `ai-chat.service.ts`, `app.ts`, `upload.ts`, `progress.controller.ts`, `backend/src/types/dto/exam.ts`, `users.controller.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07439613526570048 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `cn`, `react`, `guards.tsx`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/dto/catalog.ts`, `frontend/src/types/index.ts`, `AdminExamsView.tsx`, `services/index.ts`, `StaffTable.tsx`, `ChatPanel.tsx`, `frontend/package.json`, `LearnLessonView.tsx`, `dependencies`, `AdminTopicsView`, `AiDocumentsManager.tsx`, `AdminDashboardView.tsx`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `MyCoursesView.tsx`, `AiAssistantView.tsx`, `AdminStaffView.tsx`, `AttemptReviewPageClient.tsx`, `AdminCoursesView`, `CourseStudentsTab.tsx`, `(client)/courses/page.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `deps.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._