# Graph Report - Devlearn  (2026-12-13)

## Corpus Check
- 279 files · ~160,106 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .example 1, .toml 1)

## Summary
- 2078 nodes · 4653 edges · 132 communities (88 shown, 44 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e00b890`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Role
- AdminCoursesView.tsx
- AdminLessonsView
- backend/src/types/dto/admin-topic.ts
- auth-context.tsx
- progress.service.ts
- react
- guards.tsx
- backend/src/types/dto/admin-user.ts
- LoginView.tsx
- courses.service.ts
- dependencies
- AdminContentRepository
- devDependencies
- compilerOptions
- courses.routes.ts
- temp-password.ts
- ExamView.tsx
- authenticate.ts
- AdminStudentsView.tsx
- frontend/src/types/dto/admin-topic.ts
- AdminExamsRepository
- frontend/src/types/dto/catalog.ts
- backend/package.json
- compilerOptions
- frontend/src/types/dto/exam.ts
- CourseDetailShell.tsx
- AdminExamsView
- kb_lint.py
- staff.service.ts
- frontend/src/types/dto/admin-exam.ts
- exams.service.ts
- devDependencies
- scripts
- course-students.service.ts
- frontend/src/types/index.ts
- AdminContentController
- frontend/package.json
- backend/src/types/dto/catalog.ts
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
- ProgressRepository
- admin-content.http.ts
- @types/node@^20
- prettier@^3.10.1
- students.service.ts
- frontend/src/types/dto/admin-user.ts
- backend/src/types/constants.ts
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- auth/auth.service.ts
- AdminStudentProfileView.tsx
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- admin-stats.http.ts
- admin-courses.service.ts
- useAuth
- api-client.ts
- AdminExamsController
- tailwindcss@4.3.3
- @tailwindcss/turbopack@4.3.3
- @types/react-dom@^19
- AdminStudentAttemptView.tsx
- ResetPasswordDialog.tsx
- AttemptReviewPageClient.tsx
- users.service.ts
- frontend/src/types/dto/learning.ts
- admin-content.service.ts
- exam-stats.service.ts
- AdminLessonsView.tsx
- auth/auth.service.ts
- backend/src/types/dto/admin-topic.ts
- AdminCoursesRepository
- AdminCoursesView
- dashboard.service.ts
- upload.ts
- frontend/src/types/dto/admin-course-detail.ts
- AdminLessonPreviewView
- react
- course-students.controller.ts
- TopicsRepository
- progress.controller.ts
- file-validation.ts
- CourseStudentsTab.tsx
- ProgressService
- CoursesController
- getCourseStructure
- backend/src/types/dto/exam.ts
- frontend/src/types/dto/admin-student.ts
- AdminExamStatsView.tsx
- backend/src/types/dto/admin-user.ts
- frontend/src/types/seed-ids.ts
- useAuth
- TopicsController
- Button.tsx
- AdminExamsView.tsx
- AttemptsController
- frontend/src/types/errors.ts
- CoursesRepository
- typescript@^6.0.3
- vitest@^5.1.0
- public.controller.ts
- UsersRepository
- StudentsController

## God Nodes (most connected - your core abstractions)
1. `AppError` - 89 edges
2. `react` - 86 edges
3. `cn()` - 68 edges
4. `Role` - 62 edges
5. `next` - 47 edges
6. `buttonStyles()` - 40 edges
7. `express` - 39 edges
8. `useAuth()` - 37 edges
9. `AdminLessonsView()` - 34 edges
10. `Button()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `DashboardActor` --references--> `Role`  [EXTRACTED]
  backend/src/modules/dashboard/dashboard.service.ts → backend/src/types/constants.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/students/students.routes.ts → backend/src/types/errors.ts
- `createApp()` --indirect_call--> `notFoundHandler()`  [INFERRED]
  backend/src/app.ts → backend/src/middlewares/error-handler.ts

## Import Cycles
- None detected.

## Communities (132 total, 44 thin omitted)

### Community 0 - "Role"
Cohesion: 0.26
Nodes (6): destroyFromCloudinary(), resolveCloudinaryResourceType(), AdminContentService, Role, AdminLessonDto, AdminModuleDto

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.14
Nodes (15): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto, CreateCourseReq (+7 more)

### Community 2 - "AdminLessonsView"
Cohesion: 0.16
Nodes (13): AdminLessonsView(), handleConfirmDelete(), handleMoveLesson(), handleMoveModule(), handleRemoveFile(), handleSaveLesson(), AdminLessonsPage(), instant (+5 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.20
Nodes (7): topicsRepository, slugify(), TopicsService, AdminTopicDto, CreateTopicReq, UpdateTopicReq, TopicDto

### Community 5 - "auth-context.tsx"
Cohesion: 0.07
Nodes (29): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, AuthContextValue, authenticated(), AuthProvider() (+21 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.20
Nodes (15): progressRepository, progressService, ContentType, ExamStatus, CompleteResultDto, LearnExamDto, LearningSummaryDto, LearnLessonDto (+7 more)

### Community 7 - "react"
Cohesion: 0.12
Nodes (36): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+28 more)

### Community 8 - "guards.tsx"
Cohesion: 0.13
Nodes (18): AdminPanelLayout(), instant, AdminStaffPage(), instant, AdminStudentsPage(), instant, instant, LearnLayout() (+10 more)

### Community 9 - "backend/src/types/dto/admin-user.ts"
Cohesion: 0.15
Nodes (7): StaffController, staffController, StaffRepository, StaffService, staffService, createStaffReqSchema, listStaffQuerySchema

### Community 10 - "LoginView.tsx"
Cohesion: 0.15
Nodes (21): AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone, LoginView() (+13 more)

### Community 11 - "courses.service.ts"
Cohesion: 0.22
Nodes (9): coursesController, coursesRepository, CoursesService, coursesService, CourseCardDto, CourseDetailDto, CourseExamOutlineDto, ListCoursesQuery (+1 more)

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

### Community 18 - "ExamView.tsx"
Cohesion: 0.15
Nodes (5): ExamView(), ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.15
Nodes (22): allowedOrigins, MUTATING_METHODS, verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), attemptsController (+14 more)

### Community 20 - "AdminStudentsView.tsx"
Cohesion: 0.15
Nodes (17): AdminStudentsView(), handleExportCsv(), formatDateTime(), AdminPager(), AdminPagerProps, ApiError, downloadFileFromApi(), extractFilename() (+9 more)

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.13
Nodes (11): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+3 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.12
Nodes (15): COURSE_LEVELS, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema, courseModuleDetailDtoSchema (+7 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, dotenv-cli@^11.1.0, tsx@^4.23.15, @types/cors@^2.8.19, keywords, license, main (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.14
Nodes (12): AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamContentChangedDetails, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto, ExamResultRowDto (+4 more)

### Community 27 - "CourseDetailShell.tsx"
Cohesion: 0.11
Nodes (11): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), AdminCourseDetailLayout(), instant (+3 more)

### Community 28 - "AdminExamsView"
Cohesion: 0.08
Nodes (19): AdminExamsView(), handleConfirmDeleteQuestion(), handleCreateExam(), handleDeleteExam(), handleImportedQuestions(), handleMoveQuestion(), handleSaveSettings(), handleStatusChange() (+11 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 31 - "staff.service.ts"
Cohesion: 0.22
Nodes (10): hashPassword(), STAFF_ROLE_VALUES, STAFF_SELECT, StaffRecord, staffRepository, toStaffRowDto(), StaffRole, AdminStaffRowDto (+2 more)

### Community 32 - "frontend/src/types/dto/admin-exam.ts"
Cohesion: 0.07
Nodes (31): AdminExamDto, AdminExamRowDto, AdminOptionDto, AdminQuestionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema, CreateAdminExamReq (+23 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.13
Nodes (8): ExamsController, examsController, ExamsRepository, examsRepository, ExamsService, examsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "course-students.service.ts"
Cohesion: 0.13
Nodes (19): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES, courseStudentsRepository, CourseStudentsService, courseStudentsService, slugifyFilename() (+11 more)

### Community 37 - "frontend/src/types/index.ts"
Cohesion: 0.10
Nodes (20): nextConfig, Notice, PendingAction, PageProps, InfoBanner(), InfoBannerProps, StaffChanges, StaffRow() (+12 more)

### Community 40 - "frontend/package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, vite@^8.3.8, vitest@^5.1.0, prettier, vitest, name, private, version (+1 more)

### Community 41 - "backend/src/types/dto/catalog.ts"
Cohesion: 0.13
Nodes (14): COURSE_LEVELS, courseCardDtoSchema, courseDetailDtoSchema, CourseEnrollmentStatusDto, courseEnrollmentStatusDtoSchema, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema (+6 more)

### Community 42 - "seed.ts"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, prisma, ADR-0018, SEED_IDS, ADR-0018, bcryptjs

### Community 43 - "prisma.ts"
Cohesion: 0.13
Nodes (11): prisma, CourseStudentsRepository, RawCourseStudentRow, AdminCourseListFilter, adminCoursesRepository, ListCoursesParams, CourseCompletionRow, examDetailsInclude (+3 more)

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.14
Nodes (21): instant, MyCoursesPage(), instant, LearnLessonPage(), PageProps, LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow() (+13 more)

### Community 45 - "react"
Cohesion: 0.14
Nodes (16): AuthLayout(), ClientLayout(), AuthSplitLayout(), ClientShell(), ClientShellProps, NavbarShellFallback(), NAV_LINKS, Navbar() (+8 more)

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

### Community 53 - "admin-content.http.ts"
Cohesion: 0.14
Nodes (17): adminContentService, CONTENT_TYPES, AdminCourseStructureDto, AdminModuleDto, CreateLessonReq, createLessonReqSchema, CreateModuleReq, createModuleReqSchema (+9 more)

### Community 56 - "students.service.ts"
Cohesion: 0.09
Nodes (21): studentsController, RawAdminStudentRow, StudentsRepository, studentsRepository, StudentsService, studentsService, ACTIVE_WINDOW_DAYS, INACTIVE_DAYS (+13 more)

### Community 57 - "frontend/src/types/dto/admin-user.ts"
Cohesion: 0.05
Nodes (58): AdminDashboardView(), DashboardSkeleton(), SCOPE_TEXT, AdminDashboardPage(), instant, ACTION_PREFIX, ActivityTable(), ActivityTableProps (+50 more)

### Community 58 - "backend/src/types/constants.ts"
Cohesion: 0.07
Nodes (39): adminExamsService, ALLOWED_OPTION_KEYS, ALLOWED_QUESTION_KEYS, ALLOWED_ROOT_KEYS, ImportValidationResult, isPlainObject(), validateImportPayload(), CONTENT_TYPES (+31 more)

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.12
Nodes (15): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authController (+7 more)

### Community 63 - "AdminStudentProfileView.tsx"
Cohesion: 0.10
Nodes (28): AdminStaffView(), applyUpdate(), handleConfirmPending(), handleSave(), handleToggleStatus(), runInline(), setBusy(), parseRole() (+20 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.14
Nodes (17): adminExamsRepository, AdminExamsService, ExamWithDetails, mapExamToDto(), mapQuestionToDto(), ADR-0023, AdminExamDto, AdminExamRowDto (+9 more)

### Community 67 - "(client)/page.tsx"
Cohesion: 0.06
Nodes (46): CourseDetailContent(), CourseDetailPage(), PageProps, CoursesPage(), CoursesResults(), FeaturedTopicsData(), HomePage(), PopularCoursesData() (+38 more)

### Community 68 - "admin-stats.http.ts"
Cohesion: 0.22
Nodes (11): ExamStatsMeta, ExamStatsResponse, getAdminExamStats(), AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, examStatsQuerySchema, ExamStatsStudentRowDto (+3 more)

### Community 69 - "admin-courses.service.ts"
Cohesion: 0.12
Nodes (15): AdminCoursesController, adminCoursesController, AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 70 - "useAuth"
Cohesion: 0.43
Nodes (6): instant, MyResultsPage(), formatSubmittedAt(), MyResultsView(), load(), getMyExamResults()

### Community 71 - "api-client.ts"
Cohesion: 0.24
Nodes (11): apiClient, ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions (+3 more)

### Community 72 - "AdminExamsController"
Cohesion: 0.11
Nodes (4): AdminExamsController, adminExamsController, adminExamsRouter, importJsonParser

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.22
Nodes (11): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, ErrorState(), ErrorStateProps (+3 more)

### Community 79 - "ResetPasswordDialog.tsx"
Cohesion: 0.12
Nodes (25): AdminDialog(), AdminDialogProps, ConfirmDialog(), ConfirmDialogProps, ResetPasswordDialogProps, ADR-0020, FIELD_NAMES, FieldErrors (+17 more)

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.27
Nodes (8): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), getMyAttempt()

### Community 81 - "users.service.ts"
Cohesion: 0.16
Nodes (12): isUuid(), actorOf(), UsersController, usersController, AdminUserRecord, toAdminUserDto(), ADR-0020, UserActor (+4 more)

### Community 82 - "frontend/src/types/dto/learning.ts"
Cohesion: 0.20
Nodes (11): MyCourseRowProps, ContentType, ExamStatus, AdminLessonDto, ExamInfoDto, LearnExamDto, LearnLessonDto, LearnModuleDto (+3 more)

### Community 83 - "admin-content.service.ts"
Cohesion: 0.13
Nodes (21): CloudinaryResourceType, hasCredentials, UploadResult, uploadToCloudinary(), adminContentController, adminContentRepository, adminContentService, AdminCourseStructureDto (+13 more)

### Community 84 - "exam-stats.service.ts"
Cohesion: 0.10
Nodes (15): ExamStatsController, examStatsController, ExamStatsRepository, examStatsRepository, ExamStatsService, examStatsService, ADR-0013, AdminAttemptReviewDto (+7 more)

### Community 85 - "AdminLessonsView.tsx"
Cohesion: 0.15
Nodes (3): handleModuleModalSubmit(), createModule(), updateModule()

### Community 86 - "auth/auth.service.ts"
Cohesion: 0.09
Nodes (20): signAuthToken(), verifyPassword(), AuthRepository, authRepository, CreateUserData, AuthResult, AuthService, toUserDto() (+12 more)

### Community 87 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.19
Nodes (11): topicsController, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, adminTopicDtoSchema, createTopicReqSchema, ReorderTopicsReq, reorderTopicsReqSchema (+3 more)

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "dashboard.service.ts"
Cohesion: 0.07
Nodes (21): computeCompletionRate(), DashboardController, dashboardController, DashboardRepository, dashboardRepository, DashboardActor, DashboardService, dashboardService (+13 more)

### Community 91 - "upload.ts"
Cohesion: 0.11
Nodes (15): multer@^2.5.0, createApp(), env, Env, envSchema, errorHandler(), HttpError, notFoundHandler() (+7 more)

### Community 92 - "frontend/src/types/dto/admin-course-detail.ts"
Cohesion: 0.13
Nodes (20): CourseStudentsMeta, CourseStudentsResponse, ACTIVE_WINDOW_DAYS, COURSE_STATUSES, CourseLevel, CourseStatus, EXAM_STATUSES, IMPORT_MAX_QUESTIONS (+12 more)

### Community 93 - "AdminLessonPreviewView"
Cohesion: 0.28
Nodes (8): handleFileUpload(), AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewPage(), instant, PreviewPageProps, getAdminLesson(), uploadLessonFile()

### Community 94 - "react"
Cohesion: 0.23
Nodes (11): AdminLessonPreviewViewProps, LearnLessonViewProps, formatDuration(), LessonSidebar(), LessonSidebarProps, extractYouTubeId(), LessonViewer(), LessonViewerProps (+3 more)

### Community 95 - "course-students.controller.ts"
Cohesion: 0.13
Nodes (8): CourseStudentsController, courseStudentsController, adminCourseStudentsRouter, exportRateLimit(), exportRateStore, ERROR_CODES, ADR-0018, ADR-0020

### Community 97 - "progress.controller.ts"
Cohesion: 0.21
Nodes (5): coursesRouter, ProgressController, progressController, lessonsRouter, meRouter

### Community 98 - "file-validation.ts"
Cohesion: 0.36
Nodes (7): isPdfMagic(), isVideoMagic(), MP4_FTYP, PDF_MAGIC, readHeaderBytes(), validateUploadedFile(), WEBM_MAGIC

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.15
Nodes (11): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+3 more)

### Community 102 - "getCourseStructure"
Cohesion: 0.38
Nodes (7): AdminCourseContentTabPage(), load(), handleAddLessonSubmit(), handleSelectLesson(), loadStructure(), createLesson(), getCourseStructure()

### Community 103 - "backend/src/types/dto/exam.ts"
Cohesion: 0.10
Nodes (18): AttemptsRepository, attemptsRepository, ADR-0023, AttemptsService, attemptsService, AttemptReviewDto, AttemptReviewOptionDto, AttemptReviewQuestionDto (+10 more)

### Community 104 - "frontend/src/types/dto/admin-student.ts"
Cohesion: 0.20
Nodes (10): LearningStatus, ACTIVITY_TYPES, ActivityType, AdminStudentsExportQuery, adminStudentsExportQuerySchema, AdminStudentsQuery, adminStudentsQuerySchema, StudentProfileActivityDto (+2 more)

### Community 105 - "AdminExamStatsView.tsx"
Cohesion: 0.19
Nodes (11): AdminCourseExamsTabPage(), load(), AdminExamStatsView(), loadCourses(), loadExams(), formatDateTime(), AdminExamStatsPage(), instant (+3 more)

### Community 106 - "backend/src/types/dto/admin-user.ts"
Cohesion: 0.21
Nodes (10): STAFF_ROLES, USER_STATUSES, UserStatus, AdminStaffListMeta, AdminUserDto, fullNameSchema, updateUserReqSchema, ApiEnvelope (+2 more)

### Community 112 - "useAuth"
Cohesion: 0.17
Nodes (12): AdminShell(), AdminShellProps, RoleGuard(), RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, getAdminNavGroups() (+4 more)

### Community 115 - "Button.tsx"
Cohesion: 0.13
Nodes (19): CourseOverviewTab(), load(), formatDate(), AdminCourseDetailPage(), instant, EnrollPanel(), handleEnroll(), EnrollPanelProps (+11 more)

### Community 116 - "AdminExamsView.tsx"
Cohesion: 0.08
Nodes (5): STATUS_BADGE, ImportQuestionsModalProps, SAMPLE_JSON, OptionDraft, QuestionEditorDrawerProps

### Community 119 - "frontend/src/types/errors.ts"
Cohesion: 0.40
Nodes (3): AppError, ADR-0018, ADR-0020

### Community 127 - "public.controller.ts"
Cohesion: 0.38
Nodes (3): PublicController, publicController, publicRouter

### Community 128 - "UsersRepository"
Cohesion: 0.28
Nodes (4): notFound(), USER_SELECT, UsersRepository, usersRepository

## Knowledge Gaps
- **19 isolated node(s):** `ADR-0018`, `ADR-0023`, `ADR-0023`, `ADR-0020`, `ADR-0018` (+14 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 767 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `backend/src/types/dto/admin-exam.ts` to `Role`, `UsersRepository`, `backend/src/types/dto/admin-topic.ts`, `progress.service.ts`, `backend/src/types/dto/admin-user.ts`, `courses.service.ts`, `courses.routes.ts`, `authenticate.ts`, `staff.service.ts`, `exams.service.ts`, `course-students.service.ts`, `students.service.ts`, `auth/auth.service.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `exam-stats.service.ts`, `auth/auth.service.ts`, `upload.ts`, `course-students.controller.ts`, `file-validation.ts`, `ProgressService`, `backend/src/types/dto/exam.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0023`, `ADR-0023` to the rest of the system?**
  _19 weakly-connected nodes found - possible missing edges._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `AdminLessonsView`, `auth-context.tsx`, `react`, `guards.tsx`, `LoginView.tsx`, `ExamView.tsx`, `AdminStudentsView.tsx`, `CourseDetailShell.tsx`, `AdminExamsView`, `frontend/src/types/index.ts`, `frontend/package.json`, `LearnLessonView.tsx`, `react`, `dependencies`, `AdminTopicsView`, `frontend/src/types/dto/admin-user.ts`, `AdminStudentProfileView.tsx`, `(client)/page.tsx`, `useAuth`, `AdminStudentAttemptView.tsx`, `ResetPasswordDialog.tsx`, `AttemptReviewPageClient.tsx`, `AdminLessonsView.tsx`, `AdminCoursesView`, `AdminLessonPreviewView`, `CourseStudentsTab.tsx`, `AdminExamStatsView.tsx`, `useAuth`, `Button.tsx`, `AdminExamsView.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `auth-context.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0696969696969697 - nodes in this community are weakly interconnected._
- **Why does `express` connect `authenticate.ts` to `backend/src/types/dto/admin-user.ts`, `courses.service.ts`, `dependencies`, `courses.routes.ts`, `backend/package.json`, `exams.service.ts`, `course-students.service.ts`, `students.service.ts`, `backend/src/types/constants.ts`, `auth/auth.service.ts`, `admin-courses.service.ts`, `AdminExamsController`, `users.service.ts`, `admin-content.service.ts`, `exam-stats.service.ts`, `backend/src/types/dto/admin-topic.ts`, `dashboard.service.ts`, `upload.ts`, `course-students.controller.ts`, `progress.controller.ts`, `public.controller.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.11517165005537099 - nodes in this community are weakly interconnected._