# Graph Report - Devlearn  (2026-12-13)

## Corpus Check
- 275 files · ~152,748 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .example 1, .toml 1)

## Summary
- 1962 nodes · 4485 edges · 139 communities (97 shown, 42 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d22c8cc5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-content.service.ts
- AdminCoursesView.tsx
- AdminLessonsView
- backend/src/types/dto/admin-topic.ts
- auth.http.ts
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
- AdminExamsView.tsx
- kb_lint.py
- services/index.ts
- frontend/src/types/dto/admin-user.ts
- admin-exam.http.ts
- exams.service.ts
- devDependencies
- scripts
- backend/src/types/dto/admin-course-detail.ts
- AdminStaffView.tsx
- StaffFormDialog.tsx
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
- backend/src/types/dto/common.ts
- admin-content.http.ts
- @types/node@^20
- prettier@^3.10.1
- students.service.ts
- AdminDashboardView.tsx
- backend/src/types/dto/admin-exam.ts
- tools/sync-types.sh
- @testing-library/jest-dom@^7.0.1
- @testing-library/react@^16.3.3
- auth/auth.service.ts
- AdminStudentProfileView.tsx
- sync-types.sh
- backend/src/types/dto/admin-exam.ts
- (client)/page.tsx
- (client)/courses/[courseId]/page.tsx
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
- frontend/src/types/dto/admin-user.ts
- admin-content.service.ts
- exam-stats.service.ts
- AdminLessonsView.tsx
- auth/auth.service.ts
- app.ts
- AdminCoursesRepository
- AdminCoursesView
- dashboard.service.ts
- upload.ts
- frontend/src/types/dto/admin-course-detail.ts
- backend/src/types/express.d.ts
- AdminLessonPreviewView.tsx
- course-students.controller.ts
- TopicsRepository
- progress.controller.ts
- public.service.ts
- CourseStudentsTab.tsx
- CourseStudentsRepository
- (client)/courses/page.tsx
- getCourseStructure
- backend/src/types/dto/exam.ts
- frontend/src/types/dto/admin-student.ts
- AdminExamStatsView.tsx
- backend/src/types/constants.ts
- exam-stats.routes.ts
- apiClient
- DashboardRepository
- nav.ts
- StudentsRepository
- TopicsController
- CourseOverviewTab.tsx
- [courseId]/exams/page.tsx
- catalog.http.ts
- express
- frontend/src/types/index.ts
- Button.tsx
- course-students.service.ts
- CourseFilterSidebar.tsx
- frontend/src/types/constants.ts
- CoursesRepository
- typescript@^6.0.3
- vitest@^5.1.0
- public.controller.ts
- UsersRepository
- StudentsController

## God Nodes (most connected - your core abstractions)
1. `AppError` - 87 edges
2. `react` - 84 edges
3. `cn()` - 66 edges
4. `Role` - 61 edges
5. `next` - 47 edges
6. `express` - 39 edges
7. `useAuth()` - 37 edges
8. `buttonStyles()` - 36 edges
9. `AdminLessonsView()` - 34 edges
10. `Button()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `DashboardActor` --references--> `Role`  [EXTRACTED]
  backend/src/modules/dashboard/dashboard.service.ts → backend/src/types/constants.ts
- `AuthJwtPayload` --references--> `Role`  [EXTRACTED]
  backend/src/lib/jwt.ts → backend/src/types/constants.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/course-students/course-students.routes.ts → backend/src/types/errors.ts
- `exportRateLimit()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/students/students.routes.ts → backend/src/types/errors.ts
- `loadCourses()` --calls--> `listAdminCourses()`  [EXTRACTED]
  frontend/src/app/admin/(panel)/lessons/AdminLessonsView.tsx → frontend/src/services/http/admin-course.http.ts

## Import Cycles
- None detected.

## Communities (139 total, 42 thin omitted)

### Community 0 - "admin-content.service.ts"
Cohesion: 0.13
Nodes (17): CloudinaryResourceType, destroyFromCloudinary(), hasCredentials, resolveCloudinaryResourceType(), UploadResult, uploadToCloudinary(), isPdfMagic(), isVideoMagic() (+9 more)

### Community 1 - "AdminCoursesView.tsx"
Cohesion: 0.14
Nodes (15): AdminCourseListMeta, AdminCourseListResponse, adminCourseService, CourseLevel, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 2 - "AdminLessonsView"
Cohesion: 0.14
Nodes (16): AdminLessonsView(), handleAddLessonSubmit(), handleFileUpload(), handleModuleModalSubmit(), handleRemoveFile(), handleSaveLesson(), handleSelectLesson(), loadCourses() (+8 more)

### Community 4 - "backend/src/types/dto/admin-topic.ts"
Cohesion: 0.12
Nodes (17): topicsRepository, slugify(), TopicsService, topicsService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema (+9 more)

### Community 5 - "auth.http.ts"
Cohesion: 0.16
Nodes (10): AuthContextValue, AuthState, AuthService, authHttp, AuthResponseData, getMe, authService, LoginRequestDto (+2 more)

### Community 6 - "progress.service.ts"
Cohesion: 0.09
Nodes (13): ProgressRepository, progressRepository, ProgressService, ContentType, CompleteResultDto, LearnExamDto, LearningSummaryDto, LearnLessonDto (+5 more)

### Community 7 - "react"
Cohesion: 0.12
Nodes (37): AdminLoginField, AdminLoginForm(), attempt(), handleChange(), handleSubmit(), LoginField, LoginForm(), attempt() (+29 more)

### Community 8 - "guards.tsx"
Cohesion: 0.12
Nodes (21): AdminStaffPage(), instant, AdminStudentsPage(), instant, AuthLayout(), instant, LearnLayout(), AuthSplitLayout() (+13 more)

### Community 9 - "backend/src/types/dto/admin-user.ts"
Cohesion: 0.12
Nodes (14): hashPassword(), StaffController, StaffRecord, StaffRepository, staffRepository, StaffService, staffService, toStaffRowDto() (+6 more)

### Community 10 - "LoginView.tsx"
Cohesion: 0.13
Nodes (23): nextConfig, AdminLoginPage(), metadata, LoginPage(), metadata, AdminLoginView(), AuthCardSkeleton(), AuthCardSkeletonTone (+15 more)

### Community 11 - "courses.service.ts"
Cohesion: 0.16
Nodes (9): CoursesController, coursesRepository, CoursesService, coursesService, CourseCardDto, CourseDetailDto, CourseExamOutlineDto, ListCoursesQuery (+1 more)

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
Cohesion: 0.14
Nodes (9): EnrollmentsController, EnrollmentsRepository, enrollmentsRepository, EnrollmentsService, enrollmentsService, EnrollResultDto, ERROR_CODES, ADR-0018 (+1 more)

### Community 18 - "ExamView.tsx"
Cohesion: 0.14
Nodes (6): ExamView(), OPTION_LETTERS, ExamPage(), instant, useExamTimer(), UseExamTimerOptions

### Community 19 - "authenticate.ts"
Cohesion: 0.13
Nodes (18): verifyAuthToken(), authenticate(), extractToken(), optionalAuthenticate(), requireRole(), adminCoursesController, adminCoursesRouter, dashboardController (+10 more)

### Community 20 - "AdminStudentsView.tsx"
Cohesion: 0.18
Nodes (20): AdminStaffView(), applyUpdate(), handleConfirmPending(), handleSave(), handleToggleStatus(), runInline(), setBusy(), AdminStudentsView() (+12 more)

### Community 21 - "frontend/src/types/dto/admin-topic.ts"
Cohesion: 0.12
Nodes (13): adminTopicService, TOPIC_COLOR_REGEX, TOPIC_ICON_KEYS, AdminTopicDto, adminTopicDtoSchema, CreateTopicReq, createTopicReqSchema, ReorderTopicsReq (+5 more)

### Community 23 - "frontend/src/types/dto/catalog.ts"
Cohesion: 0.14
Nodes (15): ModuleAccordionProps, courseCardDtoSchema, courseDetailDtoSchema, courseEnrollmentStatusDtoSchema, CourseExamOutlineDto, courseExamOutlineDtoSchema, CourseLessonDetailDto, courseLessonDetailDtoSchema (+7 more)

### Community 24 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, dotenv-cli@^11.1.0, tsx@^4.23.15, @types/cors@^2.8.19, keywords, license, main (+7 more)

### Community 25 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, module, noImplicitOverride, noUncheckedIndexedAccess (+7 more)

### Community 26 - "frontend/src/types/dto/exam.ts"
Cohesion: 0.13
Nodes (14): ExamStatus, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamInfoDto, ExamOptionDto, ExamQuestionDto, ExamQuestionsDto (+6 more)

### Community 27 - "CourseDetailShell.tsx"
Cohesion: 0.11
Nodes (11): LEVEL_OPTIONS, CourseDetailShell(), handleConfirmStatusToggle(), handleOpenEdit(), handleSaveEdit(), formatDate(), AdminCourseDetailLayout(), instant (+3 more)

### Community 28 - "AdminExamsView.tsx"
Cohesion: 0.14
Nodes (18): AdminExamsView(), handleChangeStatus(), handleCreateExam(), handleDeleteExam(), handleDeleteQuestion(), handleSaveQuestion(), handleSaveSettings(), OPTION_LETTERS (+10 more)

### Community 29 - "kb_lint.py"
Cohesion: 0.24
Nodes (6): build(), main(), title_of(), main(), parse_frontmatter(), strip_code()

### Community 30 - "services/index.ts"
Cohesion: 0.21
Nodes (9): inter, metadata, RootLayout(), ANONYMOUS, AuthContext, authenticated(), AuthProvider(), AuthStatus (+1 more)

### Community 31 - "frontend/src/types/dto/admin-user.ts"
Cohesion: 0.15
Nodes (23): useStaffList(), UseStaffListParams, UseStaffListResult, AdminStaffListParams, AdminStaffListResponse, adminStaffService, listAdminStaff(), StaffRole (+15 more)

### Community 32 - "admin-exam.http.ts"
Cohesion: 0.14
Nodes (16): getAdminExam(), AdminExamDto, AdminExamRowDto, AdminOptionDto, AdminQuestionDto, adminQuestionOptionInputSchema, AdminQuestionUpsertReq, adminQuestionUpsertReqSchema (+8 more)

### Community 33 - "exams.service.ts"
Cohesion: 0.17
Nodes (6): ExamsRepository, examsRepository, ExamsService, examsService, ExamInfoDto, ExamQuestionsDto

### Community 34 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint@^9, jsdom@^31.0.1, @testing-library/user-event@^14.6.12, @types/react@^19, typescript@^5, eslint, typescript (+3 more)

### Community 35 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:reset, db:seed, db:test:reset, dev, lint, prisma:deploy (+4 more)

### Community 36 - "backend/src/types/dto/admin-course-detail.ts"
Cohesion: 0.20
Nodes (10): CourseStudentsService, COURSE_STATUSES, CourseLevel, CourseStatus, EXAM_STATUSES, LEARNING_STATUSES, AdminCourseOverviewDto, CourseStudentRowDto (+2 more)

### Community 37 - "AdminStaffView.tsx"
Cohesion: 0.16
Nodes (13): Notice, parseRole(), parseStatus(), PendingAction, InfoBanner(), InfoBannerProps, StaffChanges, StaffRow() (+5 more)

### Community 38 - "StaffFormDialog.tsx"
Cohesion: 0.21
Nodes (14): FIELD_NAMES, FieldErrors, FieldName, isFieldName(), StaffFormDialog(), handleSubmit(), StaffFormDialogProps, ADMIN_USER_ERROR_MESSAGES (+6 more)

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
Cohesion: 0.19
Nodes (10): prisma, CreateUserData, AdminCourseListFilter, ListCoursesParams, CourseCompletionRow, STAFF_ROLE_VALUES, STAFF_SELECT, RawAdminStudentRow (+2 more)

### Community 44 - "LearnLessonView.tsx"
Cohesion: 0.08
Nodes (34): instant, MyCoursesPage(), instant, LearnLessonPage(), PageProps, LearningSummaryCard(), LearningSummaryCardProps, MyCourseRow() (+26 more)

### Community 45 - "react"
Cohesion: 0.11
Nodes (23): AdminPanelLayout(), instant, ClientLayout(), AdminShell(), AdminShellProps, ClientShell(), ClientShellProps, NavbarShellFallback() (+15 more)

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
Cohesion: 0.15
Nodes (17): adminContentService, ContentType, AdminLessonDto, AdminModuleDto, CreateLessonReq, createLessonReqSchema, CreateModuleReq, createModuleReqSchema (+9 more)

### Community 56 - "students.service.ts"
Cohesion: 0.12
Nodes (17): studentsController, studentsRepository, StudentsService, studentsService, ACTIVITY_TYPES, ActivityType, AdminStudentRowDto, AdminStudentsExportQuery (+9 more)

### Community 57 - "AdminDashboardView.tsx"
Cohesion: 0.12
Nodes (25): AdminDashboardView(), DashboardSkeleton(), SCOPE_TEXT, AdminDashboardPage(), instant, ACTION_PREFIX, ActivityTable(), ActivityTableProps (+17 more)

### Community 58 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.19
Nodes (15): adminExamsRepository, adminExamsService, ExamStatus, AdminExamRowDto, AdminOptionDto, adminQuestionOptionInputSchema, adminQuestionUpsertReqSchema, CreateAdminExamReq (+7 more)

### Community 62 - "auth/auth.service.ts"
Cohesion: 0.12
Nodes (15): AUTH_COOKIE_NAME, AuthJwtPayload, getAuthCookieOptions(), getClearAuthCookieOptions(), signToken, verifyToken, AuthController, authController (+7 more)

### Community 63 - "AdminStudentProfileView.tsx"
Cohesion: 0.21
Nodes (10): AdminStudentProfileView(), formatActivityText(), formatDate(), formatDateTime(), getInitials(), LEARNING_STATUS_STYLE, AdminStudentProfilePage(), instant (+2 more)

### Community 66 - "backend/src/types/dto/admin-exam.ts"
Cohesion: 0.23
Nodes (7): AdminExamsService, mapExamToDto(), Role, AdminExamDto, AdminQuestionDto, AdminQuestionUpsertReq, AppError

### Community 67 - "(client)/page.tsx"
Cohesion: 0.17
Nodes (13): HomePage(), StatStripData(), CourseCardSkeleton(), CourseCatalogGridSkeleton(), CourseCatalogSkeleton(), CourseGridSkeleton(), StatStripSkeleton(), TopicGridSkeleton() (+5 more)

### Community 68 - "(client)/courses/[courseId]/page.tsx"
Cohesion: 0.20
Nodes (12): CourseDetailContent(), CourseDetailPage(), PageProps, CourseDetailTabs(), CourseDetailTabsProps, CourseInfoCard(), CourseInfoCardProps, CourseDetailSkeleton() (+4 more)

### Community 69 - "admin-courses.service.ts"
Cohesion: 0.11
Nodes (15): AdminCoursesController, adminCoursesRepository, AdminCoursesService, adminCoursesService, AdminCourseDto, AdminCourseListQuery, adminCourseListQuerySchema, AdminCourseRowDto (+7 more)

### Community 70 - "useAuth"
Cohesion: 0.23
Nodes (12): instant, MyResultsPage(), EnrollPanel(), handleEnroll(), EnrollPanelProps, formatSubmittedAt(), MyResultsView(), load() (+4 more)

### Community 71 - "api-client.ts"
Cohesion: 0.22
Nodes (13): ApiEnvelope, ApiErrorEnvelope, executeFetch(), getBaseUrl(), handleResponseError(), request(), RequestOptions, requestWithMeta() (+5 more)

### Community 76 - "AdminStudentAttemptView.tsx"
Cohesion: 0.15
Nodes (17): AdminStudentAttemptView(), loadAttempts(), formatDateTime(), OPTION_LETTERS, AdminStudentAttemptPage(), instant, ExamStatsMeta, ExamStatsResponse (+9 more)

### Community 79 - "ResetPasswordDialog.tsx"
Cohesion: 0.14
Nodes (16): AdminDialog(), AdminDialogProps, ConfirmDialog(), ConfirmDialogProps, ResetPasswordDialog(), handleConfirm(), ResetPasswordDialogProps, ResetPasswordTarget (+8 more)

### Community 80 - "AttemptReviewPageClient.tsx"
Cohesion: 0.27
Nodes (10): AttemptReviewPageClient(), load(), AttemptReviewPage(), instant, AttemptReview(), AttemptReviewProps, formatDateTime(), OPTION_LETTERS (+2 more)

### Community 81 - "users.service.ts"
Cohesion: 0.15
Nodes (13): isUuid(), actorOf(), UsersController, AdminUserRecord, usersRepository, toAdminUserDto(), ADR-0020, UserActor (+5 more)

### Community 82 - "frontend/src/types/dto/admin-user.ts"
Cohesion: 0.18
Nodes (10): ROLES, AuthResponseDto, authResponseSchema, emailSchema, passwordSchema, registerFormSchema, RegisterFormValues, registerRequestSchema (+2 more)

### Community 83 - "admin-content.service.ts"
Cohesion: 0.14
Nodes (16): AdminContentService, adminContentService, CONTENT_TYPES, AdminCourseStructureDto, AdminModuleDto, CreateLessonReq, createLessonReqSchema, CreateModuleReq (+8 more)

### Community 84 - "exam-stats.service.ts"
Cohesion: 0.13
Nodes (12): ExamStatsRepository, examStatsRepository, ExamStatsService, ADR-0013, AdminAttemptReviewDto, ExamStatsDto, ExamStatsQuery, ExamStatsStudentRowDto (+4 more)

### Community 85 - "AdminLessonsView.tsx"
Cohesion: 0.15
Nodes (3): handleConfirmDelete(), deleteLesson(), deleteModule()

### Community 86 - "auth/auth.service.ts"
Cohesion: 0.16
Nodes (10): signAuthToken(), verifyPassword(), AuthRepository, authRepository, AuthResult, AuthService, toUserDto(), LoginRequestDto (+2 more)

### Community 87 - "app.ts"
Cohesion: 0.19
Nodes (11): allowedOrigins, createApp(), MUTATING_METHODS, errorHandler(), HttpError, notFoundHandler(), meAttemptsRouter, examsRouter (+3 more)

### Community 89 - "AdminCoursesView"
Cohesion: 0.24
Nodes (6): AdminCoursesView(), fetchCourses(), handleConfirmDelete(), handleFormSubmit(), AdminCoursesPage(), instant

### Community 90 - "dashboard.service.ts"
Cohesion: 0.14
Nodes (13): DashboardController, dashboardRepository, DashboardActor, DashboardService, dashboardService, DASHBOARD_ACTIVITY_TYPES, DASHBOARD_SCOPES, DashboardActivityDto (+5 more)

### Community 91 - "upload.ts"
Cohesion: 0.13
Nodes (12): multer@^2.5.0, env, Env, envSchema, ALLOWED_MIME_TYPES, storage, uploadDir, uploadMiddleware (+4 more)

### Community 92 - "frontend/src/types/dto/admin-course-detail.ts"
Cohesion: 0.19
Nodes (13): CourseStudentsMeta, CourseStudentsResponse, COURSE_STATUSES, CourseStatus, EXAM_STATUSES, LEARNING_STATUSES, AdminCourseOverviewDto, CourseStudentRowDto (+5 more)

### Community 94 - "AdminLessonPreviewView.tsx"
Cohesion: 0.24
Nodes (11): AdminLessonPreviewView(), fetchLesson(), AdminLessonPreviewViewProps, AdminLessonPreviewPage(), instant, PreviewPageProps, extractYouTubeId(), LessonViewer() (+3 more)

### Community 95 - "course-students.controller.ts"
Cohesion: 0.15
Nodes (8): CourseStudentsController, courseStudentsController, adminCourseStudentsRouter, exportRateLimit(), exportRateStore, courseStudentsService, courseStudentsExportQuerySchema, courseStudentsQuerySchema

### Community 97 - "progress.controller.ts"
Cohesion: 0.15
Nodes (9): coursesController, coursesRouter, enrollmentsController, ProgressController, progressController, lessonsRouter, meRouter, progressService (+1 more)

### Community 98 - "public.service.ts"
Cohesion: 0.27
Nodes (6): computeCompletionRate(), PublicRepository, publicRepository, PublicService, publicService, PublicStatsDto

### Community 99 - "CourseStudentsTab.tsx"
Cohesion: 0.16
Nodes (10): CourseStudentsTab(), handleExportCsv(), formatDate(), formatDateTime(), STATUS_STYLE, AdminCourseStudentsPage(), instant, exportAdminCourseStudentsCsv() (+2 more)

### Community 100 - "CourseStudentsRepository"
Cohesion: 0.16
Nodes (6): CourseStudentsRepository, courseStudentsRepository, RawCourseStudentRow, INACTIVE_DAYS, LearningStatus, StudentProfileEnrollmentDto

### Community 101 - "(client)/courses/page.tsx"
Cohesion: 0.22
Nodes (9): CoursesPage(), CoursesResults(), PageProps, PopularCoursesData(), CourseCard(), CourseFilterSidebar(), Pagination(), PaginationProps (+1 more)

### Community 102 - "getCourseStructure"
Cohesion: 0.22
Nodes (8): AdminCourseContentTabPage(), load(), handleMoveLesson(), handleMoveModule(), getCourseStructure(), reorderLessons(), reorderModules(), AdminCourseStructureDto

### Community 103 - "backend/src/types/dto/exam.ts"
Cohesion: 0.11
Nodes (13): AttemptsRepository, attemptsRepository, AttemptsService, AttemptReviewOptionDto, AttemptReviewQuestionDto, ExamAttemptSummaryDto, ExamOptionDto, ExamQuestionDto (+5 more)

### Community 104 - "frontend/src/types/dto/admin-student.ts"
Cohesion: 0.16
Nodes (15): AdminStudentListMeta, AdminStudentListResponse, LearningStatus, ACTIVITY_TYPES, ActivityType, AdminStudentRowDto, AdminStudentsExportQuery, adminStudentsExportQuerySchema (+7 more)

### Community 105 - "AdminExamStatsView.tsx"
Cohesion: 0.26
Nodes (8): AdminExamStatsView(), loadCourses(), formatDateTime(), AdminExamStatsPage(), instant, loadCourses(), listAdminCourses(), getAdminExamStats()

### Community 106 - "backend/src/types/constants.ts"
Cohesion: 0.14
Nodes (19): ACTIVE_WINDOW_DAYS, ROLES, STAFF_ROLES, StaffRole, TopicIconKey, ADR-0020, USER_STATUSES, UserStatus (+11 more)

### Community 108 - "exam-stats.routes.ts"
Cohesion: 0.20
Nodes (6): ExamStatsController, examStatsController, adminExamStatsRouter, ADR-0013, examStatsService, examStatsQuerySchema

### Community 110 - "apiClient"
Cohesion: 0.27
Nodes (8): DataStatus, LoadFailure, toLoadFailure(), UseDashboardResult, apiClient, dashboardService, getAdminDashboard(), DashboardDto

### Community 112 - "nav.ts"
Cohesion: 0.32
Nodes (6): RoleGuard(), RoleGuardProps, ADMIN_NAV_GROUPS, AdminNavGroup, AdminNavItem, Role

### Community 115 - "CourseOverviewTab.tsx"
Cohesion: 0.43
Nodes (6): CourseOverviewTab(), load(), formatDate(), AdminCourseDetailPage(), instant, getAdminCourseOverview()

### Community 116 - "[courseId]/exams/page.tsx"
Cohesion: 0.32
Nodes (4): AdminCourseExamsTabPage(), load(), loadExams(), listAdminCourseExams()

### Community 117 - "catalog.http.ts"
Cohesion: 0.28
Nodes (7): CourseCardProps, catalogService, CourseListResponse, PaginationMeta, CourseCardDto, EnrollResultDto, ListCoursesQuery

### Community 118 - "express"
Cohesion: 0.18
Nodes (7): AttemptsController, attemptsController, attemptsService, ExamsController, examsController, submitAttemptReqSchema, express

### Community 119 - "frontend/src/types/index.ts"
Cohesion: 0.17
Nodes (5): AppError, ADR-0018, ADR-0020, SEED_IDS, ADR-0018

### Community 120 - "Button.tsx"
Cohesion: 0.29
Nodes (7): ButtonProps, ButtonSize, ButtonStyleOptions, ButtonVariant, SIZE_CLASSES, Spinner(), VARIANT_CLASSES

### Community 121 - "course-students.service.ts"
Cohesion: 0.29
Nodes (7): buildCsvDocument(), escapeCsvCell(), formatCsvRow(), FORMULA_PREFIXES, slugifyFilename(), CourseStudentsExportQuery, LABELS

### Community 122 - "CourseFilterSidebar.tsx"
Cohesion: 0.27
Nodes (8): FeaturedTopicsData(), CourseFilterSidebarProps, ICON_MAP, TopicTile(), TopicTileProps, listTopics(), COURSE_LEVELS, TopicDto

### Community 123 - "frontend/src/types/constants.ts"
Cohesion: 0.25
Nodes (6): ACTIVE_WINDOW_DAYS, CONTENT_TYPES, TopicIconKey, ADR-0020, Express, Request

### Community 127 - "public.controller.ts"
Cohesion: 0.38
Nodes (3): PublicController, publicController, publicRouter

## Knowledge Gaps
- **17 isolated node(s):** `ADR-0013`, `ADR-0019`, `ADR-0020`, `ADR-0018`, `ADR-0020` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 684 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `guards.tsx` to `AdminLessonsView`, `react`, `LoginView.tsx`, `ExamView.tsx`, `AdminStudentsView.tsx`, `frontend/src/types/dto/catalog.ts`, `CourseDetailShell.tsx`, `AdminExamsView.tsx`, `services/index.ts`, `frontend/src/types/dto/admin-user.ts`, `AdminStaffView.tsx`, `StaffFormDialog.tsx`, `frontend/package.json`, `LearnLessonView.tsx`, `react`, `dependencies`, `AdminTopicsView`, `AdminDashboardView.tsx`, `AdminStudentProfileView.tsx`, `(client)/page.tsx`, `(client)/courses/[courseId]/page.tsx`, `useAuth`, `AdminStudentAttemptView.tsx`, `ResetPasswordDialog.tsx`, `AttemptReviewPageClient.tsx`, `AdminLessonsView.tsx`, `AdminCoursesView`, `AdminLessonPreviewView.tsx`, `CourseStudentsTab.tsx`, `(client)/courses/page.tsx`, `getCourseStructure`, `AdminExamStatsView.tsx`, `apiClient`, `nav.ts`, `CourseOverviewTab.tsx`, `[courseId]/exams/page.tsx`, `Button.tsx`, `CourseFilterSidebar.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `ADR-0013`, `ADR-0019`, `ADR-0020` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `admin-content.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1339031339031339 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `backend/src/types/dto/admin-topic.ts`, `backend/src/types/dto/admin-user.ts`, `courses.service.ts`, `dependencies`, `courses.routes.ts`, `authenticate.ts`, `backend/package.json`, `students.service.ts`, `backend/src/types/dto/admin-exam.ts`, `auth/auth.service.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `app.ts`, `dashboard.service.ts`, `upload.ts`, `course-students.controller.ts`, `progress.controller.ts`, `exam-stats.routes.ts`, `public.controller.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `AdminCoursesView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `backend/src/types/dto/admin-exam.ts` to `admin-content.service.ts`, `UsersRepository`, `backend/src/types/dto/admin-topic.ts`, `progress.service.ts`, `backend/src/types/dto/admin-user.ts`, `courses.service.ts`, `courses.routes.ts`, `authenticate.ts`, `exams.service.ts`, `backend/src/types/dto/admin-course-detail.ts`, `prisma.ts`, `students.service.ts`, `backend/src/types/dto/admin-exam.ts`, `auth/auth.service.ts`, `admin-courses.service.ts`, `users.service.ts`, `admin-content.service.ts`, `exam-stats.service.ts`, `auth/auth.service.ts`, `app.ts`, `upload.ts`, `course-students.controller.ts`, `backend/src/types/dto/exam.ts`, `course-students.service.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `AdminLessonsView` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._