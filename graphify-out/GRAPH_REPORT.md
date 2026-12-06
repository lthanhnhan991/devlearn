# Graph Report - Devlearn  (2026-12-06)

## Corpus Check
- 205 files · ~127,770 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .drawio 11, (none) 6, .example 1)

## Summary
- 1491 nodes · 3212 edges · 97 communities (73 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b7bbc463`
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
- cn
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
- auth/auth.service.ts
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- AdminCoursesView.tsx
- AdminExamsView.tsx
- kb_lint.py
- MyResultsView.tsx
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
- jwt.ts
- exam-stats.service.ts
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
- AdminTopicsView.tsx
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
- backend/src/types/dto/auth.ts
- AuthRepository
- frontend/src/types/constants.ts
- frontend/src/types/index.ts
- isPassed
- EnrollPanel.tsx
- auth.routes.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 66 edges
2. `react` - 62 edges
3. `cn()` - 54 edges
4. `Role` - 44 edges
5. `next` - 40 edges
6. `AdminLessonsView()` - 34 edges
7. `useAuth()` - 33 edges
8. `express` - 29 edges
9. `AdminContentRepository` - 24 edges
10. `AdminExamsView()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `RoleGuard()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/components/shared/RoleGuard.tsx → frontend/src/features/auth/auth-context.tsx
- `fetchLesson()` --calls--> `getAdminLesson()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/[lessonId]/preview/AdminLessonPreviewView.tsx → frontend/src/services/http/admin-content.http.ts
- `AdminTopicsView()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/topics/AdminTopicsView.tsx → frontend/src/components/ui/Button.tsx
- `AdminTopicsView()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/topics/AdminTopicsView.tsx → frontend/src/features/auth/auth-context.tsx

## Import Cycles
- None detected.

## Communities (97 total, 24 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.14
Nodes (15): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), AdminContentService, DocStatus (+7 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.11
Nodes (16): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, COURSE_LEVELS, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema (+8 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (44): AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson(), handleMoveModule(), handleRemoveFile() (+36 more)

### Community 3 - "MyCoursesView.tsx"
Cohesion: 0.19
Nodes (15): instant, MyCoursesPage(), LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow(), MyCourseRowProps, MyCoursesView(), loadData() (+7 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (13): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, AdminTopicDto, CreateTopicReq (+5 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.07
Nodes (29): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, AuthContextValue, authenticated(), AuthProvider() (+21 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.07
Nodes (18): ProgressController, ProgressRepository, progressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto (+10 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (35): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+27 more)

### Community 8 - "Button.tsx"
Cohesion: 0.14
Nodes (18): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, getAdminNavGroups(), useAuth() (+10 more)

### Community 9 - "cn"
Cohesion: 0.13
Nodes (15): formatDuration(), LessonSidebar(), LessonSidebarProps, AlertProps, AlertTone, TONE_CLASSES, ErrorStateProps, SkeletonProps (+7 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.07
Nodes (25): CoursesController, coursesController, CoursesRepository, coursesRepository, CoursesService, coursesService, COURSE_LEVELS, CourseCardDto (+17 more)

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
Cohesion: 0.11
Nodes (12): ALLOWED_MIME_TYPES, storage, uploadDir, EnrollmentsController, enrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService (+4 more)

### Community 17 - "app.ts"
Cohesion: 0.14
Nodes (15): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), coursesRouter (+7 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.16
Nodes (15): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), uploadMiddleware, adminContentController, adminContentRouter (+7 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.12
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 22 - "auth/auth.service.ts"
Cohesion: 0.24
Nodes (9): signAuthToken(), hashPassword(), verifyPassword(), AuthResult, AuthService, toUserDto(), LoginRequestDto, RegisterRequestDto (+1 more)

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
Nodes (11): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto, submitAnswerItemSchema (+3 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.06
Nodes (49): AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant, AdminExamsView(), handleChangeStatus() (+41 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "MyResultsView.tsx"
Cohesion: 0.43
Nodes (6): instant, MyResultsPage(), formatSubmittedAt(), MyResultsView(), load(), getMyExamResults()

### Community 31 - "AdminLessonsView.tsx"
Cohesion: 0.21
Nodes (10): AdminCourseDetailPlaceholderPage(), instant, ButtonProps, ButtonSize, ButtonStyleOptions, buttonStyles(), ButtonVariant, SIZE_CLASSES (+2 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.17
Nodes (6): ExamsRepository, examsRepository, ExamsService, examsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "backend/src/types/constants.ts"
Cohesion: 0.11
Nodes (16): ACTIVE_WINDOW_DAYS, CONTENT_TYPES, DOC_STATUSES, INACTIVE_DAYS, LEARNING_STATUSES, LearningStatus, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS (+8 more)

### Community 37 - "AppError"
Cohesion: 0.22
Nodes (10): AdminExamsService, mapExamToDto(), Role, AdminExamDto, AdminExamRowDto, AdminQuestionDto, AdminQuestionUpsertReq, CreateAdminExamReq (+2 more)

### Community 38 - "admin-courses.service.ts"
Cohesion: 0.19
Nodes (14): AdminCoursesService, adminCoursesService, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq (+6 more)

### Community 39 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.24
Nodes (8): ContentType, LearnLessonDto, LearnModuleDto, MyCoursesQuery, myCoursesQuerySchema, topicDtoSchema, TopicRefDto, topicRefDtoSchema

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "backend/src/types/dto/exam.ts"
Cohesion: 0.29
Nodes (6): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto, submitAnswerItemSchema

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.27
Nodes (7): prisma, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams, adminExamsRepository, @prisma/client

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.13
Nodes (18): AuthLayout(), ClientLayout(), AuthSplitLayout(), ClientShell(), ClientShellProps, NavbarShellFallback(), NAV_LINKS, Navbar() (+10 more)

### Community 45 - "react"
Cohesion: 0.14
Nodes (20): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, instant, LearnLessonPage() (+12 more)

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
Cohesion: 0.14
Nodes (7): AttemptsRepository, attemptsRepository, AttemptsService, ExamResultRowDto, SubmitAttemptReq, SubmitAttemptResultDto, computeScore()

### Community 62 - "jwt.ts"
Cohesion: 0.16
Nodes (11): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authService (+3 more)

### Community 63 - "exam-stats.service.ts"
Cohesion: 0.23
Nodes (11): examStatsRepository, examStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto (+3 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.22
Nodes (11): adminExamsService, EXAM_STATUSES, AdminOptionDto, adminQuestionOptionInputSchema, adminQuestionUpsertReqSchema, createAdminExamReqSchema, ReorderQuestionsReq, reorderQuestionsReqSchema (+3 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.23
Nodes (12): FeaturedTopicsData(), StatStripData(), CourseFilterSidebarProps, StatStrip(), StatStripProps, ICON_MAP, TopicTile(), TopicTileProps (+4 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.21
Nodes (12): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+4 more)

### Community 70 - "admin-stats.http.ts"
Cohesion: 0.25
Nodes (9): ExamStatsMeta, ExamStatsResponse, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto, StudentAttemptItemDto (+1 more)

### Community 71 - "api-client.ts"
Cohesion: 0.28
Nodes (10): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+2 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.27
Nodes (9): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, ErrorState(), getAdminAttemptReview() (+1 more)

### Community 77 - "(client)/courses/page.tsx"
Cohesion: 0.22
Nodes (9): CoursesPage(), CoursesResults(), PageProps, PopularCoursesData(), CourseCard(), CourseFilterSidebar(), Pagination(), PaginationProps (+1 more)

### Community 78 - "CourseSkeletons.tsx"
Cohesion: 0.47
Nodes (8): HomePage(), CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton()

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.27
Nodes (10): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), OPTION_LETTERS (+2 more)

### Community 82 - "catalog.http.ts"
Cohesion: 0.28
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 83 - "backend/src/types/dto/admin-content.ts"
Cohesion: 0.26
Nodes (10): adminContentService, AdminCourseStructureDto, createLessonReqSchema, createModuleReqSchema, ReorderLessonsReq, reorderLessonsReqSchema, ReorderModulesReq, reorderModulesReqSchema (+2 more)

### Community 84 - "express"
Cohesion: 0.16
Nodes (9): AttemptsController, attemptsController, meAttemptsRouter, attemptsService, ExamsController, examsController, examsRouter, submitAttemptReqSchema (+1 more)

### Community 86 - "nav.ts"
Cohesion: 0.20
Nodes (8): RoleGuard(), RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, Role, Express, Request

### Community 87 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ERROR_CODES, ADR-0018

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "backend/src/types/dto/auth.ts"
Cohesion: 0.20
Nodes (9): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, STUDENT_CODE_PATTERN (+1 more)

### Community 91 - "AuthRepository"
Cohesion: 0.22
Nodes (3): AuthRepository, authRepository, CreateUserData

### Community 92 - "frontend/src/types/constants.ts"
Cohesion: 0.25
Nodes (7): ACTIVE_WINDOW_DAYS, CONTENT_TYPES, DOC_STATUSES, INACTIVE_DAYS, LEARNING_STATUSES, LearningStatus, TopicIconKey

### Community 95 - "EnrollPanel.tsx"
Cohesion: 0.53
Nodes (5): EnrollPanel(), handleEnroll(), EnrollPanelProps, enrollCourse(), CourseEnrollmentStatusDto

### Community 96 - "auth.routes.ts"
Cohesion: 0.40
Nodes (4): authController, authRouter, loginLimiter, registerLimiter

## Knowledge Gaps
- **8 isolated node(s):** `ADR-0018`, `ADR-0013`, `ADR-0018`, `ADR-0018`, `ADR-0008` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 553 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `LearnLessonView.tsx` to `cn`, `MyCoursesView.tsx`, `auth-context.tsx`, `react`, `Button.tsx`, `cn`, `LoginView.tsx`, `ExamView.tsx`, `frontend/src/types/dto/catalog.ts`, `AdminCoursesView.tsx`, `AdminExamsView.tsx`, `MyResultsView.tsx`, `AdminLessonsView.tsx`, `frontend/package.json`, `react`, `dependencies`, `AdminTopicsView`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `AdminTopicsView.tsx`, `AdminStudentAttemptView.tsx`, `(client)/courses/page.tsx`, `AttemptReviewPageClient.tsx`, `nav.ts`, `AdminCoursesView`, `EnrollPanel.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0013`, `ADR-0018` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `admin-content.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `exams.service.ts`, `backend/src/types/dto/admin-topic.ts`, `admin-courses.service.ts`, `progress.service.ts`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `auth/auth.service.ts`, `attempts.service.ts`, `isPassed`, `jwt.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `auth.routes.ts`, `backend/src/types/dto/admin-exam.ts`, `backend/src/types/dto/admin-topic.ts`, `admin-courses.service.ts`, `progress.service.ts`, `backend/src/types/dto/catalog.ts`, `dependencies`, `backend/src/types/errors.ts`, `app.ts`, `authenticate.ts`, `backend/src/types/dto/admin-content.ts`, `express`, `backend/package.json`, `jwt.ts`, `exam-stats.service.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07910014513788098 - nodes in this community are weakly interconnected._