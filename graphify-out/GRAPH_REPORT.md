# Graph Report - Devlearn  (2026-12-06)

## Corpus Check
- 248 files · ~137,988 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: .drawio 11, (none) 6, .example 2)

## Summary
- 1713 nodes · 3872 edges · 102 communities (76 shown, 26 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 97 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `21ca8ce3`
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
- backend/src/types/errors.ts
- app.ts
- ExamView.tsx
- authenticate.ts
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
- MyResultsView.tsx
- Button.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- backend/src/types/constants.ts
- AppError
- ProgressRepository
- frontend/src/types/dto/learning.ts
- frontend/package.json
- frontend/src/types/dto/auth.ts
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
- auth/auth.service.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
- backend/src/types/errors.ts
- admin-stats.http.ts
- api-client.ts
- AdminExamsController
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19
- AdminStudentAttemptView.tsx
- (client)/courses/page.tsx
- CourseSkeletons.tsx
- rag-client.ts
- AttemptReviewPageClient.tsx
- AdminCoursesController
- catalog.http.ts
- backend/src/types/dto/admin-content.ts
- express
- CourseFilterSidebar.tsx
- EnrollPanel.tsx
- frontend/src/types/index.ts
- AdminCoursesRepository
- AdminCoursesView
- csv.ts
- upload.ts
- frontend/src/types/constants.ts
- backend/src/types/express.d.ts
- CourseStudentsRepository
- courses.routes.ts
- CourseStudentsTab.tsx
- app/layout.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 75 edges
2. `react` - 69 edges
3. `cn()` - 60 edges
4. `Role` - 50 edges
5. `next` - 44 edges
6. `AdminLessonsView()` - 34 edges
7. `useAuth()` - 33 edges
8. `buttonStyles()` - 32 edges
9. `express` - 31 edges
10. `AdminContentRepository` - 24 edges

## Surprising Connections (you probably didn't know these)
- `fetchWithTimeout()` --calls--> `AppError`  [EXTRACTED]
  backend/src/lib/rag-client.ts → backend/src/types/errors.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `authenticate()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middlewares/authenticate.ts → backend/src/types/errors.ts
- `requireRole()` --calls--> `AppError`  [EXTRACTED]
  backend/src/middlewares/authenticate.ts → backend/src/types/errors.ts

## Import Cycles
- None detected.

## Communities (102 total, 26 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.30
Nodes (4): destroyFromCloudinary(), resolveCloudinaryResourceType(), AdminContentService, AdminLessonDto

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.13
Nodes (15): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, COURSE_LEVELS, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (46): AdminCourseContentTabPage(), load(), AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson() (+38 more)

### Community 3 - "deps.py"
Cohesion: 0.05
Nodes (39): get_container(), ServiceContainer, verify_key(), delete_course_vectors(), delete_document_vectors(), health(), ingest_document(), query_course() (+31 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (18): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+10 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.14
Nodes (14): ANONYMOUS, AuthContext, AuthContextValue, AuthState, AuthStatus, LOADING, AuthService, authHttp (+6 more)

### Community 6 - "ref_zod"
Cohesion: 0.17
Nodes (14): ProgressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto, LearningSummaryDto, LearnLessonDto, LearnModuleDto (+6 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (35): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+27 more)

### Community 8 - "Button.tsx"
Cohesion: 0.10
Nodes (24): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, RoleGuard(), RoleGuardProps (+16 more)

### Community 9 - "course-students.routes.ts"
Cohesion: 0.20
Nodes (5): CourseStudentsController, courseStudentsController, adminCourseStudentsRouter, exportRateLimit(), exportRateStore

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.07
Nodes (24): CoursesController, coursesController, CoursesRepository, coursesRepository, CoursesService, coursesService, CourseCardDto, courseCardDtoSchema (+16 more)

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
Nodes (12): authController, authRouter, loginLimiter, registerLimiter, EnrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService (+4 more)

### Community 17 - "app.ts"
Cohesion: 0.13
Nodes (16): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), meAttemptsRouter (+8 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.23
Nodes (11): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), adminContentController, adminCoursesController, examStatsController (+3 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.14
Nodes (15): ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema (+7 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.15
Nodes (11): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, submitAnswerItemSchema (+3 more)

### Community 27 - "cn"
Cohesion: 0.08
Nodes (26): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), CourseOverviewTab(), load() (+18 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.06
Nodes (47): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+39 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "MyResultsView.tsx"
Cohesion: 0.36
Nodes (7): instant, MyResultsPage(), formatSubmittedAt(), MyResultsView(), load(), getMyExamResults(), ExamResultRowDto

### Community 31 - "Button.tsx"
Cohesion: 0.11
Nodes (9): COLOR_PRESETS, ICON_MAP, ButtonProps, ButtonSize, ButtonStyleOptions, ButtonVariant, SIZE_CLASSES, Spinner() (+1 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.18
Nodes (6): ExamsRepository, examsRepository, ExamsService, examsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "backend/src/types/constants.ts"
Cohesion: 0.13
Nodes (23): courseStudentsRepository, RawCourseStudentRow, CourseStudentsService, courseStudentsService, slugifyFilename(), ACTIVE_WINDOW_DAYS, COURSE_LEVELS, COURSE_STATUSES (+15 more)

### Community 37 - "AppError"
Cohesion: 0.28
Nodes (4): AdminExamsService, mapExamToDto(), Role, AppError

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.22
Nodes (9): ContentType, CompleteResultDto, LearnLessonDto, LearnModuleDto, MyCoursesQuery, myCoursesQuerySchema, topicDtoSchema, TopicRefDto (+1 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "frontend/src/types/dto/auth.ts"
Cohesion: 0.18
Nodes (10): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, registerRequestSchema (+2 more)

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, SEED_IDS, ADR-0018, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.22
Nodes (9): prisma, CreateUserData, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams, adminExamsRepository, progressRepository (+1 more)

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.15
Nodes (16): AuthLayout(), ClientLayout(), AuthSplitLayout(), ClientShell(), ClientShellProps, NavbarShellFallback(), NAV_LINKS, Navbar() (+8 more)

### Community 45 - "react"
Cohesion: 0.08
Nodes (38): AdminLessonPreviewView(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, instant, MyCoursesPage(), instant (+30 more)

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

### Community 52 - "backend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 53 - "frontend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 56 - "attempts.service.ts"
Cohesion: 0.10
Nodes (13): AttemptsRepository, attemptsRepository, AttemptsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto (+5 more)

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.07
Nodes (31): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signAuthToken(), signToken, verifyToken, hashPassword() (+23 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.10
Nodes (15): ExamStatsController, ExamStatsRepository, examStatsRepository, ExamStatsService, examStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto (+7 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.19
Nodes (16): adminExamsService, AdminExamDto, AdminExamRowDto, AdminOptionDto, AdminQuestionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema (+8 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.32
Nodes (10): FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), StatStrip(), StatStripProps, TopicTile(), getPublicStats() (+2 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.21
Nodes (12): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+4 more)

### Community 69 - "backend/src/types/errors.ts"
Cohesion: 0.20
Nodes (13): AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq, createCourseReqSchema (+5 more)

### Community 70 - "admin-stats.http.ts"
Cohesion: 0.24
Nodes (9): apiClient, ExamStatsMeta, ExamStatsResponse, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto, StudentAttemptItemDto (+1 more)

### Community 71 - "api-client.ts"
Cohesion: 0.22
Nodes (13): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+5 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.16
Nodes (14): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, ErrorState(), ErrorStateProps (+6 more)

### Community 77 - "(client)/courses/page.tsx"
Cohesion: 0.23
Nodes (8): CoursesPage(), CoursesResults(), PageProps, CourseCard(), CourseFilterSidebar(), Pagination(), PaginationProps, listCourses()

### Community 78 - "CourseSkeletons.tsx"
Cohesion: 0.50
Nodes (7): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton()

### Community 79 - "rag-client.ts"
Cohesion: 0.25
Nodes (6): fetchWithTimeout(), ragClient, RagIngestPayload, RagQueryPayload, RagQueryResult, RagSourceItem

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.24
Nodes (11): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), OPTION_LETTERS (+3 more)

### Community 82 - "catalog.http.ts"
Cohesion: 0.28
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 83 - "backend/src/types/dto/admin-content.ts"
Cohesion: 0.12
Nodes (22): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), adminContentService, CONTENT_TYPES, DocStatus, AdminCourseStructureDto (+14 more)

### Community 84 - "express"
Cohesion: 0.18
Nodes (7): AttemptsController, attemptsController, attemptsService, ExamsController, examsController, submitAttemptReqSchema, express

### Community 85 - "CourseFilterSidebar.tsx"
Cohesion: 0.47
Nodes (4): CourseFilterSidebarProps, ICON_MAP, TopicTileProps, TopicDto

### Community 86 - "EnrollPanel.tsx"
Cohesion: 0.53
Nodes (5): EnrollPanel(), handleEnroll(), EnrollPanelProps, enrollCourse(), CourseEnrollmentStatusDto

### Community 87 - "frontend/src/types/index.ts"
Cohesion: 0.17
Nodes (5): AppError, ERROR_CODES, ADR-0018, SEED_IDS, ADR-0018

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "csv.ts"
Cohesion: 0.60
Nodes (4): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES

### Community 91 - "upload.ts"
Cohesion: 0.33
Nodes (4): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.13
Nodes (20): CourseStudentsMeta, CourseStudentsResponse, ACTIVE_WINDOW_DAYS, COURSE_STATUSES, CourseLevel, CourseStatus, DOC_STATUSES, EXAM_STATUSES (+12 more)

### Community 97 - "courses.routes.ts"
Cohesion: 0.15
Nodes (8): coursesRouter, enrollmentsController, ProgressController, progressController, lessonsRouter, meRouter, progressService, myCoursesQuerySchema

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.24
Nodes (11): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+3 more)

### Community 101 - "app/layout.tsx"
Cohesion: 0.33
Nodes (5): inter, metadata, RootLayout(), authenticated(), AuthProvider()

## Knowledge Gaps
- **8 isolated node(s):** `ADR-0018`, `ADR-0018`, `ADR-0018`, `ADR-0013`, `ADR-0018` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 590 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `express` to `courses.routes.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/constants.ts`, `backend/src/types/errors.ts`, `backend/src/types/dto/admin-topic.ts`, `course-students.routes.ts`, `backend/src/types/dto/catalog.ts`, `dependencies`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `backend/src/types/dto/admin-content.ts`, `express`, `backend/package.json`, `auth/auth.service.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0018`, `ADR-0018` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `react` connect `LearnLessonView.tsx` to `cn`, `auth-context.tsx`, `react`, `Button.tsx`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/dto/catalog.ts`, `cn`, `AdminExamsView.tsx`, `MyResultsView.tsx`, `Button.tsx`, `frontend/package.json`, `react`, `dependencies`, `AdminTopicsView`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `AdminStudentAttemptView.tsx`, `(client)/courses/page.tsx`, `AttemptReviewPageClient.tsx`, `CourseFilterSidebar.tsx`, `EnrollPanel.tsx`, `AdminCoursesView`, `CourseStudentsTab.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `exams.service.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/constants.ts`, `backend/src/types/errors.ts`, `ref_zod`, `backend/src/types/dto/admin-topic.ts`, `course-students.routes.ts`, `backend/src/types/dto/catalog.ts`, `rag-client.ts`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `backend/src/types/dto/admin-content.ts`, `attempts.service.ts`, `upload.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `deps.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05170004657661854 - nodes in this community are weakly interconnected._