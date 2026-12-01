# Graph Report - Devlearn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1152 nodes · 2498 edges · 66 communities (50 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a4649d75`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppError
- AdminCoursesView.tsx
- cn
- LearnLessonView.tsx
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- progress.service.ts
- react
- Button.tsx
- Navbar.tsx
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
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- next
- [courseId]/page.tsx
- @prisma/client
- kb_lint.py
- AdminLoginForm
- useAuth
- AdminContentController
- (client)/page.tsx
- devDependencies
- scripts
- frontend/src/types/index.ts
- AdminCoursesRepository
- courses.routes.ts
- backend/src/types/dto/auth.ts
- frontend/package.json
- CourseSkeletons.tsx
- seed.ts
- upload.ts
- catalog.http.ts
- CoursesRepository
- dependencies
- scripts
- allowScripts
- AuthRepository
- eslint.config.mjs
- vitest.config.ts
- backend/src/types/dto/common.ts
- frontend/src/types/dto/common.ts
- @types/node
- typescript
- (panel)/page.tsx
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- @testing-library/user-event@^14.6.12
- vitest@^5.1.0
- sync-types.sh

## God Nodes (most connected - your core abstractions)
1. `react` - 50 edges
2. `AppError` - 45 edges
3. `cn()` - 42 edges
4. `AdminLessonsView()` - 34 edges
5. `next` - 32 edges
6. `Role` - 30 edges
7. `useAuth()` - 29 edges
8. `AdminContentRepository` - 24 edges
9. `AdminCoursesView()` - 22 edges
10. `Button()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `RoleGateProps` --references--> `Role`  [EXTRACTED]
  frontend/src/features/auth/guards.tsx → frontend/src/types/constants.ts
- `loadCourses()` --calls--> `listAdminCourses()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/AdminLessonsView.tsx → frontend/src/services/http/admin-course.http.ts
- `eslint@^9` --declares--> `eslint`  [EXTRACTED]
  frontend/package.json → backend/package.json
- `@types/node@^20` --declares--> `@types/node`  [EXTRACTED]
  frontend/package.json → backend/package.json

## Import Cycles
- None detected.

## Communities (66 total, 16 thin omitted)

### Community 0 - "AppError"
Cohesion: 0.05
Nodes (51): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), adminContentRepository, AdminContentService (+43 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.05
Nodes (64): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), handleOpenEdit(), handleToggleStatus(), loadTopics(), LEVEL_OPTIONS (+56 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (59): AdminLessonsView(), handleAddLessonSubmit(), handleConfirmDelete(), handleFileUpload(), handleModuleModalSubmit(), handleMoveLesson(), handleMoveModule(), handleRemoveFile() (+51 more)

### Community 3 - "LearnLessonView.tsx"
Cohesion: 0.07
Nodes (39): instant, MyCoursesPage(), instant, LearnLessonPage(), PageProps, LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow() (+31 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.06
Nodes (18): TopicsController, TopicsRepository, topicsRepository, slugify(), TopicsService, topicsService, TOPIC_ICON_KEYS, AdminTopicDto (+10 more)

### Community 5 - "auth-context.tsx"
Cohesion: 0.07
Nodes (29): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, AuthContextValue, authenticated(), AuthProvider() (+21 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.08
Nodes (17): ProgressController, ProgressRepository, ProgressService, progressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto (+9 more)

### Community 7 - "react"
Cohesion: 0.12
Nodes (27): AdminLoginField, LoginField, INITIAL_VALUES, RegisterField, Alert(), AlertProps, AlertTone, TONE_CLASSES (+19 more)

### Community 8 - "Button.tsx"
Cohesion: 0.10
Nodes (27): AdminPanelLayout(), instant, instant, LearnLayout(), AdminShell(), Button(), ButtonProps, ButtonSize (+19 more)

### Community 9 - "Navbar.tsx"
Cohesion: 0.11
Nodes (19): AuthLayout(), ClientLayout(), AdminShellProps, NAV_GROUPS, NavGroup, NavItem, AuthSplitLayout(), ClientShell() (+11 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.15
Nodes (21): AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone, LoginView() (+13 more)

### Community 11 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.10
Nodes (21): coursesRepository, ListCoursesParams, CoursesService, CourseLevel, CourseCardDto, courseCardDtoSchema, CourseDetailDto, courseDetailDtoSchema (+13 more)

### Community 12 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, cloudinary@^2.11.0, cookie-parser@^1.4.7, cors@^2.8.6, dotenv@^18.0.10, express@^5.3.0, express-rate-limit@^8.7.4, helmet@^8.3.0 (+15 more)

### Community 14 - "devDependencies"
Cohesion: 0.09
Nodes (21): devDependencies, dotenv-cli@^11.1.0, prettier@^3.10.1, prisma@^6.19.3, tsx@^4.23.15, @types/express@^5.0.6, @types/jsonwebtoken@^9.0.10, @types/multer@^2.3.0 (+13 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "backend/src/types/errors.ts"
Cohesion: 0.15
Nodes (8): EnrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, EnrollResultDto, ERROR_CODES, ADR-0018

### Community 17 - "app.ts"
Cohesion: 0.18
Nodes (11): createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler(), progressController (+3 more)

### Community 18 - "jwt.ts"
Cohesion: 0.16
Nodes (11): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authService (+3 more)

### Community 19 - "authenticate.ts"
Cohesion: 0.17
Nodes (14): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), authController, authRouter, loginLimiter (+6 more)

### Community 20 - "express"
Cohesion: 0.18
Nodes (9): PublicController, publicController, PublicRepository, publicRepository, publicRouter, PublicService, publicService, PublicStatsDto (+1 more)

### Community 21 - "api-client.ts"
Cohesion: 0.18
Nodes (13): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+5 more)

### Community 22 - "auth/auth.service.ts"
Cohesion: 0.24
Nodes (9): signAuthToken(), hashPassword(), verifyPassword(), AuthResult, AuthService, toUserDto(), LoginRequestDto, RegisterRequestDto (+1 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.14
Nodes (15): ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema (+7 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, supertest@^7.3.2, @types/cookie-parser@^1.4.10, @types/cors@^2.8.19, keywords, license, main (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "next"
Cohesion: 0.19
Nodes (9): nextConfig, CoursesPage(), CoursesResults(), PageProps, CourseFilterSidebar(), Pagination(), PaginationProps, listCourses() (+1 more)

### Community 27 - "[courseId]/page.tsx"
Cohesion: 0.25
Nodes (11): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+3 more)

### Community 28 - "@prisma/client"
Cohesion: 0.26
Nodes (7): prisma, authRepository, CreateUserData, AdminCourseListFilter, adminCoursesRepository, progressRepository, @prisma/client

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "AdminLoginForm"
Cohesion: 0.26
Nodes (14): AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginForm(), attempt(), handleChange(), handleSubmit() (+6 more)

### Community 31 - "useAuth"
Cohesion: 0.21
Nodes (11): EnrollPanel(), handleEnroll(), EnrollPanelProps, RoleGuard(), RoleGuardProps, useAuth(), enrollCourse(), Role (+3 more)

### Community 33 - "(client)/page.tsx"
Cohesion: 0.29
Nodes (11): FeaturedTopicsData(), HomePage(), PopularCoursesData(), StatStripData(), CourseCard(), StatStrip(), StatStripProps, TopicTile() (+3 more)

### Community 34 - "devDependencies"
Cohesion: 0.17
Nodes (12): eslint@^10.15.0, eslint, devDependencies, eslint@^9, jsdom@^31.0.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, vite@^8.3.8 (+4 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "frontend/src/types/index.ts"
Cohesion: 0.23
Nodes (7): CourseFilterSidebarProps, ICON_MAP, TopicTileProps, TopicDto, LABELS, SEED_IDS, ADR-0018

### Community 38 - "courses.routes.ts"
Cohesion: 0.22
Nodes (6): CoursesController, coursesController, coursesRouter, coursesService, enrollmentsController, listCoursesQuerySchema

### Community 39 - "backend/src/types/dto/auth.ts"
Cohesion: 0.20
Nodes (9): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, STUDENT_CODE_PATTERN (+1 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, @types/react@^19, @types/react-dom@^19, prettier, name, private, version, @types/react (+1 more)

### Community 41 - "CourseSkeletons.tsx"
Cohesion: 0.38
Nodes (8): CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton(), Skeleton(), SkeletonProps

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "upload.ts"
Cohesion: 0.25
Nodes (6): ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware, adminContentController, adminContentRouter

### Community 44 - "catalog.http.ts"
Cohesion: 0.28
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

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

### Community 54 - "@types/node"
Cohesion: 0.67
Nodes (3): @types/node@^26.6.6, @types/node, @types/node@^20

### Community 55 - "typescript"
Cohesion: 0.67
Nodes (3): typescript@^6.0.3, typescript, typescript@^5

## Knowledge Gaps
- **6 isolated node(s):** `ADR-0018`, `ADR-0008`, `ADR-0018`, `ADR-0018`, `ADR-0018` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 401 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminCoursesView.tsx`, `cn`, `LearnLessonView.tsx`, `(client)/page.tsx`, `frontend/src/types/index.ts`, `auth-context.tsx`, `frontend/package.json`, `Button.tsx`, `LoginView.tsx`, `Navbar.tsx`, `dependencies`, `frontend/src/types/dto/catalog.ts`, `next`, `[courseId]/page.tsx`, `useAuth`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0008`, `ADR-0018` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.05347985347985348 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `AppError`, `backend/src/types/dto/admin-topic.ts`, `courses.routes.ts`, `progress.service.ts`, `upload.ts`, `dependencies`, `backend/src/types/errors.ts`, `app.ts`, `jwt.ts`, `authenticate.ts`, `backend/package.json`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05017543859649123 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `AdminCoursesView.tsx`, `cn`, `(client)/page.tsx`, `frontend/src/types/index.ts`, `auth-context.tsx`, `LearnLessonView.tsx`, `react`, `frontend/package.json`, `Navbar.tsx`, `LoginView.tsx`, `Button.tsx`, `catalog.http.ts`, `dependencies`, `[courseId]/page.tsx`, `useAuth`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05829420970266041 - nodes in this community are weakly interconnected._