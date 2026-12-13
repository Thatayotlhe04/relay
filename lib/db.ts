import trust from './supabase-ca.json';
import pg from 'pg';
import { runtime, assertLocalMode } from './config';
const globalDb = globalThis as unknown as { relayPool?: pg.Pool };
export function pool() {
  assertLocalMode();
  if (!globalDb.relayPool) {
    const { databaseUrl } = runtime();
    if (!databaseUrl) throw new Error('Database unavailable. Run npm run dev or configure DATABASE_URL.');
    globalDb.relayPool = new pg.Pool({ ...(process.env.VERCEL ? {connectionString:databaseUrl.split('?')[0],ssl:{ca:trust.ca,rejectUnauthorized:true}} : {connectionString:databaseUrl}), connectionTimeoutMillis: 8000, max: process.env.VERCEL ? 2 : 12, idleTimeoutMillis: 10000 });
  }
  return globalDb.relayPool;
}
export type Tx = pg.PoolClient;
export async function transaction<T>(tenant: string | null, fn: (c: Tx) => Promise<T>): Promise<T> {
  const c = await pool().connect();
  try {
    await c.query('BEGIN');
    await c.query("SELECT set_config('app.tenant_id',$1,true)", [tenant || '']);
    const result = await fn(c);
    await c.query('COMMIT');
    return result;
  } catch (e) { await c.query('ROLLBACK'); throw e; }
  finally { c.release(); }
}
export async function one<T = Record<string, unknown>>(c: Tx, sql: string, args: unknown[] = []): Promise<T | undefined> {
  return (await c.query(sql, args)).rows[0] as T | undefined;
}
