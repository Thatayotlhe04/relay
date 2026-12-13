import {NextRequest,NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {z} from 'zod';
import {actorFromCookie,createAccount,signIn,verifyAccount,hash,permit,requestReset,resetPassword} from '@/lib/auth';
import {snapshot,addProduct,adjustStock,updateSettings,conversationAction} from '@/lib/workspace';
import {simulate} from '@/lib/messaging';
import {editCart,generateQuote,acceptQuote,prepareCheckout,applyPayment,signPayment,refund,fulfil} from '@/lib/commerce';
import {transaction,pool} from '@/lib/db';
import {AppError,ensure} from '@/lib/errors';
import {parseCsv,importProducts} from '@/lib/imports';
import {CHANNELS} from '@/lib/config';
export const runtime='nodejs';
const uuid=z.string().uuid(),text=z.string().trim().min(1).max(2000);
const limits=new Map<string,{count:number;until:number}>();
async function route(req:NextRequest,{params}:{params:Promise<{path:string[]}>}){
 const correlationId=randomUUID();try{
 const {path}=await params,p=path.join('/'),method=req.method;
 const key=(req.headers.get('x-forwarded-for')||'local').split(',')[0]+':'+p;const now=Date.now();let budget=limits.get(key);if(!budget||budget.until<now){budget={count:0,until:now+60000};limits.set(key,budget);}ensure(++budget.count<=120,'RATE_LIMIT','Please wait a minute.',429);if(limits.size>10000)limits.clear();
 let body:Record<string,unknown>={};if(method!=='GET'){ensure(Number(req.headers.get('content-length')||0)<65536,'TOO_LARGE','Request too large.',413);const raw=await req.text();ensure(raw.length<65536,'TOO_LARGE','Request too large.',413);body=raw?JSON.parse(raw):{};const origin=req.headers.get('origin');ensure(!origin||origin===req.nextUrl.origin||origin===`${req.headers.get('x-forwarded-proto')||'https'}://${req.headers.get('host')}`,'ORIGIN','Request origin rejected.',403);}
 let data:unknown;
 if(p==='auth/demo'&&method==='POST')data=await createAccount(`demo-${randomUUID()}@relay.example`,randomUUID(),'FORM & FIELD',true);
 else if(p==='auth/signup'&&method==='POST'){const b=z.object({email:z.email(),password:z.string().min(12).max(128),name:text}).parse(body);data=await createAccount(b.email,b.password,b.name);}
 else if(p==='auth/login'&&method==='POST'){const b=z.object({email:z.email(),password:z.string().max(128)}).parse(body);data=await signIn(b.email,b.password);}
 else if(p==='auth/recovery'&&method==='POST')data=await requestReset(z.email().parse(body.email));
 else if(p==='auth/reset'&&method==='POST'){const b=z.object({token:z.string().length(64),password:z.string().min(12).max(128)}).parse(body);data=await resetPassword(b.token,b.password);}
 else if(p==='auth/verify'&&method==='POST')data=await verifyAccount(z.string().length(64).parse(body.token));
 else {
 const actor=await actorFromCookie(req.headers.get('cookie'));
 if(method!=='GET')ensure(req.headers.get('x-csrf-token')===actor.csrf,'CSRF','Refresh the page and retry.',403);
 if(p==='workspace'&&method==='GET')data=await snapshot(actor);
 else if(p==='auth/logout'&&method==='POST'){await pool().query('DELETE FROM sessions WHERE user_id=$1 AND tenant_id=$2',[actor.userId,actor.tenantId]);const res=NextResponse.json({data:{ok:true}});res.cookies.delete('relay_session');return res;}
 else if(p==='simulator/message'&&method==='POST'){const b=z.object({channel:z.enum(CHANNELS),text,eventId:uuid,conversationId:uuid.optional()}).parse(body);data=await simulate(actor,b.channel,b.text,b.eventId,b.conversationId);}
 else if(p==='cart'&&method==='POST'){const b=z.object({conversationId:uuid,variantId:uuid,quantity:z.number().int().min(0).max(99)}).parse(body);data=await editCart(actor,b.conversationId,b.variantId,b.quantity);}
 else if(p==='quotes'&&method==='POST'){const b=z.object({conversationId:uuid,delivery:z.enum(['shipping','collection','local_delivery']),postcode:z.string().max(12)}).parse(body);data=await generateQuote(actor,b.conversationId,b.delivery,b.postcode);}
 else if(p==='quotes/accept'&&method==='POST')data=await acceptQuote(actor,uuid.parse(body.id));
 else if(p==='checkout'&&method==='POST')data=await prepareCheckout(actor,uuid.parse(body.quoteId),z.string().min(8).max(100).parse(body.key));
 else if(p==='sandbox/payment'&&method==='POST'){const b=z.object({checkoutId:uuid,status:z.enum(['captured','failed','expired']),eventId:uuid}).parse(body);permit(actor,'commerce');const checkout=await transaction(actor.tenantId,async c=>(await c.query('SELECT * FROM checkouts WHERE tenant_id=$1 AND id=$2',[actor.tenantId,b.checkoutId])).rows[0]);ensure(checkout,'NOT_FOUND','Checkout not found.',404);const event=JSON.stringify({eventId:b.eventId,tenantId:actor.tenantId,checkoutId:checkout.id,amount:checkout.total,currency:'GBP',status:b.status,timestamp:Date.now()});data=await applyPayment(event,signPayment(event));}
 else if(p==='orders/refund'&&method==='POST'){const b=z.object({id:uuid,amount:z.number().int().positive(),reason:text,key:uuid}).parse(body);data=await refund(actor,b.id,b.amount,b.reason,b.key);}
 else if(p==='orders/fulfil'&&method==='POST'){const b=z.object({id:uuid,state:z.enum(['preparing','ready_for_collection','shipped','delivered','cancelled','returned'])}).parse(body);data=await fulfil(actor,b.id,b.state);}
 else if(p==='products/import-preview'&&method==='POST'){permit(actor,'catalogue');data={rows:parseCsv(z.string().max(60000).parse(body.csv))};}
 else if(p==='products/import'&&method==='POST')data=await importProducts(actor,z.string().max(60000).parse(body.csv),uuid.parse(body.key));
 else if(p==='products'&&method==='POST'){const b=z.object({name:text,description:z.string().max(5000),category:text,price:z.number().int().min(0).max(100000000),stock:z.number().int().min(0).max(100000),variant:text,sku:text}).parse(body);data=await addProduct(actor,b);}
 else if(p==='inventory'&&method==='POST'){const b=z.object({id:uuid,change:z.number().int(),reason:text}).parse(body);data=await adjustStock(actor,b.id,b.change,b.reason);}
 else if(p==='settings'&&method==='POST'){const b=z.object({name:text.optional(),address:text.optional(),email:z.email().optional(),shipping:z.number().int().min(0).max(100000).optional(),freeShippingThreshold:z.number().int().min(0).max(1000000).optional(),returns:text.optional(),tone:text.optional(),onboarding:z.enum(['business','catalogue','channels','testing','complete']).optional()}).strict().parse(body);data=await updateSettings(actor,b);}
 else if(p==='conversations'&&method==='POST'){const b=z.object({id:uuid,human:z.boolean().optional(),automation:z.enum(['manual','assisted','automated']).optional(),reply:text.optional(),note:text.optional(),status:z.enum(['open','resolved']).optional()}).parse(body);data=await conversationAction(actor,b.id,b);}
 else if(p==='channels'&&method==='POST'){permit(actor,'settings');const b=z.object({channel:z.enum(CHANNELS),state:z.enum(['sandbox_connected','disconnected'])}).parse(body);data=await transaction(actor.tenantId,async c=>{await c.query('UPDATE channel_connections SET state=$3 WHERE tenant_id=$1 AND channel=$2',[actor.tenantId,b.channel,b.state]);return{ok:true};});}
 else throw new AppError('NOT_FOUND','This endpoint is not implemented.',404);
 }
 const value=data as {token?:string;csrf?:string};
 const createsSession=method==='POST'&&['auth/demo','auth/login','auth/verify'].includes(p);
 const response=NextResponse.json({data:createsSession?{csrf:value.csrf}:data,correlationId},{headers:{'Cache-Control':'no-store','X-Correlation-ID':correlationId}});
 if(createsSession&&value.token)response.cookies.set('relay_session',value.token,{httpOnly:true,sameSite:'lax',secure:req.nextUrl.protocol==='https:',path:'/',maxAge:43200});return response;
 }catch(e){const code=e instanceof AppError?e.code:e instanceof z.ZodError||e instanceof SyntaxError?'VALIDATION':'INTERNAL';const status=e instanceof AppError?e.status:e instanceof z.ZodError||e instanceof SyntaxError?400:500;console.error(JSON.stringify({correlationId,code}));return NextResponse.json({error:{code,message:e instanceof AppError?e.message:e instanceof z.ZodError||e instanceof SyntaxError?'Check the supplied fields.':'The operation failed. No success has been recorded.',correlationId}},{status});}
}
export {route as GET,route as POST};
