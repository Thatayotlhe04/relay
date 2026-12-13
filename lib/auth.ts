import { randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { pool, transaction, type Tx } from './db';
import { ensure } from './errors';
import { seedTenant } from './seed';
const scrypt = promisify(scryptCb);
export const hash = (s: string) => createHash('sha256').update(s).digest('hex');
export const secret = () => randomBytes(32).toString('hex');
export type Role = 'owner'|'admin'|'manager'|'agent'|'fulfilment'|'analyst';
export type Actor = { userId: string; tenantId: string; role: Role; email: string; csrf: string };
export async function passwordHash(password: string) { const salt = secret(); const key = await scrypt(password, salt, 64) as Buffer; return `${salt}:${key.toString('hex')}`; }
export async function passwordMatches(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derived = await scrypt(password, salt, 64) as Buffer;
  const expected = Buffer.from(key, 'hex');
  return expected.length===derived.length && timingSafeEqual(expected,derived);
}
export function permit(actor: Actor, action: 'read'|'commerce'|'catalogue'|'refund'|'fulfil'|'settings'|'team') {
  const roles: Record<string,Role[]> = {read:['owner','admin','manager','agent','fulfilment','analyst'],commerce:['owner','admin','manager','agent'],catalogue:['owner','admin','manager'],refund:['owner','admin','manager'],fulfil:['owner','admin','manager','fulfilment'],settings:['owner','admin'],team:['owner','admin']};
  ensure(roles[action].includes(actor.role),'FORBIDDEN','Your role does not allow this operation.',403);
}
export async function issueSession(c: Tx, userId: string, tenantId: string) {
  const token=secret(), csrf=secret();
  await c.query("INSERT INTO sessions(token_hash,user_id,tenant_id,csrf,expires_at) VALUES($1,$2,$3,$4,now()+interval '12 hours')",[hash(token),userId,tenantId,csrf]);
  return {token,csrf};
}
export async function actorFromCookie(cookie: string | null): Promise<Actor> {
  const token = cookie?.split(';').map(x=>x.trim()).find(x=>x.startsWith('relay_session='))?.slice(14);
  ensure(token,'UNAUTHENTICATED','Please sign in.',401);
  const {rows} = await pool().query('SELECT s.user_id,s.tenant_id,s.csrf,u.email,m.role FROM sessions s JOIN users u ON u.id=s.user_id JOIN memberships m ON m.user_id=s.user_id AND m.tenant_id=s.tenant_id WHERE s.token_hash=$1 AND s.expires_at>now() AND u.verified=true',[hash(token)]);
  ensure(rows[0],'UNAUTHENTICATED','Your session expired. Please sign in.',401);
  const r=rows[0];return {userId:r.user_id,tenantId:r.tenant_id,csrf:r.csrf,email:r.email,role:r.role};
}
export async function createAccount(email:string,password:string,name:string,demo=false) {
  ensure(demo || password.length>=12,'PASSWORD_TOO_SHORT','Use at least 12 characters.');
  const userId=randomUUID(), tenantId=randomUUID(), ph=await passwordHash(password);
  return transaction(null,async c=>{
    const duplicate=await c.query('SELECT id FROM users WHERE email=$1',[email.toLowerCase()]);
    ensure(!duplicate.rowCount,'ACCOUNT_EXISTS','That email is already registered.');
    await c.query('INSERT INTO users(id,email,password_hash,verified) VALUES($1,$2,$3,$4)',[userId,email.toLowerCase(),ph,demo]);
    await c.query('INSERT INTO tenants(id,name,settings) VALUES($1,$2,$3)',[tenantId,name,JSON.stringify({onboarding:demo?'complete':'business',demo,automation:'automated',vatRegistered:false,shipping:450,freeShippingThreshold:10000,returns:'Contact the merchant within 14 days of delivery to request a return. Statutory rights are unaffected.',address:'Demo studio, London, United Kingdom',email:'hello@formandfield.example',policyVersion:'sandbox-1',fee:{basisPoints:100,fixed:0,cap:null},greeting:'Hello! Welcome to FORM & FIELD.',tone:'Warm and concise',retentionDays:90})]);
    await c.query("INSERT INTO memberships VALUES($1,$2,'owner')",[tenantId,userId]);
    await c.query("SELECT set_config('app.tenant_id',$1,true)",[tenantId]);
    await seedTenant(c,tenantId,demo);
    if(demo) return {userId,tenantId,...await issueSession(c,userId,tenantId)};
    const token=secret();
    await c.query("INSERT INTO auth_tokens VALUES($1,$2,'verify',now()+interval '1 hour',false)",[hash(token),userId]);
    await c.query('INSERT INTO local_mail(id,user_id,subject,link) VALUES($1,$2,$3,$4)',[randomUUID(),userId,'Verify your local Relay account',`/verify?token=${token}`]);
    return {userId,tenantId,verificationLink:`/verify?token=${token}`};
  });
}
export async function verifyAccount(token:string) {
  return transaction(null,async c=>{
    const {rows}=await c.query("SELECT * FROM auth_tokens WHERE token_hash=$1 AND purpose='verify' AND used=false AND expires_at>now() FOR UPDATE",[hash(token)]);
    ensure(rows[0],'INVALID_TOKEN','This verification link is invalid or expired.');
    await c.query('UPDATE users SET verified=true WHERE id=$1',[rows[0].user_id]);
    await c.query('UPDATE auth_tokens SET used=true WHERE token_hash=$1',[hash(token)]);
    const m=await c.query('SELECT tenant_id FROM memberships WHERE user_id=$1 LIMIT 1',[rows[0].user_id]);
    return issueSession(c,rows[0].user_id,m.rows[0].tenant_id);
  });
}
export async function signIn(email:string,password:string) {
  const {rows}=await pool().query('SELECT * FROM users WHERE email=$1',[email.toLowerCase()]);
  const valid=rows[0] && await passwordMatches(password,rows[0].password_hash);
  ensure(valid,'INVALID_LOGIN','Email or password is incorrect.',401);
  ensure(rows[0].verified,'EMAIL_UNVERIFIED','Use the captured local verification email first.',403);
  return transaction(null,async c=>{
    const m=await c.query('SELECT tenant_id FROM memberships WHERE user_id=$1 ORDER BY tenant_id LIMIT 1',[rows[0].id]);
    return issueSession(c,rows[0].id,m.rows[0].tenant_id);
  });
}
export async function requestReset(email:string){
 const user=(await pool().query('SELECT id FROM users WHERE email=$1',[email.toLowerCase()])).rows[0];
 if(user){const token=secret();await transaction(null,async c=>{await c.query("INSERT INTO auth_tokens VALUES($1,$2,'reset',now()+interval '30 minutes',false)",[hash(token),user.id]);await c.query('INSERT INTO local_mail(id,user_id,subject,link) VALUES($1,$2,$3,$4)',[randomUUID(),user.id,'Reset your local Relay password',`/reset?token=${token}`]);});}
 return {message:'If this account exists, a reset link was placed in the private local development mailbox. No external email is sent.'};
}
export async function resetPassword(token:string,password:string){ensure(password.length>=12,'PASSWORD_TOO_SHORT','Use at least 12 characters.');const ph=await passwordHash(password);return transaction(null,async c=>{const row=(await c.query("SELECT * FROM auth_tokens WHERE token_hash=$1 AND purpose='reset' AND used=false AND expires_at>now() FOR UPDATE",[hash(token)])).rows[0];ensure(row,'INVALID_TOKEN','Reset link invalid or expired.');await c.query('UPDATE users SET password_hash=$2 WHERE id=$1',[row.user_id,ph]);await c.query('DELETE FROM sessions WHERE user_id=$1',[row.user_id]);await c.query('UPDATE auth_tokens SET used=true WHERE user_id=$1',[row.user_id]);return {reset:true};});}
