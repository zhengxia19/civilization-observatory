export const domains=[{name:'基础资源',color:'#68bfa8'},{name:'农业与材料',color:'#86c56d'},{name:'动力与制造',color:'#e0b36d'},{name:'工业系统',color:'#75a9ed'},{name:'信息与前沿',color:'#b69bea'}];
// 教学用技术依赖模型：不是历史发明顺序，也不是完整的工程必要条件。
const raw=[
['water','淡水资源',0,[], '自然水体及可利用的水源。','集水、储存和输配'],
['stone','石材与矿物',0,[], '石器、矿石及建筑材料的自然来源。','识别矿物及开采'],
['biomass','生物质资源',0,[], '木材、植物纤维与可作为燃料的有机物。','采集、干燥和加工'],
['fire','火与热控制',0,['biomass'],'利用燃烧获得热量，实现烹饪、干燥和材料热处理。','燃料、点火与通风'],
['tools','基础工具',0,['stone'],'通过打制、磨制等工艺制成可用工具。','石材、木柄和连接材料'],
['farm','农业生产',1,['water','tools','biomass'],'通过种植、灌溉和收获建立稳定食物供给。','土壤、种子与水源'],
['ceramic','陶器与窑炉',1,['stone','fire'],'将黏土成形并烧制，获得容器和耐热材料。','黏土、燃料、温度控制'],
['wood','木工与结构',1,['tools','biomass'],'加工木材，形成结构、机械构件和工具。','木材、切削工具、连接方式'],
['mining','采矿与选矿',1,['tools','stone'],'获取矿石并初步分离有用矿物与废石。','矿藏、运输、工具'],
['charcoal','木炭制备',1,['biomass','fire'],'在受限氧气条件下处理木材，获得富碳燃料。','干燥木材、热控制'],
['metallurgy','基础冶金',2,['mining','ceramic','charcoal'],'通过热化学过程从矿物或原料金属获得可加工金属。','矿石、还原条件、炉体'],
['mechanics','机械传动',2,['wood','tools'],'利用杠杆、轴、轮、齿轮等结构传递机械功。','结构材料、轴承与加工'],
['waterpower','水力动力',2,['water','mechanics'],'利用流动水体的能量驱动机械设备。','水头、流量、传动机构'],
['glass','玻璃制造',2,['ceramic','fire','stone'],'熔融玻璃原料并成形，用于容器、窗材和光学基础。','硅质原料、助熔剂、窑炉'],
['chemistry','基础化学工艺',2,['ceramic','water','fire'],'通过溶解、蒸馏、反应与分离获取有用物质。','容器、热源、原料'],
['steel','钢铁生产',3,['metallurgy','charcoal'],'控制金属成分与热加工，获取适合工程用途的钢材。','铁源、碳含量控制、热处理'],
['steam','蒸汽动力',3,['metallurgy','mechanics','water'],'以热能产生压力并转化为机械功。','锅炉、密封、机械结构及安全工程'],
['machining','精密机械加工',3,['metallurgy','mechanics'],'利用机床与测量手段稳定生产尺寸受控的零件。','刀具、机床、计量与动力'],
['electricity','电力生成与输配',3,['mechanics','metallurgy','steam'],'将机械能等形式转化为电能并输送。蒸汽动力仅代表模型中的一条路径。','发电机、绝缘、导体、保护系统'],
['industrychem','工业化学',3,['chemistry','machining'],'在工程设备中进行规模化反应、分离和质量控制。','反应器、原料、工艺控制'],
['telecom','电信网络',4,['electricity','machining'],'通过电信号或电磁波传递信息。','电源、通信设备、协议'],
['optics','精密光学',4,['glass','machining'],'制造并校准精密光学部件。','玻璃、加工和测量'],
['electronics','电子技术',4,['electricity','industrychem','machining'],'利用电子器件处理和控制信号。','导体、绝缘体、器件制造'],
['semiconductor','半导体制造',4,['electronics','optics','industrychem'],'以高纯材料、图形化和工艺控制制造半导体器件。','洁净环境、材料、精密设备与测量'],
['computing','计算机系统',4,['electronics','semiconductor'],'利用电子逻辑、存储及软件实现通用计算。','器件、系统架构、软件'],
['ai','人工智能',4,['computing','telecom'],'通过算法、数据和计算资源建立具有特定智能能力的系统。网络是此模型所选的现代规模化路径。','计算资源、算法、数据'],
["irrigation","灌溉与排水",1,["water","tools"],"通过输水、储水和排水调节作物根区的水分；雨养农业并不必须采用灌溉。","可用水源、渠道或管道、地形和土壤条件"],
["textiles","纺织工艺",1,["biomass","tools"],"将可纺纤维制成纱线，再通过织造或其他成形方式制造织物。","纤维、纺纱工具、织造设备"],
["measurement","计量与测量",2,["tools"],"通过标准单位、量具和比较方法提高尺寸、质量及过程测量的一致性。","量具、参考标准、校准方法"],
["windpower","风力动力",2,["mechanics"],"利用风推动叶片或其他受风结构，将气流动能转化为机械功。","风况、转子、轴与支承结构"],
["conductors","导体与绝缘",3,["metallurgy"],"使用导电材料构成电流通路，并用绝缘材料隔离带电部件；导电材料不只限于金属。","导电材料、绝缘材料、连接和防护"],
["generator","电磁发电机",3,["conductors","mechanics"],"相对运动改变线圈的磁通量，产生感应电动势；原动机可来自水、风或热动力。","磁场、线圈、转子或其他运动机构、外部动力"],
["battery","电化学电源",3,["chemistry","conductors"],"利用电化学反应在电极之间建立电势差，为外部回路供电；不依赖旋转发电机。","电极、电解质、隔离结构、外部电路"],
["vacuumtube","真空电子管",4,["glass","electricity","conductors"],"利用真空中的电子运动实现整流、放大或开关；电子管可用于早期电子计算机。","真空密封、电子发射结构、电极、电源"],
["photovoltaic","光伏发电",4,["semiconductor","conductors"],"光照在半导体器件中产生可收集的电荷，直接输出电能，不需要旋转发电机。","光伏材料、器件、电连接和光照"]
];
// Dependencies are modeled capabilities, not a universal engineering checklist.
export const techReferences={
  "hydro": [
    "U.S. DOE · How Hydropower Works",
    "https://www.energy.gov/cmei/water/how-hydropower-works"
  ],
  "wind": [
    "U.S. DOE · How Do Wind Turbines Work?",
    "https://www.energy.gov/cmei/systems/how-do-wind-turbines-work"
  ],
  "pv": [
    "U.S. DOE · Solar Photovoltaic Technology Basics",
    "https://www.energy.gov/cmei/systems/solar-photovoltaic-technology-basics"
  ],
  "gen": [
    "OpenStax · Electromagnetic Induction",
    "https://openstax.org/books/physics/pages/20-3-electromagnetic-induction"
  ],
  "comp": [
    "Computer History Museum · Computers",
    "https://www.computerhistory.org/timeline/computers/"
  ],
  "trans": [
    "Computer History Museum · Transistorized Computers Emerge",
    "https://www.computerhistory.org/siliconengine/transistorized-computers-emerge/"
  ],
  "chips": [
    "ASML · How Microchips Are Made",
    "https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made"
  ],
  "water": [
    "USGS · Freshwater and the Water Cycle",
    "https://www.usgs.gov/water-science-school/science/freshwater-lakes-and-rivers-and-water-cycle"
  ],
  "bio": [
    "U.S. DOE · Bioenergy Basics",
    "https://www.energy.gov/cmei/fuels/bioenergy-basics"
  ],
  "irrigation": [
    "FAO · Supplemental Irrigation",
    "https://www.fao.org/family-farming/detail/en/c/1708594/"
  ],
  "steel": [
    "World Steel Association · Steelmaking Process",
    "https://worldsteel.org/about-steel/steelmaking-process/"
  ],
  "metrology": [
    "NIST · Metrology",
    "https://www.nist.gov/metrology"
  ],
  "battery": [
    "U.S. DOE · Batteries",
    "https://www.energy.gov/science/doe-explainsbatteries"
  ]
};
const techOverrides={
  "farm": {
    "supports": [
      "irrigation"
    ],
    "refs": [
      "irrigation"
    ]
  },
  "metallurgy": {
    "common": [
      "mining",
      "fire"
    ],
    "routes": [
      [
        "ceramic",
        "charcoal"
      ]
    ],
    "desc": "以矿物或原料金属为输入，通过热、化学或其他工艺获取金属；此处只建模一条炉内还原路线，其他冶金工艺不一定需要木炭。"
  },
  "steel": {
    "common": [
      "metallurgy"
    ],
    "supports": [
      "charcoal",
      "measurement",
      "fire"
    ],
    "desc": "以含铁原料制备钢并控制成分与组织；碳源、热源和工艺随炼钢路线变化，木炭不是所有路线的必要条件。",
    "refs": [
      "steel"
    ]
  },
  "machining": {
    "common": [
      "metallurgy",
      "mechanics",
      "measurement"
    ],
    "refs": [
      "metrology"
    ]
  },
  "electricity": {
    "common": [
      "conductors"
    ],
    "routes": [
      [
        "generator",
        "waterpower"
      ],
      [
        "generator",
        "windpower"
      ],
      [
        "generator",
        "steam"
      ],
      [
        "battery"
      ]
    ],
    "desc": "从机械能或化学能获得可用电力，并进行连接与分配。前三条路线使用电磁发电机，电池路线仅表示局部供电；不等同于公共电网。光伏作为另一种发电能力单独展示，当前不纳入从零重建路线。",
    "refs": [
      "hydro",
      "wind",
      "gen",
      "pv",
      "battery"
    ],
    "resources": "原动机与发电机或电化学电源、导体、绝缘及保护装置",
    "name": "电力供应"
  },
  "waterpower": {
    "refs": [
      "hydro"
    ]
  },
  "windpower": {
    "refs": [
      "wind"
    ]
  },
  "generator": {
    "refs": [
      "gen",
      "hydro",
      "wind"
    ]
  },
  "electronics": {
    "common": [
      "electricity",
      "conductors"
    ],
    "supports": [
      "machining"
    ],
    "desc": "利用可控电子器件实现信号处理、开关与放大。器件可以使用真空技术或固态技术，精密加工有助于提高制造一致性。",
    "refs": [
      "comp",
      "trans"
    ]
  },
  "semiconductor": {
    "common": [
      "electronics",
      "optics",
      "industrychem",
      "measurement"
    ],
    "refs": [
      "chips"
    ]
  },
  "computing": {
    "common": [
      "electricity",
      "electronics"
    ],
    "routes": [
      [
        "semiconductor"
      ],
      [
        "vacuumtube"
      ]
    ],
    "desc": "此节点专指电子数字计算机：以可控电子器件实现逻辑、存储与程序执行。半导体和真空电子管代表两条不同的硬件路线，不要求两者同时具备。",
    "refs": [
      "comp",
      "trans"
    ]
  },
  "vacuumtube": {
    "refs": [
      "comp",
      "trans"
    ]
  },
  "photovoltaic": {
    "refs": [
      "pv"
    ]
  },
  "ai": {
    "common": [
      "computing"
    ],
    "supports": [
      "telecom"
    ],
    "desc": "通过算法、计算资源和数据实现特定智能任务；联网可促进数据交换与分布式计算，但不是本地人工智能运行的必要条件。"
  },
  "water": {
    "refs": [
      "water"
    ]
  },
  "biomass": {
    "refs": [
      "bio"
    ]
  },
  "irrigation": {
    "refs": [
      "irrigation"
    ]
  },
  "measurement": {
    "refs": [
      "metrology"
    ]
  },
  "battery": {
    "refs": [
      "battery"
    ]
  }
};
export const tech=raw.map(([id,name,domain,requires,description,resources])=>{
  const m=techOverrides[id]||{}; const common=m.common??requires, routes=m.routes??[], supports=m.supports??[];
  return {id,name:m.name??name,domain,description:m.desc??description,resources:m.resources??resources,common,routes,supports,refs:m.refs??[],requires:[...new Set([...common,...(routes[0]||[])])]};
});
// All candidate dependency edges for the atlas, including optional support.
export const techEdges=tech.flatMap(n=>{const m=new Map();for(const id of n.common)m.set(id,'required');for(const route of n.routes)for(const id of route)if(!m.has(id))m.set(id,n.routes.length>1?'alternative':'required');for(const id of n.supports)if(!m.has(id))m.set(id,'support');return [...m].map(([from,kind])=>({from,to:n.id,kind}));});
export const history=[
{year:-10000,name:'农业起源',era:'农业文明',description:'多个地区逐步出现农业和动物驯化。时间为示意性的近似值。',tech:'farm'},
{year:-3500,name:'早期城市与文字',era:'早期文明',description:'西亚等地区出现早期城市与书写系统，具体年代因地区与定义而异。',tech:'farm'},
{year:-1200,name:'铁器使用扩展',era:'金属时代',description:'铁器在部分地区逐渐普及；不是全球统一的起始时间。',tech:'metallurgy'},
{year:1760,name:'工业革命',era:'工业时代',description:'以英国为代表的机械化工业转型逐渐展开。1760 年为常见的约略分期。',tech:'steam'},
{year:1880,name:'电气化发展',era:'工业时代',description:'19 世纪后期电力工程和商业供电逐步发展。',tech:'electricity'},
{year:1947,name:'晶体管',era:'信息时代',description:'贝尔实验室成功演示早期晶体管，推动固态电子技术。',tech:'electronics'},
{year:1969,name:'ARPANET',era:'信息时代',description:'早期分组交换网络开始连接节点，成为互联网发展历史的一环。',tech:'telecom'},
{year:2020,name:'大规模机器学习',era:'智能时代',description:'以 2020 年为示意观察节点，代表大规模模型与计算基础设施的发展阶段。',tech:'ai'}];
export const supply=[{id:'energy',name:'能源供应',color:'#e0b36d',x:110,y:195,requires:[],description:'为工业过程与电力提供能量。'},{id:'ore',name:'矿产原料',color:'#86c56d',x:110,y:365,requires:[],description:'为材料生产提供输入。'},{id:'power',name:'电力系统',color:'#75a9ed',x:345,y:135,requires:['energy'],description:'将能源转换为工业可用电力。'},{id:'materials',name:'基础材料',color:'#75a9ed',x:345,y:300,requires:['ore','energy'],description:'包括金属和基础化工材料。'},{id:'logistics',name:'交通运输',color:'#75a9ed',x:345,y:465,requires:['energy'],description:'实现原料与成品的流通。'},{id:'equipment',name:'工业装备',color:'#b69bea',x:585,y:180,requires:['power','materials'],description:'生产设备与工业维护能力。'},{id:'food',name:'食品供应',color:'#b69bea',x:585,y:365,requires:['power','logistics'],description:'食品生产、处理与配送。'},{id:'chips',name:'电子器件',color:'#56d6bd',x:815,y:180,requires:['equipment','power','materials'],description:'代表现代电子制造链。'},{id:'services',name:'社会服务',color:'#56d6bd',x:815,y:365,requires:['food','logistics','power'],description:'代表依赖工业系统运行的服务。'}];
export const sources=[['Natural Earth','https://www.naturalearthdata.com/','低分辨率国界底图；随环境提供的 Natural Earth 数据副本，精确发行版本未核实。'],['Our World in Data · Technology','https://ourworldindata.org/technology-long-run','历史技术变迁的参考概览；原型中的事件仅作示意，未完成逐条文献考证。']];
