// Real mosques near a point, from OpenStreetMap (free, worldwide). Khutbah times are not in the map data, so the app never shows any.
const URL='https://overpass-api.de/api/interpreter';
const rad=x=>x*Math.PI/180;
const km=(a,b)=>{const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const yes=v=>v==='yes'||v==='designated';
export const parseMosques=(json,loc)=>{
 const seen=new Set();
 return(json.elements||[]).map(e=>{const t=e.tags||{},lat=e.lat??e.center?.lat,lng=e.lon??e.center?.lon,name=t['name:en']||t.name;if(!name||lat==null)return null;
  const has=[yes(t.female)&&'Sisters’ space',yes(t.wheelchair)&&'Step-free',(yes(t.ablution)||yes(t.wudu))&&'Wudu area',yes(t.parking)&&'Parking'].filter(Boolean);
  const site=t.website||t['contact:website'],phone=t.phone||t['contact:phone'];
  return{id:`${e.type}${e.id}`,name,lat,lng,far:km(loc,{lat,lng}),street:[t['addr:housenumber'],t['addr:street']].filter(Boolean).join(' '),has,site:site&&/^https?:\/\//.test(site)?site:null,phone:phone?phone.split(';')[0].trim():null}})
 .filter(Boolean).sort((a,b)=>a.far-b.far).filter(m=>{const k=m.name.toLowerCase()+Math.round(m.far*5);if(seen.has(k))return false;seen.add(k);return true}).slice(0,12);
};
// The position is rounded to about 100 metres before it leaves the phone.
export async function findMosques(loc){
 const la=loc.lat.toFixed(3),ln=loc.lng.toFixed(3);
 for(const r of[5000,30000]){
  const stop=new AbortController(),t=setTimeout(()=>stop.abort(),15000);
  try{const res=await fetch(URL,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(`[out:json][timeout:12];nwr(around:${r},${la},${ln})["amenity"="place_of_worship"]["religion"="muslim"];out center 80;`)});
   if(!res.ok)throw new Error('mosques '+res.status);
   const list=parseMosques(await res.json(),loc);if(list.length>=3||r===30000)return list}
  finally{clearTimeout(t)}
 }
}
// Shown only in preview builds, where the live map can't be reached.
export const EXAMPLE_MOSQUES=[
 {id:'x1',name:'Al-Noor Masjid',far:.6,street:'',has:['Sisters’ space','Wudu area','Step-free']},
 {id:'x2',name:'Masjid As-Salam',far:1.4,street:'',has:['Sisters’ space']},
 {id:'x3',name:'Community Centre Jumuʿah',far:2.1,street:'',has:['Parking']},
];
