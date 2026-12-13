import {cookies} from 'next/headers';
import {redirect,notFound} from 'next/navigation';
import {actorFromCookie,hash} from '@/lib/auth';
import {transaction} from '@/lib/db';
import {Checkout} from '@/components/checkout';
import {AppError} from '@/lib/errors';
export default async function Page({params}:{params:Promise<{token:string}>}){const {token}=await params;const [tenant,secret]=token.split('.');if(!/^[0-9a-f-]{36}$/.test(tenant||'')||!/^[0-9a-f]{64}$/.test(secret||''))notFound();let actor;try{actor=await actorFromCookie((await cookies()).toString());}catch(error){if(error instanceof AppError && error.status===401)redirect('/login');throw error;}if(actor.tenantId!==tenant)notFound();const row=await transaction(tenant,async c=>(await c.query('SELECT ch.*,q.snapshot FROM checkouts ch JOIN quotes q ON q.tenant_id=ch.tenant_id AND q.id=ch.quote_id WHERE ch.tenant_id=$1 AND ch.token_hash=$2',[tenant,hash(secret)])).rows[0]);if(!row)notFound();return <Checkout checkout={row} quote={row.snapshot} csrf={actor.csrf}/>;}
