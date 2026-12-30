// The 114 surahs of the Quran, in order: [transliterated name, English meaning, number of verses, Arabic name].
// Verse counts follow the standard Ḥafṣ numbering used by quran.com.
const S=[
 ['Al-Fātiḥah','The Opening',7,'الفاتحة'],['Al-Baqarah','The Cow',286,'البقرة'],['Āl ʿImrān','The Family of ʿImrān',200,'آل عمران'],['An-Nisāʾ','The Women',176,'النساء'],
 ['Al-Māʾidah','The Table Spread',120,'المائدة'],['Al-Anʿām','The Cattle',165,'الأنعام'],['Al-Aʿrāf','The Heights',206,'الأعراف'],['Al-Anfāl','The Spoils of War',75,'الأنفال'],
 ['At-Tawbah','The Repentance',129,'التوبة'],['Yūnus','Jonah',109,'يونس'],['Hūd','Hud',123,'هود'],['Yūsuf','Joseph',111,'يوسف'],
 ['Ar-Raʿd','The Thunder',43,'الرعد'],['Ibrāhīm','Abraham',52,'إبراهيم'],['Al-Ḥijr','The Rocky Tract',99,'الحجر'],['An-Naḥl','The Bee',128,'النحل'],
 ['Al-Isrāʾ','The Night Journey',111,'الإسراء'],['Al-Kahf','The Cave',110,'الكهف'],['Maryam','Mary',98,'مريم'],['Ṭā-Hā','Ta-Ha',135,'طه'],
 ['Al-Anbiyāʾ','The Prophets',112,'الأنبياء'],['Al-Ḥajj','The Pilgrimage',78,'الحج'],['Al-Muʾminūn','The Believers',118,'المؤمنون'],['An-Nūr','The Light',64,'النور'],
 ['Al-Furqān','The Criterion',77,'الفرقان'],['Ash-Shuʿarāʾ','The Poets',227,'الشعراء'],['An-Naml','The Ant',93,'النمل'],['Al-Qaṣaṣ','The Stories',88,'القصص'],
 ['Al-ʿAnkabūt','The Spider',69,'العنكبوت'],['Ar-Rūm','The Romans',60,'الروم'],['Luqmān','Luqman',34,'لقمان'],['As-Sajdah','The Prostration',30,'السجدة'],
 ['Al-Aḥzāb','The Confederates',73,'الأحزاب'],['Sabaʾ','Sheba',54,'سبأ'],['Fāṭir','The Originator',45,'فاطر'],['Yā-Sīn','Ya-Sin',83,'يس'],
 ['Aṣ-Ṣāffāt','Those Ranged in Ranks',182,'الصافات'],['Ṣād','Sad',88,'ص'],['Az-Zumar','The Groups',75,'الزمر'],['Ghāfir','The Forgiver',85,'غافر'],
 ['Fuṣṣilat','Explained in Detail',54,'فصلت'],['Ash-Shūrā','The Consultation',53,'الشورى'],['Az-Zukhruf','The Ornaments of Gold',89,'الزخرف'],['Ad-Dukhān','The Smoke',59,'الدخان'],
 ['Al-Jāthiyah','The Kneeling',37,'الجاثية'],['Al-Aḥqāf','The Wind-Curved Sandhills',35,'الأحقاف'],['Muḥammad','Muhammad',38,'محمد'],['Al-Fatḥ','The Victory',29,'الفتح'],
 ['Al-Ḥujurāt','The Rooms',18,'الحجرات'],['Qāf','Qaf',45,'ق'],['Adh-Dhāriyāt','The Winnowing Winds',60,'الذاريات'],['Aṭ-Ṭūr','The Mount',49,'الطور'],
 ['An-Najm','The Star',62,'النجم'],['Al-Qamar','The Moon',55,'القمر'],['Ar-Raḥmān','The Most Merciful',78,'الرحمن'],['Al-Wāqiʿah','The Inevitable Event',96,'الواقعة'],
 ['Al-Ḥadīd','The Iron',29,'الحديد'],['Al-Mujādilah','The Pleading Woman',22,'المجادلة'],['Al-Ḥashr','The Exile',24,'الحشر'],['Al-Mumtaḥanah','The Woman Tested',13,'الممتحنة'],
 ['Aṣ-Ṣaff','The Ranks',14,'الصف'],['Al-Jumuʿah','Friday',11,'الجمعة'],['Al-Munāfiqūn','The Hypocrites',11,'المنافقون'],['At-Taghābun','The Mutual Loss and Gain',18,'التغابن'],
 ['Aṭ-Ṭalāq','Divorce',12,'الطلاق'],['At-Taḥrīm','The Prohibition',12,'التحريم'],['Al-Mulk','The Sovereignty',30,'الملك'],['Al-Qalam','The Pen',52,'القلم'],
 ['Al-Ḥāqqah','The Reality',52,'الحاقة'],['Al-Maʿārij','The Ascending Stairways',44,'المعارج'],['Nūḥ','Noah',28,'نوح'],['Al-Jinn','The Jinn',28,'الجن'],
 ['Al-Muzzammil','The Enwrapped',20,'المزمل'],['Al-Muddaththir','The Cloaked',56,'المدثر'],['Al-Qiyāmah','The Resurrection',40,'القيامة'],['Al-Insān','Man',31,'الإنسان'],
 ['Al-Mursalāt','Those Sent Forth',50,'المرسلات'],['An-Nabaʾ','The Great News',40,'النبأ'],['An-Nāziʿāt','Those Who Pull Out',46,'النازعات'],['ʿAbasa','He Frowned',42,'عبس'],
 ['At-Takwīr','The Folding Up',29,'التكوير'],['Al-Infiṭār','The Cleaving',19,'الانفطار'],['Al-Muṭaffifīn','Those Who Give Short Measure',36,'المطففين'],['Al-Inshiqāq','The Splitting Open',25,'الانشقاق'],
 ['Al-Burūj','The Constellations',22,'البروج'],['Aṭ-Ṭāriq','The Night Visitor',17,'الطارق'],['Al-Aʿlā','The Most High',19,'الأعلى'],['Al-Ghāshiyah','The Overwhelming Event',26,'الغاشية'],
 ['Al-Fajr','The Dawn',30,'الفجر'],['Al-Balad','The City',20,'البلد'],['Ash-Shams','The Sun',15,'الشمس'],['Al-Layl','The Night',21,'الليل'],
 ['Aḍ-Ḍuḥā','The Morning Light',11,'الضحى'],['Ash-Sharḥ','The Relief',8,'الشرح'],['At-Tīn','The Fig',8,'التين'],['Al-ʿAlaq','The Clinging Clot',19,'العلق'],
 ['Al-Qadr','The Night of Decree',5,'القدر'],['Al-Bayyinah','The Clear Proof',8,'البينة'],['Az-Zalzalah','The Earthquake',8,'الزلزلة'],['Al-ʿĀdiyāt','The Chargers',11,'العاديات'],
 ['Al-Qāriʿah','The Striking Hour',11,'القارعة'],['At-Takāthur','The Rivalry in Increase',8,'التكاثر'],['Al-ʿAṣr','Time',3,'العصر'],['Al-Humazah','The Slanderer',9,'الهمزة'],
 ['Al-Fīl','The Elephant',5,'الفيل'],['Quraysh','Quraysh',4,'قريش'],['Al-Māʿūn','Small Kindnesses',7,'الماعون'],['Al-Kawthar','Abundance',3,'الكوثر'],
 ['Al-Kāfirūn','The Disbelievers',6,'الكافرون'],['An-Naṣr','The Help',3,'النصر'],['Al-Masad','The Palm Fibre',5,'المسد'],['Al-Ikhlāṣ','Sincerity',4,'الإخلاص'],
 ['Al-Falaq','The Daybreak',5,'الفلق'],['An-Nās','Mankind',6,'الناس'],
];
export const SURAHS=S.map(([name,en,ayahs,ar],i)=>({n:i+1,name,en,ayahs,ar}));
// Short surahs many reverts learn first, for the "start here" row.
export const STARTER_SURAHS=[1,112,113,114,108,103];

// Text and audio come from the free AlQuran Cloud API (api.alquran.cloud) and its audio CDN.
//   Arabic: quran-uthmani · Transliteration: en.transliteration · Translation: en.sahih (Saheeh International)
//   Audio: English translation read by Ibrahim Walk (en.walk), Arabic recitation by Mishary Alafasy (ar.alafasy)
export const QURAN_API='https://api.alquran.cloud/v1';
/* Preview builds read a few surahs from their own files, because the web preview can't reach the internet. */
export const surahTextUrl=n=>process.env.EXPO_PUBLIC_PREVIEW==='1'&&typeof document!=='undefined'?`q/${n}.json`:`${QURAN_API}/surah/${n}/editions/quran-uthmani,en.transliteration,en.sahih`;
export const ayahAudio=(edition,globalNumber)=>`https://cdn.islamic.network/quran/audio/${edition==='en.walk'?192:128}/${edition}/${globalNumber}.mp3`;
