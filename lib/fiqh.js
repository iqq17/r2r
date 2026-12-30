// Fiqh for real life: short lessons on the practical questions reverts meet first.
// Same card shapes as lib/learning.js, plus  differ:'…'  on a read card for where the schools of law differ.
// for: which situations a lesson suits (ids from SITUATIONS). No "for" means it is for everyone.
// Mainstream Sunni. Every hadith or verse is named so a teacher can check it.
// These lessons teach the basics. They are not fatwas: personal cases always go to a teacher.

export const SITUATIONS=[
 {id:'work',label:'I work or study',icon:'briefcase-outline'},
 {id:'home',label:'My family aren’t Muslim',icon:'home-outline'},
 {id:'health',label:'Illness or disability',icon:'medkit-outline'},
 {id:'sister',label:'I’m a sister',icon:'flower-outline'},
 {id:'travel',label:'I travel',icon:'airplane-outline'},
];

const L=(id,title,sub,min,icon,forWho,cards)=>({id,kind:'lesson',title,sub,min,icon,for:forWho,cards});

export const FIQH={
 id:'fiqh',title:'Fiqh for real life',sub:'Practical rulings, one situation at a time',icon:'scale',color:'#5B4A7A',edge:'#3F3356',
 image:require('../assets/scene-learn-mist.jpg'),
 lessons:[
  L('fiqh-start','What fiqh is, and why answers differ','Start here if you keep hearing two opinions',4,'scale',null,[
   {type:'read',title:'Fiqh means understanding',body:'Fiqh is how scholars work out what to do in practice from the Quran and the Prophet’s ﷺ example. It answers questions like “does this break my wudu?” or “can I pray here?”',src:'Quran 9:122'},
   {type:'read',title:'Five kinds of action',body:'Scholars sort actions into five: required, recommended, allowed, disliked and forbidden.\n\nThis helps you see what matters most. Missing something recommended is not a sin. Learn the required things first.'},
   {type:'read',title:'Two groups, one instruction',body:'The Prophet ﷺ told some companions not to pray ʿAṣr until they reached a certain place. The time came while they were still on the road.\n\nSome prayed on the way, because they took him to mean “hurry”. Others waited, because they took his words exactly. He did not criticise either group.',src:'Sahih al-Bukhari 946'},
   {type:'read',title:'What this means for you',body:'There are four well-known Sunni schools: Ḥanafī, Mālikī, Shāfiʿī and Ḥanbalī. They share the essentials and differ on details.\n\nPick one trusted local teacher and follow their guidance. You don’t need to compare every opinion yourself.',tip:'If someone says your prayer is “wrong”, ask your teacher before you change it. It may just be another school’s way.'},
   {type:'choice',q:'You miss something that is recommended, not required. What does that mean?',options:['You have sinned','You missed extra reward, but it is not a sin','Your whole prayer is cancelled'],answer:1,why:'Recommended acts bring reward. Leaving them is not a sin.'},
   {type:'choice',q:'Two mosques near you pray with small differences. What is the best next step?',options:['Decide one of them is not Muslim','Stop praying until you know who is right','Follow a teacher you trust, and respect the other'],answer:2,why:'The companions differed too, and the Prophet ﷺ did not criticise either side.'}
  ]),
  L('fiqh-doubt','Did my wudu just break?','What to do when you’re not sure',4,'water',null,[
   {type:'read',title:'Certainty beats doubt',body:'This is one of the most useful rules in fiqh: what you are sure of is not cancelled by a doubt.\n\nIf you know you made wudu and only wonder whether it broke, you still have wudu.'},
   {type:'read',title:'The hadith behind it',body:'A man worried that he might have passed wind during prayer. The Prophet ﷺ said he should not leave the prayer unless he hears a sound or notices a smell. In other words, unless he is sure.',src:'Sahih al-Bukhari 137'},
   {type:'read',title:'It works the other way too',body:'If you are sure your wudu broke but can’t remember making a new one, make wudu. The thing you are sure of is that it broke.'},
   {type:'read',title:'When doubts keep coming',body:'Some people get stuck washing or praying again and again. The Prophet ﷺ taught that the religion is easy, and warned against overburdening yourself.\n\nWash once, trust it, and move on. If you can’t stop repeating, tell a teacher, and a doctor too. It is common and help is available.',src:'Sahih al-Bukhari 39'},
   {type:'choice',q:'You made wudu at noon. At 3pm you think you might have passed wind, but you’re not sure. Do you have wudu?',options:['Yes. Doubt doesn’t cancel it','No. You must wash again','Only if you are at home'],answer:0,why:'You are sure you had wudu, and only doubting that it broke. Certainty wins.'},
   {type:'choice',q:'You know you used the toilet. You can’t remember if you made wudu after. What do you do?',options:['Pray anyway','Make wudu','Skip the prayer'],answer:1,why:'What you’re sure of is that your wudu broke, so make a new one.'}
  ]),
  L('fiqh-mistakes','I made a mistake in my prayer','Lost count, forgot a step, added one',4,'refresh',null,[
   {type:'read',title:'Everyone forgets',body:'Even the Prophet ﷺ once forgot in prayer, and it taught us what to do. A slip does not mean starting again. Often you finish the prayer and add two extra prostrations, called sujūd as-sahw, the prostrations of forgetfulness.'},
   {type:'read',title:'If you lose count',body:'Not sure if you’ve prayed three rakʿahs or four? Count it as the lower number, three. Pray one more, then make two prostrations before you finish.',src:'Sahih Muslim 571',differ:'The Ḥanafī school says to go with your stronger feeling if you have one, and use the lower number only if you don’t. Schools also differ on whether the two prostrations come before or after the final salām.'},
   {type:'read',title:'How to do the two prostrations',body:'In the last sitting, before the salām: say Allāhu akbar and prostrate, sit up, prostrate again, sit up, then finish with the salām.\n\nSay in them what you normally say in sujud.'},
   {type:'read',title:'If you missed something essential',body:'Some parts can’t be covered by the two prostrations, such as missing a whole bowing (rukūʿ) or a prostration. That rakʿah has to be made up first.\n\nIf you only realise later, ask your teacher what applies.'},
   {type:'choice',q:'In ʿAṣr you can’t tell if you’re on rakʿah three or four, and neither feels more likely. What do you do?',options:['Stop and start again','Count it as three, finish, and add two prostrations','Count it as four and finish'],answer:1,why:'Build on what you are sure of, the lower number, then make the two prostrations.'},
   {type:'tf',q:'Any small mistake means you must pray again from the start.',answer:false,why:'Many slips are covered by two extra prostrations at the end.'}
  ]),
  L('fiqh-missed','I missed a prayer','Slept in, forgot, or didn’t know how',4,'alarm',null,[
   {type:'read',title:'If you slept or forgot',body:'Pray it as soon as you wake or remember. The Prophet ﷺ said there is nothing else you need to do to make up for it.',src:'Sahih al-Bukhari 597'},
   {type:'read',title:'Prayers before you became Muslim',body:'You don’t make these up. Accepting Islam wipes away what came before it.',src:'Sahih Muslim 121'},
   {type:'read',title:'If you missed some on purpose',body:'Turn back to Allah, ask forgiveness and begin again with the next prayer. Don’t let guilt keep you away.',differ:'Most scholars say prayers missed on purpose still need to be made up. Some say sincere repentance and extra voluntary prayers are the way back. Ask your teacher which to follow, especially if there are many.'},
   {type:'read',title:'A plan that helps',body:'Protect one prayer first, such as Maghrib, and link it to something you already do. Then build the others around it. All five are required, so keep moving towards five.',tip:'Turn on adhan reminders in the Worship tab.'},
   {type:'choice',q:'You sleep through Fajr by accident and wake at 9am. What do you do?',options:['Wait until tomorrow’s Fajr','Pray Fajr now','Give money to charity instead'],answer:1,why:'Pray it when you wake or remember. Nothing else is needed.'},
   {type:'tf',q:'A new Muslim must make up all the prayers from before their shahada.',answer:false,why:'Accepting Islam wipes away what came before.'}
  ]),
  L('fiqh-work','Praying at work or uni','Where, when and what to say',5,'briefcase',['work'],[
   {type:'read',title:'You have a window, not a moment',body:'Each prayer has a start and an end. Dhuhr begins just after midday and lasts until ʿAṣr begins, so a lunch break often covers it.\n\nIn a UK winter the gaps are short. ʿAṣr and Maghrib can both fall in the working day, so check the times in the Worship tab.',src:'Sahih Muslim 612'},
   {type:'read',title:'Almost anywhere clean will do',body:'The Prophet ﷺ said the earth was made a place of prayer for him and his people. An empty meeting room, a quiet corner or a stairwell landing is fine. You need a clean spot, the qibla and a few minutes.',src:'Sahih al-Bukhari 335'},
   {type:'read',title:'What to say to your manager',body:'Keep it short and practical:\n\n“I pray at set times. In winter that means about five to ten minutes, once or twice in the working day. Is there a quiet room I could use? I’m happy to take it from my break.”',tip:'Many workplaces and most universities already have a quiet or prayer room. Ask reception or HR first.'},
   {type:'read',title:'If you truly can’t leave',body:'Surgery, an exam or an emergency can make it impossible to pray on time. Ibn ʿAbbās reported that the Prophet ﷺ once joined Dhuhr with ʿAṣr, and Maghrib with ʿIshāʾ, without fear or travel.',src:'Sahih Muslim 705',differ:'Some scholars allow joining for a real, occasional need if it doesn’t become a habit. Others, including the Ḥanafī school, don’t allow it. Ask your teacher about your own job.'},
   {type:'choice',q:'Dhuhr starts at 12:05 and ʿAṣr at 13:45. Your lunch is at 13:00. When can you pray Dhuhr?',options:['Only at 12:05 exactly','During lunch at 13:00','After work'],answer:1,why:'Dhuhr lasts until ʿAṣr begins, so 13:00 is inside its time.'},
   {type:'tf',q:'You can only pray in a mosque or a proper prayer room.',answer:false,why:'Any clean place works.'}
  ]),
  L('fiqh-socks','Wudu without taking your socks off','Wiping, and how long it lasts',4,'footsteps',['work','travel','health'],[
   {type:'read',title:'A real help in the day',body:'If you put your footwear on while you had full wudu, you can wipe over the top next time instead of washing your feet.\n\nA companion reached down to take the Prophet’s ﷺ leather socks off. He told him to leave them, because he had put them on in a state of wudu.',src:'Sahih al-Bukhari 206'},
   {type:'read',title:'How to do it',body:'Do wudu as normal. When you get to your feet, wet your hands and wipe once over the top of each foot, from the toes towards the ankle. You don’t wipe the sole.'},
   {type:'read',title:'How long it lasts',body:'One day and night if you’re at home. Three days and nights if you’re travelling. Taking them off, or needing a full wash (ghusl), ends it.',src:'Sahih Muslim 276',differ:'The Mālikī school sets no fixed time limit.'},
   {type:'read',title:'Will my socks count?',body:'The hadith is about leather socks that cover the ankle. That much is agreed.',differ:'Many scholars also allow thick, sturdy cloth socks. Most don’t accept thin everyday socks, though some scholars do. Ask what your local mosque follows. Waterproof ankle socks sold for wudu are a simple answer.'},
   {type:'choice',q:'What must be true before you can wipe over your leather socks?',options:['You put them on while you had wudu','They are brand new','It is winter'],answer:0,why:'They have to go on after a full wudu.'},
   {type:'choice',q:'You’re at home, not travelling. How long can you keep wiping?',options:['One prayer','One day and night','One week'],answer:1,why:'A day and a night at home, three days and nights when travelling.'}
  ]),
  L('fiqh-home','Living with family who aren’t Muslim','Kindness, meals and shared kitchens',5,'home',['home'],[
   {type:'read',title:'Keep the ties',body:'Asmāʾ’s mother, who was not Muslim, came to visit her. Asmāʾ asked the Prophet ﷺ if she should keep up the relationship. He said yes.\n\nLove, visits, gifts and help all carry on.',src:'Sahih al-Bukhari 2620'},
   {type:'read',title:'Respect without giving up faith',body:'The Quran says that if parents push you to worship others beside Allah, don’t obey them in that, but still keep them company with kindness.\n\nYou can say “I can’t join in with that part” and still wash up, laugh and stay for the evening.',src:'Quran 31:15'},
   {type:'read',title:'Sharing a kitchen',body:'You can use the same pans, plates and dishwasher. When a companion asked about using the dishes of people of other faiths, the Prophet ﷺ told them to use other dishes if they had them, and if not, to wash them and eat from them.',src:'Sahih al-Bukhari 5478',tip:'Ask for one shelf in the fridge, and offer to cook once a week. It solves most of it.'},
   {type:'read',title:'Birthdays and Christmas',body:'Being kind to family is always right. Taking part in another religion’s worship is not something Muslims do.',differ:'Scholars differ about the space in between, such as a family meal on the day or a birthday cake. Talk to a teacher who understands family life here, and tell them your real situation.'},
   {type:'choice',q:'Your mum isn’t Muslim and invites you for Sunday lunch. What does Islam encourage?',options:['Avoid her until she converts','Go, be good company, and eat what is halal','Go, but don’t speak'],answer:1,why:'Keeping family ties is part of the faith. You can choose what you eat.'},
   {type:'tf',q:'You must buy a separate set of pans to live with non-Muslim family.',answer:false,why:'Washing shared dishes is enough.'}
  ]),
  L('fiqh-food','Is this halal to eat?','Meat, labels and eating out',5,'restaurant',null,[
   {type:'read',title:'Start from “yes”',body:'Food is allowed unless there is a reason it isn’t. Vegetables, fruit, grains, eggs, dairy and fish are the easy part.\n\nThe Quran forbids pork, blood, animals that died without slaughter, and anything dedicated to other than Allah. Alcohol is forbidden too.',src:'Quran 5:3'},
   {type:'read',title:'Meat from the supermarket',body:'The Quran allows the food of the People of the Book, meaning Jews and Christians.',src:'Quran 5:5',differ:'Scholars disagree on whether ordinary supermarket meat in the UK meets the conditions, because of how animals are slaughtered and by whom. Many Muslims buy only halal-certified meat. Kosher meat is accepted by many scholars.'},
   {type:'read',title:'When a Muslim serves you meat',body:'People asked the Prophet ﷺ about meat brought by new Muslims, not knowing if Allah’s name had been said over it. He told them to say Allah’s name themselves and eat.\n\nSo you don’t need to question your host.',src:'Sahih al-Bukhari 2057'},
   {type:'read',title:'Reading a label',body:'Look for gelatine (often from pork or beef), lard, and wine or spirits in sauces and desserts. “Suitable for vegetarians” rules out the animal ingredients, but not alcohol.',differ:'Scholars differ on tiny traces, such as vanilla extract made with alcohol, and on ingredients that have been completely changed. Ask your teacher if it affects food you eat often.'},
   {type:'choice',q:'A Muslim friend serves chicken at dinner. What did the Prophet ﷺ teach in a similar case?',options:['Ask for the receipt','Say Allah’s name and eat','Refuse politely'],answer:1,why:'He told people to mention Allah’s name and eat.'},
   {type:'tf',q:'“Suitable for vegetarians” always means there is no alcohol in it.',answer:false,why:'It only tells you about animal ingredients. Check the label for wine or spirits.'}
  ]),
  L('fiqh-ill','When you’re ill or disabled','Prayer, wudu and fasting that fit your body',5,'medkit',['health'],[
   {type:'read',title:'Pray the way you can',body:'A man with a painful condition asked the Prophet ﷺ how to pray. He said: standing, and if you can’t, sitting, and if you can’t, on your side.\n\nA chair is fine. Bow your head for rukūʿ, and a little lower for sujūd.',src:'Sahih al-Bukhari 1117'},
   {type:'read',title:'If water would harm you',body:'If water would make you ill, slow your healing, or isn’t available, you can do tayammum: a dry purification with clean earth.\n\nTouch clean earth with your palms, then wipe your face and your hands.',src:'Sahih al-Bukhari 338',differ:'Some schools wipe up to the elbows and use two touches. They also differ on whether stone or a dusty wall is enough. A nurse, chaplain or teacher can help you in hospital.'},
   {type:'read',title:'Fasting and illness',body:'If fasting would harm you, you’re excused. You make up the days when you’re well. If the illness won’t get better, you feed a person in need for each day instead.',src:'Quran 2:184',tip:'Never stop or change prescribed medicine to fast. Talk to your doctor or pharmacist before Ramadan.'},
   {type:'read',title:'This is not second best',body:'Using these allowances is worship, not a shortcut. The Prophet ﷺ said the religion is easy.',src:'Sahih al-Bukhari 39'},
   {type:'choice',q:'Standing for prayer makes you dizzy and you might fall. What do you do?',options:['Sit and pray','Skip the prayer','Stand anyway'],answer:0,why:'Pray sitting if you can’t stand safely. It is a full prayer.'},
   {type:'choice',q:'Your doctor says fasting is unsafe for you this year. You are…',options:['Sinning if you don’t fast','Excused','Allowed to fast only half of each day'],answer:1,why:'Illness is an excuse named in the Quran itself.'}
  ]),
  L('fiqh-period','Periods, prayer and fasting','What pauses, what doesn’t, and what to make up',5,'flower',['sister'],[
   {type:'read',title:'What pauses',body:'During your period you don’t pray and you don’t fast. The same goes for bleeding after birth.\n\nYou don’t make up the prayers. You do make up the days of fasting.',src:'Sahih Muslim 335'},
   {type:'read',title:'What carries on',body:'Dua, dhikr, listening to Quran, learning and charity all carry on. You are not cut off from Allah.',differ:'Scholars differ on reciting the Quran from memory during a period, and most say not to touch the printed Arabic Quran directly. Reading a translation or using an app is widely accepted.'},
   {type:'read',title:'When it ends',body:'Once the bleeding has stopped, take a full wash (ghusl) and start praying again from that prayer time. If you’re unsure it has ended, look for complete dryness or a clear white discharge.'},
   {type:'read',title:'Bleeding that isn’t a period',body:'A companion had bleeding that didn’t stop, and asked if she should give up prayer. The Prophet ﷺ said no, that is from a vein and is not a period. She should stop only for her usual period days, then wash and pray.',src:'Sahih al-Bukhari 228',tip:'Most scholars say to make wudu for each prayer time in this case. If the bleeding is new or heavy, see your GP as well.',differ:'Schools set different shortest and longest lengths for a period. If yours is irregular, a female teacher can help you work it out.'},
   {type:'choice',q:'You miss six days of Ramadan because of your period. What do you make up?',options:['The fasts, not the prayers','The prayers, not the fasts','Neither'],answer:0,why:'Fasts are made up later. Prayers are not.'},
   {type:'tf',q:'You can still make dua during your period.',answer:true,why:'Dua and remembrance are open to you at all times.'}
  ]),
  L('fiqh-travel','Praying when you travel','Shorter prayers, joined prayers and planes',5,'airplane',['travel'],[
   {type:'read',title:'Four becomes two',body:'On a journey, Dhuhr, ʿAṣr and ʿIshāʾ go from four rakʿahs to two. Fajr stays two and Maghrib stays three.\n\nThe Prophet ﷺ called this a gift from Allah, and told people to accept it.',src:'Sahih Muslim 686'},
   {type:'read',title:'Joining two prayers',body:'When he travelled, the Prophet ﷺ sometimes prayed Dhuhr and ʿAṣr together, and Maghrib and ʿIshāʾ together.\n\nFajr is never joined with another prayer.',src:'Sahih Muslim 704',differ:'The Mālikī, Shāfiʿī and Ḥanbalī schools allow joining on a journey. The Ḥanafī school allows it only during Hajj, so Ḥanafīs pray each one in its own time.'},
   {type:'read',title:'How far, and for how long?',body:'Many scholars count a journey as roughly 80 km (50 miles) or more from your town. Your daily commute inside your own city doesn’t count.',differ:'If you plan to stay in one place, most schools say you go back to full prayers from about four days. The Ḥanafī school says fifteen days.'},
   {type:'read',title:'On a plane or train',body:'Pray standing and facing the qibla if you safely can. If you can’t, and the prayer time will end before you arrive, pray in your seat as best you can.\n\nIf you will land with time left, wait and pray properly then.',tip:'Some scholars advise repeating an obligatory prayer that was done in your seat. Ask your teacher.'},
   {type:'choice',q:'On a long journey, how many rakʿahs is Maghrib?',options:['One','Two','Three'],answer:2,why:'Maghrib is always three. Only the four-rakʿah prayers are shortened.'},
   {type:'choice',q:'Which pair can be joined on a journey, in the schools that allow it?',options:['Fajr and Dhuhr','Dhuhr and ʿAṣr','ʿAṣr and Maghrib'],answer:1,why:'Dhuhr goes with ʿAṣr, and Maghrib with ʿIshāʾ.'}
  ]),
  L('fiqh-fast','What breaks a fast?','And what doesn’t',4,'moon',null,[
   {type:'read',title:'The basics',body:'From dawn (Fajr) to sunset (Maghrib) you don’t eat, drink or have sex. You make the intention to fast in your heart before dawn.',src:'Quran 2:187',differ:'The Ḥanafī school allows the intention for a Ramadan fast to be made later in the morning if you haven’t eaten.'},
   {type:'read',title:'If you forget and eat',body:'Stop when you remember, and carry on fasting. Your fast still counts. The Prophet ﷺ said it was Allah who fed you.',src:'Sahih al-Bukhari 1933'},
   {type:'read',title:'What doesn’t break it',body:'Swallowing your own saliva, showering, a wet dream, or brushing your teeth, as long as you don’t swallow anything.',differ:'Scholars differ on inhalers, eye and ear drops, and some injections. If you need medicine, take it, and ask a teacher about the fast afterwards.'},
   {type:'read',title:'If you break it',body:'If you had a valid reason, such as illness or travel, you make up the day later. If you broke it on purpose without a reason, ask forgiveness and speak to a teacher about what is due.',tip:'In your first Ramadan, prepare early. Practise with a few single days before it starts.'},
   {type:'choice',q:'At 2pm you absent-mindedly drink some water, then remember you’re fasting. What now?',options:['The day is lost, so eat','Stop and carry on fasting','Fast two extra days'],answer:1,why:'Eating or drinking from forgetfulness doesn’t break the fast.'},
   {type:'tf',q:'Brushing your teeth always breaks the fast.',answer:false,why:'It doesn’t, as long as you don’t swallow anything.'}
  ])
 ]
};
