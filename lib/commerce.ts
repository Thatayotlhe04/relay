import {z} from 'zod';
import { randomUUID, createHmac, timingSafeEqual } from 'node:crypto';
import { transaction, type Tx } from './db';
import { ensure } from './errors';
import { hash, secret, permit, type Actor } from './auth';
import { runtime } from './config';
export const money=(n:number)=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(n/100);
export type Item={variantId:string;productId:string;name:string;variant:string;quantity:number;price:number;image:string};
export type QuoteSnapshot={items:Item[];subtotal:number;discount:number;shipping:number;vatIncluded:number;total:number;currency:'GBP';delivery:string;postcode:string;merchant:string;merchantAddress:string;contact:string;policyVersion:string;returns:string;fee:number};
export function platformFee(total:number,rules:{basisPoints:number;fixed:number;cap:number|null}) { ensure(Number.isSafeInteger(total)&&total>=0,'MONEY','Invalid total.'); const raw=Number((BigInt(total)*BigInt(rules.basisPoints)+5000n)/10000n)+rules.fixed;return rules.cap===null?raw:Math.min(raw,rules.cap); }
export function quoteMath(items:Item[],shipping:number,vatRegistered:boolean,discount=0) {
 const subtotal=items.reduce((a,i)=>a+i.price*i.quantity,0),total=subtotal-discount+shipping;
 ensure([subtotal,total,shipping,discount].every(n=>Number.isSafeInteger(n)&&n>=0)&&discount<=subtotal,'MONEY','Invalid quote amounts.');
 return {subtotal,discount,shipping,total,vatIncluded:vatRegistered?Number((BigInt(total)+3n)/6n):0};
}
export function normalisePostcode(value:string) { const v=value.toUpperCase().replace(/\s/g,'');ensure(/^(GIR0AA|[A-Z]{1,2}[0-9][A-Z0-9]?[0-9][A-Z]{2})$/.test(v),'POSTCODE','Enter a valid UK postcode.');ensure(!v.startsWith('BT'),'DELIVERY_UNSUPPORTED','Northern Ireland is not enabled in this sandbox.');return v.slice(0,-3)+' '+v.slice(-3); }
export async function audit(c:Tx,t:string,actor:string,event:string,target:string,detail:unknown={}) {await c.query('INSERT INTO audit_events VALUES($1,$2,$3,$4,$5,$6,now())',[randomUUID(),t,actor,event,target,JSON.stringify(detail)]);}
export async function message(c:Tx,t:string,conversation:string,direction:string,content:string,kind='text',metadata:unknown={}) {
 await c.query('INSERT INTO messages(id,tenant_id,conversation_id,direction,content,kind,metadata) VALUES($1,$2,$3,$4,$5,$6,$7)',[randomUUID(),t,conversation,direction,content,kind,JSON.stringify(metadata)]);
 await c.query('UPDATE conversations SET updated_at=now() WHERE tenant_id=$1 AND id=$2',[t,conversation]);
}
export async function journal(c:Tx,t:string,reference:string,amount:number,debit:string,credit:string) {
 if(amount===0)return; const id=randomUUID();
 await c.query('INSERT INTO ledger_transactions(id,tenant_id,reference) VALUES($1,$2,$3)',[id,t,reference]);
 await c.query('INSERT INTO ledger_postings VALUES($1,$2,$3,$4,$5),($6,$2,$3,$7,$8)',[randomUUID(),t,id,debit,amount,randomUUID(),credit,-amount]);
}
export async function currentCart(c:Tx,t:string,conversation:string) {
 const conv=await c.query('SELECT id FROM conversations WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,conversation]);ensure(conv.rowCount,'NOT_FOUND','Conversation not found.',404);
 await c.query("UPDATE carts SET state='expired' WHERE tenant_id=$1 AND conversation_id=$2 AND state='active' AND expires_at<=now()",[t,conversation]);
 let result=await c.query("SELECT * FROM carts WHERE tenant_id=$1 AND conversation_id=$2 AND state='active' FOR UPDATE",[t,conversation]);
 if(!result.rowCount)result=await c.query('INSERT INTO carts(id,tenant_id,conversation_id) VALUES($1,$2,$3) RETURNING *',[randomUUID(),t,conversation]);
 return result.rows[0];
}
export async function getItems(c:Tx,t:string,cartId:string):Promise<Item[]> {
 const {rows}=await c.query('SELECT v.id AS "variantId",p.id AS "productId",p.name,v.name AS variant,ci.quantity,v.price,p.image FROM cart_items ci JOIN variants v ON v.tenant_id=ci.tenant_id AND v.id=ci.variant_id JOIN products p ON p.tenant_id=v.tenant_id AND p.id=v.product_id WHERE ci.tenant_id=$1 AND ci.cart_id=$2 ORDER BY v.id',[t,cartId]);return rows;
}
export async function editCart(actor:Actor,conversation:string,variantId:string,quantity:number) {
 permit(actor,'commerce');ensure(Number.isInteger(quantity)&&quantity>=0&&quantity<=99,'QUANTITY','Quantity must be between 0 and 99.');
 return transaction(actor.tenantId,async c=>{
  const cart=await currentCart(c,actor.tenantId,conversation);
  const v=await c.query("SELECT v.*,p.status FROM variants v JOIN products p ON p.tenant_id=v.tenant_id AND p.id=v.product_id WHERE v.tenant_id=$1 AND v.id=$2",[actor.tenantId,variantId]);
  ensure(v.rows[0]&&v.rows[0].status==='published','PRODUCT_UNAVAILABLE','This product is unavailable.');
  ensure(v.rows[0].stock-v.rows[0].reserved>=quantity,'OUT_OF_STOCK','That quantity is not available.');
  if(quantity===0)await c.query('DELETE FROM cart_items WHERE tenant_id=$1 AND cart_id=$2 AND variant_id=$3',[actor.tenantId,cart.id,variantId]);
  else await c.query('INSERT INTO cart_items VALUES($1,$2,$3,$4) ON CONFLICT(tenant_id,cart_id,variant_id) DO UPDATE SET quantity=$4',[actor.tenantId,cart.id,variantId,quantity]);
  await c.query('UPDATE carts SET version=version+1 WHERE tenant_id=$1 AND id=$2',[actor.tenantId,cart.id]);
  await audit(c,actor.tenantId,actor.userId,'cart.updated',cart.id,{variantId,quantity});
  return {id:cart.id,items:await getItems(c,actor.tenantId,cart.id)};
 });
}
export async function generateQuote(actor:Actor,conversation:string,delivery:string,postcode:string) {
 permit(actor,'commerce');ensure(['shipping','collection','local_delivery'].includes(delivery),'DELIVERY','Choose delivery or collection.');
 const pc=delivery==='collection'?'':normalisePostcode(postcode);
 if(delivery==='local_delivery')ensure(/^(E|EC|N|NW|SE|SW|W|WC)\d/.test(pc),'DELIVERY_UNSUPPORTED','Local delivery is available to London postcode areas only.');
 return transaction(actor.tenantId,async c=>{
  const cart=await currentCart(c,actor.tenantId,conversation), items=await getItems(c,actor.tenantId,cart.id);
  ensure(items.length,'EMPTY_CART','Add a product before requesting a quote.');
  const {rows:[merchant]}=await c.query('SELECT name,settings FROM tenants WHERE id=$1',[actor.tenantId]);
  const subtotal=items.reduce((a,i)=>a+i.price*i.quantity,0),s=merchant.settings;
  const shipping=delivery==='collection'||subtotal>=(s.freeShippingThreshold??10000)?0:(s.shipping??450);
  const totals=quoteMath(items,shipping,!!s.vatRegistered);
  const snapshot:QuoteSnapshot={items,...totals,currency:'GBP',delivery,postcode:pc,merchant:merchant.name,merchantAddress:s.address||'Merchant address not configured (sandbox)',contact:s.email||'Not configured (sandbox)',policyVersion:s.policyVersion||'sandbox-1',returns:s.returns||'Sandbox return policy',fee:platformFee(totals.total,s.fee||{basisPoints:100,fixed:0,cap:null})};
  const id=randomUUID();
  const {rows:[q]}=await c.query('INSERT INTO quotes(id,tenant_id,cart_id,cart_version,snapshot,total) VALUES($1,$2,$3,$4,$5,$6) RETURNING *',[id,actor.tenantId,cart.id,cart.version,JSON.stringify(snapshot),totals.total]);
  await message(c,actor.tenantId,conversation,'out',`Your quote is ${money(totals.total)}, including ${money(shipping)} delivery. Review the full terms and confirm before sandbox checkout.`,'quote',{quoteId:id});
  return q;
 });
}
export async function acceptQuote(actor:Actor,id:string) {
 permit(actor,'commerce');return transaction(actor.tenantId,async c=>{
  const {rows:[q]}=await c.query('SELECT * FROM quotes WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[actor.tenantId,id]);
  ensure(q,'NOT_FOUND','Quote not found.',404);ensure(new Date(q.expires_at)>new Date(),'QUOTE_EXPIRED','This quote expired. Request a fresh quote.');
  ensure(['offered','accepted'].includes(q.state),'QUOTE_STATE','Quote cannot be accepted.');
  await c.query("UPDATE quotes SET state='accepted',accepted_at=coalesce(accepted_at,now()) WHERE tenant_id=$1 AND id=$2",[actor.tenantId,id]);
  await audit(c,actor.tenantId,actor.userId,'quote.accepted',id);return {accepted:true};
 });
}
export async function prepareCheckout(actor:Actor,quoteId:string,key:string) {
 permit(actor,'commerce');ensure(key.length>=8&&key.length<=100,'IDEMPOTENCY','An idempotency key is required.');
 return transaction(actor.tenantId,async c=>{
  const t=actor.tenantId;
  await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',[t+':checkout:'+key]);
  const old=await c.query("SELECT * FROM idempotency_records WHERE tenant_id=$1 AND scope='checkout' AND key=$2",[t,key]);
  if(old.rows[0]) {ensure(old.rows[0].payload_hash===hash(quoteId),'IDEMPOTENCY_CONFLICT','This key was used for a different quote.',409);return old.rows[0].response;}
  const {rows:[q]}=await c.query('SELECT * FROM quotes WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,quoteId]);
  ensure(q,'NOT_FOUND','Quote not found.',404);ensure(q.state==='accepted','CONFIRMATION_REQUIRED','Explicitly accept this quote before checkout.');
  ensure(new Date(q.expires_at)>new Date(),'QUOTE_EXPIRED','Quote expired. Request a new one.');
  const {rows:[cart]}=await c.query('SELECT * FROM carts WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,q.cart_id]);
  ensure(cart.state==='active'&&cart.version===q.cart_version,'CART_CHANGED','The basket changed. Request and confirm a new quote.');
  const snapshot=q.snapshot as QuoteSnapshot;
  for(const i of [...snapshot.items].sort((a,b)=>a.variantId.localeCompare(b.variantId))) {
   const {rows:[v]}=await c.query('SELECT v.*,p.status FROM variants v JOIN products p ON p.tenant_id=v.tenant_id AND p.id=v.product_id WHERE v.tenant_id=$1 AND v.id=$2 FOR UPDATE OF v',[t,i.variantId]);
   ensure(v&&v.status==='published','PRODUCT_UNAVAILABLE','A quoted product is no longer available.');
   ensure(v.price===i.price,'PRICE_CHANGED','A price changed. Request a new quote.');
   ensure(v.stock-v.reserved>=i.quantity,'OUT_OF_STOCK','Insufficient inventory. No payment session was created.');
  }
  const id=randomUUID(),token=secret();
  await c.query('INSERT INTO checkouts(id,tenant_id,quote_id,token_hash,total) VALUES($1,$2,$3,$4,$5)',[id,t,quoteId,hash(token),q.total]);
  for(const i of snapshot.items) {
   await c.query('UPDATE variants SET reserved=reserved+$3 WHERE tenant_id=$1 AND id=$2',[t,i.variantId,i.quantity]);
   await c.query('INSERT INTO reservations(tenant_id,checkout_id,variant_id,quantity) VALUES($1,$2,$3,$4)',[t,id,i.variantId,i.quantity]);
   await movement(c,t,i.variantId,'reserve',i.quantity,id);
  }
  await c.query("UPDATE quotes SET state='used' WHERE tenant_id=$1 AND id=$2",[t,quoteId]);
  await c.query("UPDATE carts SET state='checked_out' WHERE tenant_id=$1 AND id=$2",[t,cart.id]);
  const response={id,token,url:`/checkout/${t}.${token}`,total:q.total,currency:'GBP',simulated:true};
  await c.query("INSERT INTO idempotency_records(tenant_id,scope,key,payload_hash,response) VALUES($1,'checkout',$2,$3,$4)",[t,key,hash(quoteId),JSON.stringify(response)]);
  await message(c,t,cart.conversation_id,'out','Your items are reserved for 15 minutes. Open secure sandbox checkout to finish. No real money will move.','checkout',response);
  await audit(c,t,actor.userId,'checkout.created',id);return response;
 });
}
async function movement(c:Tx,t:string,variant:string,kind:string,quantity:number,reference:string){await c.query('INSERT INTO inventory_movements(id,tenant_id,variant_id,kind,quantity,reference) VALUES($1,$2,$3,$4,$5,$6)',[randomUUID(),t,variant,kind,quantity,reference]);}
async function release(c:Tx,t:string,id:string,kind='release') {
 const {rows}=await c.query("SELECT * FROM reservations WHERE tenant_id=$1 AND checkout_id=$2 AND state='reserved' ORDER BY variant_id FOR UPDATE",[t,id]);
 for(const r of rows) {await c.query('UPDATE variants SET reserved=reserved-$3 WHERE tenant_id=$1 AND id=$2',[t,r.variant_id,r.quantity]);await movement(c,t,r.variant_id,kind,r.quantity,id);}
 await c.query("UPDATE reservations SET state='released' WHERE tenant_id=$1 AND checkout_id=$2 AND state='reserved'",[t,id]);
}
export type PaymentEvent={eventId:string;tenantId:string;checkoutId:string;amount:number;currency:string;status:'captured'|'failed'|'expired';timestamp:number};
export function signPayment(raw:string) {ensure(runtime().webhookSecret,'CONFIG','Sandbox signing key unavailable.',503);return createHmac('sha256',runtime().webhookSecret).update(raw).digest('hex');}
export function verifySignature(raw:string,signature:string) {const expected=Buffer.from(signPayment(raw),'hex'),actual=Buffer.from(signature,'hex');ensure(actual.length===expected.length&&timingSafeEqual(actual,expected),'BAD_SIGNATURE','Invalid webhook signature.',401);}
export async function applyPayment(raw:string,signature:string) {
 verifySignature(raw,signature);const e=z.object({eventId:z.string().uuid(),tenantId:z.string().uuid(),checkoutId:z.string().uuid(),amount:z.number().int().min(0),currency:z.literal('GBP'),status:z.enum(['captured','failed','expired']),timestamp:z.number().int()}).strict().parse(JSON.parse(raw));
 ensure(Math.abs(Date.now()-e.timestamp)<300000,'REPLAY','Webhook timestamp is outside the allowed window.',401);
 ensure(['captured','failed','expired'].includes(e.status)&&Number.isSafeInteger(e.amount),'EVENT_SCHEMA','Invalid payment event.');
 return transaction(e.tenantId,async c=>{
  const t=e.tenantId;
  await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',[t+e.eventId]);
  const old=await c.query('SELECT * FROM payment_events WHERE tenant_id=$1 AND provider_id=$2',[t,e.eventId]);
  if(old.rows[0]){ensure(old.rows[0].payload_hash===hash(raw),'EVENT_CONFLICT','Duplicate event identifier with changed data.',409);return {duplicate:true,outcome:old.rows[0].outcome};}
  const {rows:[checkout]}=await c.query('SELECT * FROM checkouts WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,e.checkoutId]);
  ensure(checkout,'NOT_FOUND','Unknown sandbox merchant payment session.',404);
  ensure(checkout.total===e.amount&&checkout.currency===e.currency,'PAYMENT_MISMATCH','Payment amount or currency does not match.',409);
  let outcome:string=e.status;
  if(checkout.state==='captured')outcome='already_captured';
  else if(e.status==='captured' && (checkout.state!=='pending'||new Date(checkout.expires_at)<=new Date())) {
   await release(c,t,checkout.id);await c.query("UPDATE checkouts SET state='review' WHERE tenant_id=$1 AND id=$2",[t,checkout.id]);outcome='late_payment_review';
   await c.query('INSERT INTO notifications(id,tenant_id,title,href) VALUES($1,$2,$3,$4)',[randomUUID(),t,'Late sandbox payment requires review. Stock was not sold.','/app/orders']);
  } else if(e.status==='captured') {
   const {rows:[q]}=await c.query('SELECT q.*,ca.conversation_id,co.customer_id FROM quotes q JOIN carts ca ON ca.tenant_id=q.tenant_id AND ca.id=q.cart_id JOIN conversations co ON co.tenant_id=ca.tenant_id AND co.id=ca.conversation_id WHERE q.tenant_id=$1 AND q.id=$2',[t,checkout.quote_id]);
   const snapshot=q.snapshot as QuoteSnapshot;
   const id=randomUUID(),statusToken=secret(),reference='RF-'+id.slice(0,8).toUpperCase();
   await c.query("INSERT INTO orders(id,tenant_id,checkout_id,customer_id,conversation_id,reference,snapshot,total,payment_state,status_token_hash) VALUES($1,$2,$3,$4,$5,$6,$7,$8,'captured',$9)",[id,t,checkout.id,q.customer_id,q.conversation_id,reference,JSON.stringify(snapshot),checkout.total,hash(statusToken)]);
   const {rows:reservations}=await c.query("SELECT * FROM reservations WHERE tenant_id=$1 AND checkout_id=$2 AND state='reserved' ORDER BY variant_id FOR UPDATE",[t,checkout.id]);
   ensure(reservations.length===snapshot.items.length,'RESERVATION_MISSING','Payment requires manual reconciliation.',409);
   for(const r of reservations){await c.query('UPDATE variants SET stock=stock-$3,reserved=reserved-$3 WHERE tenant_id=$1 AND id=$2',[t,r.variant_id,r.quantity]);await movement(c,t,r.variant_id,'sale',r.quantity,id);}
   await c.query("UPDATE reservations SET state='sold' WHERE tenant_id=$1 AND checkout_id=$2",[t,checkout.id]);
   await c.query("UPDATE checkouts SET state='captured' WHERE tenant_id=$1 AND id=$2",[t,checkout.id]);
   await journal(c,t,'capture:'+checkout.id,checkout.total,'sandbox_processor_clearing','sandbox_merchant_sales');
   await journal(c,t,'fee:'+checkout.id,snapshot.fee,'sandbox_fee_receivable','sandbox_platform_fee_revenue');
   await message(c,t,q.conversation_id,'out',`Payment verified in the sandbox. Order ${reference} is confirmed. Thank you!`,'order',{orderId:id,reference,statusUrl:`/order-status/${t}.${statusToken}`});
   await c.query('INSERT INTO outbox_events(id,tenant_id,kind,payload) VALUES($1,$2,$3,$4)',[randomUUID(),t,'order.created',JSON.stringify({orderId:id,reference})]);
   await c.query('INSERT INTO notifications(id,tenant_id,title,href) VALUES($1,$2,$3,$4)',[randomUUID(),t,`New sandbox order ${reference} · ${money(checkout.total)}`,'/app/orders']);
  } else if(checkout.state==='pending') {await release(c,t,checkout.id);await c.query('UPDATE checkouts SET state=$3 WHERE tenant_id=$1 AND id=$2',[t,checkout.id,e.status]);}
  else outcome='ignored_terminal';
  await c.query('INSERT INTO payment_events(id,tenant_id,checkout_id,provider_id,payload_hash,event_type,outcome) VALUES($1,$2,$3,$4,$5,$6,$7)',[randomUUID(),t,e.checkoutId,e.eventId,hash(raw),e.status,outcome]);
  await audit(c,t,'sandbox-provider','payment.'+outcome,e.checkoutId);return {outcome};
 });
}
export async function refund(actor:Actor,orderId:string,amount:number,reason:string,key:string) {
 permit(actor,'refund');ensure(Number.isSafeInteger(amount)&&amount>0,'REFUND_AMOUNT','Refund must be a positive amount in pence.');
 return transaction(actor.tenantId,async c=>{
  const t=actor.tenantId;await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',[t+':refund:'+key]);
  const old=await c.query('SELECT * FROM refunds WHERE tenant_id=$1 AND idempotency_key=$2',[t,key]);
  if(old.rows[0]){ensure(old.rows[0].order_id===orderId&&old.rows[0].amount===amount&&old.rows[0].reason===reason,'IDEMPOTENCY_CONFLICT','Refund key reused with different values.',409);return old.rows[0];}
  const {rows:[o]}=await c.query('SELECT * FROM orders WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,orderId]);ensure(o,'NOT_FOUND','Order not found.',404);
  ensure(o.payment_state!=='disputed','DISPUTED','Disputed orders require review.');ensure(amount<=o.total-o.refunded,'REFUND_EXCEEDS_BALANCE','Refund exceeds remaining refundable amount.');
  const id=randomUUID(),refunded=o.refunded+amount;
  await c.query('INSERT INTO refunds(id,tenant_id,order_id,amount,reason,idempotency_key) VALUES($1,$2,$3,$4,$5,$6)',[id,t,orderId,amount,reason,key]);
  await c.query('UPDATE orders SET refunded=$3,payment_state=$4 WHERE tenant_id=$1 AND id=$2',[t,orderId,refunded,refunded===o.total?'refunded':'partially_refunded']);
  await journal(c,t,'refund:'+id,amount,'sandbox_sales_returns','sandbox_processor_clearing');
  const fee=o.snapshot.fee as number,feeReversal=Number((BigInt(fee)*BigInt(refunded)+BigInt(Math.floor(o.total/2)))/BigInt(o.total))-Number((BigInt(fee)*BigInt(o.refunded)+BigInt(Math.floor(o.total/2)))/BigInt(o.total));
  await journal(c,t,'refund-fee:'+id,feeReversal,'sandbox_platform_fee_revenue','sandbox_fee_receivable');
  await audit(c,t,actor.userId,'refund.created',orderId,{amount,reason});
  await message(c,t,o.conversation_id,'out',`Sandbox refund of ${money(amount)} confirmed for ${o.reference}.`,'refund');return {id,amount};
 });
}
export async function fulfil(actor:Actor,id:string,state:string) {
 permit(actor,'fulfil');return transaction(actor.tenantId,async c=>{
  const t=actor.tenantId,{rows:[o]}=await c.query('SELECT * FROM orders WHERE tenant_id=$1 AND id=$2 FOR UPDATE',[t,id]);ensure(o,'NOT_FOUND','Order not found.',404);
  const allowed:Record<string,string[]>={unfulfilled:['preparing','cancelled'],preparing:['shipped','ready_for_collection','cancelled'],ready_for_collection:['delivered','cancelled'],shipped:['delivered'],delivered:['returned'],cancelled:[],returned:[]};
  ensure(allowed[o.fulfilment_state].includes(state),'INVALID_TRANSITION','That fulfilment transition is not allowed.');
  if(state==='shipped')ensure(o.snapshot.delivery!=='collection','FULFILMENT_METHOD','Collection orders cannot be shipped.');
  if(state==='ready_for_collection')ensure(o.snapshot.delivery==='collection','FULFILMENT_METHOD','This order is for delivery.');
  if(state==='cancelled'||state==='returned')for(const i of o.snapshot.items as Item[]){await c.query('UPDATE variants SET stock=stock+$3 WHERE tenant_id=$1 AND id=$2',[t,i.variantId,i.quantity]);await movement(c,t,i.variantId,state==='returned'?'return':'cancellation',i.quantity,id);}
  await c.query('UPDATE orders SET fulfilment_state=$3 WHERE tenant_id=$1 AND id=$2',[t,id,state]);
  await audit(c,t,actor.userId,'fulfilment.'+state,id);return {state};
 });
}
export async function expireReservations(t:string) {
 return transaction(t,async c=>{
  const {rows}=await c.query("SELECT id FROM checkouts WHERE tenant_id=$1 AND state='pending' AND expires_at<now() ORDER BY id FOR UPDATE SKIP LOCKED",[t]);
  for(const r of rows){await release(c,t,r.id);await c.query("UPDATE checkouts SET state='expired' WHERE tenant_id=$1 AND id=$2",[t,r.id]);await audit(c,t,'worker','checkout.expired',r.id);}
  return rows.length;
 });
}
