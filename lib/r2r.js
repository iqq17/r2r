// Revert 2 Reality: contact details, daily reflections and the Library and dua articles.
// Articles are written for this app in plain English for reverts and people exploring Islam.
// Mainstream Sunni, with "ask your local teacher" where scholars differ. Each claim from the Quran or hadith names its source.
// Article shape: { id, title, sub, shelf, mins, color, body:[ {h?:'Heading', p:'Paragraph'} | {q:'Quote', src:'Quran 2:186'} | {list:['…']} ] }

export const R2R_INFO={
 name:'Revert 2 Reality',
 tagline:'Serving the community since 1997',
 site:'https://revert2reality.co.uk',siteLabel:'revert2reality.co.uk',
 email:'info@revert2reality.co.uk',
 phone:'07976 807268',tel:'tel:07976807268',
 social:[['logo-instagram','https://www.instagram.com/revert2reality'],['logo-facebook','https://www.facebook.com/revert2reality'],['logo-twitter','https://twitter.com/revert2reality']],
};

// One shows each day, in order.
export const REFLECTIONS=[
 {q:'So remember Me, and I will remember you.',src:'Quran 2:152'},
 {q:'Indeed, with hardship comes ease.',src:'Quran 94:6'},
 {q:'Allah does not burden a soul beyond what it can bear.',src:'Quran 2:286'},
 {q:'Truly, in the remembrance of Allah hearts find rest.',src:'Quran 13:28'},
 {q:'When My servants ask you about Me, I am near. I answer the call of the one who calls on Me.',src:'Quran 2:186'},
 {q:'Do not lose hope in the mercy of Allah. Allah forgives all sins.',src:'Quran 39:53'},
 {q:'He is with you wherever you are.',src:'Quran 57:4'},
 {q:'The deeds most loved by Allah are the ones done regularly, even if they are small.',src:'Sahih al-Bukhari 6464'},
 {q:'Make things easy and do not make them hard. Give good news and do not drive people away.',src:'Sahih al-Bukhari 69'},
 {q:'Islam began as something strange, and it will return to being strange. So good news to the strangers.',src:'Sahih Muslim 145'},
 {q:'Allah does not look at your faces or your wealth. He looks at your hearts and your deeds.',src:'Sahih Muslim 2564'},
 {q:'A good word is charity.',src:'Sahih al-Bukhari 2989'},
 {q:'None of you truly believes until he loves for his brother what he loves for himself.',src:'Sahih al-Bukhari 13'},
 {q:'Call on Me, and I will answer you.',src:'Quran 40:60'},
];
export const reflectionFor=(date=new Date())=>REFLECTIONS[Math.floor(date.getTime()/864e5)%REFLECTIONS.length];

// The eight daily duas, in the order of a day. Ids are from lib/duas.js.
export const DAILY_DUAS=[
 {id:'wake',label:'Waking up',icon:'sunny-outline',color:'#FCE3C8'},
 {id:'toiletIn',label:'Entering the bathroom',icon:'enter-outline',color:'#DCEBF5'},
 {id:'toiletOut',label:'Leaving the bathroom',icon:'exit-outline',color:'#E4F1E4'},
 {id:'home',label:'Leaving home',icon:'walk-outline',color:'#F6DCE0'},
 {id:'homeIn',label:'Entering home',icon:'home-outline',color:'#E9E1F5'},
 {id:'eat',label:'Before eating',icon:'restaurant-outline',color:'#FBEFC4'},
 {id:'ate',label:'After eating',icon:'checkmark-circle-outline',color:'#D9F0EC'},
 {id:'sleep',label:'Before sleep',icon:'moon-outline',color:'#DDE3F6'},
];

const A=[
 // ---------- From the journeys: exploring, supporting, Friday ----------
 {id:'believe',title:'What do Muslims believe?',sub:'The heart of Islam in plain English',shelf:'start',mins:5,color:'#DCEBF5',body:[
  {p:'You don’t need to know anything before you read this, and nothing here asks you to decide anything.'},
  {h:'One God',p:'Muslims believe in one God, who made everything and who hears each of us directly. Allah is the Arabic word for God. Arabic-speaking Christians use it too.'},
  {q:'Say: He is Allah, the One.',src:'Quran 112:1'},
  {h:'A line of messengers',p:'Muslims believe God sent guides to every people, including Noah, Abraham, Moses and Jesus. Muhammad ﷺ is the last of them.'},
  {h:'A book',p:'The Quran is the message Muslims believe was given to him. It speaks about mercy, justice, family, nature and what happens after we die.'},
  {h:'A life with meaning',p:'Muslims believe this life matters, that we are accountable for how we live it, and that God’s mercy is greater than our mistakes.'},
  {h:'What it looks like day to day',list:['Short prayers five times a day.','Giving to people in need.','Fasting in the month of Ramadan.','Trying to be honest, patient and kind.']},
  {p:'If something here raises a question, ask it. No question is too small or too blunt.'},
 ]},
 {id:'loved-one',title:'What your loved one is going through',sub:'The first months as a new Muslim',shelf:'living',mins:5,color:'#F4EDD6',body:[
  {p:'You don’t have to share their faith to support them. Wanting to understand already helps.'},
  {h:'They are still the same person',p:'Becoming Muslim doesn’t erase their history, their humour or their love for you. Islam asks them to be good to their family, whatever their family believes.'},
  {q:'We have enjoined upon man goodness to his parents.',src:'Quran 29:8'},
  {h:'What may be changing',list:['They may step away to pray for a few minutes, five times a day.','They may stop eating pork and drinking alcohol.','They may dress a little differently.','In Ramadan they may fast from dawn to sunset.']},
  {h:'What may be hard for them',p:'New Muslims can feel caught between two worlds: learning a lot quickly, worried about upsetting family, and not yet knowing many Muslims. Some people are quiet about it because they fear a bad reaction.'},
  {h:'Things that help',list:['Ask “what does that mean to you?” before you ask “why?”','Keep inviting them. Let them choose what they join in with.','Offer one thing on the table they can eat.','Tell them you still love them. They may be wondering.']},
  {h:'If you’re worried',p:'It’s fine to have questions of your own, and to feel sad or unsure. If you’re worried that someone is being pressured or isolated, trust that feeling and talk to somebody. Revert 2 Reality speaks to families too.'},
 ]},
 {id:'first-jumuah',title:'What happens at Jumuʿah',sub:'Your first Friday prayer, in four steps',shelf:'living',mins:3,color:'#F6DCE0',body:[
  {step:1,h:'Arrive a little early',p:'Make wudu at home if you can, and wear something clean and modest. Take your shoes off at the door and put your phone on silent.'},
  {step:2,h:'Listen to the khutbah',p:'A short talk, often in English and Arabic. Sit and listen quietly.'},
  {step:3,h:'Pray two rakʿahs together',p:'Led by the imam, in place of Dhuhr. Just follow what others do.'},
  {step:4,h:'For sisters',p:'You’re welcome to go, but it isn’t required. You can pray Dhuhr at home instead. Ring ahead if you’d like to check there is a sisters’ space.'},
  {q:'The best day on which the sun has risen is Friday.',src:'Sahih Muslim 854'},
  {h:'Nervous about going alone?',p:'Ask if someone from R2R can meet you there.',wa:'As-salamu alaykum, I’d like to go to Jumuʿah for the first time. Could someone from R2R meet me there?'},
 ]},
 // ---------- Devotions: dua guides ----------
 {id:'how-dua',title:'How to make dua',sub:'Talking to Allah, in your own words',shelf:'dua',mins:4,color:'#F6DCE0',body:[
  {p:'Dua means calling on Allah: asking, thanking, or simply telling Him what is on your heart. You don’t need Arabic, a special place or the right words. Allah hears every language.'},
  {q:'When My servants ask you about Me, I am near. I answer the call of the one who calls on Me.',src:'Quran 2:186'},
  {h:'A simple way to begin',list:['Begin by praising Allah, for example “Alḥamdulillāh”, all praise is for Allah.','Send blessings on the Prophet ﷺ, for example “Allāhumma ṣalli ʿalā Muḥammad”.','Ask for what you need, big or small, for this life and the next.','Ask for others too: your family, friends and those who are struggling.','End by praising Allah and sending blessings on the Prophet ﷺ again.']},
  {h:'Helpful habits',list:['Raise your hands, palms up, if you like. The Prophet ﷺ often did.','Be sincere and focused. Mean what you ask.','Ask with certainty that Allah will answer.','Keep asking. Don’t give up because an answer seems slow.']},
  {q:'The dua of any of you is answered as long as he is not impatient and says, “I prayed but I was not answered.”',src:'Sahih al-Bukhari 6340'},
  {h:'How dua is answered',p:'An answer can come in three ways: Allah gives you what you asked for, keeps a harm away from you instead, or saves the reward for you in the next life (Musnad Aḥmad 11133). No sincere dua is wasted.'},
 ]},
 {id:'best-times',title:'Best times to make dua',sub:'Moments when duas are especially answered',shelf:'dua',mins:3,color:'#E9E1F5',body:[
  {p:'You can make dua at any moment. The Quran and the Prophet ﷺ also point to special times when it is especially likely to be answered.'},
  {h:'The last third of the night',p:'Allah descends to the lowest heaven in the last third of every night and says, “Who is calling on Me, so that I may answer him?” (Sahih al-Bukhari 1145). Even a few minutes before Fajr counts.'},
  {h:'In sujud',p:'“The closest a servant is to his Lord is when he is in prostration, so make plenty of dua then” (Sahih Muslim 482). You can ask in your own language in voluntary prayers. For obligatory prayers, ask your local teacher what your school advises.'},
  {h:'Between the adhan and the iqamah',p:'A dua made between the call to prayer and the start of the prayer is not turned away (Sunan Abi Dawud 521).'},
  {h:'On Friday',p:'There is an hour on Friday when a Muslim who asks Allah for good is given it (Sahih al-Bukhari 935). Many scholars look for it in the last hour before Maghrib.'},
  {h:'While fasting and when breaking the fast',p:'The dua of a fasting person is not rejected (Sunan Ibn Mājah 1752, Tirmidhi 3598).'},
  {h:'When it rains, when travelling and when you are wronged',p:'These are all times named in the hadith as especially answered. Keep a few duas ready for them.'},
 ]},

 // ---------- Library: start here ----------
 {id:'what-islam',title:'What is Islam?',sub:'The heart of the faith in a few minutes',shelf:'start',mins:4,color:'#F6DCE0',body:[
  {p:'Islam means peace that comes from submitting to God. A Muslim is someone who chooses to live in surrender to Him, the One God of Abraham, Moses and Jesus.'},
  {h:'One God',p:'At its heart is tawḥīd: God is One, with no partner, child or equal. He alone created everything, and He alone deserves worship. In Arabic, God is called Allah.'},
  {q:'Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, and there is none comparable to Him.',src:'Quran 112:1–4'},
  {h:'A long line of messengers',p:'Muslims believe God sent prophets to every people, including Noah, Abraham, Moses and Jesus, peace be upon them. Muhammad ﷺ is the last of them, and the Quran is the final revelation.'},
  {h:'A whole way of life',p:'Islam shapes worship, character and everyday life: how you pray, eat, treat your family and neighbours, earn money and handle hardship. You grow into it step by step.'},
 ]},
 {id:'allah',title:'Who is Allah?',sub:'Getting to know your Lord',shelf:'start',mins:4,color:'#FCE3C8',body:[
  {p:'Allah is the Arabic name for the one true God. Arabic-speaking Christians and Jews use the same word. He is the Creator of everything, and nothing is like Him.'},
  {h:'Known through His names',p:'Allah describes Himself in the Quran with beautiful names, such as Ar-Raḥmān (the Most Merciful), Al-Ghafūr (the Forgiving), Al-Wadūd (the Loving) and As-Samīʿ (the All-Hearing). Learning them is one of the best ways to come to know Him.'},
  {q:'My mercy encompasses all things.',src:'Quran 7:156'},
  {h:'Close to you',p:'You don’t need a priest or go-between. Allah hears you directly, whenever you call on Him, in any language.'},
  {q:'We are closer to him than his jugular vein.',src:'Quran 50:16'},
 ]},
 {id:'prophet',title:'The Prophet Muhammad ﷺ',sub:'The man who brought the message',shelf:'start',mins:5,color:'#E4F1E4',body:[
  {p:'Muhammad ﷺ was born in Makkah around 570 CE. Before prophethood he was known as al-Amīn, the trustworthy. At forty, he received the first revelation from the angel Jibrīl in the cave of Ḥirāʾ.'},
  {h:'His character',p:'His wife ʿĀʾishah said his character was the Quran (Sahih Muslim 746). He was gentle with children, patient with people who hurt him, mended his own clothes and helped at home.'},
  {q:'We have not sent you except as a mercy to the worlds.',src:'Quran 21:107'},
  {h:'Why Muslims say ﷺ',p:'After his name Muslims say “ṣallallāhu ʿalayhi wa sallam”, may Allah send blessings and peace on him. The symbol ﷺ is a short way of writing it.'},
  {h:'Following his example',p:'His sayings and actions, called the Sunnah, show how to live the Quran day to day: how to pray, eat, speak and treat others.'},
 ]},
 {id:'quran-intro',title:'The Quran',sub:'The words of Allah',shelf:'start',mins:4,color:'#DCEBF5',body:[
  {p:'Muslims believe the Quran is the word of Allah, revealed to the Prophet Muhammad ﷺ over 23 years. It has 114 surahs (chapters) and has been memorised and passed on, unchanged, ever since.'},
  {h:'Reading it as a revert',list:['Start with a translation in your own language. That is fine and encouraged.','Short surahs at the end, like Al-Ikhlāṣ, Al-Falaq and An-Nās, are a good place to begin.','Learning to read Arabic takes time. Every letter brings reward, and struggling with it brings double (Sahih Muslim 798).']},
  {q:'This is the Book about which there is no doubt, a guidance for those who are mindful of Allah.',src:'Quran 2:2'},
 ]},
 // ---------- Library: beliefs ----------
 {id:'iman',title:'The six pillars of faith',sub:'What every Muslim believes',shelf:'beliefs',mins:4,color:'#E9E1F5',body:[
  {p:'When the angel Jibrīl asked the Prophet ﷺ about faith (īmān), he answered with six things (Sahih Muslim 8):'},
  {list:['Belief in Allah, the One God.','Belief in His angels.','Belief in His books, including the Torah, the Psalms, the Gospel and the Quran.','Belief in His messengers, from Adam to Muhammad ﷺ.','Belief in the Last Day, when everyone will be raised and judged.','Belief in qadar: that Allah knows and decrees all things, good and bad.']},
  {p:'You don’t need to understand every detail at once. Faith grows as you learn, pray and reflect.'},
 ]},
 {id:'pillars',title:'The five pillars of Islam',sub:'The foundations of practice',shelf:'beliefs',mins:4,color:'#FBEFC4',body:[
  {q:'Islam is built on five: bearing witness that there is no god but Allah and that Muhammad is His Messenger, establishing prayer, paying zakāh, the pilgrimage, and fasting in Ramadan.',src:'Sahih al-Bukhari 8'},
  {list:['Shahādah: the declaration of faith.','Ṣalāh: five daily prayers.','Zakāh: giving a set share of your savings to those in need each year.','Ṣawm: fasting from dawn to sunset in the month of Ramadan.','Ḥajj: the pilgrimage to Makkah, once in a lifetime for those who are able.']},
  {p:'Take them one at a time. Most reverts start with the prayer and grow from there.'},
 ]},
 {id:'afterlife',title:'Life after death',sub:'What happens when we die',shelf:'beliefs',mins:4,color:'#D9F0EC',body:[
  {p:'Muslims believe this life is a test and a journey. Death is not the end but a passage to what comes next.'},
  {q:'Every soul will taste death, and you will only be given your full reward on the Day of Resurrection.',src:'Quran 3:185'},
  {h:'The Day of Judgement',p:'Everyone will be raised and shown their deeds. Allah is perfectly just and immensely merciful. Even the smallest good is not lost (Quran 99:7).'},
  {h:'Hope, not fear alone',p:'Paradise is described as beyond imagination, and Allah’s mercy outweighs His anger (Sahih al-Bukhari 3194). A believer lives between hope and healthy fear.'},
 ]},
 // ---------- Library: living as a Muslim ----------
 {id:'fresh-start',title:'Your shahada, a fresh start',sub:'What changes, and what doesn’t',shelf:'living',mins:3,color:'#F6DCE0',body:[
  {p:'When you take your shahada, your past sins are wiped away (Sahih Muslim 121). You begin with a clean slate.'},
  {h:'Go gently',list:['You don’t have to learn everything at once. Start with the prayer.','You don’t need to change your name.','Keep being kind to your family. Islam asks you to honour your parents (Quran 31:14–15).','Find a teacher or a revert circle you trust.']},
  {q:'Allah does not burden a soul beyond what it can bear.',src:'Quran 2:286'},
 ]},
 {id:'family',title:'Telling your family',sub:'When and how to share the news',shelf:'living',mins:4,color:'#FCE3C8',body:[
  {p:'There is no single right time. Some reverts tell family straight away, others wait until they feel settled. Your safety and peace of mind matter.'},
  {h:'Tips from other reverts',list:['Pick a calm moment, not a family argument or a big occasion.','Lead with what hasn’t changed: you still love them.','Expect questions, and some worry. Give them time.','Show it in your character more than in debates.','Keep visiting, helping and showing up.']},
  {q:'We have enjoined upon man goodness to his parents.',src:'Quran 29:8'},
  {p:'If you feel unsafe or pressured, please talk to the Revert 2 Reality team. You are not alone.'},
 ]},
 {id:'community',title:'Finding your community',sub:'You don’t have to do this alone',shelf:'living',mins:3,color:'#E4F1E4',body:[
  {p:'Many reverts say the hardest part is loneliness. Finding good company makes everything easier.'},
  {list:['Visit your local masjid at Jumuʿah and introduce yourself.','Join a revert circle or class. Revert 2 Reality runs regular meet-ups.','Look for sisters’ or brothers’ groups.','Be patient with born Muslims. Not everyone knows how to welcome a revert.']},
  {q:'The believers are but brothers.',src:'Quran 49:10'},
 ]},
 {id:'halal',title:'Halal food made simple',sub:'What you can and can’t eat',shelf:'living',mins:3,color:'#DCEBF5',body:[
  {p:'Most food is halal (permitted). The Quran names a few things to avoid (Quran 5:3):'},
  {list:['Pork and anything made from it, like gelatine from pigs.','Alcohol and other intoxicants (Quran 5:90).','Meat not slaughtered in the Islamic way, and blood.']},
  {p:'Fish, fruit, vegetables, grains and dairy are halal. When in doubt, check the label for a halal mark, or ask. Scholars differ on some details, such as meat from Christians and Jews, so ask your local teacher.'},
 ]},
 {id:'ramadan',title:'Your first Ramadan',sub:'What to expect',shelf:'living',mins:4,color:'#FBEFC4',body:[
  {p:'Ramadan is the ninth month of the Islamic calendar. Muslims fast from dawn (Fajr) until sunset (Maghrib), with no food, drink or intimacy.'},
  {q:'Fasting has been prescribed for you as it was prescribed for those before you, so that you may become mindful of Allah.',src:'Quran 2:183'},
  {h:'Practical tips',list:['Eat suḥūr, a meal before dawn. There is blessing in it (Sahih al-Bukhari 1923).','Break your fast with dates and water if you can.','The ill, travellers, and women who are pregnant, nursing or on their period don’t fast and make it up later.','Go to the masjid for ifṭār. It’s a lovely way to meet people.']},
 ]},
 // ---------- Library: soul searching ----------
 {id:'why-here',title:'Why are we here?',sub:'The purpose of life',shelf:'soul',mins:3,color:'#E9E1F5',body:[
  {p:'Everyone asks it at some point. The Quran gives a clear answer:'},
  {q:'I did not create jinn and mankind except to worship Me.',src:'Quran 51:56'},
  {p:'In Islam, worship is more than prayer. Kindness, honest work, caring for family and even a smile can be worship when done for Allah (Sahih Muslim 1006). Life becomes meaningful in every small moment.'},
  {h:'A test, with a purpose',p:'This life is a test of how we live and how we treat others (Quran 67:2). Hardship is not a sign Allah has forgotten you. It can be a way back to Him.'},
 ]},
 {id:'signs',title:'Is God real?',sub:'Signs for those who reflect',shelf:'soul',mins:4,color:'#D9F0EC',body:[
  {p:'The Quran invites you to look and think, not to switch off your mind. It points again and again to signs in the world around you.'},
  {q:'In the creation of the heavens and the earth, and the alternation of the night and the day, are signs for people of understanding.',src:'Quran 3:190'},
  {h:'Questions worth sitting with',list:['Why is there something rather than nothing?','Why does the universe follow precise laws?','Where do our sense of right and wrong, and our longing for meaning, come from?']},
  {p:'Many reverts describe a slow sense of recognition, as if something they always knew became clear. Take your time. Sincere searching is itself a good thing.'},
 ]},
 {id:'jesus',title:'Jesus in Islam',sub:'A prophet Muslims love',shelf:'soul',mins:4,color:'#F6DCE0',body:[
  {p:'Muslims love and honour Jesus (ʿĪsā), peace be upon him. Believing in him is part of Islam.'},
  {list:['He was born miraculously to the Virgin Mary (Maryam), who has a whole surah named after her.','He performed miracles by Allah’s permission (Quran 3:49).','He is the Messiah and a great messenger, but not God or the son of God (Quran 5:75).','Muslims believe he was raised up to Allah and will return before the end of time.']},
  {q:'Indeed, the example of Jesus to Allah is like that of Adam. He created him from dust, then said to him, “Be,” and he was.',src:'Quran 3:59'},
 ]},
 {id:'convert',title:'How to become a Muslim',sub:'Saying the shahada',shelf:'soul',mins:3,color:'#FCE3C8',body:[
  {p:'Becoming Muslim is simple. You sincerely believe, then say the shahada:'},
  {q:'Ashhadu an lā ilāha illallāh, wa ashhadu anna Muḥammadan rasūlullāh. I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.',src:'The shahada'},
  {p:'You can say it alone, but many people like to say it with witnesses, at a masjid or with the Revert 2 Reality team, so they have support from day one. Get in touch whenever you’re ready, or if you just want to talk.'},
 ]},
];
export const ARTICLES=A;
export const articleById=id=>A.find(a=>a.id===id);
export const SHELVES=[
 {id:'start',title:'Start here',sub:'The basics, in plain words'},
 {id:'beliefs',title:'Beliefs',sub:'What Muslims believe'},
 {id:'living',title:'Living as a Muslim',sub:'Everyday life, step by step'},
 {id:'soul',title:'Soul searching',sub:'Big questions, honest answers'},
];
export const shelfArticles=id=>A.filter(a=>a.shelf===id);
