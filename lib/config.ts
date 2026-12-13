import { readFileSync } from 'node:fs';
import path from 'node:path';
export function runtime(): { databaseUrl: string; webhookSecret: string } {
  let local: Record<string, string> = {};
  try { local = JSON.parse(readFileSync(path.join(process.cwd(), '.local/runtime.json'), 'utf8')); } catch { /* External database configuration is supported. */ }
  return { databaseUrl: process.env.DATABASE_URL || local.databaseUrl || '', webhookSecret: process.env.SANDBOX_WEBHOOK_SECRET || local.webhookSecret || '' };
}
export function assertLocalMode() {
  if ((process.env.FOUNDER_BUDGET_MODE || 'ZERO') !== 'ZERO') throw new Error('Only ZERO budget mode is implemented.');
  if (['LIVE_CHANNELS_ENABLED','LIVE_PAYMENTS_ENABLED','EXTERNAL_AI_ENABLED','EXTERNAL_EMAIL_ENABLED','PLATFORM_BILLING_ENABLED','COMMERCIAL_LAUNCH_ENABLED','PAID_FALLBACKS_ENABLED'].some(k => process.env[k] === 'true')) throw new Error('Live providers are not qualified. Local mode cannot activate them.');
}
export function denyExternalOperation(): never { throw new Error('EXTERNAL_OPERATION_DISABLED: Gate B has no live provider credentials or billing pathway.'); }
export const CHANNELS = ['whatsapp', 'instagram', 'apple', 'messenger'] as const;
export type Channel = typeof CHANNELS[number];
