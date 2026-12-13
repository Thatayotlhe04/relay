import {pool} from '@/lib/db';
export async function GET(){try{await pool().query('SELECT 1');return Response.json({ready:true,commercialReady:false});}catch{return Response.json({ready:false},{status:503});}}
