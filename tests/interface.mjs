import assert from 'node:assert/strict';
import fs from 'node:fs';
const src=fs.readFileSync('src.js','utf8'),css=fs.readFileSync('interface.css','utf8');
for(const f of fs.readdirSync('.').filter(f=>/\.(js|mjs|html)$/.test(f)))assert.ok(!/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(fs.readFileSync(f,'utf8')),f+' contains emoji');
for(const id of ['menubtn','worldmenu','menu-close','hidehud','phonebtn','mapbtn','qualitybtn','world-actions'])assert.ok(src.includes('id="'+id+'"'));
assert.match(css,/safe-area-inset-bottom/);assert.match(css,/\.clean-view/);assert.match(css,/orientation:landscape/);console.log('PASS interface source audit: no emoji literals; menu and responsive controls present');
