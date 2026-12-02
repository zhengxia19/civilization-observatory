// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const metalSources = {
  "k16_bloom": [
    "Historic England Bloomery Iron Smelting (25/2012)",
    "https://historicengland.org.uk/research/results/reports/25-2012"
  ],
  "k16_experiment": [
    "University of Sheffield: Smelting conditions and smelting products",
    "https://eprints.whiterose.ac.uk/id/eprint/167178/"
  ],
  "k16_steel": [
    "worldsteel Raw materials",
    "https://worldsteel.org/about-steel/raw-materials/"
  ],
  "k16_routes": [
    "AISI Steel Production",
    "https://www.steel.org/steel-technology/steel-production/"
  ],
  "k16_irena": [
    "IRENA Iron and steel",
    "https://www.irena.org/Decarbonising-hard-to-abate-sectors-with-renewables-Enablers-and-recommendations/Industry-sector/Iron-and-steel"
  ],
  "k16_bronze": [
    "Met American Bronze Casting",
    "https://www.metmuseum.org/essays/american-bronze-casting"
  ],
  "k16_china": [
    "Met Shang and Zhou Bronze Age",
    "https://www.metmuseum.org/ko/essays/shang-and-zhou-dynasties-the-bronze-age-of-china"
  ],
  "k16_al": [
    "International Aluminium Institute mining and refining",
    "https://alustory.international-aluminium.org/mining-refining/"
  ],
  "k16_heat": [
    "TWI Heat Treatment Services",
    "https://www.twi-global.com/what-we-do/services-and-support/manufacturing-production-support/heat-treatment"
  ],
  "k16_hard": [
    "NIST Hardness standardization",
    "https://www.nist.gov/programs-projects/hardness-standardization-and-measurements"
  ],
  "k16_energy": [
    "IEA Driving energy efficiency in heavy industries",
    "https://www.iea.org/articles/driving-energy-efficiency-in-heavy-industries"
  ]
};
export const metalKnowledge = [
  {
    "id": "K16-01",
    "title": [
      "冶金原理与材料选择",
      "Metallurgical principles and material choice"
    ],
    "tech": [
      "metallurgy",
      "mining",
      "chemistry",
      "fire"
    ],
    "supply": [
      "ore",
      "minerals",
      "steel",
      "chemicals"
    ],
    "keywords": "冶金 还原 熔炼 精炼 合金 炉渣 Metallurgical principles and material choice",
    "related": [
      "K04-09",
      "K06-08",
      "K09-06",
      "K15-01"
    ],
    "flow": [
      [
        "从矿到金属",
        "From ore to metal"
      ],
      [
        "选择路线",
        "Choose route"
      ],
      [
        "理论与实际",
        "Theory versus actual"
      ]
    ],
    "sections": [
      {
        "title": [
          "从矿到金属",
          "From ore to metal"
        ],
        "text": [
          "鉴定矿物、品位及脉石，选矿得到精矿；化学还原或电解改变金属化合物，熔炼分离金属与渣，精炼调成分。熔化已存在金属并非还原。",
          "Identify mineral, grade and gangue, beneficiate; reduction/electrolysis converts compounds, smelting separates metal/slag, refining adjusts chemistry. Melting existing metal is not reduction."
        ],
        "refs": [
          "k16_steel",
          "k16_bloom"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择路线",
          "Choose route"
        ],
        "text": [
          "自然金属可直接成形，氧化矿、硫化矿及稳定氧化物需不同火法、湿法、电化学路线；按矿相、热源、还原剂、耐材及污染控制选择。",
          "Native metal can be formed directly; oxides, sulfides and stable compounds require distinct pyro/hydro/electro routes, based on mineralogy, heat, reductant, lining and emissions."
        ],
        "refs": [
          "k16_steel",
          "k16_bloom"
        ],
        "type": "route"
      },
      {
        "title": [
          "理论与实际",
          "Theory versus actual"
        ],
        "text": [
          "假设矿石100 kg含金属30%，回收率80%，得24 kg目标金属当量。精矿、粗金属、合金成品和废渣应分列，不以理论品位当实际收得。",
          "100 kg hypothetical 30% ore at 80% recovery gives 24 kg target metal equivalent. Separate concentrate, crude metal, alloy and slag."
        ],
        "refs": [
          "k16_steel",
          "k16_bloom"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-02",
    "title": [
      "自然金属与铜",
      "Native metals and copper"
    ],
    "tech": [
      "metallurgy",
      "mining",
      "tools",
      "fire"
    ],
    "supply": [
      "ore",
      "minerals",
      "machinery"
    ],
    "keywords": "自然铜 孔雀石 氧化铜 硫化铜 电解精炼 Native metals and copper",
    "related": [
      "K04-04",
      "K07-10",
      "K09-06"
    ],
    "flow": [
      [
        "自然铜",
        "Native copper"
      ],
      [
        "矿石路线",
        "Ore routes"
      ],
      [
        "质量与用途",
        "Quality and use"
      ]
    ],
    "sections": [
      {
        "title": [
          "自然铜",
          "Native copper"
        ],
        "text": [
          "自然铜是已呈金属状态的铜，确认来源后可作低负荷成形材料；变形加工会加工硬化，适配退火恢复部分延展性。与炼矿取得铜不同。",
          "Native copper is already metal; verified stock can serve light forming. Cold deformation work-hardens, suitable annealing restores ductility. Distinct from ore smelting."
        ],
        "refs": [
          "k16_bronze",
          "k16_china"
        ],
        "type": "route"
      },
      {
        "title": [
          "矿石路线",
          "Ore routes"
        ],
        "text": [
          "氧化铜矿可走经验证的热还原或湿法浸出—萃取—电积；硫化铜矿通常选矿后火法熔炼、吹炼与精炼，或专业湿法路线。含硫砷矿和熔体需专用气体、废液及炉衬控制。",
          "Oxide ores may use qualified thermal reduction or leach–extraction–electrowinning; sulfides often concentrate, smelt, convert and refine, or engineered hydrometallurgy. Control sulfur/arsenic, effluent and refractories."
        ],
        "refs": [
          "k16_bronze",
          "k16_china"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量与用途",
          "Quality and use"
        ],
        "text": [
          "铜的导电、延展性与杂质有关；工具合金与导体铜要求不同。记录化验、产率和产品等级，不使用未知矿自制金属。",
          "Conductivity/ductility depend on impurities; tooling alloys and conductor copper differ. Record assay, recovery and grade; no improvised unknown-ore smelting."
        ],
        "refs": [
          "k16_bronze",
          "k16_china"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-03",
    "title": [
      "锡与青铜",
      "Tin and bronze"
    ],
    "tech": [
      "metallurgy",
      "mining",
      "ceramic"
    ],
    "supply": [
      "ore",
      "minerals",
      "machinery"
    ],
    "keywords": "锡石 锡 青铜 合金 铸造 Tin and bronze",
    "related": [
      "K04-04",
      "K16-02",
      "K09-06"
    ],
    "flow": [
      [
        "锡与合金",
        "Tin and alloys"
      ],
      [
        "模具与铸造",
        "Molds and casting"
      ],
      [
        "配料算例",
        "Alloy accounting"
      ]
    ],
    "sections": [
      {
        "title": [
          "锡与合金",
          "Tin and alloys"
        ],
        "text": [
          "锡石主要SnO₂，需选矿和适配还原精炼；锡青铜主要Cu-Sn，其他铜合金不能一概称固定比例青铜。锡含量、杂质和组织决定性能。",
          "Cassiterite is mainly SnO₂, requiring beneficiation and qualified reduction/refining. Tin bronze is Cu-Sn; other copper alloys are not one recipe. Composition and microstructure matter."
        ],
        "refs": [
          "k16_china",
          "k16_bronze"
        ],
        "type": "route"
      },
      {
        "title": [
          "模具与铸造",
          "Molds and casting"
        ],
        "text": [
          "商周陶范分块制模与失蜡、砂型是不同铸造路线；先制作冷态泥或蜡模型验证分型、形状与装配。金属熔铸须合格坩埚、干燥模具、专业设施和检验。",
          "Chinese piece molds differ from lost-wax and sand casting. Cold clay/wax models demonstrate geometry and parting; actual casting needs rated crucible, dry mold, professional facility and inspection."
        ],
        "refs": [
          "k16_china",
          "k16_bronze"
        ],
        "type": "route"
      },
      {
        "title": [
          "配料算例",
          "Alloy accounting"
        ],
        "text": [
          "假设目标合金总质量1 kg且理论10%锡，理想纯金属投入900 g铜、100 g锡；只说明质量分数，非用途配方或实际熔炼工艺。",
          "Hypothetical 1 kg at 10% Sn means 900 g Cu and 100 g Sn ideally; mass fraction only, not a service recipe."
        ],
        "refs": [
          "k16_china",
          "k16_bronze"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-04",
    "title": [
      "早期铁与块炼铁",
      "Early iron and bloomery iron"
    ],
    "tech": [
      "metallurgy",
      "mining",
      "charcoal",
      "fire"
    ],
    "supply": [
      "ore",
      "steel",
      "biomass",
      "machinery"
    ],
    "keywords": "块炼铁 海绵铁 炉渣 锻实 风口 bloomery Early iron and bloomery iron",
    "related": [
      "K04-03",
      "K06-06",
      "K06-09",
      "K09-06"
    ],
    "flow": [
      [
        "块炼炉原理",
        "Bloomery mechanism"
      ],
      [
        "原料与后处理",
        "Feed and consolidation"
      ],
      [
        "实验依据与验收",
        "Evidence and acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "块炼炉原理",
          "Bloomery mechanism"
        ],
        "text": [
          "典型竖炉由耐火炉身、供风接口、反应区、炉渣收集区和取铁/检修接口构成。铁氧化物在含碳燃料形成的还原气氛中逐步还原，铁未必整体熔化，较流动的含铁硅酸盐渣与海绵状铁块分离。",
          "A shaft bloomery has refractory body, air inlet, reaction zone, slag collection and access. Carbonaceous fuel supports reducing gas; iron oxides reduce without necessarily melting the iron, with fluid iron-silicate slag separated from spongy bloom."
        ],
        "refs": [
          "k16_bloom",
          "k16_experiment"
        ],
        "type": "route"
      },
      {
        "title": [
          "原料与后处理",
          "Feed and consolidation"
        ],
        "text": [
          "先核实矿物、品位、粒度和脉石，木炭及供风、炉衬为前置。出炉铁块仍含渣和孔隙，专业反复热加工锻实、分级及组织检测。炉型、渣排放和供风参数需根据矿石与考古试验核实，不给未经验证施工参数。",
          "Verify ore mineralogy, grade, size and gangue; charcoal, air and refractory are prerequisites. Bloom contains slag/pores and needs qualified hot consolidation, grading and metallography. Furnace geometry, slag handling and air depend on ore/experiments; no unverified construction settings."
        ],
        "refs": [
          "k16_bloom",
          "k16_experiment"
        ],
        "type": "route"
      },
      {
        "title": [
          "实验依据与验收",
          "Evidence and acceptance"
        ],
        "text": [
          "Historic England 25/2012分析2001年XP88块炼实验原料、产品与废物；Sheffield研究比较炉型。记录矿料、炭、铁块、渣中铁、锻实后净金属及成分，不能以铁块总重等同纯铁收率。",
          "Historic England 25/2012 analyzes XP88 (2001) feed/products/waste; Sheffield compares furnace designs. Log ore, fuel, bloom, slag iron and consolidated metal; gross bloom is not pure iron yield."
        ],
        "refs": [
          "k16_bloom",
          "k16_experiment"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-05",
    "title": [
      "铸铁与高炉炼铁",
      "Cast iron and blast furnaces"
    ],
    "tech": [
      "steel",
      "metallurgy",
      "charcoal",
      "mechanics"
    ],
    "supply": [
      "ore",
      "coal",
      "steel",
      "machinery"
    ],
    "keywords": "高炉 生铁 焦炭 鼓风 炉身 炉缸 Cast iron and blast furnaces",
    "related": [
      "K06-07",
      "K09-06",
      "K16-04"
    ],
    "flow": [
      [
        "高炉结构",
        "Blast furnace structure"
      ],
      [
        "与块炼铁比较",
        "Compare bloomery"
      ],
      [
        "工程前提",
        "Engineering prerequisites"
      ]
    ],
    "sections": [
      {
        "title": [
          "高炉结构",
          "Blast furnace structure"
        ],
        "text": [
          "高炉为逆流反应系统：炉顶装料、炉身预热还原、下部热反应及炉缸集聚铁水和炉渣；风口供风，煤气排出处理。焦炭兼热源、还原来源及支撑透气料柱。",
          "Countercurrent furnace: top charge, shaft preheat/reduction, lower hot zone and hearth collecting hot metal/slag; tuyeres supply blast and gas is treated. Coke provides heat, reductant and burden permeability."
        ],
        "refs": [
          "k16_steel",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "与块炼铁比较",
          "Compare bloomery"
        ],
        "text": [
          "高炉可连续装料、间歇或受控出铁渣，产品高碳生铁常需进一步炼钢；与固态块炼铁不同。木炭高炉和焦炭高炉依燃料强度、规模、鼓风、冷却、耐材及物流而异。",
          "BF supports continuous charging and controlled tapping, often high-carbon pig iron for steelmaking, unlike solid bloom. Charcoal/coke BF differ in fuel strength, scale, blast, cooling, lining and logistics."
        ],
        "refs": [
          "k16_steel",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "工程前提",
          "Engineering prerequisites"
        ],
        "text": [
          "需经设计的炉体、耐材、冷却、炉料、鼓风、煤气处理、出铁及安全联锁；不能将高炉当放大的陶窑。记录炉料、铁水、渣、燃料和能耗。",
          "Requires engineered shell, refractories, cooling, burden, blast, gas treatment, tapping/interlocks; not scaled pottery kiln. Account burden, hot metal, slag, fuel and energy."
        ],
        "refs": [
          "k16_steel",
          "k16_routes"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-06",
    "title": [
      "钢铁生产路线",
      "Steel production routes"
    ],
    "tech": [
      "steel",
      "metallurgy",
      "electricity",
      "industrychem"
    ],
    "supply": [
      "steel",
      "ore",
      "coal",
      "power"
    ],
    "keywords": "钢 转炉 电弧炉 直接还原 废钢 渗碳 Steel production routes",
    "related": [
      "K16-04",
      "K16-05"
    ],
    "flow": [
      [
        "早期与转炉",
        "Early and converter routes"
      ],
      [
        "电炉及直接还原",
        "EAF and DRI"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "早期与转炉",
          "Early and converter routes"
        ],
        "text": [
          "早期低碳铁需适配渗碳或其他精炼，生铁脱碳形成不同钢；现代高炉—转炉依铁水、氧气、熔剂和专业设备控制成分与渣。不是所有钢都用同一碳含量。",
          "Early low-carbon iron may require carburization/refining; pig iron can be decarburized. BF–BOF uses hot metal, oxygen, flux and engineered chemistry/slag control. Steel grades differ."
        ],
        "refs": [
          "k16_steel",
          "k16_routes",
          "k16_irena"
        ],
        "type": "route"
      },
      {
        "title": [
          "电炉及直接还原",
          "EAF and DRI"
        ],
        "text": [
          "电弧炉可熔废钢或直接还原铁/铁水组合；DRI由铁矿在专业反应器固态还原，再进电炉。依高品质矿/废钢、电力、还原剂、残余元素及供应选择；氢基路线需独立能源和工艺条件。",
          "EAF melts scrap and/or DRI/hot metal; DRI reduces ore in engineered solid-state reactors then feeds EAF. Choose by ore/scrap, power, reductant and residuals; hydrogen routes require separate energy/process qualification."
        ],
        "refs": [
          "k16_steel",
          "k16_routes",
          "k16_irena"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "按牌号测碳及合金元素、夹杂、尺寸与力学性能；记录每吨粗钢边界及原料能源，不把粗钢当最终成材。",
          "Test grade chemistry, inclusions, dimensions/mechanics; distinguish crude steel from finished yield and define per-tonne boundary."
        ],
        "refs": [
          "k16_steel",
          "k16_routes",
          "k16_irena"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-07",
    "title": [
      "热处理与组织",
      "Heat treatment and microstructure"
    ],
    "tech": [
      "metallurgy",
      "steel",
      "fire",
      "measurement"
    ],
    "supply": [
      "steel",
      "machinery"
    ],
    "keywords": "退火 正火 淬火 回火 组织 硬度 Heat treatment and microstructure",
    "related": [
      "K16-06",
      "K18-08"
    ],
    "flow": [
      [
        "热处理路线",
        "Heat-treatment routes"
      ],
      [
        "成分与工艺",
        "Composition and process"
      ],
      [
        "检验",
        "Tests"
      ]
    ],
    "sections": [
      {
        "title": [
          "热处理路线",
          "Heat-treatment routes"
        ],
        "text": [
          "退火通常缓冷并调组织/应力；正火按适配钢种加热后空气冷却；淬火可形成硬化组织但有变形脆裂风险，回火调整硬韧。铝合金时效等为不同体系。",
          "Annealing often slow-cools to modify structure/stress; normalizing uses appropriate heating/air cooling; quenching may harden with distortion/brittleness, tempering balances properties. Al aging differs."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "route"
      },
      {
        "title": [
          "成分与工艺",
          "Composition and process"
        ],
        "text": [
          "钢种、尺寸、初始组织和目标性能决定专业加热、冷却、气氛；火色或磁性变化不能代替已知牌号和温控。不提供武器刃口或未知钢淬火参数。",
          "Grade, geometry, initial structure and properties determine qualified heating/cooling/atmosphere; color/magnetism cannot replace grade and control."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Tests"
        ],
        "text": [
          "硬度需注明洛氏/维氏等标尺及试验位置，配合金相、拉伸、冲击、裂纹与尺寸；硬度不等于韧性。",
          "Specify Rockwell/Vickers scale and position; combine with microscopy, tensile/impact, cracks and dimensions; hardness is not toughness."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-08",
    "title": [
      "铸造与成形",
      "Casting and forming"
    ],
    "tech": [
      "metallurgy",
      "steel",
      "machining",
      "tools"
    ],
    "supply": [
      "steel",
      "machinery",
      "minerals"
    ],
    "keywords": "铸造 模具 锻造 轧制 拉拔 挤压 Casting and forming",
    "related": [
      "K16-02",
      "K16-03",
      "K16-07"
    ],
    "flow": [
      [
        "铸造",
        "Casting"
      ],
      [
        "塑性成形",
        "Plastic forming"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "铸造",
          "Casting"
        ],
        "text": [
          "按产品选择砂型、陶范、失蜡等模具；模型分型、收缩、充型和凝固补缩需要专业设计。模具潮湿与熔体接触可爆裂，使用合格设施。",
          "Choose sand, piece mold or investment processes by product; design parting, shrinkage, filling and feeding. Wet molds near melt can cause steam explosion; qualified facilities only."
        ],
        "refs": [
          "k16_bronze",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "塑性成形",
          "Plastic forming"
        ],
        "text": [
          "锻造靠压缩变形，轧制用辊减薄成材，拉拔使材料通过模具减截面，挤压迫使材料流过模孔。温度、成分及延展决定路线，后续需精整和热处理。",
          "Forging compresses, rolling reduces via rolls, drawing pulls through dies, extrusion pushes through dies. Temperature/composition/ductility govern route, followed by finishing/treatment."
        ],
        "refs": [
          "k16_bronze",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "铸件查缩孔气孔夹杂，锻轧查折叠裂纹及组织，按用途采用无损及破坏检测。假设100 kg坯得80 kg成品，质量率80%，非实际工艺。",
          "Inspect casting pores/shrinkage/inclusions and formed laps/cracks/structure with appropriate NDT/destructive tests. Hypothetical 100→80 kg is 80% yield."
        ],
        "refs": [
          "k16_bronze",
          "k16_routes"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-09",
    "title": [
      "金属连接与加工",
      "Metal joining and machining"
    ],
    "tech": [
      "metallurgy",
      "steel",
      "machining",
      "mechanics"
    ],
    "supply": [
      "steel",
      "machinery",
      "construction"
    ],
    "keywords": "焊接 钎焊 铆接 切削 磨削 Metal joining and machining",
    "related": [
      "K07-08",
      "K16-08",
      "K19-08"
    ],
    "flow": [
      [
        "连接选择",
        "Joining options"
      ],
      [
        "切削与磨削",
        "Cutting and grinding"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "连接选择",
          "Joining options"
        ],
        "text": [
          "熔焊形成熔合接头，钎焊依适配填充金属熔化润湿，铆栓机械约束。材料、热影响区、拆装、腐蚀和载荷决定工艺。焊接须资格、防烟和防火。",
          "Fusion welding melts joint, brazing uses compatible molten filler, riveting/bolting mechanically retains. Consider materials, HAZ, disassembly, corrosion/load; qualified welding and fume/fire controls."
        ],
        "refs": [
          "k16_heat",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "切削与磨削",
          "Cutting and grinding"
        ],
        "text": [
          "用合适机床夹持、刀具和量具逐步去料，磨削适配额定砂轮，防碎裂及卷入。加工余量、材料组织和切削热影响精度。",
          "Use qualified machine, workholding, tooling and gauges; rated abrasives with fracture/entanglement controls. Allowance, microstructure and cutting heat affect precision."
        ],
        "refs": [
          "k16_heat",
          "k16_routes"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "检查尺寸、表面和接头缺陷；承重、压力、电气连接按规范及专业检测，不以外观判断强度。",
          "Inspect dimensions, finish and joints; structural, pressure and electrical joints require qualified code/tests."
        ],
        "refs": [
          "k16_heat",
          "k16_routes"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-10",
    "title": [
      "铅锌、铝及其他有色金属",
      "Lead, zinc, aluminium and nonferrous metals"
    ],
    "tech": [
      "metallurgy",
      "chemistry",
      "electricity",
      "mining"
    ],
    "supply": [
      "ore",
      "minerals",
      "chemicals",
      "power"
    ],
    "keywords": "铝 铅 锌 铝土矿 氧化铝 电解 Lead, zinc, aluminium and nonferrous metals",
    "related": [
      "K04-04",
      "K15-06",
      "K23-03"
    ],
    "flow": [
      [
        "非铁金属路线",
        "Nonferrous routes"
      ],
      [
        "铝产业链",
        "Aluminium chain"
      ],
      [
        "选择及证据",
        "Choice and evidence"
      ]
    ],
    "sections": [
      {
        "title": [
          "非铁金属路线",
          "Nonferrous routes"
        ],
        "text": [
          "铅锌常来自不同矿物或共生矿，需分选、适配焙烧/浸出、熔炼或电积精炼；有毒金属、粉尘和烟气必须专业控制，勿家庭熔铅锌。",
          "Lead/zinc ores may coexist and need concentration, qualified roasting/leaching, smelting or electrowinning/refining. Control toxic metal dust/fumes; no home melting."
        ],
        "refs": [
          "k16_al",
          "k16_steel"
        ],
        "type": "route"
      },
      {
        "title": [
          "铝产业链",
          "Aluminium chain"
        ],
        "text": [
          "铝土矿经拜耳法精制氧化铝，再工业熔盐电解还原铝，最后铸造/合金。高反应性氧化铝不能靠普通木炭炉直接炼铝；依电力、化工、耐材及赤泥处理。",
          "Bauxite → Bayer alumina → industrial molten-salt electrolysis → casting/alloy. Stable alumina is not reduced by an ordinary charcoal furnace; needs power, chemistry, lining and residue control."
        ],
        "refs": [
          "k16_al",
          "k16_steel"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择及证据",
          "Choice and evidence"
        ],
        "text": [
          "铜用于导体候选、铝轻且导电、锌防腐等均取决牌号工况。IAI按矿、氧化铝和原铝各自计量，不能混用吨位。",
          "Cu conductors, light conductive Al, Zn protection depend on grade/duty. IAI separates bauxite, alumina and primary aluminium tonnage."
        ],
        "refs": [
          "k16_al",
          "k16_steel"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-11",
    "title": [
      "金属腐蚀与表面处理",
      "Corrosion and surface treatment"
    ],
    "tech": [
      "metallurgy",
      "chemistry",
      "steel"
    ],
    "supply": [
      "steel",
      "chemicals",
      "machinery"
    ],
    "keywords": "锈蚀 电偶 防锈 镀锌 电镀 Corrosion and surface treatment",
    "related": [
      "K15-10",
      "K16-07"
    ],
    "flow": [
      [
        "腐蚀与材料选择",
        "Corrosion and selection"
      ],
      [
        "表面处理",
        "Surface treatments"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "腐蚀与材料选择",
          "Corrosion and selection"
        ],
        "text": [
          "水、氧、盐、pH及异种金属电偶影响腐蚀。先排水、隔离不相容接触、选适用合金，再选涂层、镀锌或其他保护；不锈钢也可能腐蚀。",
          "Water, oxygen, salt, pH and galvanic couples influence corrosion. Drain, isolate incompatible contacts, select alloy, then coating/galvanizing/other protection; stainless can corrode."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "route"
      },
      {
        "title": [
          "表面处理",
          "Surface treatments"
        ],
        "text": [
          "机械/化学清洁后按专业工艺涂层、电镀、转化或表面硬化；电镀及化学清洁需控制危险溶液、排气和废水。",
          "Clean and apply qualified coating, plating, conversion or hardening; plating/chemical cleaning needs bath, ventilation and waste controls."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "检测膜厚、附着、孔隙、腐蚀和环境，盐雾时间不能直接等于户外寿命；结构减薄须专业评估。",
          "Test thickness, adhesion, defects, corrosion and environment; salt-spray hours do not directly equal service life; assess structural section loss."
        ],
        "refs": [
          "k16_heat",
          "k16_hard"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K16-12",
    "title": [
      "冶金收支与工业条件",
      "Metallurgical balances and industrial prerequisites"
    ],
    "tech": [
      "metallurgy",
      "steel",
      "measurement",
      "industrychem"
    ],
    "supply": [
      "ore",
      "steel",
      "coal",
      "power"
    ],
    "keywords": "品位 回收率 炉渣 成材率 能耗 Metallurgical balances and industrial prerequisites",
    "related": [
      "K16-01",
      "K16-06",
      "K18-07"
    ],
    "flow": [
      [
        "物料边界",
        "Material boundary"
      ],
      [
        "能源与路线",
        "Energy and route"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "物料边界",
          "Material boundary"
        ],
        "text": [
          "矿石品位为目标元素质量分数，回收率为进入目标产品的元素量/投入元素量；成材率为合格成材/对应投入。记录返料、渣、气体、废水和回收，避免重复计量。",
          "Grade is element mass fraction, recovery target element in product/input, finished yield accepted product/feed. Account returns, slag, gases, water and recycling without double-counting."
        ],
        "refs": [
          "k16_steel",
          "k16_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "能源与路线",
          "Energy and route"
        ],
        "text": [
          "高炉转炉、废钢电炉、直接还原电炉分别依不同煤、电、矿和废钢；IEA按路线比较能耗，终端/一次能及直接/间接排放需明确口径。",
          "BF–BOF, scrap EAF and DRI–EAF have different coal, power, ore and scrap needs. IEA compares routes; distinguish final/primary energy and direct/indirect emissions."
        ],
        "refs": [
          "k16_steel",
          "k16_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设2 t矿含铁60%、铁元素回收85%，得到1.02 t铁当量；若粗产品铁含量95%则1.074 t粗品（理想口径）。非真实工厂数据。",
          "Hypothetical 2 t at 60% Fe and 85% recovery gives 1.02 t Fe, or 1.074 t crude at 95% Fe. Not plant data."
        ],
        "refs": [
          "k16_steel",
          "k16_energy"
        ],
        "type": "knowledge"
      }
    ]
  }
];
