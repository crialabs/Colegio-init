-- Migration base para o banco de dados LMS
-- Esta migration cria as tabelas principais do sistema de gestão de aprendizagem (LMS)

-- Tabela de contas de usuários
CREATE TABLE public.accounts (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  name character varying NOT NULL,
  email character varying UNIQUE,
  role character varying,
  status character varying,
  phone_number character varying,
  address jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamp with time zone,
  created_at timestamp with time zone,
  created_by uuid,
  updated_by uuid,
  picture_url character varying,
  public_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT accounts_pkey PRIMARY KEY (id),
  CONSTRAINT accounts_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id),
  CONSTRAINT accounts_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES auth.users(id)
);

-- Tabela de categorias de cursos
CREATE TABLE public.categories (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  icon text,
  status text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  updated_at timestamp without time zone NOT NULL DEFAULT now(),
  description text,
  order_index integer DEFAULT 0,
  CONSTRAINT categories_pkey PRIMARY KEY (id)
);

-- Tabela de cursos
CREATE TABLE public.courses (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  course_code character varying,
  slug character varying,
  title text,
  subtitle text,
  category_id uuid,
  subcategory_id uuid,
  area_of_study character varying,
  course_type character varying,
  modality character varying,
  duration_months integer,
  duration_display character varying,
  workload_hours integer,
  base_price numeric,
  promotional_price numeric,
  installments_count integer,
  min_installment_value numeric,
  short_description text,
  full_description text,
  objectives jsonb,
  prerequisites text,
  keywords jsonb,
  thumbnail_path text,
  banner_path text,
  video jsonb,
  gallery jsonb,
  status character varying,
  start_date date,
  enrollment_start date,
  enrollment_end date,
  max_students integer,
  available_locations jsonb,
  custom_fields jsonb,
  is_active boolean NOT NULL DEFAULT true,
  learning_objectives jsonb,
  target_audience text,
  certification_info jsonb,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  updated_at timestamp without time zone NOT NULL DEFAULT now(),
  settings jsonb,
  CONSTRAINT courses_pkey PRIMARY KEY (id)
);

-- Tabela de disciplinas
CREATE TABLE public.disciplines (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  semester_id uuid NOT NULL,
  name text NOT NULL,
  code text NOT NULL,
  credit_hours integer NOT NULL,
  syllabus text,
  professor_name text,
  professor_id uuid,
  objectives text,
  methodology text,
  evaluation_criteria jsonb,
  bibliography jsonb,
  status boolean NOT NULL DEFAULT true,
  prerequisites jsonb,
  corequisites jsonb,
  schedule jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp without time zone NOT NULL DEFAULT now(),
  updated_at timestamp without time zone NOT NULL DEFAULT now(),
  CONSTRAINT disciplines_pkey PRIMARY KEY (id)
);

-- Tabela de documentos
CREATE TABLE public.documents (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  account_id uuid CHECK (account_id IS NOT NULL),
  title text NOT NULL,
  content text,
  created_by uuid,
  CONSTRAINT documents_pkey PRIMARY KEY (id),
  CONSTRAINT documents_account_id_fkey FOREIGN KEY (account_id) REFERENCES public.accounts(id),
  CONSTRAINT documents_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id)
);

-- Tabela de relatórios financeiros
CREATE TABLE public.financial_reports (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL,
  report_data jsonb NOT NULL,
  period_start date NOT NULL,
  period_end date NOT NULL,
  created_by uuid,
  CONSTRAINT financial_reports_pkey PRIMARY KEY (id),
  CONSTRAINT financial_reports_account_id_fkey FOREIGN KEY (account_id) REFERENCES public.accounts(id),
  CONSTRAINT financial_reports_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id)
);

-- Tabela de lições
CREATE TABLE public.lessons (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL,
  title text NOT NULL CHECK (length(TRIM(BOTH FROM title)) >= 3 AND length(TRIM(BOTH FROM title)) <= 200),
  description text,
  type text NOT NULL DEFAULT 'video'::text CHECK (type = ANY (ARRAY['video'::text, 'text'::text, 'quiz'::text, 'assignment'::text, 'interactive'::text, 'live'::text, 'document'::text])),
  content jsonb,
  duration_minutes integer CHECK (duration_minutes > 0 OR duration_minutes IS NULL),
  starts_at timestamp with time zone,
  ends_at timestamp with time zone,
  order_index integer NOT NULL DEFAULT 0 CHECK (order_index >= 0),
  is_mandatory boolean NOT NULL DEFAULT true,
  is_preview boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT lessons_pkey PRIMARY KEY (id),
  CONSTRAINT lessons_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id)
);

-- Tabela de módulos
CREATE TABLE public.modules (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  subject_id uuid NOT NULL,
  title text NOT NULL CHECK (length(TRIM(BOTH FROM title)) >= 3 AND length(TRIM(BOTH FROM title)) <= 200),
  description text,
  learning_objectives ARRAY,
  order_index integer NOT NULL DEFAULT 0 CHECK (order_index >= 0),
  estimated_hours numeric CHECK (estimated_hours > 0::numeric OR estimated_hours IS NULL),
  active boolean NOT NULL DEFAULT true,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT modules_pkey PRIMARY KEY (id),
  CONSTRAINT modules_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES public.subjects(id)
);

-- Tabela de matérias
CREATE TABLE public.subjects (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL,
  title text NOT NULL CHECK (length(TRIM(BOTH FROM title)) >= 3 AND length(TRIM(BOTH FROM title)) <= 200),
  description text,
  order_index integer NOT NULL DEFAULT 0 CHECK (order_index >= 0),
  duration_hours integer DEFAULT 0 CHECK (duration_hours >= 0),
  active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT subjects_pkey PRIMARY KEY (id),
  CONSTRAINT subjects_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id)
);

-- Tabela de preferências do usuário
CREATE TABLE public.user_preferences (
  user_id uuid,
  theme character varying DEFAULT 'light'::character varying,
  language character varying DEFAULT 'pt-BR'::character varying,
  email_notifications boolean DEFAULT true,
  CONSTRAINT user_preferences_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
