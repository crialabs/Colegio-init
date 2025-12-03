# System Patterns - COLTEC Architecture

## System Architecture Overview

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[Next.js 15 App Router]
        COMP[Shadcn UI Components]
        STYLES[TailwindCSS v4]
    end

    subgraph "API Layer"
        SA[Server Actions]
        RH[Route Handlers]
        MW[Middleware]
    end

    subgraph "Data Layer"
        DB[(PostgreSQL)]
        ORM[Drizzle ORM]
        CACHE[Query Cache]
    end

    subgraph "Authentication"
        AUTH[Supabase Auth]
        RLS[Row Level Security]
    end

    UI --> SA
    UI --> RH
    SA --> ORM
    RH --> ORM
    ORM --> DB
    AUTH --> RLS
    RLS --> DB
```

### Key Architectural Decisions

#### 1. **Monorepo Structure with Turborepo**

```
apps/
├── web/                 # Main Next.js application
└── e2e/                # End-to-end testing

packages/
├── database/           # Drizzle ORM schemas and queries
├── features/          # Business logic modules
├── ui/                # Shared UI components
├── i18n/              # Internationalization
└── shared/            # Common utilities
```

**Rationale**:

- **Code Sharing**: Reusable components across potential future apps
- **Build Optimization**: Turborepo caching and parallel builds
- **Team Collaboration**: Clear separation of concerns
- **Scalability**: Easy to add new apps or packages

#### 2. **Database-First Design**

```
Database Schema → TypeScript Types → UI Components
```

**Pattern**: Start with robust database design, generate types, build UI

- **Type Safety**: Automatic TypeScript types from database schema
- **Data Integrity**: Constraints and validation at database level
- **Performance**: Optimized queries with Drizzle ORM
- **Migration Safety**: Version-controlled schema changes

#### 3. **Feature-Based Architecture**

```
packages/features/
├── auth/              # Authentication logic
├── courses/           # Course management
├── students/          # Student operations
├── materials/         # Content management
└── analytics/         # Progress tracking
```

**Benefits**:

- **Domain Separation**: Clear boundaries between business areas
- **Team Ownership**: Different teams can own different features
- **Testing**: Isolated unit and integration tests
- **Deployment**: Potential for micro-frontend architecture

## Design Patterns in Use

### 1. **Server Actions Pattern**

```typescript
// Enhanced server actions with validation
export const createCourse = enhanceAction({
  schema: createCourseSchema,
  action: async (data) => {
    const course = await db.insert(courses).values(data);
    revalidatePath('/courses');
    return course;
  },
});
```

**Usage**: Form submissions, data mutations, server-side operations

- **Type Safety**: Schema validation with Zod
- **Error Handling**: Consistent error patterns
- **Revalidation**: Automatic cache invalidation
- **Security**: Server-side validation and authorization

### 2. **Query Function Pattern**

```typescript
// Centralized database queries
export async function getCourses(filters?: CourseFilters) {
  return await db
    .select()
    .from(courses)
    .where(filters ? buildFilters(filters) : undefined)
    .orderBy(courses.createdAt);
}
```

**Benefits**:

- **Reusability**: Shared queries across components
- **Type Safety**: Return types inferred from schema
- **Performance**: Query optimization in one place
- **Testing**: Easy to mock and test

### 3. **Component Composition Pattern**

```typescript
// Composable UI components
<PageLayout>
  <PageHeader title="Courses" description="Manage courses" />
  <PageBody>
    <DataTable data={courses} columns={courseColumns} />
  </PageBody>
</PageLayout>
```

**Advantages**:

- **Consistency**: Shared layout patterns
- **Flexibility**: Customizable while maintaining structure
- **Maintenance**: Changes propagate automatically
- **Accessibility**: Built-in ARIA patterns

### 4. **Error Boundary Pattern**

```typescript
// Graceful error handling
<ErrorBoundary fallback={<ErrorPage />}>
  <Suspense fallback={<LoadingSkeleton />}>
    <CourseList />
  </Suspense>
</ErrorBoundary>
```

**Implementation**:

- **User Experience**: Graceful degradation
- **Error Recovery**: Retry mechanisms
- **Monitoring**: Error tracking and reporting
- **Development**: Clear error messages

## Component Relationships

### Page-Level Architecture

#### Academic Pages Hierarchy

```
Dashboard (/)
├── Quick Stats
├── Recent Activity
├── Navigation Cards
└── Upcoming Events

Courses (/courses)
├── Course Grid
├── Search/Filter
├── Course Cards
└── Pagination

Materials (/materials)
├── File Browser
├── Filter Tabs
├── Download Manager
└── Access Tracking
```

#### Data Flow Patterns

**1. Server-Side Rendering (SSR)**

```
Request → Server Action → Database Query → React Component → HTML
```

**2. Client-Side Interactions**

```
User Action → Form Submission → Server Action → Revalidation → UI Update
```

**3. Real-time Updates (Future)**

```
Database Change → Webhook → Server Event → Client Update → UI Refresh
```

### State Management

#### Server State

- **Database Queries**: Handled by server components and actions
- **Caching**: Next.js automatic caching with manual revalidation
- **Optimistic Updates**: Client-side optimistic UI updates

#### Client State

- **Form State**: React Hook Form for complex forms
- **UI State**: React useState for local component state
- **Global State**: Minimal use, prefer server state

#### Session State

- **Authentication**: Supabase Auth with server-side session management
- **User Preferences**: Stored in database, cached in memory
- **Navigation State**: Next.js router and URL parameters

## Security Patterns

### Authentication & Authorization

#### Row-Level Security (RLS)

```sql
-- Students can only see their own records
CREATE POLICY student_own_records ON student_enrollments
FOR ALL TO authenticated
USING (student_id = auth.uid());

-- Faculty can see their course students
CREATE POLICY faculty_course_access ON student_enrollments
FOR SELECT TO authenticated
USING (
  course_id IN (
    SELECT id FROM courses
    WHERE instructor_id = auth.uid()
  )
);
```

#### Permission Patterns

```typescript
// Role-based access control
export function requireRole(role: UserRole) {
  return async (req: Request) => {
    const user = await getUser(req);
    if (!user || user.role !== role) {
      throw new UnauthorizedError();
    }
    return user;
  };
}
```

### Data Validation

#### Input Sanitization

```typescript
// Zod schemas for all inputs
export const createStudentSchema = z.object({
  firstName: z.string().min(1).max(50),
  email: z.string().email(),
  cpf: z.string().regex(CPF_REGEX),
});
```

#### SQL Injection Prevention

- **Parameterized Queries**: Drizzle ORM handles all parameterization
- **Type Safety**: TypeScript prevents SQL injection vectors
- **Validation**: All inputs validated before database operations

## Performance Patterns

### Loading Strategies

#### Progressive Loading

```typescript
// Skeleton → Loading → Content → Error
<Suspense fallback={<CourseListSkeleton />}>
  <CourseList />
</Suspense>
```

#### Data Fetching Optimization

```typescript
// Parallel data fetching
const [courses, departments, programs] = await Promise.all([
  getCourses(),
  getDepartments(),
  getPrograms(),
]);
```

### Caching Strategy

#### Next.js Caching

- **Page Cache**: Static pages cached at build time
- **Data Cache**: API responses cached with revalidation
- **Image Cache**: Optimized image delivery

#### Database Optimization

- **Query Optimization**: Proper indexing and query structure
- **Connection Pooling**: Efficient database connections
- **Read Replicas**: Future scaling for read operations

## Integration Patterns

### External Services

#### File Storage (Future)

```typescript
// Abstracted file operations
interface FileStorageService {
  upload(file: File, path: string): Promise<string>;
  download(path: string): Promise<Buffer>;
  delete(path: string): Promise<void>;
}
```

#### Email Integration (Future)

```typescript
// Template-based email system
interface EmailService {
  send(template: string, data: object, to: string): Promise<void>;
}
```

### Third-Party Libraries

#### UI Components

- **Shadcn UI**: Base component library
- **Lucide React**: Icon system
- **React Hook Form**: Form management

#### Utilities

- **Zod**: Schema validation
- **Date-fns**: Date manipulation
- **Lodash**: Utility functions (minimal usage)

---

**Document Owner**: Technical Architecture Team  
**Last Updated**: 1 de setembro de 2025  
**Next Review**: 15 de setembro de 2025
