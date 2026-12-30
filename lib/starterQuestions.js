// Questions and answers that ship inside the app, so the Ask section is useful on day one and works offline.
// When the community database is connected, its published questions are shown as well.
// Each answer is general guidance with its source. Have a teacher review any change.

const Q=(id,category,question,body,src)=>({id:`starter-${id}`,category,question,display_name:null,created_at:null,is_featured:id==='begin',answerCount:1,
 answers:[{id:`starter-${id}-a`,display_name:'From the app guide',body,src,created_at:null}]});

export const STARTER_QUESTIONS=[
 Q('begin','First steps','Where should I begin after taking my shahada?','Start with three things: what you believe, how to wash for prayer (wudu), and how to pray. The Path in this app goes in that order, a few minutes at a time.\n\nThen find one local mosque or teacher you feel comfortable with. You don’t need to change your whole life this week. Small, regular steps are the ones Allah loves most.','Sahih al-Bukhari 6464'),
 Q('parents','Family','My parents don’t want me to pray. What should I do?','Stay kind, and keep praying. The Quran tells us not to obey parents if they ask us to leave our faith, but to keep treating them well.\n\nPray somewhere quiet, keep it short and don’t argue about it. Let them see you are more patient and helpful than before. If you are being threatened or feel unsafe, your safety comes first. Contact Revert 2 Reality or someone you trust, and call 999 in an emergency.','Quran 31:15'),
 Q('tell','Family','Do I have to tell my family that I became Muslim?','No. Your faith is real whether or not other people know. Many people wait until they feel settled, and some wait longer because it isn’t safe.\n\nWhen you do tell them, choose a calm moment and start with what hasn’t changed: you still love them.'),
 Q('sitting','Prayer','Can I pray sitting down?','If you can’t stand because of illness, pain or a disability, yes. The Prophet ﷺ said to pray standing, and if you can’t, sitting, and if you can’t, on your side.\n\nIf you are able to stand, obligatory prayers are done standing. Being at work or feeling shy isn’t a reason to sit, so look for a quiet spot instead.','Sahih al-Bukhari 1117'),
 Q('surahs','Prayer','I only know a few words of Arabic. Can I still pray?','Yes. Start now with what you know. Learn Al-Fātiḥah first, line by line. Until you have it, scholars say you can use short praises such as Subḥāna-llāh, Al-ḥamdu lillāh and Allāhu akbar in its place.\n\nPraying in a group behind an imam also helps, because you follow along.','Sunan Abi Dawud 832'),
 Q('late','Prayer','I slept through Fajr. Have I missed it?','Pray it as soon as you wake up. The Prophet ﷺ said that whoever forgets a prayer should pray it when they remember, and nothing else is needed.\n\nTry a second alarm away from your bed, and an earlier night when you can.','Sahih al-Bukhari 597'),
 Q('forgot','Fasting','I forgot and ate while fasting. Is my fast broken?','No. Stop when you remember and carry on. The Prophet ﷺ said that a person who eats or drinks from forgetfulness should complete their fast, because it was Allah who fed them.','Sahih al-Bukhari 1933'),
 Q('medicine','Fasting','I take daily medicine. Do I have to fast?','Don’t stop or change your medicine. The Quran excuses people who are ill. Speak to your doctor or pharmacist first, because sometimes the times can be moved to before dawn and after sunset.\n\nIf fasting would harm you, you make up the days when you’re well. If you won’t recover, you feed a person in need for each day.','Quran 2:184'),
 Q('name','First steps','Do I need to change my name?','No. You can keep your name. The Prophet ﷺ changed names that had a bad meaning, so that is the main reason to change one. Many reverts keep their name for life, and some add a Muslim name that friends use.','Sahih Muslim 2139'),
 Q('sins','First steps','I’ve done things I’m ashamed of. Can I really start again?','Yes. The Prophet ﷺ said that accepting Islam wipes away what came before it. You don’t confess to a person. You turn to Allah directly.\n\nIf you slip after becoming Muslim, turn back again. The Quran says not to lose hope in His mercy.','Sahih Muslim 121'),
 Q('christmas','Family','Can I spend Christmas Day with my family?','Keeping up family ties and being kind to them is part of Islam. Joining in religious worship from another faith is not something Muslims do.\n\nScholars differ on things in between, like a family meal on the day. Speak to a local teacher who knows your situation.','Quran 60:8'),
 Q('alone','First steps','I don’t know any Muslims. How do I meet some?','Friday prayer is an easy first visit. You can also ring a mosque before you go and say you’re new, so someone looks out for you. Ask if they have a revert group.\n\nYou can also contact Revert 2 Reality from the Home tab. You don’t have to do this on your own.'),
];

export const findStarter=id=>STARTER_QUESTIONS.find(q=>q.id===id);
export const searchStarters=({search='',category='All'}={})=>{
 const t=search.trim().toLowerCase();
 return STARTER_QUESTIONS.filter(q=>(category==='All'||q.category===category)&&(!t||`${q.question} ${q.answers[0].body}`.toLowerCase().includes(t)));
};
