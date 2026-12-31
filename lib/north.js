// Compasses point to magnetic north. The Qibla is measured from true north. This gives the difference at a place, from the World Magnetic Model.
import geomagnetism from 'geomagnetism';
let last=null;
export function declination(lat,lng,when=new Date()){
 const k=`${lat.toFixed(1)},${lng.toFixed(1)}`;if(last&&last.k===k)return last.v;
 try{const v=geomagnetism.model(when,{allowOutOfBoundsModel:true}).point([lat,lng]).decl;last={k,v:isFinite(v)?v:0};return last.v}catch(e){return 0}
}
