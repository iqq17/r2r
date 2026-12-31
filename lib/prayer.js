// Prayer times, worked out by the Adhan library (MIT) with the method commonly used in each country.
import {Coordinates,CalculationMethod,PrayerTimes,HighLatitudeRule,Madhab,PolarCircleResolution} from 'adhan';
export const ORDER=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
const angles=(f,i)=>()=>{const p=CalculationMethod.MuslimWorldLeague();p.fajrAngle=f;p.ishaAngle=i;p.methodAdjustments={...p.methodAdjustments,dhuhr:0};return p};
export const METHODS={
 moon:{n:'Moonsighting Committee',d:'Common in the UK and Ireland. Adjusts dawn and night to the season.',f:()=>CalculationMethod.MoonsightingCommittee()},
 mwl:{n:'Muslim World League',d:'Used across much of Europe and beyond.',f:()=>CalculationMethod.MuslimWorldLeague()},
 isna:{n:'ISNA',d:'Common in the USA and Canada.',f:()=>CalculationMethod.NorthAmerica()},
 egypt:{n:'Egyptian Authority',d:'Used in Egypt and parts of Africa and the Middle East.',f:()=>CalculationMethod.Egyptian()},
 makkah:{n:'Umm al-Qura',d:'Used in Saudi Arabia.',f:()=>CalculationMethod.UmmAlQura()},
 karachi:{n:'University of Karachi',d:'Used in Pakistan, India, Bangladesh and Afghanistan.',f:()=>CalculationMethod.Karachi()},
 turkey:{n:'Diyanet, Türkiye',d:'Close to the official Turkish times.',f:()=>CalculationMethod.Turkey()},
 sea:{n:'South East Asia',d:'Used in Singapore and Indonesia.',f:()=>CalculationMethod.Singapore()},
 my:{n:'JAKIM, Malaysia',d:'Used in Malaysia.',f:angles(18,18)},
 dubai:{n:'UAE',d:'Used in the Emirates.',f:()=>CalculationMethod.Dubai()},
 qatar:{n:'Qatar',d:'Used in Qatar.',f:()=>CalculationMethod.Qatar()},
 kuwait:{n:'Kuwait',d:'Used in Kuwait.',f:()=>CalculationMethod.Kuwait()}
};
const BY={GB:'moon',IE:'moon',US:'isna',CA:'isna',EG:'egypt',SY:'egypt',LB:'egypt',SD:'egypt',LY:'egypt',SA:'makkah',YE:'makkah',PK:'karachi',IN:'karachi',BD:'karachi',AF:'karachi',TR:'turkey',SG:'sea',ID:'sea',BN:'sea',MY:'my',AE:'dubai',QA:'qatar',KW:'kuwait'};
const LATE_ASR=['PK','IN','BD','AF'];
export const methodOf=loc=>{const m=loc.calc&&loc.calc.method;return METHODS[m]?m:BY[loc.cc]||'mwl'};
export const asrOf=loc=>(loc.calc&&loc.calc.asr)||(LATE_ASR.includes(loc.cc)?'late':'early');
// The calendar day where the prayer is, not where the phone was set up.
const dayAt=(now,tz)=>{if(tz)try{const p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now).forEach(x=>{p[x.type]=+x.value});if(p.year&&p.month&&p.day)return new Date(p.year,p.month-1,p.day,12)}catch(e){}
 return new Date(now.getFullYear(),now.getMonth(),now.getDate(),12)};
const shift=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const hijriMonth=d=>{try{return+new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).formatToParts(d).find(x=>x.type==='month').value}catch(e){return 0}};
function calc(day,loc){
 const go=lat=>{const c=new Coordinates(lat,loc.lng),k=methodOf(loc),p=METHODS[k].f();
  p.highLatitudeRule=HighLatitudeRule.recommended(c);p.madhab=asrOf(loc)==='late'?Madhab.Hanafi:Madhab.Shafi;p.polarCircleResolution=PolarCircleResolution.Unresolved;
  if(k==='makkah'&&hijriMonth(day)===9)p.adjustments={...p.adjustments,isha:30}; /* Saudi Arabia prays Isha two hours after Maghrib in Ramadan */
  const t=new PrayerTimes(c,day,p);return{Fajr:t.fajr,Sunrise:t.sunrise,Dhuhr:t.dhuhr,Asr:t.asr,Maghrib:t.maghrib,Isha:t.isha}};
 const good=t=>{const v=Object.values(t).map(Number);return v.every((x,i)=>!isNaN(x)&&(!i||x>v[i-1]))};
 let t=go(loc.lat);
 /* Near the poles the sun may not rise or set. Then use the nearest latitude where it does. */
 for(let a=Math.min(Math.abs(loc.lat),66);!good(t)&&a>=48;a-=1)t=go(Math.sign(loc.lat)*a);
 const adj=(loc.calc&&loc.calc.adj)||{};ORDER.forEach(n=>{if(adj[n])t[n]=new Date(+t[n]+adj[n]*6e4)});
 return t;
}
const memo=new Map();
const forDay=(day,loc)=>{const k=[+day,loc.lat.toFixed(4),loc.lng.toFixed(4),loc.cc,JSON.stringify(loc.calc||0)].join('|');let t=memo.get(k);if(!t){if(memo.size>60)memo.clear();t=calc(day,loc);memo.set(k,t)}return t};
/* Beside the date line the clock and the sun can disagree about the date, so check that midday falls on the day asked for. */
export const times=(date,loc,plus=0)=>{const want=shift(dayAt(date,loc.tz),plus),t=forDay(want,loc),off=Math.round((want-dayAt(t.Dhuhr,loc.tz))/864e5);return off?forDay(shift(want,off),loc):t};
export function pst(loc,now=new Date()){
 const T=times(now,loc),Y=times(now,loc,-1),N=times(now,loc,1);
 /* One line of time across three days, so nights where Maghrib or Isha fall after midnight still read correctly. */
 const L=[];for(const D of[Y,T,N])L.push(['Fajr',D.Fajr],[null,D.Sunrise],['Dhuhr',D.Dhuhr],['Asr',D.Asr],['Maghrib',D.Maghrib],['Isha',D.Isha]);
 let i=0;while(i<L.length-1&&L[i+1][1]<=now)i++;
 const cur=L[i][0]&&L[i][1]<=now&&L[i+1]?{n:L[i][0],s:L[i][1],e:L[i+1][1]}:null,nx=L.find(x=>x[0]&&x[1]>now)||['Fajr',N.Fajr];
 return{T,cur,next:{n:nx[0],t:nx[1]}};
}
