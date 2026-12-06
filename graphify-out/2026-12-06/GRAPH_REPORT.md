# Graph Report - Devlearn  (2026-12-06)

## Corpus Check
- 222 files · ~134,827 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .drawio 11, (none) 6, .example 1)

## Summary
- 1588 nodes · 3525 edges · 104 communities (77 shown, 27 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `93e1d31c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-content.service.ts
- AdminCoursesView.tsx
- cn
- MyCoursesView.tsx
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- progress.service.ts
- react
- Button.tsx
- course-students.service.ts
- LoginView.tsx
- courses.service.ts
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
- frontend/src/types/index.ts
- AdminExamsView.tsx
- kb_lint.py
- cn
- backend/src/types/dto/catalog.ts
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- backend/src/types/constants.ts
- AppError
- backend/src/types/dto/admin-course.ts
- frontend/src/types/dto/learning.ts
- frontend/package.json
- backend/src/types/dto/exam.ts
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
- ExamStatsRepository
- AttemptReviewPageClient.tsx
- AdminCoursesController
- catalog.http.ts
- backend/src/types/dto/admin-content.ts
- express
- ExamStatsController
- nav.ts
- frontend/src/types/errors.ts
- AdminCoursesRepository
- AdminCoursesView
- TopicsRepository
- upload.ts
- frontend/src/types/constants.ts
- isPassed
- CourseStudentsRepository
- auth.routes.ts
- courses.routes.ts
- CourseDetailShell
- CourseStudentsTab.tsx
- TopicsController
- app/layout.tsx
- frontend/src/types/seed-ids.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 73 edges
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
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `LearnExamDto` --references--> `ExamStatus`  [EXTRACTED]
  frontend/src/types/dto/learning.ts → frontend/src/types/constants.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts
- `RawCourseStudentRow` --references--> `LearningStatus`  [EXTRACTED]
  backend/src/modules/course-students/course-students.repository.ts → backend/src/types/constants.ts

## Import Cycles
- None detected.

## Communities (104 total, 27 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.26
Nodes (6): destroyFromCloudinary(), resolveCloudinaryResourceType(), AdminContentService, Role, AdminLessonDto, AdminModuleDto

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.13
Nodes (15): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, COURSE_LEVELS, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (43): AdminCourseContentTabPage(), load(), AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson() (+35 more)

### Community 3 - "MyCoursesView.tsx"
Cohesion: 0.27
Nodes (10): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCoursesView(), loadData(), getLearningSummary() (+2 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (16): topicsController, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto (+8 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.10
Nodes (19): AuthContextValue, AuthState, AuthService, AuthResponseData, getMe, ROLES, AuthResponseDto, authResponseSchema (+11 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.08
Nodes (16): ProgressController, ProgressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto (+8 more)

### Community 7 - "react"
Cohesion: 0.12
Nodes (37): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+29 more)

### Community 8 - "Button.tsx"
Cohesion: 0.13
Nodes (20): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, RoleGuard(), ErrorState() (+12 more)

### Community 9 - "course-students.service.ts"
Cohesion: 0.13
Nodes (12): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES, CourseStudentsController, courseStudentsRepository, CourseStudentsService, slugifyFilename() (+4 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "courses.service.ts"
Cohesion: 0.14
Nodes (8): CoursesRepository, coursesRepository, ListCoursesParams, CoursesService, CourseCardDto, CourseDetailDto, CourseExamOutlineDto, ListCoursesQuery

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
Cohesion: 0.17
Nodes (6): EnrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, EnrollResultDto

### Community 17 - "app.ts"
Cohesion: 0.14
Nodes (15): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), adminCoursesRouter (+7 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.24
Nodes (10): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), adminContentRouter, adminCourseStudentsRouter, exportRateStore (+2 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.12
Nodes (17): EnrollPanelProps, ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, CourseEnrollmentStatusDto, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema (+9 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.15
Nodes (12): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto (+4 more)

### Community 27 - "frontend/src/types/index.ts"
Cohesion: 0.06
Nodes (28): LEVEL_OPTIONS, CourseOverviewTab(), load(), formatDate(), AdminCourseDetailPage(), instant, EnrollPanel(), handleEnroll() (+20 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.06
Nodes (47): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+39 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "cn"
Cohesion: 0.16
Nodes (15): instant, MyResultsPage(), InfoBanner(), InfoBannerProps, CourseDetailTabs(), ModuleAccordion(), formatSubmittedAt(), MyResultsView() (+7 more)

### Community 31 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.12
Nodes (15): courseCardDtoSchema, courseDetailDtoSchema, CourseEnrollmentStatusDto, courseEnrollmentStatusDtoSchema, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema, CourseModuleDetailDto (+7 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.13
Nodes (8): ExamsController, examsController, ExamsRepository, examsRepository, ExamsService, examsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "backend/src/types/constants.ts"
Cohesion: 0.15
Nodes (15): courseStudentsController, courseStudentsService, ACTIVE_WINDOW_DAYS, COURSE_LEVELS, COURSE_STATUSES, CourseStatus, DOC_STATUSES, EXAM_STATUSES (+7 more)

### Community 37 - "AppError"
Cohesion: 0.26
Nodes (6): exportRateLimit(), AdminExamsService, mapExamToDto(), AdminExamDto, AdminExamRowDto, AppError

### Community 38 - "backend/src/types/dto/admin-course.ts"
Cohesion: 0.22
Nodes (12): adminCoursesController, adminCoursesService, CourseLevel, adminCourseListQuerySchema, AdminCourseRowDto, createCourseReqSchema, AdminCourseOverviewDto, updateCourseReqSchema (+4 more)

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.17
Nodes (12): MyCourseRowProps, ContentType, CompleteResultDto, LearnExamDto, LearnLessonDto, LearnModuleDto, MyCourseDto, MyCoursesQuery (+4 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "backend/src/types/dto/exam.ts"
Cohesion: 0.25
Nodes (7): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema, submitAttemptReqSchema

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, SEED_IDS, ADR-0018, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.27
Nodes (7): prisma, CreateUserData, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, progressRepository, @prisma/client

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.15
Nodes (16): AuthLayout(), ClientLayout(), AuthSplitLayout(), ClientShell(), ClientShellProps, NavbarShellFallback(), NAV_LINKS, Navbar() (+8 more)

### Community 45 - "react"
Cohesion: 0.10
Nodes (28): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, instant, LearnLessonPage() (+20 more)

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

### Community 52 - "backend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 53 - "frontend/src/types/dto/common.ts"
Cohesion: 0.50
Nodes (3): ApiEnvelope, ApiError, PaginationMeta

### Community 56 - "attempts.service.ts"
Cohesion: 0.13
Nodes (8): AttemptsRepository, attemptsRepository, AttemptsService, attemptsService, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore()

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.07
Nodes (31): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signAuthToken(), signToken, verifyToken, hashPassword() (+23 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.21
Nodes (12): examStatsController, examStatsRepository, examStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema (+4 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.16
Nodes (16): adminExamsController, adminExamsRepository, adminExamsService, AdminOptionDto, AdminQuestionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema (+8 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.20
Nodes (15): FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), CourseCard(), CourseFilterSidebarProps, StatStrip(), StatStripProps (+7 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.31
Nodes (9): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton(), getCourseDetail() (+1 more)

### Community 69 - "backend/src/types/errors.ts"
Cohesion: 0.23
Nodes (7): AdminCoursesService, AdminCourseDto, AdminCourseListQuery, CreateCourseReq, UpdateCourseReq, ERROR_CODES, ADR-0018

### Community 70 - "admin-stats.http.ts"
Cohesion: 0.18
Nodes (13): AttemptReviewProps, apiClient, ExamStatsMeta, ExamStatsResponse, getAdminExamStats(), AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery (+5 more)

### Community 71 - "api-client.ts"
Cohesion: 0.22
Nodes (13): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+5 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.29
Nodes (8): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, getAdminAttemptReview(), getAdminStudentExamAttempts()

### Community 77 - "(client)/courses/page.tsx"
Cohesion: 0.24
Nodes (7): CoursesPage(), CoursesResults(), PageProps, CourseFilterSidebar(), Pagination(), PaginationProps, listCourses()

### Community 78 - "CourseSkeletons.tsx"
Cohesion: 0.38
Nodes (8): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton(), SkeletonProps

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.31
Nodes (8): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), formatDateTime(), OPTION_LETTERS, getMyAttempt()

### Community 82 - "catalog.http.ts"
Cohesion: 0.29
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 83 - "backend/src/types/dto/admin-content.ts"
Cohesion: 0.17
Nodes (18): adminContentController, adminContentService, CONTENT_TYPES, DocStatus, AdminCourseStructureDto, CreateLessonReq, createLessonReqSchema, CreateModuleReq (+10 more)

### Community 84 - "express"
Cohesion: 0.26
Nodes (5): AttemptsController, attemptsController, meAttemptsRouter, examsRouter, express

### Community 86 - "nav.ts"
Cohesion: 0.22
Nodes (7): RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, Role, Express, Request

### Community 87 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ERROR_CODES, ADR-0018

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 91 - "upload.ts"
Cohesion: 0.17
Nodes (8): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.16
Nodes (18): CourseStudentsMeta, CourseStudentsResponse, ACTIVE_WINDOW_DAYS, COURSE_STATUSES, CourseLevel, CourseStatus, DOC_STATUSES, EXAM_STATUSES (+10 more)

### Community 95 - "CourseStudentsRepository"
Cohesion: 0.18
Nodes (3): CourseStudentsRepository, RawCourseStudentRow, LearningStatus

### Community 96 - "auth.routes.ts"
Cohesion: 0.40
Nodes (4): authController, authRouter, loginLimiter, registerLimiter

### Community 97 - "courses.routes.ts"
Cohesion: 0.22
Nodes (6): CoursesController, coursesController, coursesRouter, coursesService, enrollmentsController, listCoursesQuerySchema

### Community 98 - "CourseDetailShell"
Cohesion: 0.25
Nodes (10): CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), AdminCourseDetailLayout(), instant, updateCourse() (+2 more)

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.31
Nodes (9): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+1 more)

### Community 101 - "app/layout.tsx"
Cohesion: 0.33
Nodes (5): inter, metadata, RootLayout(), authenticated(), AuthProvider()

## Knowledge Gaps
- **8 isolated node(s):** `ADR-0018`, `ADR-0018`, `ADR-0013`, `ADR-0018`, `ADR-0008` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 561 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `exams.service.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/dto/admin-topic.ts`, `backend/src/types/errors.ts`, `progress.service.ts`, `course-students.service.ts`, `courses.service.ts`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `backend/src/types/dto/admin-content.ts`, `attempts.service.ts`, `isPassed`, `upload.ts`, `auth/auth.service.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0018`, `ADR-0013` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `react` connect `LearnLessonView.tsx` to `cn`, `MyCoursesView.tsx`, `react`, `Button.tsx`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/index.ts`, `AdminExamsView.tsx`, `cn`, `frontend/package.json`, `react`, `dependencies`, `AdminTopicsView`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `AdminStudentAttemptView.tsx`, `(client)/courses/page.tsx`, `AttemptReviewPageClient.tsx`, `AdminCoursesView`, `CourseDetailShell`, `CourseStudentsTab.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07020408163265306 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `auth.routes.ts`, `courses.routes.ts`, `backend/src/types/dto/admin-exam.ts`, `exams.service.ts`, `backend/src/types/constants.ts`, `backend/src/types/dto/admin-topic.ts`, `backend/src/types/dto/admin-course.ts`, `progress.service.ts`, `dependencies`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `backend/src/types/dto/admin-content.ts`, `express`, `backend/package.json`, `auth/auth.service.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `backend/src/types/dto/admin-topic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._