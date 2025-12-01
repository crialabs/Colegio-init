"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  db: () => db,
  dbClient: () => dbClient,
  migrateDatabase: () => migrateDatabase,
  roleEnum: () => roleEnum,
  userTable: () => userTable
});
module.exports = __toCommonJS(src_exports);

// src/schema/envars.ts
var import_zod = require("zod");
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
var env = import_zod.z.object({
  NODE_ENV: import_zod.z.enum(ENV_VALUES).default("development"),
  DATABASE_URL: import_zod.z.string(),
  DATABASE_DRIVER: import_zod.z.enum(["postgres", "neon"]).default("postgres"),
  DATABASE_MAX_POOL: import_zod.z.number().default(10)
});

// src/client.ts
var import_serverless = require("@neondatabase/serverless");
var import_neon_http = require("drizzle-orm/neon-http");
var import_postgres_js = require("drizzle-orm/postgres-js");
var import_postgres = __toESM(require("postgres"));
import_serverless.neonConfig.fetchConnectionCache = true;
var parsedEnv = env instanceof Function ? env() : env;
var envValues = typeof parsedEnv.parse === "function" ? parsedEnv.parse(process.env) : parsedEnv;
var dbClient = envValues.DATABASE_DRIVER === "neon" ? (0, import_serverless.neon)(envValues.DATABASE_URL) : (0, import_postgres.default)(envValues.DATABASE_URL);
var dbConfig = {
  logger: envValues.NODE_ENV === "development"
};
var db = envValues.DATABASE_DRIVER === "neon" ? (0, import_neon_http.drizzle)((0, import_serverless.neon)(envValues.DATABASE_URL), dbConfig) : (0, import_postgres_js.drizzle)((0, import_postgres.default)(envValues.DATABASE_URL), dbConfig);

// src/migrator.ts
var import_node_path = require("path");
var import_serverless2 = require("@neondatabase/serverless");
var import_neon_http2 = require("drizzle-orm/neon-http");
var import_migrator = require("drizzle-orm/neon-http/migrator");
var import_postgres_js2 = require("drizzle-orm/postgres-js");
var import_migrator2 = require("drizzle-orm/postgres-js/migrator");
var import_postgres2 = __toESM(require("postgres"));
var migrationConfig = {
  migrationsFolder: (0, import_node_path.join)(__dirname, "migration"),
  migrationsTable: "_migrations"
};
var migrateDatabase = (driver, connectionString) => {
  return driver === "neon" ? (0, import_migrator.migrate)((0, import_neon_http2.drizzle)((0, import_serverless2.neon)(connectionString)), migrationConfig) : (0, import_migrator2.migrate)((0, import_postgres_js2.drizzle)((0, import_postgres2.default)(connectionString, { max: 1 })), migrationConfig);
};

// src/extend.ts
var import_drizzle_orm = require("drizzle-orm");
var import_pg_core = require("drizzle-orm/pg-core");
var defaultId = import_drizzle_orm.sql`uuid_generate_v1mc()`;
var defaultJsonbValue = import_drizzle_orm.sql`'{}'::jsonb`;
var timeStamps = (softDelete = false) => {
  const commonTimestamps = {
    createdAt: (0, import_pg_core.timestamp)("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: (0, import_pg_core.timestamp)("updated_at", { withTimezone: true }).defaultNow().notNull()
  };
  const deleteTimestamp = { deletedAt: (0, import_pg_core.timestamp)("deleted_at", { withTimezone: true }) };
  return softDelete ? { ...commonTimestamps, ...deleteTimestamp } : commonTimestamps;
};

// src/schema/user.ts
var import_pg_core2 = require("drizzle-orm/pg-core");
var roleEnum = (0, import_pg_core2.pgEnum)("role", ["admin", "user"]);
var userTable = (0, import_pg_core2.pgTable)("users", {
  id: (0, import_pg_core2.uuid)("id").default(defaultId).primaryKey(),
  tid: (0, import_pg_core2.varchar)("tid", { length: 100 }).notNull().unique(),
  email: (0, import_pg_core2.varchar)("email").notNull().unique(),
  firstName: (0, import_pg_core2.varchar)("first_name").notNull(),
  lastName: (0, import_pg_core2.varchar)("last_name").notNull(),
  avatarUrl: (0, import_pg_core2.varchar)("avatar_url"),
  billingProvider: (0, import_pg_core2.varchar)("billing_provider").$type(),
  billingAddress: (0, import_pg_core2.jsonb)("billing_address").default(defaultJsonbValue),
  paymentMethod: (0, import_pg_core2.jsonb)("payment_method").default(defaultJsonbValue),
  phone: (0, import_pg_core2.varchar)("phone", { length: 20 }),
  role: roleEnum("role").default("user").notNull(),
  passwordHash: (0, import_pg_core2.varchar)("password_hash"),
  emailVerifiedAt: (0, import_pg_core2.timestamp)("email_verified_at", { withTimezone: true }),
  ...timeStamps(false)
});

// src/schema/course.ts
var import_pg_core3 = require("drizzle-orm/pg-core");
var modalityEnum = (0, import_pg_core3.pgEnum)("modality", [
  "presential",
  "online",
  "flex",
  "EAD"
]);
var courseStatusEnum = (0, import_pg_core3.pgEnum)("course_status", [
  "draft",
  "active",
  "inactive",
  "archived"
]);
var courses = (0, import_pg_core3.pgTable)("courses", {
  id: (0, import_pg_core3.uuid)("id").defaultRandom().primaryKey(),
  courseCode: (0, import_pg_core3.varchar)("course_code", { length: 50 }),
  slug: (0, import_pg_core3.varchar)("slug", { length: 500 }),
  title: (0, import_pg_core3.text)("title"),
  subtitle: (0, import_pg_core3.text)("subtitle"),
  categoryId: (0, import_pg_core3.uuid)("category_id"),
  subcategoryId: (0, import_pg_core3.uuid)("subcategory_id"),
  areaOfStudy: (0, import_pg_core3.varchar)("area_of_study", { length: 100 }),
  courseType: (0, import_pg_core3.varchar)("course_type", { length: 50 }),
  modality: (0, import_pg_core3.varchar)("modality", { length: 50 }),
  durationMonths: (0, import_pg_core3.integer)("duration_months"),
  durationDisplay: (0, import_pg_core3.varchar)("duration_display", { length: 50 }),
  workloadHours: (0, import_pg_core3.integer)("workload_hours"),
  basePrice: (0, import_pg_core3.numeric)("base_price", { precision: 10, scale: 2 }),
  promotionalPrice: (0, import_pg_core3.numeric)("promotional_price", { precision: 10, scale: 2 }),
  installmentsCount: (0, import_pg_core3.integer)("installments_count"),
  minInstallmentValue: (0, import_pg_core3.numeric)("min_installment_value", {
    precision: 10,
    scale: 2
  }),
  shortDescription: (0, import_pg_core3.text)("short_description"),
  fullDescription: (0, import_pg_core3.text)("full_description"),
  objectives: (0, import_pg_core3.jsonb)("objectives"),
  prerequisites: (0, import_pg_core3.text)("prerequisites"),
  keywords: (0, import_pg_core3.jsonb)("keywords"),
  thumbnailPath: (0, import_pg_core3.text)("thumbnail_path"),
  bannerPath: (0, import_pg_core3.text)("banner_path"),
  video: (0, import_pg_core3.jsonb)("video"),
  gallery: (0, import_pg_core3.jsonb)("gallery"),
  status: (0, import_pg_core3.varchar)("status", { length: 20 }),
  startDate: (0, import_pg_core3.date)("start_date"),
  enrollmentStart: (0, import_pg_core3.date)("enrollment_start"),
  enrollmentEnd: (0, import_pg_core3.date)("enrollment_end"),
  maxStudents: (0, import_pg_core3.integer)("max_students"),
  availableLocations: (0, import_pg_core3.jsonb)("available_locations"),
  customFields: (0, import_pg_core3.jsonb)("custom_fields"),
  isActive: (0, import_pg_core3.boolean)("is_active").notNull().default(true),
  createdAt: (0, import_pg_core3.timestamp)("created_at").defaultNow().notNull(),
  updatedAt: (0, import_pg_core3.timestamp)("updated_at").defaultNow().notNull()
});

// src/schema/enrollment.ts
var import_pg_core4 = require("drizzle-orm/pg-core");
var import_pg_core5 = require("drizzle-orm/pg-core");
var import_pg_core6 = require("drizzle-orm/pg-core");
var enrollments = (0, import_pg_core6.pgTable)("enrollments", {
  id: (0, import_pg_core6.uuid)().primaryKey().defaultRandom(),
  userId: (0, import_pg_core6.uuid)().notNull().references(() => userTable.id),
  courseId: (0, import_pg_core6.uuid)().notNull().references(() => courses.id),
  createdAt: (0, import_pg_core5.timestamp)({ withTimezone: true }).notNull().defaultNow()
}, (table) => [
  (0, import_pg_core4.uniqueIndex)().on(table.userId, table.courseId)
]);

// src/seeders/user_seeds.ts
var import_argon2 = require("argon2");
var import_faker = require("@faker-js/faker");
async function seed() {
  const passwordHash = await (0, import_argon2.hash)("123456");
  const userValues = [
    {
      tid: import_faker.fakerPT_BR.string.uuid(),
      firstName: import_faker.fakerPT_BR.person.firstName(),
      lastName: import_faker.fakerPT_BR.person.lastName(),
      email: import_faker.fakerPT_BR.internet.email(),
      passwordHash,
      role: "user"
    },
    {
      tid: import_faker.fakerPT_BR.string.uuid(),
      firstName: import_faker.fakerPT_BR.person.firstName(),
      lastName: import_faker.fakerPT_BR.person.lastName(),
      email: import_faker.fakerPT_BR.internet.email(),
      passwordHash,
      role: "user"
    },
    {
      tid: import_faker.fakerPT_BR.string.uuid(),
      firstName: import_faker.fakerPT_BR.person.firstName(),
      lastName: import_faker.fakerPT_BR.person.lastName(),
      email: import_faker.fakerPT_BR.internet.email(),
      passwordHash,
      role: "user"
    }
  ];
  const usersInsert = await db.insert(userTable).values(userValues).returning();
  const coursesInsert = await db.insert(courses).values([
    { title: import_faker.fakerPT_BR.lorem.words(4) },
    { title: import_faker.fakerPT_BR.lorem.words(4) }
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  db,
  dbClient,
  migrateDatabase,
  roleEnum,
  userTable
});
//# sourceMappingURL=index.js.map