import { randomUUID } from 'node:crypto';
import type { Tx } from './db';
import { CHANNELS } from './config';
export const demoProducts = [
 ['The Everyday Jacket','A softly structured, everyday layer. Cotton twill with a clean silhouette.','Outerwear',6800,'jacket'],
 ['Ribbed Cotton Tee','A considered essential in heavyweight organic cotton.','Essentials',2800,'tee'],
 ['The Weekender Tote','Room for the everyday and a little more. Durable cotton canvas.','Accessories',3200,'bag'],
 ['Merino Crewneck','Fine merino knit, made for layering.','Knitwear',7900,'knit'],
 ['Linen Overshirt','Breathable linen with relaxed proportions.','Shirts',6200,'shirt'],
 ['Wide Leg Trouser','A relaxed cut with a tailored finish.','Trousers',5800,'trouser'],
 ['Cotton Oxford Shirt','A crisp wardrobe staple with a soft hand feel.','Shirts',5400,'shirt'],
 ['The Studio Sweatshirt','Brushed cotton and a generous shape.','Essentials',4800,'knit'],
 ['Canvas Cap','Six panels. One everyday favourite.','Accessories',2400,'cap'],
 ['Wool Blend Scarf','A soft woven layer for cooler days.','Accessories',3600,'scarf'],
 ['Relaxed Denim','Straight-leg denim in a washed indigo finish.','Trousers',7200,'trouser'],
 ['Minimal Leather Belt','A clean buckle and vegetable-tanned finish.','Accessories',3500,'belt'],
 ['Everyday Socks','Two pairs of soft ribbed cotton socks.','Essentials',1600,'socks'],
 ['The Travel Pouch','Keep small essentials neatly together.','Accessories',2200,'bag'],
 ['Textured Cardigan','A gently textured knit with corozo-style buttons.','Knitwear',8400,'knit'],
 ['Ceramic Morning Cup','A tactile stoneware cup for slow mornings.','Home',2000,'cup'],
 ['Linen Cushion','Natural texture for a well-lived space.','Home',3400,'cushion'],
 ['Soft Cotton Throw','Lightweight woven cotton with a fringe edge.','Home',4600,'scarf'],
 ['The Daily Notebook','A cloth-covered notebook for your next idea.','Lifestyle',1800,'notebook'],
 ['Sunday Candle','A fictional cedar and bergamot candle. Demo product only.','Lifestyle',2600,'candle'],
 ['Dried Stem Arrangement','A sculptural bouquet of dried stems. Demo floral workflow.','Flowers',4200,'flowers'],
 ['Botanical Hand Cream','A fictional cosmetic for demonstration. No real product claims.','Beauty',1900,'beauty']
] as const;
export async function seedTenant(c:Tx,tenantId:string,withCatalogue=true) {
 for(const channel of CHANNELS) await c.query('INSERT INTO channel_connections VALUES($1,$2,$3)',[tenantId,channel,withCatalogue?'sandbox_connected':'not_connected']);
 if(!withCatalogue)return;
 for(let i=0;i<demoProducts.length;i++) {
  const [name,description,category,price,image]=demoProducts[i], id=randomUUID();
  await c.query('INSERT INTO products(id,tenant_id,name,description,category,image) VALUES($1,$2,$3,$4,$5,$6)',[id,tenantId,name,description,category,`/products/${image}.svg`]);
  const sizes=i<8||i===10||i===14?['Small','Medium','Large']:['One size'];
  for(const size of sizes) await c.query('INSERT INTO variants(id,tenant_id,product_id,sku,name,price,stock) VALUES($1,$2,$3,$4,$5,$6,$7)',[randomUUID(),tenantId,id,`FF-${String(i+1).padStart(3,'0')}-${size[0]}`,`${i===0?'Black':i%2===0?'Natural':'Ink'} / ${size}`,price,i===0?12:8+(i*3)%23]);
 }
 await c.query('INSERT INTO notifications(id,tenant_id,title,href) VALUES($1,$2,$3,$4)',[randomUUID(),tenantId,'Your private sandbox is ready. Start a test conversation.','/app/conversations']);
}
