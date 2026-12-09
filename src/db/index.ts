import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';

// Cache connection pool across hot-reloads
declare global {
  var _postgresPool: Pool | undefined;
  var _postgresUnavailableUntil: number | undefined;
}

export function isSqlConfigured(): boolean {
  return Boolean(
    process.env.SQL_HOST &&
    process.env.SQL_DB_NAME &&
    process.env.SQL_USER
  );
}

export function isPgConnectionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const anyErr = err as any;
  const code = anyErr.code || anyErr.cause?.code;
  if (
    code === 'ECONNREFUSED' ||
    code === 'ENOTFOUND' ||
    code === 'ETIMEDOUT' ||
    code === 'ECONNRESET' ||
    code === '3D000' ||
    code === '28P01' ||
    code === '28000' ||
    code === '42P01'
  ) {
    return true;
  }
  const msg = String(anyErr.message || anyErr.cause?.message || '');
  return (
    msg.includes('ECONNREFUSED') ||
    msg.includes('connect ') ||
    msg.includes('Connection terminated') ||
    msg.includes('does not exist')
  );
}

export function shouldUseFallbackDb(): boolean {
  if (!isSqlConfigured()) return true;
  if (global._postgresUnavailableUntil && Date.now() < global._postgresUnavailableUntil) {
    return true;
  }
  return false;
}

export function markDbUnavailable(err?: unknown): void {
  if (err) {
    console.warn('PostgreSQL unavailable, using in-memory curriculum & 8,100-question fallback store:', (err as any)?.message || err);
  }
  global._postgresUnavailableUntil = Date.now() + 30_000;
}

// Function to create or retrieve the connection pool.
export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      max: 10,
      connectionTimeoutMillis: 5000,
    });

    // Prevent unhandled pool-level errors from crashing the application
    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

// Create or retrieve the pool instance.
const pool = createPool();

// Initialize Drizzle with the pool and schema.
export const db = drizzle(pool, { schema });
