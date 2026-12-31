// Cities of the world, so prayer times work without location access. Data: city-timezones (MIT). Largest first.
import data from './cityData.json';
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const row=r=>({name:r[0],cc:r[1],country:data.cn[r[1]]||'',lat:r[2],lng:r[3],tz:data.tz[r[4]]});
const EXTRA=[['Mecca','Makkah'],['Madinah','Medina'],['Medinah','Medina']];
let idx=null;const index=()=>idx||(idx=data.rows.map(r=>plain(r[0]+' '+(r[5]||''))));
export const countryName=cc=>data.cn[cc]||'';
export function searchCities(q,n=8){
 q=plain(q);if(q.length<2)return[];const al=EXTRA.find(x=>plain(x[0]).startsWith(q));if(al&&q.length>3)q=plain(al[1]);
 const ix=index(),a=[],b=[];for(let i=0;i<ix.length;i++){if(ix[i].startsWith(q)||ix[i].includes(' '+q))a.push(i);else if(q.includes(' ')&&plain(ix[i]+' '+(data.cn[data.rows[i][1]]||'')).includes(q))b.push(i);if(a.length>=n)break}
 return[...a,...b].slice(0,n).map(i=>row(data.rows[i]));
}
const OLD={'Asia/Calcutta':'Asia/Kolkata','Asia/Katmandu':'Asia/Kathmandu','Asia/Saigon':'Asia/Ho_Chi_Minh','Asia/Rangoon':'Asia/Yangon','Europe/Kiev':'Europe/Kyiv','America/Buenos_Aires':'America/Argentina/Buenos_Aires','Asia/Dacca':'Asia/Dhaka','Africa/Asmera':'Africa/Asmara','US/Eastern':'America/New_York','US/Central':'America/Chicago','US/Pacific':'America/Los_Angeles'};
const same=(a,b)=>a===b||OLD[a]===b||OLD[b]===a;
export const deviceTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||null}catch(e){return null}};
// Best first guess before someone tells us where they are: the biggest city that shares the phone's clock.
export function guessCity(tz=deviceTz()){const i=tz?data.tz.findIndex(z=>same(z,tz)):-1,r=i<0?null:data.rows.find(x=>x[4]===i);return r?row(r):null}
export const suggestCities=(tz,n=4)=>{const i=data.tz.findIndex(z=>same(z,tz)),l=i<0?[]:data.rows.filter(x=>x[4]===i).slice(0,n);return l.map(row)};
const rad=x=>x*Math.PI/180;
export function nearestCity(lat,lng){let best=null,m=1e9;for(const r of data.rows){const dl=(r[2]-lat),dg=((r[3]-lng+540)%360-180)*Math.cos(rad(lat)),k=dl*dl+dg*dg;if(k<m){m=k;best=r}}return best?{...row(best),km:Math.sqrt(m)*111}:null}
