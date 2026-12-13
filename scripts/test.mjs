import {database} from './database.mjs';
import {spawn} from 'node:child_process';
const stop=await database('.local-test',54339);const child=spawn(process.execPath,['--import','tsx','--test','--test-concurrency=1','tests/commerce.test.ts'],{stdio:'inherit'});child.on('exit',async code=>{await stop();process.exitCode=code||0;});
