import assert from 'node:assert/strict';
import fs from 'node:fs';
const src=fs.readFileSync('src.js','utf8'),css=fs.readFileSync('desktop.css','utf8');
for(const f of fs.readdirSync('.').filter(f=>/\.(js|mjs|html)$/.test(f)))assert.ok(!/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(fs.readFileSync(f,'utf8')),f+' contains emoji');
for(const id of ['desktop','desktop-icons','startmenu','startbtn','tasksearch','taskapps','showdesk','notification-btn','next-day'])assert.ok(src.includes('id="'+id+'"'),id);
for(const id of ['world','scene','joystick','mobilepad','phone-panel','travel-panel','quality-panel','interact'])assert.ok(!src.includes('id="'+id+'"'),id);
assert.match(css,/safe-area-inset-bottom/);assert.match(css,/100dvh/);assert.match(css,/max-width:350px/);console.log('PASS desktop-only interface source audit');
