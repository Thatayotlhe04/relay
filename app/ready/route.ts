import {pool} from '@/lib/db';
export async function GET(){try{await pool().query('SELECT version FROM schema_migrations WHERE version=1');return Response.json({ready:true,commercialReady:false});}catch(error){console.error('Database readiness failure', (error as {code?:string}).code);return Response.json({ready:false},{status:503});}}
