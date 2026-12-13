import EmbeddedPostgres from 'embedded-postgres';
import pg from 'pg';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
export async function database(directory='.local',port=54329) {
 mkdirSync(directory,{recursive:true,mode:0o700});
 const file=directory+'/runtime.json';
 let config=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):null;
 if(!config){const adminPassword=randomBytes(32).toString('hex'),appPassword=randomBytes(32).toString('hex');config={adminPassword,appPassword,databaseUrl:`postgresql://relay_app:${appPassword}@127.0.0.1:${port}/relay`,webhookSecret:randomBytes(32).toString('hex')};writeFileSync(file,JSON.stringify(config),{mode:0o600});}
 const embedded=new EmbeddedPostgres({databaseDir:directory+'/postgres',user:'postgres',password:config.adminPassword,port,persistent:true,authMethod:'scram-sha-256',postgresFlags:['-h','127.0.0.1','-k',''],onLog:()=>{},onError:e=>console.error(String(e)),createPostgresUser:false});
 let owned=false;
 const probe=new pg.Client({connectionString:config.databaseUrl});
 try{await probe.connect();await probe.end();}catch{await probe.end().catch(()=>{});if(!existsSync(directory+'/postgres/PG_VERSION'))await embedded.initialise();await embedded.start();owned=true;}
 const admin=new pg.Client({host:'127.0.0.1',port,user:'postgres',password:config.adminPassword,database:'postgres'});await admin.connect();
 if(!(await admin.query("SELECT 1 FROM pg_database WHERE datname='relay'")).rowCount)await admin.query('CREATE DATABASE relay');
 if(!(await admin.query("SELECT 1 FROM pg_roles WHERE rolname='relay_app'")).rowCount)await admin.query(`CREATE ROLE relay_app LOGIN NOSUPERUSER NOBYPASSRLS PASSWORD '${config.appPassword}'`);
 await admin.end();
 const migration=new pg.Client({host:'127.0.0.1',port,user:'postgres',password:config.adminPassword,database:'relay'});await migration.connect();
 if(!(await migration.query("SELECT to_regclass('public.schema_migrations') AS t")).rows[0].t){await migration.query('BEGIN');try{await migration.query(readFileSync('migrations/001_core.sql','utf8'));await migration.query('COMMIT');}catch(e){await migration.query('ROLLBACK');throw e;}}
 await migration.query('GRANT USAGE ON SCHEMA public TO relay_app; GRANT SELECT,INSERT,UPDATE,DELETE ON ALL TABLES IN SCHEMA public TO relay_app; GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA public TO relay_app');await migration.end();
 process.env.DATABASE_URL=config.databaseUrl;process.env.SANDBOX_WEBHOOK_SECRET=config.webhookSecret;
 return async()=>{if(owned)await embedded.stop();};
}
