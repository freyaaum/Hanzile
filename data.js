/* =====================================================================
   1. CHARACTER DATA
   [char, pinyin, tone(0=neutral), radical, strokes, grammar, context,
    pool, traditional, example, meaning, radicalPosition, hsk, life]

   pool  = which ANSWER pool: 'easy' | 'medium' | 'hard'
           (players can still GUESS any character at any level)
   radicalPosition = 'left'|'right'|'top'|'bottom'|'enclose'|'inside'|'whole'
   hsk   = HSK level of the example word. Blank on purpose until verified.
   life  = [where, Chinese text, English]  → "Where you'll see it" card
   To add a real photo later, put it in a folder next to this file and add
   its path to PHOTOS below, e.g.  '饭':'photos/canteen-menu.jpg'
   ===================================================================== */
const RAW=[
// ---------- EASY (16) ----------
['妈','mā',1,'女',6,'noun','family','easy','媽','妈妈','mom','left','',['WeChat','妈妈：吃饭了吗？','Mom: have you eaten?']],
['爸','bà',4,'父',8,'noun','family','easy','爸','爸爸','dad','top','',['WeChat','爸爸生日快乐！','Happy birthday, Dad!']],
['妹','mèi',4,'女',8,'noun','family','easy','妹','妹妹','younger sister','left','',['Chat','我妹妹在上海。','My younger sister is in Shanghai.']],
['姐','jiě',3,'女',8,'noun','family','easy','姐','姐姐','older sister','left','',['Restaurant','小姐姐，点餐！','Excuse me (to a young waitress), we\'d like to order!']],
['好','hǎo',3,'女',6,'adjective','quality','easy','好','你好','good','left','',['Everywhere','你好！','Hello!']],
['大','dà',4,'大',3,'adjective','size','easy','大','很大','big','whole','',['Campus','复旦大学','Fudan University']],
['小','xiǎo',3,'小',3,'adjective','size','easy','小','小猫','small','whole','',['Shop floor sign','小心地滑','Caution: slippery floor']],
['人','rén',2,'人',2,'noun','people','easy','人','好人','person','whole','',['Metro','人民广场','People\'s Square station']],
['水','shuǐ',3,'水',4,'noun','nature','easy','水','喝水','water','whole','',['Convenience store','矿泉水 ¥2','Mineral water ¥2']],
['火','huǒ',3,'火',4,'noun','nature','easy','火','火山','fire','whole','',['Metro','上海火车站','Shanghai Railway Station']],
['山','shān',1,'山',3,'noun','nature','easy','山','火山','mountain','whole','',['Map','佘山','Sheshan, a hill outside Shanghai']],
['日','rì',4,'日',4,'noun','nature','easy','日','日本','sun, day','whole','',['Calendar','星期日','Sunday']],
['月','yuè',4,'月',4,'noun','nature','easy','月','月亮','moon, month','whole','',['Dates','11月20日','November 20']],
['马','mǎ',3,'马',3,'noun','animal','easy','馬','马上','horse','whole','',['Street','过马路','Crossing the road']],
['鱼','yú',2,'鱼',8,'noun','animal','easy','魚','金鱼','fish','whole','',['Canteen','红烧鱼','Braised fish']],
['龙','lóng',2,'龙',5,'noun','animal','easy','龍','龙年','dragon','whole','',['Metro','龙华站','Longhua station']],
// ---------- MEDIUM (22) ----------
['他','tā',1,'亻',5,'pronoun','people','medium','他','他们','he','left','',['Class','他是我的同学。','He is my classmate.']],
['你','nǐ',3,'亻',7,'pronoun','people','medium','你','你好','you','left','',['Everywhere','谢谢你！','Thank you!']],
['们','men',0,'亻',5,'suffix','people','medium','們','我们','plural marker','left','',['Class','同学们好！','Hello, everyone (classmates)!']],
['河','hé',2,'氵',8,'noun','nature','medium','河','河水','river','left','',['City','苏州河','Suzhou Creek, Shanghai']],
['海','hǎi',3,'氵',10,'noun','nature','medium','海','大海','sea','left','',['Everywhere','上海','Shanghai']],
['湖','hú',2,'氵',12,'noun','nature','medium','湖','湖水','lake','left','',['Travel','杭州西湖','West Lake, Hangzhou']],
['洗','xǐ',3,'氵',9,'verb','action','medium','洗','洗手','to wash','left','',['Dorm','洗衣房','Laundry room']],
['吃','chī',1,'口',6,'verb','food','medium','吃','吃饭','to eat','left','',['Food app','小吃','Snacks']],
['喝','hē',1,'口',12,'verb','food','medium','喝','喝茶','to drink','left','',['Café','你想喝什么？','What would you like to drink?']],
['饭','fàn',4,'饣',7,'noun','food','medium','飯','米饭','meal, cooked rice','left','',['Canteen menu','米饭 ¥1','Rice ¥1']],
['茶','chá',2,'艹',9,'noun','food','medium','茶','喝茶','tea','top','',['Bubble tea shop','珍珠奶茶','Bubble milk tea']],
['苹','píng',2,'艹',8,'noun','food','medium','蘋','苹果','apple (in 苹果)','top','',['Fruit stall','苹果 ¥8/斤','Apples ¥8 per jin (500g)']],
['看','kàn',4,'目',9,'verb','action','medium','看','看书','to look, to read','bottom','',['Cinema','看电影','Watch a movie']],
['说','shuō',1,'讠',9,'verb','action','medium','說','说话','to speak','left','',['Class','请说中文。','Please speak Chinese.']],
['飞','fēi',1,'飞',3,'verb','action','medium','飛','飞机','to fly','whole','',['Airport','飞往北京','Flight to Beijing']],
['跑','pǎo',3,'⻊',12,'verb','action','medium','跑','跑步','to run','left','',['Gym','跑步机','Treadmill']],
['跳','tiào',4,'⻊',13,'verb','action','medium','跳','跳舞','to jump','left','',['Club fair','跳舞社','Dance club']],
['唱','chàng',4,'口',11,'verb','action','medium','唱','唱歌','to sing','left','',['KTV','一起去唱歌吧！','Let\'s go sing karaoke!']],
['猫','māo',1,'犭',11,'noun','animal','medium','貓','小猫','cat','left','',['Campus','复旦的猫','Fudan\'s campus cats']],
['狗','gǒu',3,'犭',8,'noun','animal','medium','狗','小狗','dog','left','',['Park sign','禁止遛狗','No dog walking']],
['和','hé',2,'口',8,'conjunction','grammar','medium','和','你和我','and','right','',['City','和平饭店','Peace Hotel, the Bund']],
['但','dàn',4,'亻',7,'conjunction','grammar','medium','但','但是','but','left','',['Chat','好吃，但是有点贵。','Tasty, but a bit expensive.']],
// ---------- HARD (8) ----------
['哥','gē',1,'口',10,'noun','family','hard','哥','哥哥','older brother','inside','',['Delivery app','外卖小哥','The delivery guy']],
['学','xué',2,'子',8,'verb','school','hard','學','学生','to study','bottom','',['Campus','学生证','Student ID card']],
['鼠','shǔ',3,'鼠',13,'noun','animal','hard','鼠','老鼠','mouse','whole','',['Electronics store','无线鼠标','Wireless (computer) mouse']],
['蝶','dié',2,'虫',15,'noun','animal','hard','蝶','蝴蝶','butterfly','left','',['Park','蝴蝶','Butterfly']],
['蜂','fēng',1,'虫',13,'noun','animal','hard','蜂','蜜蜂','bee','left','',['Café menu','蜂蜜柚子茶','Honey citron tea']],
['鸭','yā',1,'鸟',10,'noun','animal','hard','鴨','鸭子','duck','right','',['Restaurant','北京烤鸭','Peking duck']],
['鲸','jīng',1,'鱼',16,'noun','animal','hard','鯨','鲸鱼','whale','left','',['Aquarium','海洋馆的鲸鱼','The whale at the aquarium']],
['因','yīn',1,'囗',6,'conjunction','grammar','hard','因','因为','because','enclose','',['Metro notice','因故停运','Service suspended (for some reason)']]
];
const D=RAW.map(a=>({c:a[0],py:a[1],t:a[2],r:a[3],s:a[4],pos:a[5],cat:a[6],pool:a[7],tr:a[8],ex:a[9],m:a[10],rpos:a[11],hsk:a[12],life:a[13]}));
const PHOTOS={}; // e.g. {'饭':'photos/canteen-menu.jpg'}

// What each radical means (shown inside the Radical box on every guess)
const RADNAME={'女':'woman','父':'father','口':'mouth','大':'big','小':'small','人':'person','亻':'person','水':'water','氵':'water',
 '火':'fire','山':'mountain','日':'sun','月':'moon','饣':'food','艹':'grass','目':'eye','讠':'speech','子':'child','飞':'fly',
 '⻊':'foot','马':'horse','鱼':'fish','犭':'animal','龙':'dragon','鼠':'mouse','虫':'insect','鸟':'bird','囗':'enclosure'};
// Radical pairs that are the SAME radical in two shapes → shown as "close" (yellow)
const RELATED=[['氵','水'],['亻','人'],['饣','食'],['讠','言'],['犭','犬'],['⻊','足'],['扌','手'],['艹','草']];
// Extra teaching notes shown in the reveal for tricky characters
const TIPS={
 '因':'囗 is a big box around the outside ("enclosure"). Don\'t mix it up with the small 口 "mouth" in 和, 吃 and 唱.',
 '和':'Here 口 sits on the right. Compare 因, where the box 囗 goes all the way around.',
 '哥':'哥 is two 可 stacked. Dictionaries list 口 as its radical, but it has nothing to do with "mouth".',
 '学':'Dictionaries list 子 (child) as the radical, but most learners notice the top part first.',
 '鲸':'鲸 has the fish radical 鱼, but a whale isn\'t a fish! Radicals show old categories, not science.',
 '月':'In many characters (like 脸 face, 脚 foot) this shape means "body/flesh", not "moon".',
 '河':'氵 is the "three drops of water" form of 水. Spot it in 海, 湖 and 洗 too.',
 '他':'亻 is the narrow "standing person" form of 人. Spot it in 你, 们 and 但.'
};

/* =====================================================================
   2. REAL-LIFE WORDS  [word, pinyin, grammar, place, pool, meaning]
   ===================================================================== */
const WR=[
// easy
['米饭','mǐ fàn','noun','canteen','easy','cooked rice'],['面条','miàn tiáo','noun','canteen','easy','noodles'],
['奶茶','nǎi chá','noun','canteen','easy','milk tea'],['咖啡','kā fēi','noun','canteen','easy','coffee'],
['出口','chū kǒu','noun','city','easy','exit'],['超市','chāo shì','noun','city','easy','supermarket'],
['小心','xiǎo xīn','verb','city','easy','be careful'],['地铁','dì tiě','noun','city','easy','metro, subway'],
['老师','lǎo shī','noun','campus','easy','teacher'],['同学','tóng xué','noun','campus','easy','classmate'],
['上课','shàng kè','verb','campus','easy','to have class'],['食堂','shí táng','noun','campus','easy','canteen, dining hall'],
// medium
['饺子','jiǎo zi','noun','canteen','medium','dumplings'],['鸡蛋','jī dàn','noun','canteen','medium','egg'],
['牛肉','niú ròu','noun','canteen','medium','beef'],['包子','bāo zi','noun','canteen','medium','steamed bun'],
['外卖','wài mài','noun','city','medium','food delivery'],['入口','rù kǒu','noun','city','medium','entrance'],
['车站','chē zhàn','noun','city','medium','station, stop'],['厕所','cè suǒ','noun','city','medium','toilet'],
['医院','yī yuàn','noun','city','medium','hospital'],['宿舍','sù shè','noun','campus','medium','dormitory'],
['教室','jiào shì','noun','campus','medium','classroom'],['考试','kǎo shì','noun','campus','medium','exam'],
// hard
['豆腐','dòu fu','noun','canteen','hard','tofu'],['青菜','qīng cài','noun','canteen','hard','green vegetables'],
['打包','dǎ bāo','verb','canteen','hard','to take away (pack leftovers)'],['换乘','huàn chéng','verb','city','hard','to transfer (metro lines)'],
['银行','yín háng','noun','city','hard','bank'],['快递','kuài dì','noun','city','hard','parcel delivery'],
['禁止','jìn zhǐ','verb','city','hard','forbidden, not allowed'],['图书馆','tú shū guǎn','noun','campus','hard','library'],
['作业','zuò yè','noun','campus','hard','homework'],['通知','tōng zhī','noun','campus','hard','notice, announcement'],
['报名','bào míng','verb','campus','hard','to sign up'],['学生证','xué shēng zhèng','noun','campus','hard','student ID card']
];

/* =====================================================================
   3. IDIOMS OF THE WEEK  [idiom, pinyin, meaning clue, given positions, example, example in English]
   given = which slots (0-3) are filled in at the start
   ===================================================================== */
const IDI=[
['画蛇添足','huà shé tiān zú','to ruin something by adding an unnecessary extra',[0,2],'这个设计已经很好了，再加颜色就是画蛇添足。','The design is already good — adding more color would ruin it.'],
['入乡随俗','rù xiāng suí sú','when in a new place, follow the local customs',[0,2],'在上海生活，我们要入乡随俗。','Living in Shanghai, we should follow local customs.'],
['马马虎虎','mǎ mǎ hū hū','so-so; careless',[0,1],'我的中文马马虎虎。','My Chinese is so-so.'],
['一心一意','yī xīn yī yì','with all your heart; fully focused',[0,2],'他一心一意地学习中文。','He studies Chinese with total focus.'],
['半途而废','bàn tú ér fèi','to give up halfway',[0,2],'学中文不能半途而废。','You can\'t give up halfway when learning Chinese.'],
['一举两得','yī jǔ liǎng dé','to get two benefits from one action',[0,2],'玩游戏学汉字，一举两得！','Learning characters by playing games — two wins at once!'],
['人山人海','rén shān rén hǎi','a huge crowd of people',[0,2],'国庆节的外滩人山人海。','The Bund is packed with people on National Day.'],
['熟能生巧','shú néng shēng qiǎo','practice makes perfect',[1,2],'每天写汉字，熟能生巧。','Write characters every day — practice makes perfect.'],
['三心二意','sān xīn èr yì','half-hearted; can\'t make up your mind',[1,3],'做作业的时候不要三心二意。','Don\'t be half-hearted when doing homework.'],
['对牛弹琴','duì niú tán qín','talking to someone who can\'t understand you',[0,2],'跟他讲电脑知识就是对牛弹琴。','Explaining computers to him is like talking to a wall.'],
['自言自语','zì yán zì yǔ','to talk to yourself',[0,2],'他一边走一边自言自语。','He talks to himself as he walks.'],
['一路平安','yī lù píng ān','have a safe trip',[0,1],'回国的时候，祝你一路平安！','Have a safe trip when you go home!']
];veryday conversation"],"他们":["pronoun","Everyday conversation"],"什么":["pronoun","Everyday conversation"],"现在":["time word","Time and weather"],"知道":["verb","Everyday conversation"],"时候":["time word","Time and weather"],"工作":["verb","Everyday conversation"],"你们":["pronoun","Everyday conversation"],"时间":["noun","Time and weather"],"怎么":["question word","Everyday conversation"],"这些":["pronoun","Everyday conversation"],"喜欢":["verb","Everyday conversation"],"还有":["adverb","Everyday conversation"],"今天":["time word","Time and weather"],"还是":["adverb","Everyday conversation"],"觉得":["verb","Everyday conversation"],"看到":["verb","Everyday conversation"],"起来":["verb","Everyday conversation"],"一起":["adverb","Everyday conversation"],"一些":["number or quantity","Everyday conversation"],"找到":["verb","Everyday conversation"],"非常":["adverb","Everyday conversation"],"孩子":["noun","Home and family"],"这里":["pronoun","Getting around"],"东西":["noun","Everyday conversation"],"一样":["adjective","Everyday conversation"],"重要":["adjective","Everyday conversation"],"告诉":["verb","Everyday conversation"],"出来":["verb","Everyday conversation"],"地方":["noun","Getting around"],"最后":["time word","Time and weather"],"朋友":["noun","Everyday conversation"],"得到":["verb","Everyday conversation"],"那些":["pronoun","Everyday conversation"],"准备":["verb","Everyday conversation"],"国家":["noun","Everyday conversation"],"电话":["noun","Shopping, health and leisure"],"女人":["noun","Everyday conversation"],"小时":["noun","Everyday conversation"],"有些":["pronoun","Everyday conversation"],"别人":["pronoun","Everyday conversation"],"男人":["noun","Everyday conversation"],"正在":["adverb","Everyday conversation"],"学校":["noun","School and study"],"身上":["noun","Everyday conversation"],"认识":["verb","Everyday conversation"],"明天":["time word","Time and weather"],"回来":["verb","Everyday conversation"],"晚上":["time word","Time and weather"],"谢谢":["expression","Everyday conversation"],"多少":["number or quantity","Everyday conversation"],"第二":["number or quantity","Everyday conversation"],"妈妈":["noun","Home and family"],"别的":["noun","Everyday conversation"],"电影":["noun","Shopping, health and leisure"],"回家":["verb","Home and family"],"昨天":["time word","Time and weather"],"先生":["noun","Everyday conversation"],"医院":["noun","Shopping, health and leisure"],"真的":["adverb","Everyday conversation"],"学生":["noun","School and study"],"儿子":["noun","Home and family"],"明白":["verb","Everyday conversation"],"记得":["verb","Everyday conversation"],"中国":["noun","Everyday conversation"],"身体":["noun","Everyday conversation"],"哪里":["pronoun","Getting around"],"那里":["pronoun","Getting around"],"电视":["noun","Shopping, health and leisure"],"介绍":["verb","Everyday conversation"],"下午":["time word","Time and weather"],"出去":["verb","Getting around"],"学习":["verb","School and study"],"老师":["noun","School and study"],"大学":["noun","School and study"],"医生":["noun","School and study"],"名字":["noun","Everyday conversation"],"她们":["pronoun","Everyday conversation"],"马上":["adverb","Everyday conversation"],"今年":["time word","Time and weather"],"手机":["noun","Shopping, health and leisure"],"看见":["verb","Everyday conversation"],"听到":["verb","Everyday conversation"],"女儿":["noun","Home and family"],"说话":["verb","Everyday conversation"],"汽车":["noun","Getting around"],"爸爸":["noun","Home and family"],"高兴":["adjective","Everyday conversation"],"去年":["time word","Time and weather"],"来到":["verb","Everyday conversation"],"睡觉":["verb","Home and family"],"电脑":["noun","Shopping, health and leisure"],"回到":["verb","Everyday conversation"],"家里":["noun","Home and family"],"不用":["adverb","Everyday conversation"],"认真":["adjective","Everyday conversation"],"房子":["noun","Home and family"],"飞机":["noun","Getting around"],"早上":["time word","Time and weather"],"回答":["verb","School and study"],"回去":["verb","Everyday conversation"],"打开":["verb","Everyday conversation"],"病人":["noun","Shopping, health and leisure"],"打电话":["verb","Shopping, health and leisure"],"休息":["verb","Shopping, health and leisure"],"一边":["noun","Everyday conversation"],"有的":["noun","Everyday conversation"],"忘记":["verb","Everyday conversation"],"房间":["noun","Home and family"],"吃饭":["verb","Food and drink"],"动作":["noun","Everyday conversation"],"衣服":["noun","Home and family"],"上班":["verb","Everyday conversation"],"生日":["noun","Time and weather"],"姐姐":["noun","Home and family"],"一半":["number or quantity","Everyday conversation"],"家人":["noun","Home and family"],"有时":["adverb","Everyday conversation"],"小姐":["noun","Everyday conversation"],"对不起":["expression","Everyday conversation"],"进去":["verb","Everyday conversation"],"哥哥":["noun","Home and family"],"没什么":["expression","Everyday conversation"],"路上":["noun","Getting around"],"天气":["noun","Time and weather"],"最好":["adverb","Everyday conversation"],"考试":["verb","School and study"],"有时候":["time word","Time and weather"],"旁边":["noun","Getting around"],"同学":["noun","School and study"],"帮忙":["verb","Everyday conversation"],"进来":["verb","Everyday conversation"],"见面":["verb","Everyday conversation"],"好看":["adjective","Everyday conversation"],"中间":["noun","Getting around"],"女生":["noun","Everyday conversation"],"地点":["noun","Getting around"],"星期":["noun","Time and weather"],"车上":["noun","Getting around"],"妹妹":["noun","Home and family"],"生气":["verb","Everyday conversation"],"地上":["noun","Getting around"],"上午":["time word","Time and weather"],"一会儿":["number or quantity","Everyday conversation"],"记住":["verb","Everyday conversation"],"下次":["time word","Time and weather"],"知识":["noun","School and study"],"机场":["noun","Getting around"],"学院":["noun","School and study"],"老人":["noun","Everyday conversation"],"工人":["noun","Everyday conversation"],"那边":["noun","Everyday conversation"],"弟弟":["noun","Home and family"],"干净":["adjective","Everyday conversation"],"在家":["noun","Home and family"],"网上":["noun","Everyday conversation"],"好吃":["adjective","Food and drink"],"明年":["time word","Time and weather"],"再见":["expression","Everyday conversation"],"这儿":["pronoun","Getting around"],"哪儿":["pronoun","Getting around"],"不对":["adjective","Everyday conversation"],"中午":["time word","Food and drink"],"起床":["verb","Home and family"],"是不是":["question word","Everyday conversation"],"开车":["verb","Getting around"],"干什么":["question word","Everyday conversation"],"门口":["noun","Getting around"],"常常":["adverb","Everyday conversation"],"这边":["pronoun","Getting around"],"男生":["noun","Everyday conversation"],"火车":["noun","Getting around"],"奶奶":["noun","Home and family"],"上次":["time word","Time and weather"],"唱歌":["verb","Shopping, health and leisure"],"右边":["noun","Getting around"],"上学":["verb","School and study"],"牛奶":["noun","Food and drink"],"女朋友":["noun","Everyday conversation"],"上课":["verb","School and study"],"爷爷":["noun","Home and family"],"听见":["verb","Everyday conversation"],"新年":["time word","Time and weather"],"男朋友":["noun","Everyday conversation"],"下班":["verb","Everyday conversation"],"水果":["noun","Food and drink"],"读书":["verb","School and study"],"那儿":["pronoun","Getting around"],"商店":["noun","Shopping, health and leisure"],"鸡蛋":["noun","Food and drink"],"没关系":["expression","Everyday conversation"],"地图":["noun","Getting around"],"坐下":["verb","Everyday conversation"],"桌子":["noun","Food and drink"],"白天":["time word","Time and weather"],"请问":["expression","Everyday conversation"],"哪些":["pronoun","Everyday conversation"],"晚饭":["noun","Food and drink"],"小学":["noun","School and study"],"图书馆":["noun","School and study"],"开玩笑":["verb","Everyday conversation"],"国外":["noun","Getting around"],"日期":["noun","Time and weather"],"饭店":["noun","Food and drink"],"中学":["noun","School and study"],"上网":["verb","Shopping, health and leisure"],"商场":["noun","Shopping, health and leisure"],"楼下":["noun","Getting around"],"面包":["noun","Food and drink"],"外国":["noun","Getting around"],"生病":["verb","Shopping, health and leisure"],"好听":["adjective","Everyday conversation"],"开会":["verb","Everyday conversation"],"钱包":["noun","Shopping, health and leisure"],"大学生":["noun","School and study"],"车站":["noun","Getting around"],"走路":["verb","Getting around"],"小朋友":["noun","Home and family"],"左边":["noun","Getting around"],"北京":["noun","Getting around"],"有用":["adjective","Everyday conversation"],"爱好":["noun","Shopping, health and leisure"],"不大":["expression","Everyday conversation"],"午饭":["noun","Food and drink"],"上车":["verb","Getting around"],"马路":["noun","Getting around"],"门票":["noun","Shopping, health and leisure"],"机票":["noun","Getting around"],"楼上":["noun","Getting around"],"打球":["verb","Shopping, health and leisure"],"下雨":["verb","Time and weather"],"下车":["verb","Getting around"],"杯子":["noun","Food and drink"],"放假":["verb","Shopping, health and leisure"],"路口":["noun","Getting around"],"有名":["adjective","Everyday conversation"],"中文":["noun","School and study"],"电视机":["noun","Shopping, health and leisure"],"早饭":["noun","Food and drink"],"一点儿":["number or quantity","Everyday conversation"],"书店":["noun","School and study"],"放学":["verb","School and study"],"关上":["verb","Everyday conversation"],"玩儿":["verb","Shopping, health and leisure"],"半天":["time word","Time and weather"],"星期天":["noun","Time and weather"],"车票":["noun","Getting around"],"看病":["verb","Shopping, health and leisure"],"电影院":["noun","Shopping, health and leisure"],"前天":["time word","Time and weather"],"后天":["time word","Time and weather"],"洗手间":["noun","Home and family"],"下课":["verb","School and study"],"请假":["verb","School and study"],"米饭":["noun","Food and drink"],"里边":["noun","Getting around"],"外语":["noun","School and study"],"没事儿":["expression","Everyday conversation"],"一块儿":["adverb","Everyday conversation"],"书包":["noun","School and study"],"小学生":["noun","School and study"],"外边":["noun","Getting around"],"中学生":["noun","School and study"],"本子":["noun","School and study"],"星期日":["noun","Time and weather"],"课本":["noun","School and study"],"汉语":["noun","School and study"],"后边":["noun","Getting around"],"西边":["noun","Getting around"],"上边":["noun","Getting around"],"打车":["verb","Getting around"],"东边":["noun","Getting around"],"包子":["noun","Food and drink"],"不客气":["expression","Everyday conversation"],"南边":["noun","Getting around"],"北边":["noun","Getting around"],"女孩儿":["noun","Home and family"],"下边":["noun","Getting around"],"汉字":["noun","School and study"],"请进":["expression","Everyday conversation"],"好玩儿":["adjective","Shopping, health and leisure"],"前边":["noun","Getting around"],"小孩儿":["noun","Home and family"],"教学楼":["noun","School and study"],"网友":["noun","Shopping, health and leisure"],"课文":["noun","School and study"],"请坐":["expression","Everyday conversation"],"半年":["time word","Time and weather"],"听写":["verb","School and study"],"面条儿":["noun","Food and drink"],"男孩儿":["noun","Home and family"],"一下儿":["number or quantity","Everyday conversation"],"有一些":["number or quantity","Everyday conversation"]};


const IDIOM_CLUES={
  '一路平安':'Words you say at a goodbye.',
  '一路顺风':'You might wave while wishing this.',
  '马马虎虎':'Neither here nor there.',
  '人山人海':'You will struggle to find elbow room.',
  '一心一意':'Nothing else gets a look in.',
  '七上八下':'Something inside will not sit still.',
  '四面八方':'Wherever you turn.',
  '万事如意':'A warm wish with no limits.',
  '身体健康':'What you hope your grandparents keep.',
  '年年有余':'A wish that the cupboard never empties.',
  '十全十美':'There is nothing left to fix.',
  '说到做到':'Your mouth and your hands agree.',
  '五颜六色':'A feast for the eyes.',
  '入乡随俗':'New place, new habits.',
  '三心二意':'One foot in, one foot out.',
  '半途而废':'The finish line never sees you.',
  '一举两得':'One effort, a bonus on the side.',
  '乱七八糟':'Nothing is where it belongs.',
  '不知不觉':'It crept up on you.',
  '讨价还价':'Two sides meet somewhere in the middle.',
  '与众不同':'Easy to pick out of a line-up.',
  '不可思议':'Your mind refuses to accept it.',
  '熟能生巧':'Clumsy today, smooth later.',
  '大同小异':'Spot the difference, if you can.',
  '自言自语':'A chat with no listener.',
  '画蛇添足':'Someone did not know when to stop.',
  '对牛弹琴':'A fine performance, the wrong audience.',
  '画龙点睛':'A tiny touch brings it all alive.',
  '守株待兔':'Waiting for luck to strike twice.',
  '亡羊补牢':'Late, but not too late.',
  '井底之蛙':'A very small patch of sky.',
  '掩耳盗铃':'The only person fooled is yourself.',
  '自相矛盾':'Your two stories cannot both stand.',
  '胸有成竹':'The answer is ready before the work begins.',
  '津津有味':'Someone is clearly enjoying this.',
  '恍然大悟':'The fog suddenly lifts.'
};
