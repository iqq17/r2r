// Arabic listening at a pace the learner chooses.
// Most duas are read by the phone's own Arabic voice, one phrase at a time with a gap to repeat after it.
// Duas that are a complete verse or surah of the Quran are played from a real recitation (Mishary Alafasy).
// To add a teacher's recording for any other dua, give it  audio:'https://…mp3'  in lib/duas.js. It then plays instead of the voice.
import * as Speech from 'expo-speech';
import {SURAHS,ayahAudio} from './surahs';

// voice: speed of the phone's voice. recording: speed of a real recitation. gap: pause after each phrase, in ms.
export const PACES=[
 {id:'slow',label:'Slow',voice:.4,recording:.7,gap:2200},
 {id:'steady',label:'Steady',voice:.55,recording:.85,gap:1100},
 {id:'normal',label:'Normal',voice:.75,recording:1,gap:300},
];
export const paceById=id=>PACES.find(p=>p.id===id)||PACES[0];

// The pace the learner last picked. App.js keeps this in step with saved settings, so every Arabic button follows it.
let current=PACES[0];
export const setPace=id=>{current=paceById(id)};
export const sayArabic=(text,opts={})=>{Speech.stop();Speech.speak(text,{language:'ar-SA',rate:current.voice,...opts})};

// Only entries whose Arabic is the whole verse or surah. Many duas are part of a verse, so the full recitation would not match them.
const VERSES={lazigh:[3,8,8],ihdina:[1,6,6],kursi:[2,255,255],ikhlas:[112,1,4],falaq:[113,1,5],nas:[114,1,6]};
const globalAyah=(surah,ayah)=>SURAHS.slice(0,surah-1).reduce((n,x)=>n+x.ayahs,0)+ayah;

// Splits a dua into the phrases you would pause at.
export const phrasesOf=ar=>ar.replace(/([،؛.ۚۗۖ])\s+/g,'$1\n').split(/\n|۝|·/).map(x=>x.trim()).filter(Boolean);

// What to play for a dua: { lines:[Arabic text], urls:[recording per line] | null, whole:true when one recording covers every line }
export const reciteOf=d=>{
 const lines=phrasesOf(d.ar),v=VERSES[d.id];
 if(d.audio)return{lines,urls:[d.audio],whole:true};
 if(v){const urls=[];for(let a=v[1];a<=v[2];a++)urls.push(ayahAudio('ar.alafasy',globalAyah(v[0],a)));return{lines,urls,whole:urls.length!==lines.length}}
 return{lines,urls:null,whole:false};
};
