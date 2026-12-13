import {pool} from '../lib/db';
import {processJobs} from '../lib/jobs';
let stopping=false;process.on('SIGTERM',()=>{stopping=true});process.on('SIGINT',()=>{stopping=true});
while(!stopping){try{const {rows}=await pool().query('SELECT id FROM tenants');for(const row of rows)await processJobs(row.id);}catch{console.error(JSON.stringify({operation:'worker.tick',code:'WORKER_FAILURE'}));}await new Promise(r=>setTimeout(r,5000));}
await pool().end();
