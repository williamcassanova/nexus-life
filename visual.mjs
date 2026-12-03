export const surfaces={grass:{base:'#8da981',grain:24,scale:3},road:{base:'#85898d',grain:19,scale:3},wood:{base:'#c6a483',grain:12,scale:2},wall:{base:'#e9e5dc',grain:7,scale:2},tile:{base:'#deded9',grain:5,scale:2}};
export function seeded(seed){let a=seed>>>0;return()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296}}
export function serviceKind(action){return ['market','shop'].includes(action)?'retail':action==='food'?'cafe':['bank','estate','owned'].includes(action)?'office':['industry','company','economy','regions'].includes(action)?'business':'office'}
export const serviceFurniture={
retail:[{x:100,y:80,w:116,h:26},{x:100,y:176,w:116,h:26},{x:100,y:272,w:116,h:26},{x:392,y:56,w:120,h:50}],
cafe:[{x:100,y:104,w:84,h:64},{x:100,y:240,w:84,h:64},{x:392,y:56,w:120,h:50}],
office:[{x:92,y:264,w:120,h:52},{x:192,y:288,w:50,h:34},{x:392,y:56,w:120,h:50}],
business:[{x:100,y:80,w:116,h:46},{x:100,y:180,w:116,h:46},{x:392,y:56,w:120,h:50}]
};
export function gait(phase,run=false){const a=Math.sin(phase)*(run?.72:.42),b=Math.cos(phase);return {hip:a,knee:Math.max(0,-b)*(.65+(run?.35:0)),arm:-a*.75,elbow:-.16-Math.abs(a)*.45,ankle:-a*.25}}
