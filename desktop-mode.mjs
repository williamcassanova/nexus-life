export const pinnedApps=['Browser','Files','Jobs','Messages','Bank','Store','Career Center','Hardware','Digital Career','Settings'];
export const groups={
'Internet':['Browser','Messages','Mail','News','Social','ViewTube','ClipTok','InstaLife','StreamLive','Hosting','Forum'],
'Karier & studio':['Jobs','Career Center','Opportunities','Digital Career','Design Pro','Video Studio','Code Studio','Business Suite','AI Lab'],
'Bisnis & ekonomi':['Bank','Marketplace','Company','Economy','Enterprise','Industry','Properties','Regions','Leaderboard','Market Lab','Society','Civilization'],
'Sistem':['Files','Store','Hardware','Notifications','Settings','Task Manager','Terminal','Notepad','Calculator','Downloads']};
export function migrateDesktop(s){if(!s.desktopOnly){const orders=s.personal?.orders||[];for(const o of orders){if(Number.isFinite(o.paid)&&o.paid>=0)s.cash+=o.paid}if(s.personal)s.personal.orders=[];}s.desktopOnly=true;s.energy=100;s.destination=null;s.desktopPrefs??={density:'compact',wallpaper:'blue',pinned:pinnedApps.slice()};const p=s.desktopPrefs;p.density=p.density==='comfortable'?'comfortable':'compact';p.wallpaper=['blue','graphite','sage'].includes(p.wallpaper)?p.wallpaper:'blue';p.pinned=Array.isArray(p.pinned)?[...new Set(p.pinned.filter(x=>typeof x==='string'))].slice(0,42):pinnedApps.slice();return s}
export const canWork=(s,cost)=>s.desktopOnly||s.energy>=cost;
export function useEnergy(s,cost){if(!s.desktopOnly)s.energy-=cost}
