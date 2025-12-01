// src/schema/envars.ts
import { z } from "zod";
var environments = [
  { value: "development", label: "Development" },
  { value: "staging", label: "Staging" },
  { value: "production", label: "Production" },
  { value: "test", label: "Test" }
];
var ENV_VALUES = [
  environments[0].value,
  ...environments.slice(1).map((p) => p.value)
];
var env = z.object({
  NODE_ENV: z.enum(ENV_VALUES).default("development"),
  DATABASE_URL: z.string(),
  DATABASE_DRIVER: z.enum(["postgres", "neon"]).default("postgres"),
  DATABASE_MAX_POOL: z.number().default(10)
});

// src/client.ts
import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/postgres-js";
import postgres from "postgres";
neonConfig.fetchConnectionCache = true;
var parsedEnv = env instanceof Function ? env() : env;
var envValues = typeof parsedEnv.parse === "function" ? parsedEnv.parse(process.env) : parsedEnv;
var dbClient = envValues.DATABASE_DRIVER === "neon" ? neon(envValues.DATABASE_URL) : postgres(envValues.DATABASE_URL);
var dbConfig = {
  logger: envValues.NODE_ENV === "development"
};
var db = envValues.DATABASE_DRIVER === "neon" ? drizzleNeon(neon(envValues.DATABASE_URL), dbConfig) : drizzlePg(postgres(envValues.DATABASE_URL), dbConfig);

// src/migrator.ts
import { join } from "path";
import { neon as neon2 } from "@neondatabase/serverless";
import { drizzle as drizzleNeon2 } from "drizzle-orm/neon-http";
import { migrate as migrateNeon } from "drizzle-orm/neon-http/migrator";
import { drizzle as drizzlePg2 } from "drizzle-orm/postgres-js";
import { migrate as migratePg } from "drizzle-orm/postgres-js/migrator";
import postgres2 from "postgres";
var migrationConfig = {
  migrationsFolder: join(__dirname, "migration"),
  migrationsTable: "_migrations"
};
var migrateDatabase = (driver, connectionString) => {
  return driver === "neon" ? migrateNeon(drizzleNeon2(neon2(connectionString)), migrationConfig) : migratePg(drizzlePg2(postgres2(connectionString, { max: 1 })), migrationConfig);
};

// src/extend.ts
import { sql } from "drizzle-orm";
import { timestamp } from "drizzle-orm/pg-core";
var defaultId = sql`uuid_generate_v1mc()`;
var defaultJsonbValue = sql`'{}'::jsonb`;
var timeStamps = (softDelete = false) => {
  const commonTimestamps = {
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
  };
  const deleteTimestamp = { deletedAt: timestamp("deleted_at", { withTimezone: true }) };
  return softDelete ? { ...commonTimestamps, ...deleteTimestamp } : commonTimestamps;
};

// src/schema/user.ts
import { jsonb, pgEnum, pgTable, timestamp as timestamp2, uuid, varchar } from "drizzle-orm/pg-core";
var roleEnum = pgEnum("role", ["admin", "user"]);
var userTable = pgTable("users", {
  id: uuid("id").default(defaultId).primaryKey(),
  tid: varchar("tid", { length: 100 }).notNull().unique(),
  email: varchar("email").notNull().unique(),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  avatarUrl: varchar("avatar_url"),
  billingProvider: varchar("billing_provider").$type(),
  billingAddress: jsonb("billing_address").default(defaultJsonbValue),
  paymentMethod: jsonb("payment_method").default(defaultJsonbValue),
  phone: varchar("phone", { length: 20 }),
  role: roleEnum("role").default("user").notNull(),
  passwordHash: varchar("password_hash"),
  emailVerifiedAt: timestamp2("email_verified_at", { withTimezone: true }),
  ...timeStamps(false)
});

// src/schema/course.ts
import {
  boolean,
  date,
  integer,
  jsonb as jsonb2,
  numeric,
  pgEnum as pgEnum2,
  pgTable as pgTable2,
  text,
  timestamp as timestamp3,
  uuid as uuid2,
  varchar as varchar2
} from "drizzle-orm/pg-core";
var modalityEnum = pgEnum2("modality", [
  "presential",
  "online",
  "flex",
  "EAD"
]);
var courseStatusEnum = pgEnum2("course_status", [
  "draft",
  "active",
  "inactive",
  "archived"
]);
var courses = pgTable2("courses", {
  id: uuid2("id").defaultRandom().primaryKey(),
  courseCode: varchar2("course_code", { length: 50 }),
  slug: varchar2("slug", { length: 500 }),
  title: text("title"),
  subtitle: text("subtitle"),
  categoryId: uuid2("category_id"),
  subcategoryId: uuid2("subcategory_id"),
  areaOfStudy: varchar2("area_of_study", { length: 100 }),
  courseType: varchar2("course_type", { length: 50 }),
  modality: varchar2("modality", { length: 50 }),
  durationMonths: integer("duration_months"),
  durationDisplay: varchar2("duration_display", { length: 50 }),
  workloadHours: integer("workload_hours"),
  basePrice: numeric("base_price", { precision: 10, scale: 2 }),
  promotionalPrice: numeric("promotional_price", { precision: 10, scale: 2 }),
  installmentsCount: integer("installments_count"),
  minInstallmentValue: numeric("min_installment_value", {
    precision: 10,
    scale: 2
  }),
  shortDescription: text("short_description"),
  fullDescription: text("full_description"),
  objectives: jsonb2("objectives"),
  prerequisites: text("prerequisites"),
  keywords: jsonb2("keywords"),
  thumbnailPath: text("thumbnail_path"),
  bannerPath: text("banner_path"),
  video: jsonb2("video"),
  gallery: jsonb2("gallery"),
  status: varchar2("status", { length: 20 }),
  startDate: date("start_date"),
  enrollmentStart: date("enrollment_start"),
  enrollmentEnd: date("enrollment_end"),
  maxStudents: integer("max_students"),
  availableLocations: jsonb2("available_locations"),
  customFields: jsonb2("custom_fields"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp3("created_at").defaultNow().notNull(),
  updatedAt: timestamp3("updated_at").defaultNow().notNull()
});

// src/schema/enrollment.ts
import { uniqueIndex } from "drizzle-orm/pg-core";
import { timestamp as timestamp4 } from "drizzle-orm/pg-core";
import { pgTable as pgTable3, uuid as uuid3 } from "drizzle-orm/pg-core";
var enrollments = pgTable3("enrollments", {
  id: uuid3().primaryKey().defaultRandom(),
  userId: uuid3().notNull().references(() => userTable.id),
  courseId: uuid3().notNull().references(() => courses.id),
  createdAt: timestamp4({ withTimezone: true }).notNull().defaultNow()
}, (table) => [
  uniqueIndex().on(table.userId, table.courseId)
]);

// src/seeders/user_seeds.ts
import { hash } from "argon2";
import { fakerPT_BR as faker } from "@faker-js/faker";
async function seed() {
  const passwordHash = await hash("123456");
  const userValues = [
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash,
      role: "user"
    },
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash,
      role: "user"
    },
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash,
      role: "user"
    }
  ];
  const usersInsert = await db.insert(userTable).values(userValues).returning();
  const coursesInsert = await db.insert(courses).values([
    { title: faker.lorem.words(4) },
    { title: faker.lorem.words(4) }
  ]).returning();
  if (Array.isArray(usersInsert) && usersInsert.length >= 3 && Array.isArray(coursesInsert) && coursesInsert.length >= 2 && usersInsert[0]?.id && usersInsert[1]?.id && usersInsert[2]?.id && coursesInsert[0]?.id && coursesInsert[1]?.id) {
    await db.insert(enrollments).values([
      { courseId: coursesInsert[0].id, userId: usersInsert[0].id },
      { courseId: coursesInsert[0].id, userId: usersInsert[1].id },
      { courseId: coursesInsert[1].id, userId: usersInsert[2].id }
    ]);
  }
}
seed();
export {
  db,
  dbClient,
  migrateDatabase,
  roleEnum,
  userTable
};
//# sourceMappingURL=index.mjs.map