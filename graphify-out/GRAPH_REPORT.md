# Graph Report - Devlearn  (2026-12-01)

## Corpus Check
- 182 files · ~103,098 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .drawio 11, (none) 5, .example 1)

## Summary
- 1266 nodes · 2759 edges · 76 communities (53 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b412ef16`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-content.service.ts
- AdminCoursesView.tsx
- cn
- LearnLessonView.tsx
- ref_zod
- auth-context.tsx
- progress.service.ts
- react
- Button.tsx
- useAuth
- LoginView.tsx
- backend/src/types/dto/catalog.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- backend/src/types/errors.ts
- app.ts
- jwt.ts
- authenticate.ts
- express
- api-client.ts
- auth/auth.service.ts
- (client)/page.tsx
- backend/package.json
- compilerOptions
- ExamView.tsx
- [courseId]/page.tsx
- @prisma/client
- kb_lint.py
- AppError
- AdminLessonsView.tsx
- AdminContentController
- admin-courses.service.ts
- devDependencies
- scripts
- frontend/src/types/seed-ids.ts
- AdminCoursesRepository
- express
- backend/src/types/dto/auth.ts
- frontend/package.json
- auth-context.tsx
- seed.ts
- upload.ts
- cn
- react
- dependencies
- scripts
- allowScripts
- AuthRepository
- eslint.config.mjs
- vitest.config.ts
- backend/src/types/dto/common.ts
- frontend/src/types/dto/common.ts
- @types/node@^20
- TopicsRepository
- backend/src/types/dto/exam.ts
- (panel)/page.tsx
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- backend/src/types/constants.ts
- AttemptReviewPageClient.tsx
- sync-types.sh
- AdminCoursesController
- TopicsController
- app/layout.tsx
- TextField.tsx
- dotenv-cli@^11.1.0
- @types/cors@^2.8.19
- vitest@^5.1.0
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19

## God Nodes (most connected - your core abstractions)
1. `react` - 56 edges
2. `AppError` - 51 edges
3. `cn()` - 48 edges
4. `next` - 36 edges
5. `AdminLessonsView()` - 34 edges
6. `useAuth()` - 33 edges
7. `Role` - 30 edges
8. `express` - 25 edges
9. `AdminContentRepository` - 24 edges
10. `AdminCoursesView()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `loadCourses()` --calls--> `listAdminCourses()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/AdminLessonsView.tsx → frontend/src/services/http/admin-course.http.ts
- `RoleGuard()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/components/shared/RoleGuard.tsx → frontend/src/features/auth/auth-context.tsx
- `createApp()` --indirect_call--> `errorHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts

## Import Cycles
- None detected.

## Communities (76 total, 23 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.13
Nodes (20): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), adminContentService, DocStatus, AdminModuleDto, CreateLessonReq (+12 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.10
Nodes (34): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), handleOpenEdit(), handleToggleStatus(), loadTopics(), LEVEL_OPTIONS (+26 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (42): AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson(), handleMoveModule(), handleRemoveFile() (+34 more)

### Community 3 - "LearnLessonView.tsx"
Cohesion: 0.06
Nodes (46): instant, MyCoursesPage(), instant, LearnLessonPage(), PageProps, LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow() (+38 more)

### Community 4 - "ref_zod"
Cohesion: 0.16
Nodes (15): topicsRepository, slugify(), TopicsService, topicsService, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema (+7 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.10
Nodes (18): AuthContextValue, AuthState, AuthService, AuthResponseData, getMe, ROLES, AuthResponseDto, authResponseSchema (+10 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.08
Nodes (17): ProgressController, ProgressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto (+9 more)

### Community 7 - "react"
Cohesion: 0.13
Nodes (34): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+26 more)

### Community 8 - "Button.tsx"
Cohesion: 0.10
Nodes (23): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), AdminShellProps, NAV_GROUPS, NavGroup (+15 more)

### Community 9 - "useAuth"
Cohesion: 0.27
Nodes (7): NAV_LINKS, Navbar(), NavLinks(), NavLinksFallback(), UserMenu(), useAuth(), getInitials()

### Community 10 - "LoginView.tsx"
Cohesion: 0.09
Nodes (32): AdminLoginPage(), metadata, AuthLayout(), LoginPage(), metadata, ClientLayout(), AdminLoginView(), AuthCardSkeleton() (+24 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.07
Nodes (25): CoursesController, coursesController, CoursesRepository, coursesRepository, CoursesService, coursesService, COURSE_LEVELS, CourseCardDto (+17 more)

### Community 12 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0, jsonwebtoken@^9.0.3 (+13 more)

### Community 14 - "devDependencies"
Cohesion: 0.09
Nodes (21): devDependencies, eslint@^10.15.0, prettier@^3.10.1, supertest@^7.3.2, tsx@^4.23.15, @types/cookie-parser@^1.4.10, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10 (+13 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "backend/src/types/errors.ts"
Cohesion: 0.11
Nodes (13): authController, authRouter, loginLimiter, registerLimiter, EnrollmentsController, enrollmentsController, EnrollmentsRepository, enrollmentsRepository (+5 more)

### Community 17 - "app.ts"
Cohesion: 0.15
Nodes (14): dotenv@^18.0.10, createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler() (+6 more)

### Community 18 - "jwt.ts"
Cohesion: 0.23
Nodes (6): getAuthCookieOptions(), getClearAuthCookieOptions(), AuthController, authService, loginRequestSchema, registerRequestSchema

### Community 19 - "authenticate.ts"
Cohesion: 0.16
Nodes (15): AUTH_COOKIE_NAME, AuthJwtPayload, signToken, verifyAuthToken(), verifyToken, authenticate(), extractToken(), optionalAuthenticate() (+7 more)

### Community 20 - "express"
Cohesion: 0.19
Nodes (8): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto

### Community 21 - "api-client.ts"
Cohesion: 0.08
Nodes (31): AdminTopicsView(), fetchTopics(), handleConfirmDelete(), handleMove(), handleNameChange(), handleSubmit(), handleToggleActive(), slugify() (+23 more)

### Community 22 - "auth/auth.service.ts"
Cohesion: 0.24
Nodes (9): signAuthToken(), hashPassword(), verifyPassword(), AuthResult, AuthService, toUserDto(), LoginRequestDto, RegisterRequestDto (+1 more)

### Community 23 - "(client)/page.tsx"
Cohesion: 0.05
Nodes (54): CoursesPage(), CoursesResults(), PageProps, FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), CourseCard() (+46 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, prisma@^6.19.3, @types/node@^26.6.6, @types/supertest@^7.2.1, @types/node, keywords, license (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "ExamView.tsx"
Cohesion: 0.10
Nodes (23): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions, getExam(), getExamQuestions() (+15 more)

### Community 27 - "[courseId]/page.tsx"
Cohesion: 0.19
Nodes (12): nextConfig, CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+4 more)

### Community 28 - "@prisma/client"
Cohesion: 0.23
Nodes (9): prisma, authRepository, CreateUserData, adminContentRepository, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams, progressRepository (+1 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "AppError"
Cohesion: 0.23
Nodes (7): destroyFromCloudinary(), resolveCloudinaryResourceType(), AdminContentService, Role, AdminCourseStructureDto, AdminLessonDto, AppError

### Community 31 - "AdminLessonsView.tsx"
Cohesion: 0.24
Nodes (12): EnrollPanel(), handleEnroll(), Button(), ButtonProps, ButtonSize, ButtonStyleOptions, buttonStyles(), ButtonVariant (+4 more)

### Community 33 - "admin-courses.service.ts"
Cohesion: 0.19
Nodes (14): AdminCoursesService, adminCoursesService, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq (+6 more)

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 38 - "express"
Cohesion: 0.16
Nodes (9): AttemptsController, attemptsController, meAttemptsRouter, attemptsService, ExamsController, examsController, examsRouter, submitAttemptReqSchema (+1 more)

### Community 39 - "backend/src/types/dto/auth.ts"
Cohesion: 0.20
Nodes (9): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, STUDENT_CODE_PATTERN (+1 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "auth-context.tsx"
Cohesion: 0.16
Nodes (14): COLOR_PRESETS, ICON_MAP, instant, MyResultsPage(), formatSubmittedAt(), MyResultsView(), load(), ANONYMOUS (+6 more)

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "upload.ts"
Cohesion: 0.25
Nodes (6): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, adminContentController, adminContentRouter

### Community 44 - "cn"
Cohesion: 0.19
Nodes (11): CourseDetailTabs(), ModuleAccordion(), formatDuration(), LessonSidebar(), LessonSidebarProps, AlertProps, AlertTone, TONE_CLASSES (+3 more)

### Community 45 - "react"
Cohesion: 0.22
Nodes (13): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, LearnLessonViewProps, extractYouTubeId() (+5 more)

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

### Community 56 - "backend/src/types/dto/exam.ts"
Cohesion: 0.07
Nodes (21): AttemptsRepository, attemptsRepository, AttemptsService, ExamsRepository, examsRepository, ExamsService, examsService, AttemptReviewDto (+13 more)

### Community 62 - "backend/src/types/constants.ts"
Cohesion: 0.15
Nodes (9): CONTENT_TYPES, DOC_STATUSES, EXAM_STATUSES, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, TopicIconKey, Express, Request (+1 more)

### Community 63 - "AttemptReviewPageClient.tsx"
Cohesion: 0.27
Nodes (10): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), OPTION_LETTERS (+2 more)

### Community 68 - "app/layout.tsx"
Cohesion: 0.33
Nodes (5): inter, metadata, RootLayout(), authenticated(), AuthProvider()

### Community 69 - "TextField.tsx"
Cohesion: 0.38
Nodes (5): ErrorStateProps, FieldTone, INPUT_TONE_CLASSES, LABEL_CLASSES, TextFieldProps

## Knowledge Gaps
- **6 isolated node(s):** `ADR-0018`, `ADR-0008`, `ADR-0018`, `ADR-0018`, `ADR-0018` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 437 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `express` to `admin-content.service.ts`, `admin-courses.service.ts`, `ref_zod`, `progress.service.ts`, `upload.ts`, `dependencies`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `jwt.ts`, `authenticate.ts`, `express`, `backend/package.json`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0008`, `ADR-0018` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `admin-content.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `admin-content.service.ts`, `admin-courses.service.ts`, `ref_zod`, `progress.service.ts`, `upload.ts`, `backend/src/types/dto/catalog.ts`, `backend/src/types/errors.ts`, `app.ts`, `jwt.ts`, `authenticate.ts`, `auth/auth.service.ts`, `backend/src/types/dto/exam.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09615384615384616 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `AdminCoursesView.tsx`, `cn`, `LearnLessonView.tsx`, `TextField.tsx`, `react`, `frontend/package.json`, `Button.tsx`, `LoginView.tsx`, `auth-context.tsx`, `cn`, `useAuth`, `dependencies`, `api-client.ts`, `(client)/page.tsx`, `ExamView.tsx`, `[courseId]/page.tsx`, `AttemptReviewPageClient.tsx`, `AdminLessonsView.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07227891156462585 - nodes in this community are weakly interconnected._