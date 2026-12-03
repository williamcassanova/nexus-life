const paths={
Browser:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z"/>',
Files:'<path d="M3 7V5h7l2 3h9v12H3z" fill="currentColor" opacity=".24"/><path d="M3 7V5h7l2 3h9v12H3zM3 10h18"/>',
Bank:'<path d="m3 8 9-5 9 5H3zm2 3v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
Messages:'<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8m-8 3h5"/>',
Jobs:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/>',
Store:'<path d="M4 7h16l1 14H3L4 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
Leaderboard:'<path d="M8 3h8v8a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 3v5m-5 1h10"/>',
Properties:'<path d="M3 21V9l9-6 9 6v12H3Zm6 0v-7h6v7"/>',
Social:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 6h6m-4 12h2"/><circle cx="12" cy="12" r="3"/>',
Settings:'<path d="M10 3h4l1 3 3 1 3 2-1 3 1 3-3 2-3 1-1 3h-4l-1-3-3-1-3-2 1-3-1-3 3-2 3-1z"/><circle cx="12" cy="12" r="3"/>',
'Design Pro':'<path d="m4 20 3-8 9-9 5 5-9 9zM7 12l5 5m-8 3 4-2"/>',
'Video Studio':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14m10-14v14M3 9h4m10 0h4M3 15h4m10 0h4"/>',
'Code Studio':'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
'Business Suite':'<path d="M3 20h18M5 17V9h4v8m2 0V5h4v12m2 0v-6h4v6"/>',
'AI Lab':'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><circle cx="12" cy="12" r="3"/>',
Hardware:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v4m-5 1h10"/>',
ViewTube:'<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none"/><path d="m10 9 6 3-6 3z" fill="white" stroke="none"/>',
ClipTok:'<path d="M14 3v13a4 4 0 1 1-4-4m4-9c1 4 3 5 7 5" stroke-width="2.8"/>',
InstaLife:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".7" fill="currentColor"/>',
StreamLive:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v2a7 7 0 0 0 14 0v-2m-7 9v2"/>',
Marketplace:'<path d="m3 7 9-4 9 4v12l-9 3-9-3zM3 7l9 4 9-4m-9 4v11m-5-17 10 5"/>',
Company:'<path d="M3 21V3h12v18m0-12h6v12M6 7h2m3 0h2M6 11h2m3 0h2M6 15h2m3 0h2M3 21h18"/>',
News:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h5v5H7zm8 0h3m-3 4h3M7 15h11M7 18h11"/>',
'Market Lab':'<path d="M3 3v18h18M6 16l4-5 4 3 6-8"/>',
Mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
home:'<path d="m3 10 9-7 9 7v11H3zM9 21v-8h6v8"/>',
search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
power:'<path d="M12 2v10M6 5a9 9 0 1 0 12 0"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
battery:'<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M5 9h12v6H5z" fill="currentColor"/>',
start:'<path d="M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2zM13 13h9v9h-9z" fill="currentColor" stroke="none"/>'
};
const colors={Browser:'#137acc',Files:'#f2be45',Bank:'#16866f',Messages:'#16a36a',Jobs:'#567ac2',Store:'#5879b8',Leaderboard:'#ca9638',Properties:'#327995',Social:'#7758ce',Settings:'#64758a','Design Pro':'#a95cc9','Video Studio':'#8253db','Code Studio':'#3685dc','Business Suite':'#2f9b8a','AI Lab':'#865cd6',Hardware:'#66788d',ViewTube:'#e73843',ClipTok:'#273241',InstaLife:'#c64e8c',StreamLive:'#8356d8',Marketplace:'#ed8538',Company:'#386fc0',News:'#7286a4','Market Lab':'#278b74',Mail:'#3276ca'};
export function icon(id,kind='app'){const color=colors[id]||'#7c9bc0';const path=paths[id]||paths.Hardware;return '<svg aria-hidden="true" class="nx-icon nx-'+kind+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="--icon-color:'+color+'">'+path+'</svg>'}
const emoji=/[\p{Extended_Pictographic}\p{Regional_Indicator}][\uFE0E\uFE0F]?(?:\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}[\uFE0E\uFE0F]?(?:\p{Emoji_Modifier})?)*/gu;
export function cleanUI(el){if(!el)return;const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement?.closest('svg,input,textarea,script,style'))continue;const v=n.nodeValue.replace(emoji,'').replace(/\uFE0F|\u200D/g,'');if(v!==n.nodeValue)n.nodeValue=v.trimStart()}}
