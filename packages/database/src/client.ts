import { env } from './schema/envars'

import { neon, neonConfig } from '@neondatabase/serverless'
import { DrizzleConfig } from 'drizzle-orm'
import { drizzle as drizzleNeon, type NeonHttpDatabase } from 'drizzle-orm/neon-http'
import { drizzle as drizzlePg, type PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

// Configure Neon client
neonConfig.fetchConnectionCache = true

// Fix: Use .parse() or .safeParse() to get actual values from env schema
const parsedEnv = env instanceof Function ? env() : env;
const envValues = typeof parsedEnv.parse === 'function' ? parsedEnv.parse(process.env) : parsedEnv;

export type dbClientType = NeonHttpDatabase | PostgresJsDatabase

// Postgres client for queries.
export const dbClient =
  envValues.DATABASE_DRIVER === 'neon' ? neon(envValues.DATABASE_URL) : postgres(envValues.DATABASE_URL)

const dbConfig: DrizzleConfig = {
  logger: envValues.NODE_ENV === 'development',
}

export const db: NeonHttpDatabase | PostgresJsDatabase =
  envValues.DATABASE_DRIVER === 'neon'
    ? drizzleNeon(neon(envValues.DATABASE_URL), dbConfig)
    : drizzlePg(postgres(envValues.DATABASE_URL), dbConfig)
