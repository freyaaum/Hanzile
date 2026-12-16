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
];
/* ===== WORD DETAILS. Tap any [data-w] element ===== */
const SENT=`米饭|我想要一碗米饭。|Wǒ xiǎng yào yì wǎn mǐfàn.|I’d like a bowl of rice.
面条|这家的面条很好吃。|Zhè jiā de miàntiáo hěn hǎochī.|The noodles here are delicious.
奶茶|我们去喝奶茶吧。|Wǒmen qù hē nǎichá ba.|Let’s go get milk tea.
咖啡|我每天早上喝咖啡。|Wǒ měitiān zǎoshang hē kāfēi.|I drink coffee every morning.
出口|请问，出口在哪儿？|Qǐngwèn, chūkǒu zài nǎr?|Excuse me, where is the exit?
超市|我去超市买水。|Wǒ qù chāoshì mǎi shuǐ.|I’m going to the supermarket to buy water.
小心|小心，地上很滑。|Xiǎoxīn, dìshang hěn huá.|Careful, the floor is slippery.
地铁|我坐地铁去学校。|Wǒ zuò dìtiě qù xuéxiào.|I take the metro to school.
老师|老师，我有一个问题。|Lǎoshī, wǒ yǒu yí ge wèntí.|Teacher, I have a question.
同学|他是我的同学。|Tā shì wǒ de tóngxué.|He is my classmate.
上课|我们八点上课。|Wǒmen bā diǎn shàngkè.|Our class starts at eight.
食堂|中午我在食堂吃饭。|Zhōngwǔ wǒ zài shítáng chīfàn.|I eat at the canteen at noon.
饺子|我要十个饺子。|Wǒ yào shí ge jiǎozi.|I want ten dumplings.
鸡蛋|我早饭吃了一个鸡蛋。|Wǒ zǎofàn chī le yí ge jīdàn.|I had an egg for breakfast.
牛肉|我不吃牛肉。|Wǒ bù chī niúròu.|I don’t eat beef.
包子|两个包子，谢谢。|Liǎng ge bāozi, xièxie.|Two steamed buns, thanks.
外卖|今天我们点外卖吧。|Jīntiān wǒmen diǎn wàimài ba.|Let’s order delivery today.
入口|入口在前面。|Rùkǒu zài qiánmiàn.|The entrance is up ahead.
车站|车站离这儿很近。|Chēzhàn lí zhèr hěn jìn.|The station is close to here.
厕所|请问，厕所在哪儿？|Qǐngwèn, cèsuǒ zài nǎr?|Excuse me, where is the toilet?
医院|他今天要去医院。|Tā jīntiān yào qù yīyuàn.|He has to go to hospital today.
宿舍|我住在学校宿舍。|Wǒ zhù zài xuéxiào sùshè.|I live in a school dorm.
教室|教室里没有人。|Jiàoshì li méiyǒu rén.|There is nobody in the classroom.
考试|明天我有考试。|Míngtiān wǒ yǒu kǎoshì.|I have an exam tomorrow.
豆腐|这个豆腐有点儿辣。|Zhège dòufu yǒudiǎnr là.|This tofu is a bit spicy.
青菜|多吃点儿青菜。|Duō chī diǎnr qīngcài.|Eat some more greens.
打包|服务员，请帮我打包。|Fúwùyuán, qǐng bāng wǒ dǎbāo.|Waiter, please pack this to go.
换乘|在下一站换乘二号线。|Zài xià yí zhàn huànchéng èr hào xiàn.|Change to Line 2 at the next stop.
银行|银行几点开门？|Yínháng jǐ diǎn kāimén?|What time does the bank open?
快递|我的快递到了。|Wǒ de kuàidì dào le.|My parcel has arrived.
禁止|这里禁止吸烟。|Zhèlǐ jìnzhǐ xīyān.|No smoking here.
图书馆|我在图书馆看书。|Wǒ zài túshūguǎn kàn shū.|I’m reading in the library.
作业|你的作业做完了吗？|Nǐ de zuòyè zuòwán le ma?|Have you finished your homework?
通知|你看到学校的通知了吗？|Nǐ kàndào xuéxiào de tōngzhī le ma?|Did you see the school’s notice?
报名|我想报名参加比赛。|Wǒ xiǎng bàomíng cānjiā bǐsài.|I want to sign up for the competition.
学生证|请出示你的学生证。|Qǐng chūshì nǐ de xuéshēngzhèng.|Please show your student ID.
|我们现在没有时间。|Wǒmen xiànzài méiyǒu shíjiān.|We don’t have time now.
|他们知道你们什么时候回来。|Tāmen zhīdào nǐmen shénme shíhou huílái.|They know when you’ll be back.
|怎么这些工作还是我的？|Zěnme zhèxiē gōngzuò háishi wǒ de?|Why are these jobs still mine?
|今天我觉得非常高兴。|Jīntiān wǒ juéde fēicháng gāoxìng.|I feel very happy today.
|我喜欢和朋友一起看电影。|Wǒ xǐhuan hé péngyou yìqǐ kàn diànyǐng.|I like watching films with friends.
|我看到一些孩子站起来了。|Wǒ kàndào yìxiē háizi zhàn qǐlái le.|I saw some children stand up.
|我在这里找到了一样的东西。|Wǒ zài zhèlǐ zhǎodào le yíyàng de dōngxi.|I found the same thing here.
|最后，他告诉我一个重要的地方。|Zuìhòu, tā gàosu wǒ yí ge zhòngyào de dìfang.|Finally, he told me an important place.
|那些女人和男人正在学习。|Nàxiē nǚrén hé nánrén zhèngzài xuéxí.|Those women and men are studying.
|你出来的时候得到电话了吗？|Nǐ chūlái de shíhou dédào diànhuà le ma?|Did you get a call when you came out?
|我准备明天回家。|Wǒ zhǔnbèi míngtiān huí jiā.|I plan to go home tomorrow.
|国家图书馆有些书很有名。|Guójiā túshūguǎn yǒuxiē shū hěn yǒumíng.|Some books in the national library are famous.
|别人都认识他，别的我不知道。|Biérén dōu rènshi tā, biéde wǒ bù zhīdào.|Others all know him; I don’t know anything else.
|我身上只有多少钱？|Wǒ shēnshang zhǐ yǒu duōshao qián?|How much money do I have on me?
|谢谢妈妈，晚上见。|Xièxie māma, wǎnshang jiàn.|Thanks Mom, see you tonight.
|这是我第二次来中国。|Zhè shì wǒ dì èr cì lái Zhōngguó.|This is my second time in China.
|昨天王先生去医院了。|Zuótiān Wáng xiānsheng qù yīyuàn le.|Mr Wang went to hospital yesterday.
|真的吗？学生都明白了？|Zhēn de ma? Xuésheng dōu míngbai le?|Really? The students all understand?
|请记得向大家介绍你的名字。|Qǐng jìde xiàng dàjiā jièshào nǐ de míngzi.|Remember to tell everyone your name.
|你身体哪里不舒服？|Nǐ shēntǐ nǎlǐ bù shūfu?|Where do you feel unwell?
|那里有一台电视机，可以看电视。|Nàlǐ yǒu yì tái diànshìjī, kěyǐ kàn diànshì.|There’s a TV set there, so you can watch TV.
|下午我们出去走路。|Xiàwǔ wǒmen chūqù zǒulù.|We’re going out for a walk this afternoon.
|她们马上要上大学了。|Tāmen mǎshàng yào shàng dàxué le.|They’ll start university soon.
|医生看见病人正在睡觉。|Yīshēng kànjiàn bìngrén zhèngzài shuìjiào.|The doctor saw the patient sleeping.
|今年我买了新手机和电脑。|Jīnnián wǒ mǎi le xīn shǒujī hé diànnǎo.|This year I bought a new phone and computer.
|我听到女儿在说话。|Wǒ tīngdào nǚér zài shuōhuà.|I heard my daughter talking.
|爸爸的汽车在门口。|Bàba de qìchē zài ménkǒu.|Dad’s car is at the door.
|去年他来到北京。|Qùnián tā láidào Běijīng.|He came to Beijing last year.
|我回到房间休息。|Wǒ huídào fángjiān xiūxi.|I went back to my room to rest.
|家里的事不用担心，认真学习。|Jiālǐ de shì búyòng dānxīn, rènzhēn xuéxí.|Don’t worry about home; study hard.
|爷爷的房子离飞机场很远。|Yéye de fángzi lí fēijīchǎng hěn yuǎn.|Grandpa’s house is far from the airport.
|早上请回答我，好吗？|Zǎoshang qǐng huídá wǒ, hǎo ma?|Please answer me in the morning, OK?
|回去以后给我打电话。|Huíqù yǐhòu gěi wǒ dǎ diànhuà.|Call me after you get back.
|请打开书，不要忘记作业。|Qǐng dǎkāi shū, búyào wàngjì zuòyè.|Open your books and don’t forget the homework.
|吃饭的动作要快一点儿。|Chīfàn de dòngzuò yào kuài yìdiǎnr.|Eat a bit faster.
|上班穿什么衣服？|Shàngbān chuān shénme yīfu?|What do you wear to work?
|姐姐的生日我们家人都来。|Jiějie de shēngrì wǒmen jiārén dōu lái.|Our whole family comes for my sister’s birthday.
|有的人只吃一半。|Yǒude rén zhǐ chī yíbàn.|Some people only eat half.
|小姐，对不起，可以进去吗？|Xiǎojiě, duìbuqǐ, kěyǐ jìnqù ma?|Excuse me, miss, may I go in?
|哥哥有时在路上看书，有时候听歌。|Gēge yǒushí zài lùshang kàn shū, yǒu shíhou tīng gē.|My brother sometimes reads on the way, sometimes listens to songs.
|没什么，天气最好的时候再去。|Méi shénme, tiānqì zuì hǎo de shíhou zài qù.|No matter, we’ll go when the weather is best.
|旁边的同学来帮忙。|Pángbiān de tóngxué lái bāngmáng.|The classmate next to me came to help.
|进来吧，很高兴跟你见面。|Jìnlái ba, hěn gāoxìng gēn nǐ jiànmiàn.|Come in, nice to meet you.
|中间那个女生很好看。|Zhōngjiān nàge nǚshēng hěn hǎokàn.|The girl in the middle is pretty.
|星期天的见面地点在哪儿？|Xīngqītiān de jiànmiàn dìdiǎn zài nǎr?|Where do we meet on Sunday?
|妹妹在车上生气了。|Mèimei zài chēshang shēngqì le.|My little sister got angry in the car.
|地上有一会儿没人打扫了。|Dìshang yǒu yíhuìr méi rén dǎsǎo le.|The floor hasn’t been swept for a while.
|上午请记住这个知识。|Shàngwǔ qǐng jìzhù zhège zhīshi.|Please memorize this point this morning.
|下次在学院门口见。|Xià cì zài xuéyuàn ménkǒu jiàn.|Next time, meet at the college gate.
|老人和工人在那边。|Lǎorén hé gōngrén zài nàbiān.|The old people and workers are over there.
|弟弟在网上找好吃的。|Dìdi zài wǎngshàng zhǎo hǎochī de.|My brother looks online for tasty food.
|这儿很干净，明年再来。再见！|Zhèr hěn gānjìng, míngnián zài lái. Zàijiàn!|It’s clean here; we’ll come next year. Bye!
|不对，他中午才起床。|Búduì, tā zhōngwǔ cái qǐchuáng.|No, he doesn’t get up till noon.
|你是不是常常开车？|Nǐ shì bu shì chángcháng kāichē?|Do you often drive?
|这边的男生在干什么？|Zhèbiān de nánshēng zài gàn shénme?|What are the boys over here doing?
|奶奶上次在火车上唱歌。|Nǎinai shàng cì zài huǒchē shang chànggē.|Last time, Grandma sang on the train.
|右边是小学，左边是中学。|Yòubiān shì xiǎoxué, zuǒbiān shì zhōngxué.|The primary school is on the right, the middle school on the left.
|上学以前我喝牛奶。|Shàngxué yǐqián wǒ hē niúnǎi.|I drink milk before school.
|我女朋友和她男朋友都下班了。|Wǒ nǚpéngyou hé tā nánpéngyou dōu xiàbān le.|My girlfriend and her boyfriend have both finished work.
|新年我们买水果和面包。|Xīnnián wǒmen mǎi shuǐguǒ hé miànbāo.|At New Year we buy fruit and bread.
|那儿有一家书店和一个商店。|Nàr yǒu yì jiā shūdiàn hé yí ge shāngdiàn.|There’s a bookshop and a shop there.
|没关系，请坐下看地图。|Méi guānxi, qǐng zuòxià kàn dìtú.|It’s OK, sit down and look at the map.
|桌子上有鸡蛋和包子。|Zhuōzi shang yǒu jīdàn hé bāozi.|There are eggs and buns on the table.
|请问，哪些是晚饭？|Qǐngwèn, nǎxiē shì wǎnfàn?|Excuse me, which of these are dinner?
|别开玩笑，看一下儿日期。|Bié kāi wánxiào, kàn yíxiàr rìqī.|Stop joking and check the date.
|国外的饭店可以上网。|Guówài de fàndiàn kěyǐ shàngwǎng.|Hotels abroad have internet access.
|商场楼下有外国面包。|Shāngchǎng lóuxià yǒu wàiguó miànbāo.|There’s foreign bread downstairs in the mall.
自己|我自己做饭。|Wǒ zìjǐ zuòfàn.|I cook for myself.
可以|你可以坐这儿。|Nǐ kěyǐ zuò zhèr.|You can sit here.
已经|我已经吃过了。|Wǒ yǐjīng chī guò le.|I’ve already eaten.
这样|这样做不对。|Zhèyàng zuò bù duì.|Doing it this way is wrong.
如果|如果下雨，我们就不去。|Rúguǒ xiàyǔ, wǒmen jiù bù qù.|If it rains, we won’t go.
因为|因为下雨，所以我没去。|Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.|Because it rained, I didn’t go.
问题|你有什么问题？|Nǐ yǒu shénme wèntí?|What questions do you have?
但是|我想去，但是没有时间。|Wǒ xiǎng qù, dànshì méiyǒu shíjiān.|I want to go, but I have no time.
可能|明天可能会下雨。|Míngtiān kěnéng huì xiàyǔ.|It might rain tomorrow.
所以|我生病了，所以没来。|Wǒ shēngbìng le, suǒyǐ méi lái.|I was sick, so I didn’t come.
那么|那么多人！|Nàme duōrén!|So many people!
这么|今天这么冷！|Jīntiān zhème lěng!|It’s so cold today!
认为|我认为他是对的。|Wǒ rènwéi tā shì duì de.|I think he is right.
应该|你应该早点睡觉。|Nǐ yīnggāi zǎodiǎn shuìjiào.|You should go to bed earlier.
大家|大家好！|Dàjiā hǎo!|Hello, everyone!
发现|我发现钱包不见了。|Wǒ fāxiàn qiánbāo bújiàn le.|I discovered my wallet was missing.
一定|明天一定要来。|Míngtiān yídìng yào lái.|You must come tomorrow.
生活|我喜欢这里的生活。|Wǒ xǐhuān zhèlǐ de shēnghuó.|I like life here.
一直|他一直在学习。|Tā yìzhí zài xuéxí.|He has been studying all along.
不过|菜不错，不过有点咸。|Cài bùcuò, bùguò yǒudiǎnxián.|The food is good, but a bit salty.
公司|他在一家大公司工作。|Tā zài yījiā dà gōngsī gōngzuò.|He works at a big company.
不要|不要在这里抽烟。|Búyào zài zhèlǐ chōuyān.|Don’t smoke here.
所有|所有人都到了。|Suǒyǒurén dōu dào le.|Everyone has arrived.
而且|这里很安静，而且很干净。|Zhèlǐ hěn ānjìng, érqiě hěn gānjìng.|It’s quiet here, and clean too.
必须|你必须带护照。|Nǐ bìxū dài hùzhào.|You must bring your passport.
成为|我想成为医生。|Wǒ xiǎng chéngwéi yīshēng.|I want to become a doctor.
其他|其他人呢？|Qítārén ne?|What about the others?
事情|这件事情很重要。|Zhèjiàn shìqíng hěn zhòngyào.|This matter is important.
感觉|我感觉有点累。|Wǒ gǎnjué yǒudiǎnlèi.|I feel a bit tired.
然后|先吃饭，然后看电影。|Xiān chīfàn, ránhòu kàn diànyǐng.|Eat first, then watch a movie.
进行|会议明天进行。|Huìyì míngtiān jìnxíng.|The meeting will take place tomorrow.
为什么|你为什么哭？|Nǐ wèishénme kū?|Why are you crying?
出现|他突然出现了。|Tā tūrán chūxiàn le.|He suddenly appeared.
见到|很高兴见到你。|Hěn gāoxìng jiàndào nǐ.|Nice to meet you.
通过|我通过了考试。|Wǒ tōngguò le kǎoshì.|I passed the exam.
过去|过去的事别想了。|Guòqù de shìbié xiǎng le.|Don’t dwell on the past.
参加|你参加比赛吗？|Nǐ cānjiā bǐsài ma?|Are you taking part in the competition?
安全|过马路要注意安全。|Guò mǎlù yào zhùyìānquán.|Mind your safety when crossing the road.
或者|喝茶或者咖啡都行。|Hēchá huòzhě kāfēi dōuxíng.|Tea or coffee, either is fine.
帮助|谢谢你的帮助。|Xièxiè nǐ de bāngzhù.|Thank you for your help.
旅游|我们夏天去旅游。|Wǒmen xiàtiān qù lǚyóu.|We travel in the summer.
照片|这张照片很漂亮。|Zhèzhāng zhàopiān hěnpiàoliàng.|This photo is beautiful.
便宜|这件衣服很便宜。|Zhèjiàn yīfú hěn piányi.|This piece of clothing is cheap.
欢迎|欢迎来到北京！|Huānyíng láidào běijīng!|Welcome to Beijing!
习惯|我习惯早起。|Wǒ xíguàn zǎoqǐ.|I’m used to getting up early.
健康|身体健康最重要。|Shēntǐjiànkāng zuì zhòngyào.|Good health matters most.
特别|今天特别热。|Jīntiān tèbié rè.|It’s especially hot today.
需要|你需要帮忙吗？|Nǐ xūyào bāngmáng ma?|Do you need help?
机会|这是一个好机会。|Zhèshì yígè hǎo jīhuì.|This is a good opportunity.
完全|我完全同意。|Wǒ wánquántóngyì.|I completely agree.
计划|你的周末有什么计划？|Nǐ de zhōumò yǒu shénme jìhuà?|What are your plans for the weekend?
可是|我很想去，可是太忙了。|Wǒ hěn xiǎng qù, kěshì tàimáng le.|I’d love to go, but I’m too busy.
要求|老师要求我们每天写字。|Lǎoshī yāoqiú wǒmen měitiān xiězì.|The teacher requires us to write every day.
相信|我相信你。|Wǒ xiāngxìn nǐ.|I believe you.
虽然|虽然很贵，但是很好吃。|Suīrán hěn guì, dànshì hěn hǎochī.|Although it’s expensive, it’s delicious.
原因|你迟到的原因是什么？|Nǐ chídào de yuányīn shì shénme?|What’s the reason you were late?
只要|只要努力，就能成功。|Zhǐyào nǔlì, jiù néng chénggōng.|As long as you work hard, you can succeed.
不同|我们的想法不同。|Wǒmen de xiǎngfǎ bùtóng.|Our ideas are different.
进入|请进入教室。|Qǐng jìnrù jiàoshì.|Please enter the classroom.
分钟|我等了十分钟。|Wǒ děng le shífēnzhōng.|I waited ten minutes.
接受|我接受你的建议。|Wǒ jiēshòu nǐ de jiànyì.|I accept your advice.
其中|三个人，其中两个是学生。|Sāngè rén, qízhōng liǎnggè shì xuéshēng.|Three people, two of whom are students.
人们|人们都喜欢好天气。|Rénmen dōu xǐhuān hǎo tiānqì.|People all like good weather.
能够|你能够自己去吗？|Nǐ nénggòu zìjǐ qù ma?|Are you able to go by yourself?
完成|我已经完成作业了。|Wǒ yǐjīng wánchéng zuòyè le.|I’ve finished my homework.
当时|当时我还在上学。|Dāngshí wǒ hái zài shàngxué.|At that time I was still in school.
努力|他学习很努力。|Tā xuéxí hěn nǔlì.|He studies very hard.
部分|这只是一部分。|Zhè zhǐshì yībùfèn.|This is only a part.
办法|我们得想个办法。|Wǒmen dé xiǎnggèbànfǎ.|We need to think of a way.
真正|真正的朋友很少。|Zhēnzhèng de péngyǒu hěnshǎo.|True friends are few.
改变|他改变了主意。|Tā gǎibiàn le zhǔyì.|He changed his mind.
离开|他昨天离开了北京。|Tā zuótiān líkāi le běijīng.|He left Beijing yesterday.
同时|他们同时到了。|Tāmen tóngshí dào le.|They arrived at the same time.
以为|我以为你不来了。|Wǒ yǐwéi nǐ bùlái le.|I thought you weren’t coming.
方法|这个方法很简单。|Zhège fāngfǎ hěn jiǎndān.|This method is very simple.
直接|你直接问他吧。|Nǐ zhíjiē wèn tā ba.|Just ask him directly.
影响|天气影响我的心情。|Tiānqì yǐngxiǎng wǒ de xīnqíng.|The weather affects my mood.
永远|我永远不会忘记。|Wǒ yǒngyuǎn búhuì wàngjì.|I will never forget.
方面|在学习方面他很好。|Zài xuéxí fāngmiàn tā hěn hǎo.|He’s good in terms of studying.
也许|也许他不知道。|Yěxǔ tā bù zhīdào.|Maybe he doesn’t know.
活动|周末有一个活动。|Zhōumò yǒu yígè huódòng.|There’s an event this weekend.
信息|请看一下这个信息。|Qǐng kàn yīxià zhège xìnxī.|Please take a look at this message.
最近|你最近怎么样？|Nǐ zuìjìn zěnmeyàng?|How have you been lately?
快乐|祝你生日快乐！|Zhù nǐ shēngrìkuàilè!|Happy birthday to you!
使用|请不要使用手机。|Qǐng búyào shǐyòng shǒujī.|Please don’t use your phone.
来自|我来自美国。|Wǒ láizì měiguó.|I come from the USA.
检查|医生要检查身体。|Yīshēng yào jiǎnchá shēntǐ.|The doctor needs to examine your body.
中心|超市在市中心。|Chāoshì zài shìzhōngxīn.|The supermarket is in the city center.
行动|我们现在就行动吧。|Wǒmen xiànzài jiù xíngdòng ba.|Let’s take action right now.
开心|今天我很开心。|Jīntiān wǒ hěn kāixīn.|I’m very happy today.
带来|他给我们带来了礼物。|Tā gěi wǒmen dàilái le lǐwù.|He brought us gifts.
过来|你过来一下。|Nǐ guòlái yīxià.|Come over here for a moment.
家庭|我有一个幸福的家庭。|Wǒ yǒu yígè xìngfú de jiātíng.|I have a happy family.
全部|这些全部都是我的。|Zhèxiē quánbùdōushì wǒ de.|All of these are mine.
刚刚|我刚刚到家。|Wǒ gānggāng dàojiā.|I just got home.
正常|一切都很正常。|Yīqiè dōu hěn zhèngcháng.|Everything is normal.
想到|我想到一个好办法。|Wǒ xiǎngdào yígè hǎo bànfǎ.|I thought of a good solution.
好像|他好像生病了。|Tā hǎoxiàng shēngbìng le.|He seems to be sick.
愿意|你愿意帮我吗？|Nǐ yuànyì bāng wǒ ma?|Are you willing to help me?
音乐|我喜欢听音乐。|Wǒ xǐhuān tīng yīnyuè.|I like listening to music.
感谢|非常感谢你的帮助。|Fēichánggǎnxiè nǐ de bāngzhù.|Thank you very much for your help.
那样|不要那样说话。|Búyào nàyàng shuōhuà.|Don’t talk like that.
感到|我感到很紧张。|Wǒ gǎndào hěn jǐnzhāng.|I feel very nervous.
清楚|老师说得很清楚。|Lǎoshī shuō dé hěn qīngchǔ.|The teacher explained it clearly.
故事|奶奶给我讲了一个故事。|Nǎinǎi gěi wǒ jiǎng le yígè gùshì.|Grandma told me a story.
原来|原来是你！|Yuánlái shì nǐ!|So it was you!
它们|它们都是我的猫。|Tāmen dōu shì wǒ de māo.|They are all my cats.
一般|我一般七点起床。|Wǒ yìbān qīdiǎn qǐchuáng.|I usually get up at seven.
可爱|这只小狗很可爱。|Zhè zhǐ xiǎogǒu hěn kěài.|This little dog is very cute.
新闻|我每天看新闻。|Wǒ měitiān kàn xīnwén.|I watch the news every day.
眼睛|她的眼睛很大。|Tā de yǎnjīng hěndà.|Her eyes are big.
做到|说到做到。|Shuōdàozuòdào.|Do what you say.
怎样|你想怎样？|Nǐ xiǎng zěnyàng?|What do you want?
声音|你的声音很好听。|Nǐ de shēngyīn hěn hǎotīng.|Your voice is lovely.
变成|冰变成了水。|Bīng biànchéng le shuǐ.|The ice turned into water.
受到|他受到了老师的表扬。|Tā shòudào le lǎoshī de biǎoyáng.|He was praised by the teacher.
经过|我每天经过这家店。|Wǒ měitiān jīngguò zhèjiā diàn.|I pass this shop every day.
只能|现在只能等了。|Xiànzài zhǐnéng děng le.|Now we can only wait.
重新|请重新写一遍。|Qǐng chóngxīn xiě yībiàn.|Please write it again.
经常|我经常去图书馆。|Wǒ jīngcháng qù túshūguǎn.|I often go to the library.
面前|他站在我面前。|Tā zhàn zài wǒ miànqián.|He stood in front of me.
节目|这个节目很有意思。|Zhège jiémù hěn yǒuyìsi.|This program is interesting.
说明|请说明一下原因。|Qǐng shuōmíng yīxià yuányīn.|Please explain the reason.
许多|公园里有许多人。|Gōngyuán lǐ yǒu xǔduō rén.|There are many people in the park.
同样|我也有同样的问题。|Wǒ yě yǒu tóngyàng de wèntí.|I have the same problem.
身边|他总在我身边。|Tā zǒng zài wǒ shēnbiān.|He is always by my side.
越来越|天气越来越冷了。|Tiānqì yuèláiyuè lěng le.|The weather is getting colder and colder.
意思|这个词是什么意思？|Zhège císhì shénme yìsi?|What does this word mean?
意见|你有什么意见吗？|Nǐ yǒu shénme yìjiàn ma?|Do you have any opinions?
主要|主要问题是时间。|Zhǔyào wèntí shì shíjiān.|The main problem is time.
不少|来了不少人。|Lái le bùshǎo rén.|Quite a few people came.
讨论|我们讨论一下吧。|Wǒmen tǎolùnyīxià ba.|Let’s discuss it.
超过|他的成绩超过了我。|Tā de chéngjì chāoguò le wǒ.|His grades surpassed mine.
比如|我喜欢水果，比如苹果。|Wǒ xǐhuān shuǐguǒ, bǐrú píngguǒ.|I like fruit, for example apples.
后来|后来我们成了朋友。|Hòulái wǒmen chéng le péngyǒu.|Later we became friends.
自由|我喜欢自由的生活。|Wǒ xǐhuān zìyóu de shēnghuó.|I like a free life.
就要|火车就要开了。|Huǒchē jiùyào kāi le.|The train is about to leave.
加油|加油，你一定行！|Jiāyóu, nǐ yídìng xíng!|Come on, you can do it!
十分|这里十分安静。|Zhèlǐ shífēn ānjìng.|It’s very quiet here.
年轻|他看起来很年轻。|Tā kànqǐlái hěn niánqīng.|He looks very young.
条件|这里的条件不错。|Zhèlǐ de tiáojiàn bùcuò.|The conditions here are good.
晚安|晚安，明天见。|Wǎnān, míngtiān jiàn.|Good night, see you tomorrow.
广告|这个广告很有名。|Zhège guǎnggào hěn yǒumíng.|This advert is famous.
结果|考试结果出来了。|Kǎoshì jiéguǒ chūlái le.|The exam results are out.
行为|他的行为很奇怪。|Tā de xíngwéi hěn qíguài.|His behavior is strange.
作用|这个药没有作用。|Zhège yào méiyǒu zuòyòng.|This medicine has no effect.
提出|他提出了一个问题。|Tā tíchū le yígè wèntí.|He raised a question.
运动|我每天早上运动。|Wǒ měitiān zǎoshàng yùndòng.|I exercise every morning.
样子|她笑的样子很好看。|Tā xiào de yàngzi hěn hǎokàn.|She looks lovely when she smiles.
实现|我想实现我的梦想。|Wǒ xiǎng shíxiàn wǒ de mèngxiǎng.|I want to realize my dream.
刚才|刚才谁来过？|Gāngcái shuí lái guò?|Who came by just now?
办公室|他在办公室里。|Tā zài bàngōngshì lǐ.|He is in the office.
正确|你的答案是正确的。|Nǐ de dáàn shì zhèngquè de.|Your answer is correct.
爱情|他们的爱情很美。|Tāmen de àiqíng hěn měi.|Their love is beautiful.
收到|我收到了你的信。|Wǒ shōudào le nǐ de xìn.|I received your letter.
方向|你走错方向了。|Nǐ zǒu cuò fāngxiàng le.|You’re going the wrong way.
关心|谢谢你的关心。|Xièxiè nǐ de guānxīn.|Thanks for your concern.
留下|请留下你的电话。|Qǐngliúxià nǐ de diànhuà.|Please leave your phone number.
教育|教育很重要。|Jiàoyù hěn zhòngyào.|Education is important.
日子|这几天日子过得很快。|Zhè jǐtiān rìzi guòdé hěnkuài.|These days have gone by fast.
心里|我心里很高兴。|Wǒ xīnlǐ hěn gāoxìng.|I’m happy inside.
全国|全国都在下雪。|Quánguó dōu zài xiàxuě.|It’s snowing across the country.
目的|你来这儿的目的是什么？|Nǐ lái zhèr de mùdì shì shénme?|What’s your purpose in coming here?
国际|这是一个国际学校。|Zhèshì yígè guójì xuéxiào.|This is an international school.
听说|我听说他搬家了。|Wǒ tīngshuō tā bānjiā le.|I heard he moved house.
科学|他喜欢学科学。|Tā xǐhuān xué kēxué.|He likes studying science.
接着|接着我们去了公园。|Jiēzhe wǒmen qù le gōngyuán.|Next we went to the park.
实在|这件事实在太难了。|Zhèjiàn shìshí zài tàinán le.|This is really too difficult.
普通|我只是一个普通人。|Wǒ zhǐshì yígè pǔtōngrén.|I’m just an ordinary person.
打算|你打算做什么？|Nǐ dǎsuàn zuò shénme?|What do you plan to do?
咱们|咱们走吧。|Zánmen zǒu ba.|Let’s go.
不够|钱不够了。|Qián bùgòu le.|There isn’t enough money.
怎么办|没有车怎么办？|Méiyǒu chē zěnmebàn?|What do we do without a car?
举行|比赛在学校举行。|Bǐsài zài xuéxiào jǔxíng.|The match is held at the school.
动物|我喜欢小动物。|Wǒ xǐhuān xiǎo dòngwù.|I like small animals.
不行|这样不行。|Zhèyàng bùxíng.|This won’t do.
明星|她是一位大明星。|Tā shì yīwèi dà míngxīng.|She is a big star.
顺利|工作很顺利。|Gōngzuò hěn shùnlì.|Work is going smoothly.
水平|他的中文水平很高。|Tā de zhōngwén shuǐpíng hěn gāo.|His Chinese level is high.
长大|我想快点长大。|Wǒ xiǎng kuàidiǎn zhǎngdà.|I want to grow up quickly.
交给|把作业交给老师。|Bǎ zuòyè jiāogěi lǎoshī.|Hand the homework to the teacher.
头发|她的头发很长。|Tā de tóufà hěnzhǎng.|Her hair is long.
取得|他取得了好成绩。|Tā qǔdé le hǎo chéngjì.|He got good results.
想起|我想起来了！|Wǒ xiǎng qǐlái le!|I remembered!
一生|他一生都在教书。|Tā yīshēng dōu zài jiāoshū.|He taught all his life.
照顾|她在照顾小孩。|Tā zài zhàogù xiǎohái.|She is looking after the child.
态度|他的态度很好。|Tā de tàidù hěn hǎo.|His attitude is good.
小组|我们分成三个小组。|Wǒmen fēnchéng sāngè xiǎozǔ.|We split into three groups.
数字|请写下这个数字。|Qǐng xiěxià zhège shùzì.|Please write down this number.
酒店|我们住在一家酒店。|Wǒmen zhù zài yījiā jiǔdiàn.|We are staying at a hotel.
交通|这里的交通很方便。|Zhèlǐ de jiāotōng hěn fāngbiàn.|Transport here is very convenient.
味道|这个汤的味道很好。|Zhège tāng de wèidào hěn hǎo.|This soup tastes great.
出发|我们八点出发。|Wǒmen bādiǎn chūfā.|We set off at eight.
接到|我接到他的电话了。|Wǒ jiēdào tā de diànhuà le.|I got a call from him.
提高|我想提高我的英语。|Wǒ xiǎng tígāo wǒ de yīngyǔ.|I want to improve my English.
满意|我对这里很满意。|Wǒ duì zhèlǐ hěn mǎnyì.|I’m very satisfied with this place.
食物|这里的食物很新鲜。|Zhèlǐ de shíwù hěn xīnxiān.|The food here is fresh.
司机|司机开得很快。|Sījī kāi dé hěnkuài.|The driver drives fast.
大量|他喝了大量的水。|Tā hē le dàliàng de shuǐ.|He drank a large amount of water.
信号|这里没有信号。|Zhèlǐ méiyǒu xìnhào.|There’s no signal here.
好多|好多人在排队。|Hǎoduō rén zài páiduì.|Lots of people are queuing.
经理|经理在开会。|Jīnglǐ zài kāihuì.|The manager is in a meeting.
大部分|大部分学生都来了。|Dàbùfèn xuéshēng dōu lái le.|Most students came.
颜色|你喜欢什么颜色？|Nǐ xǐhuān shénme yánsè?|What color do you like?
角度|换个角度想想。|Huàngè jiǎodù xiǎngxiǎng.|Look at it from a different angle.
多么|多么美丽的地方！|Duōme měilì de dìfāng!|What a beautiful place!
什么样|他是什么样的人？|Tā shì shénmeyàng de rén?|What kind of person is he?
语言|学语言需要时间。|Xué yǔyán xūyào shíjiān.|Learning a language takes time.
网站|这个网站很有用。|Zhège wǎngzhàn hěn yǒuyòng.|This website is very useful.
地球|地球是圆的。|Dìqiú shì yuán de.|The Earth is round.
那时|那时我才十岁。|Nàshí wǒ cái shísuì.|I was only ten then.
实际|实际情况不一样。|Shíjì qíngkuàng bù yīyàng.|The actual situation is different.
心中|他心中有很多想法。|Tā xīnzhōng yǒu hěnduō xiǎngfǎ.|He has many thoughts in his mind.
太阳|太阳出来了。|Tàiyáng chūlái le.|The sun has come out.
可怕|这部电影很可怕。|Zhèbù diànyǐng hěn kěpà.|This film is scary.
方便|坐地铁很方便。|Zuòdìtiě hěn fāngbiàn.|Taking the metro is convenient.
差不多|我们差不多到了。|Wǒmen chàbuduō dào le.|We’re almost there.
高中|他在上高中。|Tā zài shàng gāozhōng.|He’s in senior high school.
英语|她的英语说得很好。|Tā de yīngyǔ shuō dé hěn hǎo.|She speaks English very well.
空气|这里的空气很好。|Zhèlǐ de kōngqì hěn hǎo.|The air here is good.
以下|以下是今天的菜单。|Yǐxià shì jīntiān de càidān.|Below is today’s menu.
讲话|请不要在上课时讲话。|Qǐng búyào zài shàngkèshí jiǎnghuà.|Please don’t talk during class.
大多数|大多数人喜欢周末。|Dàduōshù rén xǐhuān zhōumò.|Most people like weekends.
随便|你随便坐。|Nǐ suíbiàn zuò.|Sit wherever you like.
随时|你随时可以来。|Nǐ suíshí kěyǐ lái.|You can come any time.
合适|这件衣服很合适。|Zhèjiàn yīfú hěn héshì.|This outfit fits well.
相同|我们的爱好相同。|Wǒmen de àihào xiāngtóng.|Our hobbies are the same.
出生|我在上海出生。|Wǒ zài shànghǎi chūshēng.|I was born in Shanghai.
名单|你的名字在名单上。|Nǐ de míngzì zài míngdān shàng.|Your name is on the list.
答应|他答应帮我。|Tā dāyìng bāng wǒ.|He agreed to help me.
红色|她穿着红色的衣服。|Tā chuānzhe hóngsè de yīfú.|She is wearing red clothes.
热情|这里的人很热情。|Zhèlǐ de rén hěn rèqíng.|People here are very warm.
到处|到处都是人。|Dàochù dōu shì rén.|There are people everywhere.
放下|请放下你的手机。|Qǐng fàngxià nǐ de shǒujī.|Please put down your phone.
观点|我不同意你的观点。|Wǒ bù tóngyì nǐ de guāndiǎn.|I don’t agree with your point of view.
公平|这样不公平。|Zhèyàng bù gōngpíng.|This isn’t fair.
高级|这是一家高级饭店。|Zhèshì yījiā gāojí fàndiàn.|This is a high-class restaurant.
早就|我早就知道了。|Wǒ zǎojiù zhīdào le.|I knew long ago.
的话|你累的话就休息吧。|Nǐ lèi dehuà jiù xiūxī ba.|If you’re tired, then rest.
报纸|爷爷每天看报纸。|Yéyé měitiān kàn bàozhǐ.|Grandpa reads the newspaper every day.
收入|他的收入不高。|Tā de shōurù bùgāo.|His income isn’t high.
多久|你学了多久中文？|Nǐxué le duōjiǔ zhōngwén?|How long have you studied Chinese?
同事|我的同事都很好。|Wǒ de tóngshì dōu hěn hǎo.|My colleagues are all nice.
球队|我喜欢这支球队。|Wǒ xǐhuān zhèzhī qiúduì.|I like this team.
上周|上周我去了北京。|Shàngzhōu wǒ qù le běijīng.|Last week I went to Beijing.
单位|你在哪个单位工作？|Nǐ zài nǎge dānwèi gōngzuò?|Which organization do you work for?
体育|他喜欢上体育课。|Tā xǐhuān shàng tǐyùkè.|He likes PE class.
黑色|他的车是黑色的。|Tā de chē shì hēisè de.|His car is black.
道路|这条道路很宽。|Zhè tiáo dàolù hěn kuān.|This road is wide.
大人|大人也要学习。|Dàrén yě yào xuéxí.|Adults need to study too.
绿色|我喜欢绿色的茶。|Wǒ xǐhuān lǜsè de chá.|I like green tea.`.split('\n').map(l=>l.split('|'));
const INFO={"我们":["pronoun","Everyday conversation"],"没有":["verb","Everyday conversation"],"他们":["pronoun","Everyday conversation"],"什么":["pronoun","Everyday conversation"],"现在":["time word","Time and weather"],"知道":["verb","Everyday conversation"],"时候":["time word","Time and weather"],"工作":["verb","Everyday conversation"],"你们":["pronoun","Everyday conversation"],"时间":["noun","Time and weather"],"怎么":["question word","Everyday conversation"],"这些":["pronoun","Everyday conversation"],"喜欢":["verb","Everyday conversation"],"还有":["adverb","Everyday conversation"],"今天":["time word","Time and weather"],"还是":["adverb","Everyday conversation"],"觉得":["verb","Everyday conversation"],"看到":["verb","Everyday conversation"],"起来":["verb","Everyday conversation"],"一起":["adverb","Everyday conversation"],"一些":["number or quantity","Everyday conversation"],"找到":["verb","Everyday conversation"],"非常":["adverb","Everyday conversation"],"孩子":["noun","Home and family"],"这里":["pronoun","Getting around"],"东西":["noun","Everyday conversation"],"一样":["adjective","Everyday conversation"],"重要":["adjective","Everyday conversation"],"告诉":["verb","Everyday conversation"],"出来":["verb","Everyday conversation"],"地方":["noun","Getting around"],"最后":["time word","Time and weather"],"朋友":["noun","Everyday conversation"],"得到":["verb","Everyday conversation"],"那些":["pronoun","Everyday conversation"],"准备":["verb","Everyday conversation"],"国家":["noun","Everyday conversation"],"电话":["noun","Shopping, health and leisure"],"女人":["noun","Everyday conversation"],"小时":["noun","Everyday conversation"],"有些":["pronoun","Everyday conversation"],"别人":["pronoun","Everyday conversation"],"男人":["noun","Everyday conversation"],"正在":["adverb","Everyday conversation"],"学校":["noun","School and study"],"身上":["noun","Everyday conversation"],"认识":["verb","Everyday conversation"],"明天":["time word","Time and weather"],"回来":["verb","Everyday conversation"],"晚上":["time word","Time and weather"],"谢谢":["expression","Everyday conversation"],"多少":["number or quantity","Everyday conversation"],"第二":["number or quantity","Everyday conversation"],"妈妈":["noun","Home and family"],"别的":["noun","Everyday conversation"],"电影":["noun","Shopping, health and leisure"],"回家":["verb","Home and family"],"昨天":["time word","Time and weather"],"先生":["noun","Everyday conversation"],"医院":["noun","Shopping, health and leisure"],"真的":["adverb","Everyday conversation"],"学生":["noun","School and study"],"儿子":["noun","Home and family"],"明白":["verb","Everyday conversation"],"记得":["verb","Everyday conversation"],"中国":["noun","Everyday conversation"],"身体":["noun","Everyday conversation"],"哪里":["pronoun","Getting around"],"那里":["pronoun","Getting around"],"电视":["noun","Shopping, health and leisure"],"介绍":["verb","Everyday conversation"],"下午":["time word","Time and weather"],"出去":["verb","Getting around"],"学习":["verb","School and study"],"老师":["noun","School and study"],"大学":["noun","School and study"],"医生":["noun","School and study"],"名字":["noun","Everyday conversation"],"她们":["pronoun","Everyday conversation"],"马上":["adverb","Everyday conversation"],"今年":["time word","Time and weather"],"手机":["noun","Shopping, health and leisure"],"看见":["verb","Everyday conversation"],"听到":["verb","Everyday conversation"],"女儿":["noun","Home and family"],"说话":["verb","Everyday conversation"],"汽车":["noun","Getting around"],"爸爸":["noun","Home and family"],"高兴":["adjective","Everyday conversation"],"去年":["time word","Time and weather"],"来到":["verb","Everyday conversation"],"睡觉":["verb","Home and family"],"电脑":["noun","Shopping, health and leisure"],"回到":["verb","Everyday conversation"],"家里":["noun","Home and family"],"不用":["adverb","Everyday conversation"],"认真":["adjective","Everyday conversation"],"房子":["noun","Home and family"],"飞机":["noun","Getting around"],"早上":["time word","Time and weather"],"回答":["verb","School and study"],"回去":["verb","Everyday conversation"],"打开":["verb","Everyday conversation"],"病人":["noun","Shopping, health and leisure"],"打电话":["verb","Shopping, health and leisure"],"休息":["verb","Shopping, health and leisure"],"一边":["noun","Everyday conversation"],"有的":["noun","Everyday conversation"],"忘记":["verb","Everyday conversation"],"房间":["noun","Home and family"],"吃饭":["verb","Food and drink"],"动作":["noun","Everyday conversation"],"衣服":["noun","Home and family"],"上班":["verb","Everyday conversation"],"生日":["noun","Time and weather"],"姐姐":["noun","Home and family"],"一半":["number or quantity","Everyday conversation"],"家人":["noun","Home and family"],"有时":["adverb","Everyday conversation"],"小姐":["noun","Everyday conversation"],"对不起":["expression","Everyday conversation"],"进去":["verb","Everyday conversation"],"哥哥":["noun","Home and family"],"没什么":["expression","Everyday conversation"],"路上":["noun","Getting around"],"天气":["noun","Time and weather"],"最好":["adverb","Everyday conversation"],"考试":["verb","School and study"],"有时候":["time word","Time and weather"],"旁边":["noun","Getting around"],"同学":["noun","School and study"],"帮忙":["verb","Everyday conversation"],"进来":["verb","Everyday conversation"],"见面":["verb","Everyday conversation"],"好看":["adjective","Everyday conversation"],"中间":["noun","Getting around"],"女生":["noun","Everyday conversation"],"地点":["noun","Getting around"],"星期":["noun","Time and weather"],"车上":["noun","Getting around"],"妹妹":["noun","Home and family"],"生气":["verb","Everyday conversation"],"地上":["noun","Getting around"],"上午":["time word","Time and weather"],"一会儿":["number or quantity","Everyday conversation"],"记住":["verb","Everyday conversation"],"下次":["time word","Time and weather"],"知识":["noun","School and study"],"机场":["noun","Getting around"],"学院":["noun","School and study"],"老人":["noun","Everyday conversation"],"工人":["noun","Everyday conversation"],"那边":["noun","Everyday conversation"],"弟弟":["noun","Home and family"],"干净":["adjective","Everyday conversation"],"在家":["noun","Home and family"],"网上":["noun","Everyday conversation"],"好吃":["adjective","Food and drink"],"明年":["time word","Time and weather"],"再见":["expression","Everyday conversation"],"这儿":["pronoun","Getting around"],"哪儿":["pronoun","Getting around"],"不对":["adjective","Everyday conversation"],"中午":["time word","Food and drink"],"起床":["verb","Home and family"],"是不是":["question word","Everyday conversation"],"开车":["verb","Getting around"],"干什么":["question word","Everyday conversation"],"门口":["noun","Getting around"],"常常":["adverb","Everyday conversation"],"这边":["pronoun","Getting around"],"男生":["noun","Everyday conversation"],"火车":["noun","Getting around"],"奶奶":["noun","Home and family"],"上次":["time word","Time and weather"],"唱歌":["verb","Shopping, health and leisure"],"右边":["noun","Getting around"],"上学":["verb","School and study"],"牛奶":["noun","Food and drink"],"女朋友":["noun","Everyday conversation"],"上课":["verb","School and study"],"爷爷":["noun","Home and family"],"听见":["verb","Everyday conversation"],"新年":["time word","Time and weather"],"男朋友":["noun","Everyday conversation"],"下班":["verb","Everyday conversation"],"水果":["noun","Food and drink"],"读书":["verb","School and study"],"那儿":["pronoun","Getting around"],"商店":["noun","Shopping, health and leisure"],"鸡蛋":["noun","Food and drink"],"没关系":["expression","Everyday conversation"],"地图":["noun","Getting around"],"坐下":["verb","Everyday conversation"],"桌子":["noun","Food and drink"],"白天":["time word","Time and weather"],"请问":["expression","Everyday conversation"],"哪些":["pronoun","Everyday conversation"],"晚饭":["noun","Food and drink"],"小学":["noun","School and study"],"图书馆":["noun","School and study"],"开玩笑":["verb","Everyday conversation"],"国外":["noun","Getting around"],"日期":["noun","Time and weather"],"饭店":["noun","Food and drink"],"中学":["noun","School and study"],"上网":["verb","Shopping, health and leisure"],"商场":["noun","Shopping, health and leisure"],"楼下":["noun","Getting around"],"面包":["noun","Food and drink"],"外国":["noun","Getting around"],"生病":["verb","Shopping, health and leisure"],"好听":["adjective","Everyday conversation"],"开会":["verb","Everyday conversation"],"钱包":["noun","Shopping, health and leisure"],"大学生":["noun","School and study"],"车站":["noun","Getting around"],"走路":["verb","Getting around"],"小朋友":["noun","Home and family"],"左边":["noun","Getting around"],"北京":["noun","Getting around"],"有用":["adjective","Everyday conversation"],"爱好":["noun","Shopping, health and leisure"],"不大":["expression","Everyday conversation"],"午饭":["noun","Food and drink"],"上车":["verb","Getting around"],"马路":["noun","Getting around"],"门票":["noun","Shopping, health and leisure"],"机票":["noun","Getting around"],"楼上":["noun","Getting around"],"打球":["verb","Shopping, health and leisure"],"下雨":["verb","Time and weather"],"下车":["verb","Getting around"],"杯子":["noun","Food and drink"],"放假":["verb","Shopping, health and leisure"],"路口":["noun","Getting around"],"有名":["adjective","Everyday conversation"],"中文":["noun","School and study"],"电视机":["noun","Shopping, health and leisure"],"早饭":["noun","Food and drink"],"一点儿":["number or quantity","Everyday conversation"],"书店":["noun","School and study"],"放学":["verb","School and study"],"关上":["verb","Everyday conversation"],"玩儿":["verb","Shopping, health and leisure"],"半天":["time word","Time and weather"],"星期天":["noun","Time and weather"],"车票":["noun","Getting around"],"看病":["verb","Shopping, health and leisure"],"电影院":["noun","Shopping, health and leisure"],"前天":["time word","Time and weather"],"后天":["time word","Time and weather"],"洗手间":["noun","Home and family"],"下课":["verb","School and study"],"请假":["verb","School and study"],"米饭":["noun","Food and drink"],"里边":["noun","Getting around"],"外语":["noun","School and study"],"没事儿":["expression","Everyday conversation"],"一块儿":["adverb","Everyday conversation"],"书包":["noun","School and study"],"小学生":["noun","School and study"],"外边":["noun","Getting around"],"中学生":["noun","School and study"],"本子":["noun","School and study"],"星期日":["noun","Time and weather"],"课本":["noun","School and study"],"汉语":["noun","School and study"],"后边":["noun","Getting around"],"西边":["noun","Getting around"],"上边":["noun","Getting around"],"打车":["verb","Getting around"],"东边":["noun","Getting around"],"包子":["noun","Food and drink"],"不客气":["expression","Everyday conversation"],"南边":["noun","Getting around"],"北边":["noun","Getting around"],"女孩儿":["noun","Home and family"],"下边":["noun","Getting around"],"汉字":["noun","School and study"],"请进":["expression","Everyday conversation"],"好玩儿":["adjective","Shopping, health and leisure"],"前边":["noun","Getting around"],"小孩儿":["noun","Home and family"],"教学楼":["noun","School and study"],"网友":["noun","Shopping, health and leisure"],"课文":["noun","School and study"],"请坐":["expression","Everyday conversation"],"半年":["time word","Time and weather"],"听写":["verb","School and study"],"面条儿":["noun","Food and drink"],"男孩儿":["noun","Home and family"],"一下儿":["number or quantity","Everyday conversation"],"有一些":["number or quantity","Everyday conversation"]};