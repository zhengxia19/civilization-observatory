// Curated, static historical observations. Coordinates are approximate reference points,
// not reconstructed borders. Signed years use -1 BCE, +1 CE; no year zero.
export const historyRefs={
 human:['Smithsonian · Introduction to Human Evolution','https://humanorigins.si.edu/education/introduction-human-evolution'],
 farming:['Smithsonian · Humans Change the World','https://humanorigins.si.edu/human-characteristics/humans-change-world'],
 meso:['Met · Mesopotamia, 8000–2000 BCE','https://www.metmuseum.org/zh/toah/ht/02/wam'],
 egypt:['Met · Egypt, 8000–2000 BCE','https://artistproject.metmuseum.org/toah/ht/02/afe.html'],
 indus:['UNESCO · Moenjodaro','https://whc.unesco.org/en/list/138'],
 caral:['UNESCO · Caral-Supe','https://whc.unesco.org/en/list/1269/'],
 jomon:['UNESCO · Jomon prehistoric sites','https://whc.unesco.org/en/list/1632'],
 yin:['UNESCO · Yin Xu','https://whc.unesco.org/en/list/1114/'],
 qin:['UNESCO · First Qin Emperor','https://whc.unesco.org/en/list/441'],
 rome:['UNESCO · Historic Centre of Rome','https://whc.unesco.org/en/list/91/'],
 tikal:['UNESCO · Tikal','https://whc.unesco.org/en/list/64/'],
 angkor:['UNESCO · Angkor','https://whc.unesco.org/en/list/668'],
 zimbabwe:['UNESCO · Great Zimbabwe','https://whc.unesco.org/en/list/364/'],
 timbuktu:['UNESCO · Timbuktu','https://whc.unesco.org/en/list/119/'],
 nan:['UNESCO · Nan Madol','https://whc.unesco.org/en/list/1503/'],
 inca:['UNESCO · Machu Picchu','https://whc.unesco.org/en/list/274/'],
 silk:['UNESCO · About the Silk Roads','https://www.unesco.org/en/silk-roads/about-silk-roads'],
 corridor:['UNESCO · Chang’an–Tianshan Corridor','https://whc.unesco.org/en/list/1442/'],
 gulf:['Met · Arabian Peninsula, 8000–2000 BCE','https://www.metmuseum.org/zh/toah/ht/02/wap.html'],
 industry:['UNESCO · Ironbridge Gorge','https://whc.unesco.org/en/list/371/'],
 transistor:['Computer History Museum · Point-contact transistor','https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/'],
 network:['Computer History Museum · Networking & the Web','https://www.computerhistory.org/timeline/networking-the-web/'],
 ai:['Our World in Data · Scaling up AI','https://ourworldindata.org/scaling-up-ai'],
 liangzhu:['UNESCO · Liangzhu City','https://whc.unesco.org/en/list/1592'],
 nalanda:['UNESCO · Nalanda Mahavihara','https://whc.unesco.org/en/list/1502'],
 athens:['UNESCO · Acropolis of Athens','https://whc.unesco.org/en/list/404'],
 samarra:['UNESCO · Samarra','https://whc.unesco.org/en/list/276/'],
 edison:['Smithsonian · Lighting a Revolution','https://americanhistory.si.edu/lighting/scripts/s19c.htm'],
 jikji:['BnF · Jikji','https://www.bnf.fr/en/jikji-treasure-world-printing'],
 gutenberg:['Library of Congress · Gutenberg Bible','https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html'],
 manila:['Met · Manila Galleon Trade','https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815'],
 beringia:['US National Park Service · Human Migration in Alaska','https://www.nps.gov/articles/aps-17-1-2.htm'],
 pop:['Our World in Data · Population Growth','https://ourworldindata.org/population-growth'],
};
// id, kind, display interval (inclusive), reference point, bilingual label/place/description, related tech IDs, sources.
const records=[
 ['migration','event',-60000,-30000,[40,12],['现代人扩散','Modern human dispersal'],['非洲与欧亚大陆','Africa and Eurasia'],['现代人从非洲扩散并逐渐抵达其他大陆；时间为宽泛观察窗口，并非单次迁徙。','Modern humans dispersed from Africa and reached other continents over time; this is a broad observation window, not a single migration.'],['tools'],['human']],
 ['australia','event',-50000,-40000,[132,-18],['澳大利亚早期人群','Early people in Australia'],['澳大利亚','Australia'],['现代人抵达澳大利亚的时间仍有研究分歧；此处为近似观察窗口。','The timing of settlement remains debated; this is an approximate observation window.'],['tools'],['human']],
 ['beringia','event',-16000,-10000,[-160,65],['美洲早期人群与白令地区','Early peopling of the Americas & Beringia'],['阿拉斯加与白令地区','Alaska and Beringia'],['白令地区是研究美洲早期人口扩散的重要区域；所示窗口不等于最早抵达年代，迁徙时间及路径仍有争议。','Beringia is central to research on early American settlement. The window does not date first arrival; timing and routes remain debated.'],['tools'],['beringia','human']],
 ['agri','tech',-10000,-7000,[39,36],['早期农业','Early agriculture'],['西亚','Western Asia'],['食物生产逐步出现；世界多地独立发展农业，不意味着从单一起源传播。','Food production emerged gradually; farming developed independently in multiple regions.'],['farm'],['farming','meso']],
 ['jomon','civ',-13000,-3000,[141,41],['北日本绳文社会','Northern Jomon communities'],['北海道南部与东北地区','Southern Hokkaido and northern Tohoku'],['定居狩猎、捕鱼和采集社会，具有陶器与复杂仪式传统。此处显示约一万年的遗址观察期。','Sedentary hunter-fisher-gatherers with pottery and ritual traditions. The window covers roughly ten millennia of site evidence.'],['ceramic','tools'],['jomon']],
 ['meso','civ',-3500,-2000,[45,31],['美索不达米亚早期城市','Early Mesopotamian cities'],['两河流域南部','Southern Mesopotamia'],['城市、书写与长距离交换的发展；此处为早期城市阶段，不代表文明的全部寿命。','Cities, writing and long-distance exchange developed; this represents an early urban phase rather than the civilization’s entire lifespan.'],['farm','irrigation','metallurgy'],['meso','gulf']],
 ['egypt','civ',-3100,-2000,[31,29],['古埃及早期王国','Early Egyptian kingdoms'],['尼罗河谷','Nile Valley'],['早期王朝和古王国时期的国家组织与纪念性建筑；所选观察期跨越多个政治阶段。','State organization and monumental architecture in the Early Dynastic and Old Kingdom eras; the window spans several political phases.'],['farm','stone','measurement'],['egypt']],
 ['caral','civ',-3000,-1800,[-77.5,-10.9],['卡拉尔文明','Caral-Supe'],['秘鲁苏佩河谷','Supe Valley, Peru'],['考古与放射性碳测年显示约公元前3000至1800年间的城市发展。','Archaeology and radiocarbon dating place urban development approximately between 3000 and 1800 BCE.'],['farm','stone'],['caral']],
 ['indus','civ',-2600,-1900,[68.1,27.3],['印度河城市文明','Indus urban civilization'],['摩亨佐·达罗一带','Mohenjo-daro area'],['第三千纪的城市遗存反映印度河文明的城市组织；成熟期年代为常用近似分期。','Third-millennium urban remains testify to Indus urban organization; the mature-phase dates are approximate.'],['farm','irrigation','ceramic'],['indus']],
 ['yin','civ',-1300,-1046,[114.3,36.1],['晚商殷墟','Late Shang at Yin Xu'],['安阳','Anyang'],['甲骨文字、青铜器和宫殿遗址体现晚商都城的组织与工艺。','Oracle-bone writing, bronze objects and palace remains illustrate the organization and craft of the late Shang capital.'],['metallurgy','ceramic'],['yin']],
 ['tikal','civ',-600,900,[-89.6,17.2],['蒂卡尔玛雅城市','Maya city of Tikal'],['中美洲低地','Mesoamerican lowlands'],['大型政治与经济中心，遗留建筑和铭文记录城市历史；不是玛雅文明的整体起止年代。','A major political and economic center, with architecture and inscriptions recording its history; not the full lifespan of Maya civilization.'],['farm','stone','measurement'],['tikal']],
 ['rome','civ',-27,476,[12.5,41.9],['罗马帝国（西部观察期）','Roman Empire (western period)'],['罗马与地中海','Rome and Mediterranean'],['罗马作为帝国中心，建筑与制度产生深远影响；476年为西部帝国传统分期，东部延续。','Rome was an imperial center with influential architecture and institutions. 476 CE is a conventional western endpoint; the eastern empire continued.'],['stone','mechanics','waterpower'],['rome']],
 ['qin','event',-221,-221,[108.9,34.3],['秦统一','Qin unification'],['关中','Guanzhong'],['公元前221年秦建立统一的中央集权国家。','In 221 BCE Qin established a unified centralized state.'],['measurement','metallurgy'],['qin']],
 ['angkor','civ',800,1431,[103.9,13.4],['吴哥','Angkor'],['柬埔寨吴哥地区','Angkor region, Cambodia'],['高棉王国都城遗存反映长期的建筑与水利组织。结束年为观察期近似分界。','Khmer capital remains illustrate long-term architecture and water management. The endpoint is an approximate observation boundary.'],['irrigation','stone'],['angkor']],
 ['zimbabwe','civ',1000,1500,[30.9,-20.3],['大津巴布韦','Great Zimbabwe'],['南部非洲','Southern Africa'],['石砌遗存见证11至15世纪绍纳社会的政治与经济发展。','Stone-built remains testify to Shona political and economic development from the eleventh to fifteenth centuries.'],['stone','metallurgy'],['zimbabwe']],
 ['timbuktu','civ',1400,1599,[-3,16.8],['廷巴克图','Timbuktu'],['西非萨赫勒','West African Sahel'],['15至16世纪的学术与贸易中心，连接跨撒哈拉交换网络。','An intellectual and commercial center in the fifteenth and sixteenth centuries, connected to trans-Saharan exchange.'],[],['timbuktu']],
 ['nan','civ',1200,1500,[158.3,6.8],['南马都尔','Nan Madol'],['波纳佩岛','Pohnpei'],['人工岛上的石构仪式与居住遗址反映太平洋岛屿的社会组织。','Stone ceremonial and residential remains on artificial islets reflect Pacific island social organization.'],['stone'],['nan']],
 ['inca','civ',1400,1599,[-72.5,-13.2],['印加马丘比丘','Inca Machu Picchu'],['安第斯山脉','Andes'],['15世纪建造的山地遗址体现石构建筑及土地利用；16世纪西班牙征服后被弃用。','A fifteenth-century mountain site exemplifies stone architecture and land use; abandoned after the Spanish conquest in the sixteenth century.'],['stone','farm'],['inca']],
 ['industry','tech',1750,1850,[-2.5,52.6],['工业革命早期','Early Industrial Revolution'],['英国铁桥峡谷','Ironbridge Gorge, Britain'],['18世纪机械化和冶铁发展，工业转型随后向世界其他地区扩展。观察期不是全球统一分期。','Eighteenth-century mechanization and iron production developed into wider industrial change. This window is not a universal periodization.'],['steam','steel','machining'],['industry']],
 ['transistor','tech',1947,1947,[-74.4,40.7],['点接触晶体管','Point-contact transistor'],['美国贝尔实验室','Bell Laboratories, US'],['1947年实现点接触晶体管，推动固态电子技术。','Point-contact transistor action was demonstrated in 1947, advancing solid-state electronics.'],['electronics','semiconductor'],['transistor']],
 ['network','tech',1969,1969,[-118.4,34.1],['ARPANET','ARPANET'],['美国加利福尼亚','California, US'],['1969年早期分组交换网络连接节点，成为互联网历史的一环。','ARPANET connected early packet-switching nodes in 1969, a milestone in Internet history.'],['telecom','computing'],['network']],
 ['liangzhu','civ',-3300,-2300,[119.95,30.4],['良渚文明','Liangzhu civilization'],['长江下游','Lower Yangtze'],['稻作支撑的早期区域性国家，遗址包括复杂水利工程、城址与玉器。','An early regional state based on rice agriculture, with water-management works, urban remains and jade artifacts.'],['farm','irrigation','stone'],['liangzhu']],
 ['athens','civ',-499,-400,[23.73,37.97],['古典雅典','Classical Athens'],['雅典卫城','Acropolis of Athens'],['公元前5世纪的卫城建筑体现古典希腊艺术和宗教传统。','Fifth-century BCE Acropolis monuments embody Classical Greek art and religious traditions.'],['stone','measurement'],['athens']],
 ['nalanda','civ',400,1299,[85.44,25.14],['那烂陀学术中心','Nalanda center of learning'],['印度比哈尔','Bihar, India'],['5至13世纪间的寺院与学术机构，是组织化教育与知识传播的案例。','A monastic and scholastic institution from the fifth to thirteenth centuries, illustrating organized learning and knowledge transmission.'],[],['nalanda']],
 ['samarra','civ',836,892,[43.88,34.2],['阿拔斯王朝萨迈拉','Abbasid Samarra'],['伊拉克底格里斯河沿岸','Tigris River, Iraq'],['836至892年间的阿拔斯王朝都城，遗存反映该时期的城市和建筑。','An Abbasid capital from 836 to 892, with remains illustrating urban and architectural development.'],['ceramic','stone'],['samarra']],
 ['pearl','tech',1882,1882,[-74.0,40.71],['珍珠街发电站','Pearl Street Station'],['纽约','New York'],['1882年中心发电站投运，示范商业供电及配电系统。','A central generating station began operation in 1882, demonstrating commercial electricity supply and distribution.'],['electricity','generator'],['edison']],
 ['jikji','tech',1377,1377,[127.5,36.6],['《直指》金属活字印刷','Jikji metal movable type'],['朝鲜半岛清州','Cheongju, Korean peninsula'],['1377年使用金属活字印制《直指》，是现存早期金属活字书籍的重要证据。','Jikji was printed with metal movable type in 1377, important surviving evidence of early metal-type books.'],[],['jikji']],
 ['gutenberg','tech',1455,1455,[8.27,50.0],['古腾堡圣经','Gutenberg Bible'],['美因茨','Mainz'],['约1455年完成印制，代表欧洲活字印刷的重要发展；不等于全球首次发明印刷。','Printing was completed around 1455, a key European movable-type development, not the first invention of printing worldwide.'],[],['gutenberg']],
 ['ai','tech',2010,2024,[-122.1,37.4],['深度学习与计算扩展','Deep learning and scaling'],['全球；地图点仅作参考','Global; map point is illustrative'],['2010年代以来代表性模型训练计算量快速增长；该地点不代表唯一发源地。','Training compute for notable models rose rapidly from the 2010s; the marker is not a unique origin.'],['ai','computing'],['ai']],
];
export const historyRecords=records.map(([id,kind,start,end,point,name,place,description,tech,refs])=>({id,kind,start,end,point,name,place,description,tech,refs}));
// Schematic connections between broad regions, not surveyed tracks or uninterrupted use.
export const historyRoutes=[
 {id:'gulftrade',kind:'trade',start:-2500,end:-2000,point:[52,26],path:[[45,31],[49,27],[55,26],[62,24],[68,27]],name:['波斯湾—印度河交换','Gulf–Indus exchange'],place:['两河流域与印度河流域','Mesopotamia and Indus Valley'],description:['第三千纪后期的区域交换联系；折线仅表示联系方向和主要区域。','Late third-millennium exchange links; the line connects broad regions only.'],tech:[],refs:['gulf','meso']},
 {id:'silkland',kind:'trade',start:500,end:1599,point:[78,40],path:[[109,34],[95,40],[87,43],[75,42],[67,39],[51,35],[37,36]],name:['陆上丝绸之路','Overland Silk Roads'],place:['欧亚大陆','Eurasia'],description:['长安—天山走廊在6至14世纪繁荣，延续至16世纪；示意更广泛网络的部分连接，不表示单条固定商路。','The Chang’an–Tianshan corridor flourished in the sixth–fourteenth centuries and remained in use into the sixteenth; the line is schematic.'],tech:[],refs:['corridor','silk']},
 {id:'silksea',kind:'trade',start:800,end:1500,point:[80,9],path:[[113,23],[105,5],[80,8],[57,21],[43,12]],name:['海上丝绸之路','Maritime Silk Roads'],place:['东亚、南亚与阿拉伯海','East Asia, South Asia and Arabian Sea'],description:['海路承载商品及宗教文化交流；选取中世纪观察窗，不能视为航线开通或关闭的精确年份。','Maritime networks conveyed goods, religions and culture; the medieval window is not an exact opening or closing date.'],tech:[],refs:['silk']},
 {id:'sahara',kind:'trade',start:1400,end:1599,point:[-4,24],path:[[-3,16.8],[-4,22],[-5,30],[-6,34]],name:['跨撒哈拉交换','Trans-Saharan exchange'],place:['西非与北非','West and North Africa'],description:['以廷巴克图繁荣时期为观察窗口，连接萨赫勒与北非。示意线并非真实商队路线。','The window covers Timbuktu’s flourishing period, connecting the Sahel and North Africa schematically.'],tech:[],refs:['timbuktu']},
 {id:'manila',kind:'trade',start:1565,end:1815,point:[170,25],path:[[121,14.6],[145,26],[180,35],[-180,35],[-140,30],[-100,17]],name:['马尼拉大帆船贸易','Manila Galleon trade'],place:['菲律宾与墨西哥','Philippines and Mexico'],description:['1565至1815年间跨太平洋贸易将亚洲商品与美洲白银交换；线条仅连接大致区域，不复原实际航路。','Transpacific trade exchanged Asian goods for American silver between 1565 and 1815. The line represents broad connections, not actual ship tracks.'],tech:[],refs:['manila']},
 {id:'paper',kind:'tech',start:600,end:1500,point:[67,35],path:[[109,34],[87,43],[67,39],[44,33],[12,42]],name:['造纸知识传播','Papermaking knowledge exchange'],place:['欧亚大陆','Eurasia'],description:['造纸知识经丝路网络传播。线条仅表示概括性联系，观察窗不代表逐站抵达年代。','Papermaking knowledge spread through Silk Roads networks. The line indicates broad links, not dates of arrival at each stop.'],tech:[],refs:['silk']},
];
// Rounded global estimates from the labeled milestones of OWID Population Growth.
// No interpolation or invented regional breakdown. Units: millions of people.
export const historyPopulation=[[-10000,4],[1700,595],[1800,983],[1900,1600],[1927,2000],[1960,3000],[1975,4000],[1987,5000],[1998,6000],[2010,7000],[2022,8000]].map(([year,millions])=>({year,millions,ref:'pop'}));
export const allHistory=[...historyRecords,...historyRoutes];
export const historyMin=-60000;
export const historyMax=2024;
export function yearIndex(y){return y<0?y+1:y}
export function indexYear(i){return i<=0?i-1:i}

