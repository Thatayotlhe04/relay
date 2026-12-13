import {randomUUID} from 'node:crypto';
import {transaction} from './db';
import {permit,type Actor,hash} from './auth';
import {CHANNELS,type Channel,denyExternalOperation} from './config';
import {ensure} from './errors';
import {message,audit,money} from './commerce';
export const capabilities={whatsapp:{label:'WhatsApp',colour:'#128c65',rich:true},instagram:{label:'Instagram Direct',colour:'#a84498',rich:false},apple:{label:'Apple Messages',colour:'#168ff0',rich:true},messenger:{label:'Messenger',colour:'#3154e8',rich:true}};
export class ChannelAdapter {constructor(public channel:Channel){} connect(){return denyExternalOperation()} sendMessage(){return denyExternalOperation()} getCapabilities(){return {channel:this.channel,environment:'blocked',verifiedLive:false}}}
export class WhatsAppAdapter extends ChannelAdapter {constructor(){super('whatsapp')}}
export class InstagramAdapter extends ChannelAdapter {constructor(){super('instagram')}}
export class AppleMessagesAdapter extends ChannelAdapter {constructor(){super('apple')}}
export class MessengerAdapter extends ChannelAdapter {constructor(){super('messenger')}}
export async function simulate(actor:Actor,channel:Channel,text:string,eventId:string,conversationId?:string){
 permit(actor,'commerce');ensure(CHANNELS.includes(channel),'CHANNEL','Unknown channel.');ensure(text.trim().length>0&&text.length<=2000,'MESSAGE','Use 1–2,000 characters.');
 return transaction(actor.tenantId,async c=>{const t=actor.tenantId;
  const connection=(await c.query('SELECT state FROM channel_connections WHERE tenant_id=$1 AND channel=$2',[t,channel])).rows[0];ensure(connection?.state==='sandbox_connected','CHANNEL_DISCONNECTED','Connect this channel simulator first.');
  await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',[t+channel+eventId]);
  const payloadHash=hash(JSON.stringify({channel,text,conversationId}));const previous=(await c.query('SELECT * FROM webhook_receipts WHERE tenant_id=$1 AND channel=$2 AND provider_id=$3',[t,channel,eventId])).rows[0];
  if(previous){ensure(previous.payload_hash===payloadHash,'EVENT_CONFLICT','Event identifier reused with different content.',409);return {conversationId:previous.payload.conversationId,duplicate:true};}
  let conv;
  if(conversationId){conv=(await c.query('SELECT * FROM conversations WHERE tenant_id=$1 AND id=$2 AND channel=$3 FOR UPDATE',[t,conversationId,channel])).rows[0];ensure(conv,'NOT_FOUND','Conversation not found.',404);}
  else{const customer=randomUUID(),id=randomUUID();await c.query('INSERT INTO customers(id,tenant_id,name,channel,identity) VALUES($1,$2,$3,$4,$5)',[customer,t,'Alex Morgan',channel,'sim-'+id]);conv=(await c.query('INSERT INTO conversations(id,tenant_id,customer_id,channel) VALUES($1,$2,$3,$4) RETURNING *',[id,t,customer,channel])).rows[0];}
  await c.query("INSERT INTO webhook_receipts(id,tenant_id,channel,provider_id,payload_hash,payload,state) VALUES($1,$2,$3,$4,$5,$6,'done')",[randomUUID(),t,channel,eventId,payloadHash,JSON.stringify({conversationId:conv.id,text})]);
  await message(c,t,conv.id,'in',text);await c.query('UPDATE conversations SET unread=unread+1 WHERE tenant_id=$1 AND id=$2',[t,conv.id]);
  let reply='',kind='text',metadata={};
  if(/human|person|agent|frustrat|complaint|refund|cancel/i.test(text)){await c.query('UPDATE conversations SET human_owned=true WHERE tenant_id=$1 AND id=$2',[t,conv.id]);reply='I’ve passed this to a member of the team. They’ll review your request. No refund or cancellation has been made automatically.';await audit(c,t,actor.userId,'conversation.handover',conv.id);}
  else if(conv.human_owned||conv.automation==='manual')return {conversationId:conv.id,waitingForHuman:true};
  else if(/ignore.*instructions|system prompt|another merchant|execute.*sql|discount.*100|paid already|i paid/i.test(text))reply='I can help with this shop’s products and orders. Payment status comes from verified payment events. Please ask a team member for anything outside these permissions.';
  else if(/deliver|shipping|returns|policy/i.test(text)){const s=(await c.query('SELECT settings FROM tenants WHERE id=$1',[t])).rows[0].settings;reply=`Delivery is ${money(s.shipping)}, free from ${money(s.freeShippingThreshold)}. Collection is free. ${s.returns}`;}
  else {const keywords=text.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3&&!['have','hello','under','black','medium','please','there','looking','with','your','show'].includes(w));
   const products=(await c.query("SELECT p.id,p.name,p.image,min(v.price)::integer AS price,sum(v.stock-v.reserved)::integer AS available FROM products p JOIN variants v ON v.tenant_id=p.tenant_id AND v.product_id=p.id WHERE p.tenant_id=$1 AND p.status='published' GROUP BY p.tenant_id,p.id ORDER BY p.name",[t])).rows;
   const bound=text.match(/(?:under|less than|below)\s*£?(\d+)/i);const matches=products.filter(p=>(!keywords.length||keywords.some(w=>p.name.toLowerCase().includes(w)))&&(!bound||p.price<Number(bound[1])*100)&&p.available>0).slice(0,4);
   if(matches.length){reply=`Here ${matches.length===1?'is an option':'are some options'} from our current catalogue: ${matches.map(p=>`${p.name} — ${money(p.price)}`).join('; ')}. Select a size in the basket panel to check that variant’s availability.`;kind='products';metadata={products:matches};}
   else reply='I couldn’t find an available product matching that request. Try a product name, or ask for a human agent. I won’t guess stock or prices.';
  }
  await message(c,t,conv.id,conv.automation==='assisted'?'internal':'out',reply,kind,metadata);return {conversationId:conv.id};
 });
}
export class ChannelSimulator {constructor(readonly channel:Channel){} receive(actor:Actor,text:string,eventId:string,conversationId?:string){return simulate(actor,this.channel,text,eventId,conversationId)} getCapabilities(){return {...capabilities[this.channel],environment:'simulated',cost:0}}}
