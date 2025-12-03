import {
  boolean,
  date,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
export const modalityEnum = pgEnum('modality', [
  'presential',
  'online',
  'flex',
  'EAD',
]);

export const courseStatusEnum = pgEnum('course_status', [
  'draft',
  'active',
  'inactive',
  'archived',
]);
export const courses = pgTable('courses', {
  id: uuid('id').defaultRandom().primaryKey(),
  courseCode: varchar('course_code', { length: 50 }),
  slug: varchar('slug', { length: 500 }),
  title: text('title'),
  subtitle: text('subtitle'),
  categoryId: uuid('category_id'),
  subcategoryId: uuid('subcategory_id'),
  areaOfStudy: varchar('area_of_study', { length: 100 }),
  courseType: varchar('course_type', { length: 50 }),
  modality: varchar('modality', { length: 50 }),
  durationMonths: integer('duration_months'),
  durationDisplay: varchar('duration_display', { length: 50 }),
  workloadHours: integer('workload_hours'),
  basePrice: numeric('base_price', { precision: 10, scale: 2 }),
  promotionalPrice: numeric('promotional_price', { precision: 10, scale: 2 }),
  installmentsCount: integer('installments_count'),
  minInstallmentValue: numeric('min_installment_value', {
    precision: 10,
    scale: 2,
  }),
  shortDescription: text('short_description'),
  fullDescription: text('full_description'),
  objectives: jsonb('objectives'),
  prerequisites: text('prerequisites'),
  keywords: jsonb('keywords'),
  thumbnailPath: text('thumbnail_path'),
  bannerPath: text('banner_path'),
  video: jsonb('video'),
  gallery: jsonb('gallery'),
  status: varchar('status', { length: 20 }),
  startDate: date('start_date'),
  enrollmentStart: date('enrollment_start'),
  enrollmentEnd: date('enrollment_end'),
  maxStudents: integer('max_students'),
  availableLocations: jsonb('available_locations'),
  customFields: jsonb('custom_fields'),

  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});



export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
