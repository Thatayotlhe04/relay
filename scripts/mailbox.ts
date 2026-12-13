import {pool} from '../lib/db';
const email=process.argv[2];if(!email)throw Error('Usage: npm run mailbox -- your-sandbox-email');
const {rows}=await pool().query('SELECT m.subject,m.link,m.created_at FROM local_mail m JOIN users u ON u.id=m.user_id WHERE u.email=$1 ORDER BY m.created_at DESC LIMIT 5',[email]);
console.log(rows);await pool().end();
