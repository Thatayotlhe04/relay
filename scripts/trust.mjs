import {writeFileSync} from 'node:fs';
import {X509Certificate} from 'node:crypto';
if(process.env.VERCEL){
  const response=await fetch('https://supabase-downloads.s3-ap-southeast-1.amazonaws.com/prod/ssl/prod-ca-2021.crt',{redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok) throw Error('Cannot retrieve Supabase CA '+response.status);
  const cert=new X509Certificate(await response.text());
  if(!cert.ca || !/Supabase/i.test(cert.subject)) throw Error('Unexpected database CA');
  writeFileSync('lib/supabase-ca.json',JSON.stringify({ca:cert.toString()}));
}
