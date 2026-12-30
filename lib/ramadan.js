// Your first Ramadan: six short topics, read in any order. Same card shapes as lib/learning.js and lib/fiqh.js.
const L=(id,title,sub,min,icon,cards)=>({id,kind:'lesson',title,sub,min,icon,cards});
export const RAMADAN={
 id:'ramadan',title:'Your first Ramadan',sub:'One small thing at a time',icon:'moon',color:'#7A2E2A',edge:'#551E1B',
 image:require('../assets/quran-story-golden-sea.jpg'),
 lessons:[
  L('ram-why','Why Muslims fast','What the month is really for',3,'heart',[
   {type:'read',title:'To be mindful of Allah',body:'The Quran says fasting was prescribed so that you may become mindful of Allah. Going without food is the outside of it. The inside is patience, gratitude and turning back to Him.',src:'Quran 2:183'},
   {type:'read',title:'The month of the Quran',body:'Ramadan is the month the Quran was first revealed. Many Muslims read more of it now, in any language they understand.',src:'Quran 2:185'},
   {type:'read',title:'Gently does it',body:'Your first Ramadan doesn’t have to look like anyone else’s. Do what is required as well as you can, and add small extras if you have the energy.'},
   {type:'choice',q:'What does the Quran say fasting is for?',options:['Losing weight','Becoming mindful of Allah','Proving yourself to others'],answer:1,why:'Quran 2:183 says it is so that you may become mindful of Him.'}
  ]),
  L('ram-suhoor','Suhoor and iftar','The meal before dawn, and the one at sunset',3,'restaurant',[
   {type:'read',title:'Suhoor',body:'Suhoor is a meal before dawn. The Prophet ﷺ said there is blessing in it. Even a few dates and some water count. Stop when Fajr begins.',src:'Sahih al-Bukhari 1923'},
   {type:'read',title:'Your intention',body:'It’s in your heart. Waking up for suhoor already shows you mean to fast. You don’t need special words.',src:'Sahih al-Bukhari 1'},
   {type:'read',title:'Iftar',body:'Break your fast as soon as the sun has set. You don’t need to wait. Many people start with dates and water, pray Maghrib, then eat.',src:'Sahih al-Bukhari 1957'},
   {type:'read',title:'A dua for breaking the fast',body:'Say this after your first sip or bite.',ar:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',tr:'Dhahaba-ẓ-ẓamaʾu wa-btallati-l-ʿurūqu wa thabata-l-ajru in shāʾ Allāh',en:'The thirst has gone, the veins are moistened, and the reward is certain, if Allah wills.',src:'Sunan Abi Dawud 2357'},
   {type:'tf',q:'You should wait a while after sunset before you break your fast.',answer:false,why:'It is better to break it as soon as the sun has set.'}
  ]),
  L('ram-excused','Not fasting? Who is excused','Illness, travel, pregnancy, periods',4,'medkit',[
   {type:'read',title:'You may be excused',body:'If you’re ill or travelling, the Quran lets you make up the days later. Women don’t fast during their period, and make up those days too.',src:'Quran 2:185'},
   {type:'read',title:'Pregnant or breastfeeding',body:'If you’re worried for yourself or your baby, you don’t have to fast. Speak to your midwife or doctor as well.',differ:'Scholars differ on whether you make up the days, feed someone in need, or both. Ask a teacher.'},
   {type:'read',title:'A long-term condition',body:'If you won’t be able to fast at all, you feed one person in need for each day instead.',src:'Quran 2:184',tip:'Never stop or change prescribed medicine to fast. Ask your doctor or pharmacist first.'},
   {type:'read',title:'You still belong',body:'You can still join iftar, make dua, read, give and pray if you’re able to. You don’t owe anyone an explanation.'},
   {type:'choice',q:'You’re ill for three days in Ramadan. What do you do?',options:['Fast anyway','Make up three days when you’re well','Your Ramadan is lost'],answer:1,why:'Illness excuses you. You make up the days later.'}
  ]),
  L('ram-taraweeh','Taraweeh, the night prayer','Longer evening prayers, if you’d like',3,'moon',[
   {type:'read',title:'What it is',body:'Taraweeh is an extra prayer after ʿIshāʾ on Ramadan nights. The Prophet ﷺ promised forgiveness to those who pray at night in Ramadan with faith, hoping for reward.',src:'Sahih al-Bukhari 2009'},
   {type:'read',title:'It’s a choice, not a duty',body:'It’s strongly recommended, but not required. You can go once a week, stay for a few rakʿahs, or pray at home.',differ:'Some mosques pray eight rakʿahs and others twenty. Both are practised. Leave quietly between pairs if you need to.'},
   {type:'read',title:'Your first time',body:'Bring water, arrive for ʿIshāʾ, and just follow the imam. The recitation is long, so it’s fine to rest, sit, or listen.'},
   {type:'tf',q:'You must pray taraweeh every night for your fast to count.',answer:false,why:'It is a recommended extra. Your fast is separate.'}
  ]),
  L('ram-ten','The last ten nights','Looking for Laylat al-Qadr',3,'star',[
   {type:'read',title:'A night better than a thousand months',body:'Laylat al-Qadr, the Night of Decree, is the night the Quran was sent down. Worship on it is better than a thousand months.',src:'Quran 97:3'},
   {type:'read',title:'When is it?',body:'We aren’t told exactly. The Prophet ﷺ said to look for it in the odd nights of the last ten.',src:'Sahih al-Bukhari 2017',tip:'In Islam the night comes before the day. The 27th night is the evening before the 27th day.'},
   {type:'read',title:'What to say',body:'ʿĀʾishah asked what to say on that night. The Prophet ﷺ taught her this.',ar:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',tr:'Allāhumma innaka ʿafuwwun tuḥibbu-l-ʿafwa faʿfu ʿannī',en:'O Allah, You are forgiving and You love forgiveness, so forgive me.',src:'Jami at-Tirmidhi 3513'},
   {type:'choice',q:'When should you look for Laylat al-Qadr?',options:['The first night','The odd nights of the last ten','Any Friday'],answer:1,why:'That is what the Prophet ﷺ advised.'}
  ]),
  L('ram-eid','Eid al-Fitr and zakat al-fitr','Finishing well',3,'gift',[
   {type:'read',title:'Zakat al-fitr',body:'This is a small charity of food given for each person in the home, before the Eid prayer. Your mosque will tell you the amount and can collect it for you.',src:'Sahih al-Bukhari 1503',differ:'Many mosques collect it as money. Some scholars say it should be given as food. Follow your local mosque.'},
   {type:'read',title:'Eid morning',body:'Wash, wear something nice, eat a few dates, and go to the Eid prayer. It is two rakʿahs with a short talk. No one fasts on Eid day.'},
   {type:'read',title:'If you’re on your own',body:'Eid can feel quiet without Muslim family. Ask R2R or your mosque what’s on, and invite a friend. It’s your day too.'},
   {type:'choice',q:'When is zakat al-fitr given?',options:['Before the Eid prayer','A month after Eid','Only by the rich'],answer:0,why:'It is paid before people go out to the Eid prayer.'}
  ])
 ]
};
export const IFTAR_DUA={id:'iftar',grade:'Ḥasan',title:'A dua for breaking the fast',ar:'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',tr:'Dhahaba-ẓ-ẓamaʾu wa-btallati-l-ʿurūqu wa thabata-l-ajru in shāʾ Allāh',en:'The thirst has gone, the veins are moistened, and the reward is certain, if Allah wills.',src:'Sunan Abi Dawud 2357'};
