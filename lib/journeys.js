// The four paths someone can choose, and the words each one sees on Home.
// Wording follows the R2R "screens and journeys" draft.
export const PATHS=[
 {id:'exploring',label:'I’m exploring Islam',short:'Exploring Islam',detail:'Curious, reading, asking questions',icon:'compass-outline',
  head:['Ask anything,','at your own pace.'],talk:['Ask a question, no pressure.','Sisters and brothers who have been where you are. In confidence, no expectations.'],
  strip:'Muslims pray five times a day. Today in',event:'Everyone welcome, Muslim or not',eventTitle:'Come and meet us',read:'believe',second:'tea'},
 {id:'new',label:'I’ve recently taken my Shahada',short:'Recently took my Shahada',detail:'New to praying and practising',icon:'heart-outline',
  head:['A good day to take','one small step.'],talk:['You’re never on your own.','Questions, worries or just a chat, in confidence.'],
  event:'Sisters and brothers',eventTitle:'This week at R2R',second:'mentor'},
 {id:'growing',label:'I’m growing in my faith',short:'Growing in my faith',detail:'Muslim for a while, keen to learn more',icon:'book-outline',
  head:['Keep going,','gently.'],talk:['You’re never on your own.','Questions, worries or just a chat, in confidence.'],
  event:'Sisters and brothers',eventTitle:'This week at R2R',second:'volunteer'},
 {id:'supporting',label:'I’m supporting someone',short:'Supporting someone',detail:'A friend, partner or family member',icon:'people-outline',
  head:['Thank you for','walking with them.'],talk:['Support for you, too.','Worried, unsure what to say, or just want to understand? Families are welcome to get in touch.'],
  strip:'Your loved one may pray at these times. Today in',event:'Family and friends welcome',eventTitle:'This week at R2R',read:'loved-one',second:'tea'},
];
// Choices saved by earlier versions of the app.
const OLD={year:'new',while:'growing'};
export const pathOf=s=>PATHS.find(p=>p.id===(OLD[s.journey]||s.journey))||PATHS[1];
export const practises=p=>p.id==='new'||p.id==='growing';

export const SECOND={
 tea:{label:'Visit for tea',text:'Salam, I’d like to visit the centre for tea. When is a good time?'},
 mentor:{label:'Request a mentor',text:'As-salamu alaykum, I’m new to Islam and I’d like to request a mentor please.'},
 volunteer:{label:'Volunteer with us',text:'As-salamu alaykum, I’d like to volunteer with R2R. How can I help?'},
};
export const CITIES=[{name:'London',lat:51.5074,lng:-.1278},{name:'Birmingham',lat:52.4862,lng:-1.8904},{name:'Manchester',lat:53.4808,lng:-2.2426},{name:'Leicester',lat:52.6369,lng:-1.1398}];

// "Something to try today", shown at the end of a lesson. Keyed by lesson id.
export const TRY_TODAY={
 'shahada-meaning':'Say the Shahada once, quietly, and think about what it means to you.',
 'shahada-after':'Tell Allah one thing you’re grateful for today, in your own words.',
 'first-days':'Choose one small habit for this week. Just one.',
 'tawhid':'Listen to Al-Ikhlāṣ once. It takes under a minute.',
 'six-articles':'Pick the belief you’d like to understand better, and write down one question about it.',
 'prophet':'Do one small kindness today, the way he would have.',
 'pillars-overview':'Look up today’s five prayer times in the Worship tab.',
 'pillars-rest':'Put aside a small amount for charity, even a few pence.',
 'wudhu-why':'Next time you wash your hands, pause and slow down for a moment.',
 'ghusl':'Read the steps through once more, so they feel familiar when you need them.',
 'five-prayers':'Notice when one prayer time begins today. Just notice it.',
 'pray-gradually':'Pray one prayer today with the guide open beside you.',
 'quran-what':'Read one short surah in English tonight.',
 'fatiha-meaning':'Listen to Al-Fātiḥah and follow along with the meaning.',
 'halal':'Check the label on one thing in your cupboard.',
 'character':'Smile at someone you don’t know.',
 'dua':'Ask Allah for one thing today, in your own words.',
 'family':'Send a kind message to someone in your family.',
 'masjid':'Find your nearest mosque on the map, and save it.',
 'questions-doubts':'Write down one question you’d like to ask a teacher.',
 'ram-why':'Think of one good habit you’d like to keep after Ramadan.',
 'ram-suhoor':'Set out some water and dates for tomorrow morning.',
 'ram-excused':'If fasting is hard for you, tell one person you trust.',
 'ram-taraweeh':'Pray two extra rakʿahs after ʿIshāʾ tonight, at home if you like.',
 'ram-ten':'Choose one night to stay up a little longer and make dua.',
 'ram-eid':'Ask a friend or your mosque where they pray on Eid.',
};
