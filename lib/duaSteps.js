// "Duas for every day": one short step per dua, for people growing in their faith. The Arabic comes from lib/duas.js.
import {duaById} from './duas';
const step=(id,title,when,why,q)=>{const d=duaById(id);return{id:'step-'+id,kind:'lesson',title,sub:when,min:3,icon:q.icon,cards:[
 {type:'read',title:when,body:why},
 {type:'read',title:'The words',body:'Listen first, then say it slowly. Reading the English and meaning it is a good start.',ar:d.ar,tr:d.tr,en:d.en,src:d.src},
 {type:'choice',q:q.q,options:q.o,answer:q.a,why:q.why}]}};
export const DUA_UNIT={id:'duas-daily',title:'Duas for every day',sub:'One dua at a time',icon:'hand-left',color:'#6B4A2E',edge:'#4A321E',
 image:require('../assets/scene-learn-mist.jpg'),
 lessons:[
  step('home','A dua for leaving home','As you go out of the door','Leaving home is when the day becomes unpredictable. This dua puts it in Allah’s hands before you take the first step.\n\nIt says two things: I trust Allah, and I can’t do this by my own strength.',{icon:'walk',q:'What are you saying when you make this dua?',o:['I trust Allah with this day','I am sorry for being late','Thank you for my food'],a:0,why:'It is about trusting Allah as you go out.'}),
  step('homeIn','A dua for coming home','As you walk in','Coming home can be the most tired part of the day. Saying Allah’s name and giving salām first changes how you walk in.',{icon:'home',q:'What do you say as well as Allah’s name when you come in?',o:['Nothing else','A greeting of salām','A long prayer'],a:1,why:'You greet the people of the home with peace.'}),
  step('eat','A dua before eating','Before the first bite','One word in Arabic, and it turns a meal into worship. If you forget at the start, you can still say Allah’s name when you remember.',{icon:'restaurant',q:'When do you say it?',o:['Only in Ramadan','Before you start eating','Only at a mosque'],a:1,why:'It is said before eating, every time.'}),
  step('sleep','A dua before sleep','As you lie down','The last words of the day. Sleep is a small letting go, and this dua hands you over to Allah’s care.',{icon:'moon',q:'What does this dua remind you of?',o:['That Allah holds your life, asleep or awake','That sleep is wrong','That you must stay up all night'],a:0,why:'You sleep and wake in His name.'}),
  step('wake','A dua for waking up','Before you reach for your phone','The first words of the day are thanks. You were given another day, and you didn’t have to earn it.',{icon:'sunny',q:'How does this dua begin the day?',o:['With a complaint','With thanks','With silence'],a:1,why:'It begins with praise and thanks to Allah.'}),
 ]};
export const DUA_TRY={'step-home':'Say it once as you go out of the door.','step-homeIn':'Say salām as you walk in today, even if no one is home.','step-eat':'Say Bismillāh before your next meal.','step-sleep':'Say it tonight as you lie down.','step-wake':'Leave a note by your bed, to see it first tomorrow.'};
