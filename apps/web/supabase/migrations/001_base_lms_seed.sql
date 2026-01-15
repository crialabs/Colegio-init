-- Seed data para o banco de dados LMS
-- Popula as tabelas principais com dados de exemplo

-- Categorias
INSERT INTO public.categories (id, name, slug, icon, status, description, order_index)
VALUES
  ('10000000-0000-0000-0000-000000000001', 'Tecnologia', 'tecnologia', 'laptop', 'ativa', 'Cursos de tecnologia', 1),
  ('10000000-0000-0000-0000-000000000002', 'Negócios', 'negocios', 'briefcase', 'ativa', 'Cursos de negócios', 2);

-- Cursos
INSERT INTO public.courses (id, course_code, slug, title, subtitle, category_id, status, is_active, created_at, updated_at)
VALUES
  ('20000000-0000-0000-0000-000000000001', 'TEC101', 'introducao-programacao', 'Introdução à Programação', 'Aprenda lógica e algoritmos', '10000000-0000-0000-0000-000000000001', 'ativo', true, now(), now()),
  ('20000000-0000-0000-0000-000000000002', 'NEG201', 'gestao-projetos', 'Gestão de Projetos', 'Gerencie projetos com eficiência', '10000000-0000-0000-0000-000000000002', 'ativo', true, now(), now());

-- Subjects (matérias)
INSERT INTO public.subjects (id, course_id, title, order_index, active, created_at, updated_at)
VALUES
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'Algoritmos', 1, true, now(), now()),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 'Planejamento', 1, true, now(), now());

-- Módulos
INSERT INTO public.modules (id, subject_id, title, order_index, active, created_at, updated_at)
VALUES
  ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Introdução a Algoritmos', 1, true, now(), now()),
  ('40000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Fundamentos de Planejamento', 1, true, now(), now());

-- Lições
INSERT INTO public.lessons (id, module_id, title, type, order_index, active, created_at, updated_at)
VALUES
  ('50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'O que é um algoritmo?', 'video', 1, true, now(), now()),
  ('50000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000002', 'Planejamento de projetos', 'text', 1, true, now(), now());

-- Contas de usuários
INSERT INTO public.accounts (id, name, email, role, status, created_at, updated_at, picture_url, public_data)
VALUES
  ('60000000-0000-0000-0000-000000000001', 'Aluno Exemplo', 'aluno@exemplo.com', 'student', 'ativo', now(), now(), 'https://randomuser.me/api/portraits/men/10.jpg', '{"bio": "Aluno de teste"}'),
  ('60000000-0000-0000-0000-000000000002', 'Professor Exemplo', 'professor@exemplo.com', 'teacher', 'ativo', now(), now(), 'https://randomuser.me/api/portraits/women/11.jpg', '{"bio": "Professor de teste"}');

-- Preferências do usuário
INSERT INTO public.user_preferences (user_id, theme, language, email_notifications)
VALUES
  ('60000000-0000-0000-0000-000000000001', 'light', 'pt-BR', true),
  ('60000000-0000-0000-0000-000000000002', 'dark', 'pt-BR', false);

-- Disciplinas
INSERT INTO public.disciplines (id, semester_id, name, code, credit_hours, status, created_at, updated_at)
VALUES
  ('70000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000001', 'Lógica de Programação', 'LOG101', 60, true, now(), now());

-- Documentos
INSERT INTO public.documents (id, account_id, title, content, created_by)
VALUES
  ('90000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001', 'Certificado', 'Certificado de conclusão', null);

-- Relatórios financeiros
INSERT INTO public.financial_reports (id, account_id, report_data, period_start, period_end, created_by)
VALUES
  ('a0000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001', '{"valor": 1000}', '2025-01-01', '2025-06-30', null);
