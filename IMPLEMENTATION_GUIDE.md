# IMPLEMENTATION_GUIDE.md

Guia prático de implementação completa de uma feature no Makerkit LMS Stack. Usando como exemplo: **Criar um novo Curso (Create Course)**.

---

## 📌 Visão Geral

Neste guia, você criará uma feature completa de "Criar Curso" que:
1. ✅ Valida input com Zod
2. ✅ Cria record no banco via Drizzle
3. ✅ Retorna resposta padronizada
4. ✅ Trata erros apropriadamente
5. ✅ Testa com Vitest/Playwright
6. ✅ Expõe UI no frontend

**Resultado final**:
- Backend: `POST /api/courses` com validação, autenticação e armazenamento
- Frontend: Formulário para criar curso com submissão e feedback
- Testes: Testes de integração e E2E

---

## 🔄 Passo 1: Definir Schema Drizzle

### Arquivo: `packages/database/src/schema/courses.ts`

```typescript
import { pgTable, serial, varchar, text, timestamp, bigint, integer, boolean } from 'drizzle-orm/pg-core';
import { users } from './users';
import { courseCategories } from './categories';

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  category_id: bigint('category_id').references(() => courseCategories.id),
  status: varchar('status', { length: 50 }).default('draft').notNull(), // 'draft', 'published', 'archived'
  capacity: integer('capacity').default(0), // 0 = unlimited
  start_date: timestamp('start_date'),
  end_date: timestamp('end_date'),
  created_by: bigint('created_by').notNull().references(() => users.id),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
```

### Registrar no Index

Arquivo: `packages/database/src/schema/index.ts`

```typescript
export * from './courses';
export * from './users';
export * from './categories';
// ... outras tabelas
```

### Gerar Migration

```bash
cd apps/api
pnpm run db:generate
# Resultado: migrations/0001_create_courses_table.sql
```

---

## ✅ Passo 2: Criar Validation Schema (Zod)

### Arquivo: `apps/api/src/schemas/course.schema.ts`

```typescript
import { z } from 'zod';

export const CreateCourseSchema = z.object({
  title: z
    .string()
    .min(3, { message: 'Título deve ter no mínimo 3 caracteres' })
    .max(255, { message: 'Título não pode exceder 255 caracteres' }),
  
  description: z
    .string()
    .min(10, { message: 'Descrição deve ter no mínimo 10 caracteres' })
    .optional(),
  
  category_id: z
    .number()
    .int()
    .positive()
    .optional(),
  
  status: z
    .enum(['draft', 'published', 'archived'])
    .default('draft'),
  
  capacity: z
    .number()
    .int()
    .min(0, { message: 'Capacidade não pode ser negativa' })
    .default(0),
  
  start_date: z
    .string()
    .datetime()
    .optional(),
  
  end_date: z
    .string()
    .datetime()
    .optional(),
});

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>;

export const UpdateCourseSchema = CreateCourseSchema.partial();
export type UpdateCourseInput = z.infer<typeof UpdateCourseSchema>;
```

---

## 🛠️ Passo 3: Criar Service (Drizzle Queries)

### Arquivo: `apps/api/src/services/CourseService.ts`

```typescript
import { eq, desc } from 'drizzle-orm';
import { db } from '@repo/database';
import { courses, Course } from '@repo/database/schema';
import type { CreateCourseInput } from '../schemas/course.schema';

export class CourseService {
  /**
   * Obter todos os cursos
   */
  async getAllCourses(limit = 10, offset = 0): Promise<Course[]> {
    return await db
      .select()
      .from(courses)
      .limit(limit)
      .offset(offset)
      .orderBy(desc(courses.created_at));
  }

  /**
   * Obter curso por ID
   */
  async getCourseById(id: number): Promise<Course | undefined> {
    const result = await db
      .select()
      .from(courses)
      .where(eq(courses.id, id))
      .limit(1);
    
    return result[0];
  }

  /**
   * Obter cursos por categoria
   */
  async getCoursesByCategory(categoryId: number): Promise<Course[]> {
    return await db
      .select()
      .from(courses)
      .where(eq(courses.category_id, categoryId));
  }

  /**
   * Criar novo curso
   */
  async createCourse(
    data: CreateCourseInput,
    userId: number,
  ): Promise<Course> {
    // Gerar slug a partir do título
    const slug = this.generateSlug(data.title);

    const result = await db
      .insert(courses)
      .values({
        ...data,
        slug,
        created_by: userId,
      })
      .returning();

    if (!result[0]) {
      throw new Error('Failed to create course');
    }

    return result[0];
  }

  /**
   * Atualizar curso
   */
  async updateCourse(
    id: number,
    data: Partial<CreateCourseInput>,
  ): Promise<Course> {
    const result = await db
      .update(courses)
      .set({
        ...data,
        updated_at: new Date(),
      })
      .where(eq(courses.id, id))
      .returning();

    if (!result[0]) {
      throw new Error('Course not found');
    }

    return result[0];
  }

  /**
   * Deletar curso (soft delete)
   */
  async deleteCourse(id: number): Promise<void> {
    // Se não tiver soft delete, simplesmente deletar
    await db.delete(courses).where(eq(courses.id, id));
  }

  /**
   * Auxiliar: gerar slug a partir do título
   */
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}

export const courseService = new CourseService();
```

---

## 🎯 Passo 4: Criar Controller

### Arquivo: `apps/api/src/controllers/CourseController.ts`

```typescript
import type { FastifyRequest, FastifyReply } from 'fastify';
import { courseService } from '../services/CourseService';
import { CreateCourseSchema, UpdateCourseSchema } from '../schemas/course.schema';
import { ApiResponse } from '../lib/response';

export class CourseController {
  /**
   * GET /api/courses
   * Listar todos os cursos
   */
  async listCourses(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { page = 1, limit = 10 } = request.query as {
        page?: number;
        limit?: number;
      };

      const offset = (page - 1) * limit;
      const courses = await courseService.getAllCourses(limit, offset);

      return reply.status(200).send(
        ApiResponse.success(courses, 'Cursos listados com sucesso'),
      );
    } catch (error) {
      return this.handleError(error, reply);
    }
  }

  /**
   * GET /api/courses/:id
   * Obter curso específico
   */
  async getCourse(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const courseId = parseInt(id, 10);

      if (isNaN(courseId)) {
        return reply.status(400).send(
          ApiResponse.error('ID de curso inválido'),
        );
      }

      const course = await courseService.getCourseById(courseId);

      if (!course) {
        return reply.status(404).send(
          ApiResponse.error('Curso não encontrado'),
        );
      }

      return reply.status(200).send(
        ApiResponse.success(course, 'Curso obtido com sucesso'),
      );
    } catch (error) {
      return this.handleError(error, reply);
    }
  }

  /**
   * POST /api/courses
   * Criar novo curso
   */
  async createCourse(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar input com Zod
      const validatedData = CreateCourseSchema.parse(request.body);

      // Verificar autenticação
      if (!request.user?.id) {
        return reply.status(401).send(
          ApiResponse.error('Não autenticado'),
        );
      }

      // Verificar permissão (teacher ou admin)
      if (!['teacher', 'admin'].includes(request.user.role)) {
        return reply.status(403).send(
          ApiResponse.error('Sem permissão para criar cursos'),
        );
      }

      // Criar curso
      const course = await courseService.createCourse(
        validatedData,
        request.user.id,
      );

      return reply.status(201).send(
        ApiResponse.success(course, 'Curso criado com sucesso'),
      );
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send(
          ApiResponse.validationError(error.errors),
        );
      }
      return this.handleError(error, reply);
    }
  }

  /**
   * PATCH /api/courses/:id
   * Atualizar curso
   */
  async updateCourse(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const courseId = parseInt(id, 10);

      if (isNaN(courseId)) {
        return reply.status(400).send(
          ApiResponse.error('ID de curso inválido'),
        );
      }

      // Validar dados com Zod (parcial)
      const validatedData = UpdateCourseSchema.parse(request.body);

      // Verificar autenticação
      if (!request.user?.id) {
        return reply.status(401).send(
          ApiResponse.error('Não autenticado'),
        );
      }

      // Verificar permissão (teacher que criou ou admin)
      const course = await courseService.getCourseById(courseId);
      if (!course) {
        return reply.status(404).send(
          ApiResponse.error('Curso não encontrado'),
        );
      }

      if (
        course.created_by !== request.user.id &&
        request.user.role !== 'admin'
      ) {
        return reply.status(403).send(
          ApiResponse.error('Sem permissão para atualizar este curso'),
        );
      }

      // Atualizar
      const updatedCourse = await courseService.updateCourse(
        courseId,
        validatedData,
      );

      return reply.status(200).send(
        ApiResponse.success(updatedCourse, 'Curso atualizado com sucesso'),
      );
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send(
          ApiResponse.validationError(error.errors),
        );
      }
      return this.handleError(error, reply);
    }
  }

  /**
   * DELETE /api/courses/:id
   * Deletar curso
   */
  async deleteCourse(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const courseId = parseInt(id, 10);

      if (isNaN(courseId)) {
        return reply.status(400).send(
          ApiResponse.error('ID de curso inválido'),
        );
      }

      // Verificar autenticação e permissão
      if (!request.user?.id || request.user.role !== 'admin') {
        return reply.status(403).send(
          ApiResponse.error('Sem permissão para deletar cursos'),
        );
      }

      await courseService.deleteCourse(courseId);

      return reply.status(200).send(
        ApiResponse.success(null, 'Curso deletado com sucesso'),
      );
    } catch (error) {
      return this.handleError(error, reply);
    }
  }

  /**
   * Tratamento centralizado de erros
   */
  private handleError(error: unknown, reply: FastifyReply) {
    console.error('Course Controller Error:', error);

    if (error instanceof Error) {
      return reply.status(500).send(
        ApiResponse.error('Erro ao processar cursos: ' + error.message),
      );
    }

    return reply.status(500).send(
      ApiResponse.error('Erro interno do servidor'),
    );
  }
}

export const courseController = new CourseController();
```

---

## 🛣️ Passo 5: Registrar Rotas

### Arquivo: `apps/api/src/routes/courses.routes.ts`

```typescript
import type { FastifyInstance } from 'fastify';
import { courseController } from '../controllers/CourseController';
import { authenticate } from '../middleware/auth.middleware';

export async function coursesRoutes(app: FastifyInstance) {
  // GET /api/courses - Listar cursos (público)
  app.get(
    '/courses',
    async (request, reply) => await courseController.listCourses(request, reply),
  );

  // GET /api/courses/:id - Obter curso específico (público)
  app.get(
    '/courses/:id',
    async (request, reply) => await courseController.getCourse(request, reply),
  );

  // POST /api/courses - Criar novo curso (requer autenticação + teacher/admin)
  app.post(
    '/courses',
    { onRequest: [authenticate] },
    async (request, reply) => await courseController.createCourse(request, reply),
  );

  // PATCH /api/courses/:id - Atualizar curso (requer autenticação + owner/admin)
  app.patch(
    '/courses/:id',
    { onRequest: [authenticate] },
    async (request, reply) => await courseController.updateCourse(request, reply),
  );

  // DELETE /api/courses/:id - Deletar curso (requer admin)
  app.delete(
    '/courses/:id',
    { onRequest: [authenticate] },
    async (request, reply) => await courseController.deleteCourse(request, reply),
  );
}
```

### Registrar no Servidor Principal

Arquivo: `apps/api/src/index.ts`

```typescript
import Fastify from 'fastify';
import { coursesRoutes } from './routes/courses.routes';
// ... outras rotas

const app = Fastify({
  logger: true,
});

// Registrar rotas
app.register(async (app) => {
  await coursesRoutes(app);
  // ... outras rotas
}, { prefix: '/api' });

app.listen({ port: 3001 }, (err, address) => {
  if (err) throw err;
  console.log(`Server running at ${address}`);
});
```

---

## 🧪 Passo 6: Criar Testes

### Arquivo: `apps/e2e/tests/courses.spec.ts`

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';

describe('Courses API', () => {
  let authToken: string;
  let courseId: number;
  const API_URL = 'http://localhost:3001/api';

  // Setup: fazer login antes dos testes
  beforeAll(async () => {
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'teacher@example.com',
        password: 'password123',
      }),
    });

    if (!loginRes.ok) {
      throw new Error('Login failed');
    }

    const { data } = await loginRes.json();
    authToken = data.token;
  });

  it('should list courses', async () => {
    const res = await fetch(`${API_URL}/courses`);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    expect(Array.isArray(data.data)).toBe(true);
  });

  it('should create a course', async () => {
    const res = await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        title: 'React for Beginners',
        description: 'Learn React fundamentals from scratch',
        status: 'published',
        capacity: 30,
      }),
    });

    const data = await res.json();

    expect(res.status).toBe(201);
    expect(data.success).toBe(true);
    expect(data.data.id).toBeDefined();
    expect(data.data.title).toBe('React for Beginners');

    courseId = data.data.id;
  });

  it('should get specific course', async () => {
    const res = await fetch(`${API_URL}/courses/${courseId}`);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.data.id).toBe(courseId);
    expect(data.data.title).toBe('React for Beginners');
  });

  it('should update a course', async () => {
    const res = await fetch(`${API_URL}/courses/${courseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        title: 'React Advanced',
        capacity: 50,
      }),
    });

    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.data.title).toBe('React Advanced');
    expect(data.data.capacity).toBe(50);
  });

  it('should fail with invalid data', async () => {
    const res = await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        title: 'A', // muito curto
        description: 'B', // muito curto
      }),
    });

    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.success).toBe(false);
    expect(data.errors).toBeDefined();
  });

  it('should delete a course (admin only)', async () => {
    const res = await fetch(`${API_URL}/courses/${courseId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    expect(res.status).toBe(403); // ou 200 se for admin
  });
});
```

### Teste Playwright (E2E)

Arquivo: `apps/e2e/tests/courses-ui.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('Courses UI', () => {
  test.beforeEach(async ({ page }) => {
    // Fazer login antes de cada teste
    await page.goto('http://localhost:3000/auth/login');
    await page.fill('input[name="email"]', 'teacher@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('http://localhost:3000/dashboard');
  });

  test('should create a course from UI', async ({ page }) => {
    // Navegar para criar curso
    await page.goto('http://localhost:3000/dashboard/courses/new');

    // Preencher formulário
    await page.fill('input[name="title"]', 'TypeScript Mastery');
    await page.fill('textarea[name="description"]', 'Master TypeScript with advanced patterns and best practices');
    await page.fill('input[name="capacity"]', '40');

    // Submeter formulário
    await page.click('button[type="submit"]');

    // Aguardar redirecionamento
    await page.waitForURL(/\/dashboard\/courses\/\d+/);

    // Verificar sucesso
    await expect(page.locator('text=Course created successfully')).toBeVisible();
    await expect(page.locator('h1:has-text("TypeScript Mastery")')).toBeVisible();
  });

  test('should list courses', async ({ page }) => {
    // Navegar para lista de cursos
    await page.goto('http://localhost:3000/dashboard/courses');

    // Verificar se tabela está visível
    await expect(page.locator('table')).toBeVisible();

    // Verificar se há pelo menos uma linha
    const rows = await page.locator('tbody tr').count();
    expect(rows).toBeGreaterThan(0);
  });
});
```

---

## 🎨 Passo 7: Criar UI Frontend

### Arquivo: `apps/web/components/CourseForm.tsx`

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@repo/ui/Button';
import { Input } from '@repo/ui/Input';
import { Textarea } from '@repo/ui/Textarea';
import { useAuth } from '@/lib/auth';

interface CourseFormProps {
  initialData?: {
    id: number;
    title: string;
    description: string;
    capacity: number;
  };
  onSubmit?: (data: any) => void;
}

export function CourseForm({ initialData, onSubmit }: CourseFormProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    capacity: initialData?.capacity || 0,
    status: 'draft',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacity' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const method = initialData ? 'PATCH' : 'POST';
      const url = initialData
        ? `/api/courses/${initialData.id}`
        : '/api/courses';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save course');
      }

      const data = await response.json();

      if (onSubmit) {
        onSubmit(data.data);
      } else {
        router.push(`/dashboard/courses/${data.data.id}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Título do Curso
        </label>
        <Input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ex: React for Beginners"
          required
          minLength={3}
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-2">
          Descrição
        </label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Descrição detalhada do curso"
          minLength={10}
          rows={4}
        />
      </div>

      <div>
        <label htmlFor="capacity" className="block text-sm font-medium mb-2">
          Capacidade de Alunos (0 = Ilimitado)
        </label>
        <Input
          id="capacity"
          name="capacity"
          type="number"
          value={formData.capacity}
          onChange={handleChange}
          min={0}
        />
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? 'Salvando...' : initialData ? 'Atualizar Curso' : 'Criar Curso'}
      </Button>
    </form>
  );
}
```

### Arquivo: `apps/web/app/dashboard/courses/new/page.tsx`

```typescript
import { CourseForm } from '@/components/CourseForm';

export default function NewCoursePage() {
  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Criar Novo Curso</h1>
      <CourseForm />
    </div>
  );
}
```

---

## ✅ Passo 8: Verificação Final

### Checklist Completo

```bash
# 1. Verificar tipos TypeScript
pnpm typecheck

# 2. Lint
pnpm lint

# 3. Formatar
pnpm format

# 4. Rodar testes
pnpm test

# 5. Testes E2E
pnpm run e2e

# 6. Build incremental
pnpm turbo build --filter apps/api --filter apps/web

# 7. Se tudo passar, fazer commit
git add .
git commit -m "[feat] add course creation API and UI"
git push
```

---

## 🎯 Resultado Final

Implementação completa com:
- ✅ **Backend**: Rota POST `/api/courses` com validação, autenticação, RBAC
- ✅ **Database**: Schema Drizzle com migrations
- ✅ **Frontend**: Formulário para criar curso com feedback visual
- ✅ **Testes**: Testes de API (Vitest) + Testes UI (Playwright)
- ✅ **Documentação**: Código bem documentado com TSDoc

**Próximos passos**:
- Adicionar edição de curso (PATCH route)
- Adicionar deleção (DELETE route)
- Adicionar paginação na listagem
- Adicionar filtros por categoria
- Integrar Media Manager para upload de imagens de capa

---

**Atualizado**: 27 de Novembro, 2025
**Versão**: 1.0
