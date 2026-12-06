# Graph Report - Devlearn  (2026-12-06)

## Corpus Check
- 205 files · ~127,178 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .drawio 11, (none) 6, .example 1)

## Summary
- 1482 nodes · 3220 edges · 88 communities (67 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f1ccdd7c`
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
- frontend/src/types/index.ts
- LoginView.tsx
- backend/src/types/dto/catalog.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- backend/src/types/errors.ts
- app.ts
- ExamView.tsx
- express
- express
- frontend/src/types/constants.ts
- auth/auth.service.ts
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- AdminCoursesView.tsx
- AdminExamsView.tsx
- kb_lint.py
- auth-context.tsx
- AdminLessonsView.tsx
- AdminContentController
- exams.service.ts
- devDependencies
- scripts
- backend/src/types/constants.ts
- AppError
- admin-courses.service.ts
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
- jwt.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
- TextField.tsx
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
- app/layout.tsx
- AttemptsController
- ExamStatsController
- CourseFilterSidebar.tsx
- frontend/src/types/errors.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 66 edges
2. `react` - 62 edges
3. `cn()` - 54 edges
4. `Role` - 44 edges
5. `next` - 40 edges
6. `AdminLessonsView()` - 34 edges
7. `useAuth()` - 33 edges
8. `express` - 29 edges
9. `AdminExamsView()` - 24 edges
10. `AdminContentRepository` - 24 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts
- `AdminExamRowDto` --references--> `ExamStatus`  [EXTRACTED]
  backend/src/types/dto/admin-exam.ts → backend/src/types/constants.ts
- `ExamStatsDto` --references--> `ExamStatus`  [EXTRACTED]
  backend/src/types/dto/admin-stats.ts → backend/src/types/constants.ts

## Import Cycles
- None detected.

## Communities (88 total, 21 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.14
Nodes (15): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), AdminContentService, DocStatus (+7 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.12
Nodes (15): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (43): AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson(), handleMoveModule(), handleRemoveFile() (+35 more)

### Community 3 - "MyCoursesView.tsx"
Cohesion: 0.22
Nodes (12): nextConfig, instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCoursesView(), loadData() (+4 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (19): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+11 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.09
Nodes (20): AuthContextValue, AuthState, AuthService, authHttp, AuthResponseData, getMe, authService, ROLES (+12 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.07
Nodes (18): ProgressController, ProgressRepository, progressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto (+10 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (35): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+27 more)

### Community 8 - "Button.tsx"
Cohesion: 0.13
Nodes (19): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, ErrorState(), getAdminNavGroups() (+11 more)

### Community 9 - "frontend/src/types/index.ts"
Cohesion: 0.11
Nodes (15): COLOR_PRESETS, ICON_MAP, InfoBanner(), InfoBannerProps, OPTION_LETTERS, CourseDetailTabs(), ModuleAccordion(), ICON_MAP (+7 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.15
Nodes (20): AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone, LoginView() (+12 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.06
Nodes (28): CoursesController, coursesController, CoursesRepository, coursesRepository, coursesRouter, CoursesService, coursesService, enrollmentsController (+20 more)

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
Cohesion: 0.15
Nodes (8): EnrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, EnrollResultDto, ERROR_CODES, ADR-0018

### Community 17 - "app.ts"
Cohesion: 0.18
Nodes (11): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), progressController (+3 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "express"
Cohesion: 0.11
Nodes (21): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), attemptsController, meAttemptsRouter, adminCoursesController (+13 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "frontend/src/types/constants.ts"
Cohesion: 0.06
Nodes (40): AdminTopicsView(), fetchTopics(), handleConfirmDelete(), handleMove(), handleNameChange(), handleSubmit(), handleToggleActive(), slugify() (+32 more)

### Community 22 - "auth/auth.service.ts"
Cohesion: 0.05
Nodes (32): signAuthToken(), hashPassword(), verifyPassword(), prisma, AuthRepository, authRepository, CreateUserData, AuthResult (+24 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.10
Nodes (19): EnrollPanelProps, ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, CourseEnrollmentStatusDto, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema (+11 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, eslint@^10.15.0, @types/node@^26.6.6, @types/supertest@^7.2.1, eslint, @types/node, keywords (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.13
Nodes (14): ExamStatus, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto (+6 more)

### Community 27 - "AdminCoursesView.tsx"
Cohesion: 0.09
Nodes (7): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), LEVEL_OPTIONS, AdminCoursesPage(), instant

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.06
Nodes (46): AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant, AdminExamsView(), handleChangeStatus() (+38 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "auth-context.tsx"
Cohesion: 0.12
Nodes (17): instant, MyResultsPage(), EnrollPanel(), handleEnroll(), formatSubmittedAt(), MyResultsView(), load(), UserMenu() (+9 more)

### Community 31 - "AdminLessonsView.tsx"
Cohesion: 0.21
Nodes (10): AdminCourseDetailPlaceholderPage(), instant, ButtonProps, ButtonSize, ButtonStyleOptions, buttonStyles(), ButtonVariant, SIZE_CLASSES (+2 more)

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
Cohesion: 0.10
Nodes (20): adminContentService, ACTIVE_WINDOW_DAYS, CONTENT_TYPES, DOC_STATUSES, EXAM_STATUSES, INACTIVE_DAYS, LEARNING_STATUSES, LearningStatus (+12 more)

### Community 37 - "AppError"
Cohesion: 0.27
Nodes (6): AdminExamsService, mapExamToDto(), Role, AdminCourseStructureDto, AdminExamDto, AppError

### Community 38 - "admin-courses.service.ts"
Cohesion: 0.20
Nodes (13): AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq, createCourseReqSchema (+5 more)

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.22
Nodes (9): MyCourseRowProps, apiClient, learningService, CompleteResultDto, LearnModuleDto, MyCourseDto, MyCoursesQuery, myCoursesQuerySchema (+1 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "backend/src/types/dto/exam.ts"
Cohesion: 0.22
Nodes (8): attemptsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema, submitAttemptReqSchema

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "upload.ts"
Cohesion: 0.25
Nodes (6): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, adminContentController, adminContentRouter

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.10
Nodes (30): AuthLayout(), ClientLayout(), instant, LearnLessonPage(), PageProps, AuthSplitLayout(), ClientShell(), ClientShellProps (+22 more)

### Community 45 - "react"
Cohesion: 0.24
Nodes (11): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, extractYouTubeId(), LessonViewer() (+3 more)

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
Cohesion: 0.28
Nodes (7): attemptsRepository, AttemptsService, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore(), isPassed()

### Community 62 - "jwt.ts"
Cohesion: 0.15
Nodes (12): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authController (+4 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.19
Nodes (12): examStatsRepository, ExamStatsService, examStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema (+4 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.18
Nodes (15): adminExamsService, AdminExamRowDto, AdminOptionDto, AdminQuestionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema, CreateAdminExamReq (+7 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.27
Nodes (12): FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), CourseCard(), StatStrip(), StatStripProps, TopicTile() (+4 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.26
Nodes (10): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton(), getCourseDetail() (+2 more)

### Community 69 - "TextField.tsx"
Cohesion: 0.38
Nodes (5): ErrorStateProps, FieldTone, INPUT_TONE_CLASSES, LABEL_CLASSES, TextFieldProps

### Community 70 - "admin-stats.http.ts"
Cohesion: 0.22
Nodes (11): AttemptReviewProps, ExamStatsMeta, ExamStatsResponse, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto (+3 more)

### Community 71 - "api-client.ts"
Cohesion: 0.28
Nodes (10): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+2 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.29
Nodes (8): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, getAdminAttemptReview(), getAdminStudentExamAttempts()

### Community 77 - "(client)/courses/page.tsx"
Cohesion: 0.25
Nodes (6): CoursesPage(), CoursesResults(), PageProps, CourseFilterSidebar(), Pagination(), PaginationProps

### Community 78 - "CourseSkeletons.tsx"
Cohesion: 0.38
Nodes (8): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton(), SkeletonProps

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.36
Nodes (7): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), formatDateTime(), getMyAttempt()

### Community 82 - "catalog.http.ts"
Cohesion: 0.29
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 83 - "app/layout.tsx"
Cohesion: 0.33
Nodes (5): inter, metadata, RootLayout(), authenticated(), AuthProvider()

### Community 86 - "CourseFilterSidebar.tsx"
Cohesion: 0.50
Nodes (4): CourseFilterSidebarProps, TopicTileProps, COURSE_LEVELS, TopicDto

### Community 87 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ERROR_CODES, ADR-0018

## Knowledge Gaps
- **8 isolated node(s):** `ADR-0018`, `ADR-0013`, `ADR-0013`, `ADR-0018`, `ADR-0018` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 541 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `LearnLessonView.tsx` to `cn`, `MyCoursesView.tsx`, `react`, `Button.tsx`, `frontend/src/types/index.ts`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/constants.ts`, `AdminCoursesView.tsx`, `AdminExamsView.tsx`, `auth-context.tsx`, `AdminLessonsView.tsx`, `frontend/package.json`, `react`, `dependencies`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `TextField.tsx`, `AdminStudentAttemptView.tsx`, `(client)/courses/page.tsx`, `AttemptReviewPageClient.tsx`, `CourseFilterSidebar.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0013`, `ADR-0013` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `admin-content.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `exams.service.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/dto/admin-topic.ts`, `admin-courses.service.ts`, `progress.service.ts`, `upload.ts`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `express`, `auth/auth.service.ts`, `attempts.service.ts`, `jwt.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `backend/src/types/dto/admin-exam.ts`, `backend/src/types/constants.ts`, `backend/src/types/dto/admin-topic.ts`, `admin-courses.service.ts`, `progress.service.ts`, `backend/src/types/dto/exam.ts`, `upload.ts`, `dependencies`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `express`, `backend/package.json`, `jwt.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07102040816326531 - nodes in this community are weakly interconnected._