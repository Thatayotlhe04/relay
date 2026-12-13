import {database} from './database.mjs';
import {spawn} from 'node:child_process';
const stop=await database();
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--hostname','0.0.0.0','--port',process.env.PORT||'3000'],{stdio:'inherit',env:{...process.env,FOUNDER_BUDGET_MODE:'ZERO',NEXT_TELEMETRY_DISABLED:'1'}});
const worker=spawn(process.execPath,['--import','tsx','scripts/worker.ts'],{stdio:'inherit',env:process.env});
let closing=false;async function close(){if(closing)return;closing=true;server.kill('SIGTERM');worker.kill('SIGTERM');await stop();process.exit();}
process.on('SIGINT',close);process.on('SIGTERM',close);server.on('exit',close);
