// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const industrySources = {
  "k25_io": [
    "OECD ICIO",
    "https://www.oecd.org/en/data/datasets/inter-country-input-output-tables.html"
  ],
  "k25_min": [
    "USGS Mineral Commodity Summaries",
    "https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries"
  ],
  "k25_energy": [
    "IEA Energy Statistics",
    "https://www.iea.org/data-and-statistics/data-tools/energy-statistics-data-browser"
  ],
  "k25_oil": [
    "EIA Refining crude oil",
    "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php"
  ],
  "k25_gas": [
    "EIA Natural gas delivery and storage",
    "https://www.eia.gov/energyexplained/natural-gas/delivery-and-storage.php"
  ],
  "k25_nh3": [
    "IEA Ammonia Technology Roadmap",
    "https://www.iea.org/reports/ammonia-technology-roadmap"
  ],
  "k25_cement": [
    "IEA Cement",
    "https://www.iea.org/energy-system/materials/cement"
  ],
  "k25_fao": [
    "FAOSTAT",
    "https://www.fao.org/faostat/"
  ],
  "k25_chip": [
    "ASML How microchips are made",
    "https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made"
  ],
  "k25_grid": [
    "EIA Delivery to consumers",
    "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php"
  ],
  "k25_water": [
    "WHO Drinking-water",
    "https://www.who.int/news-room/fact-sheets/detail/drinking-water"
  ],
  "k25_steel": [
    "worldsteel Steel production",
    "https://worldsteel.org/about-steel/steel-production/"
  ]
};
export const industryKnowledge = [
  {
    "id": "K25-01",
    "title": [
      "产业分类与物料流",
      "Industry classification and material flows"
    ],
    "tech": [
      "measurement",
      "industrychem",
      "mechanics"
    ],
    "supply": [
      "services",
      "machinery",
      "chemicals"
    ],
    "keywords": "产业分类 物料流 投入产出 Industry classification and material flows",
    "related": [
      "K18-01",
      "K16-12",
      "K24-09"
    ],
    "flow": [
      [
        "定义边界",
        "Define boundary"
      ],
      [
        "工序核算",
        "Process accounting"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "定义边界",
          "Define boundary"
        ],
        "text": [
          "区分产品、工序、设施和行业，矿石、精矿、金属及制品分别计量。投入产出表映射经济活动中间投入和最终需求，不等于物理流。",
          "Distinguish products, processes, plants and industries. Input-output tables map intermediate/final demand, not physical quantities."
        ],
        "refs": [
          "k25_io",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "工序核算",
          "Process accounting"
        ],
        "text": [
          "记录进料、产出、副产物、废物和库存变化；水能独立计量，内部循环不得重复计入外部供给。",
          "Record feed, products, coproducts, waste and stock changes; separate water/energy and avoid counting internal loops twice."
        ],
        "refs": [
          "k25_io",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设100 t进料→75 t产品、15 t副产品、8 t废物、2 t库存增加；为质量平衡例，非行业统计。",
          "Hypothetical 100 t in →75 product,15 coproduct,8 waste,+2 stock, a mass balance not industry data."
        ],
        "refs": [
          "k25_io",
          "k25_min"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-02",
    "title": [
      "煤炭、石油与天然气产业",
      "Coal, oil and gas industries"
    ],
    "tech": [
      "mining",
      "industrychem",
      "fire"
    ],
    "supply": [
      "coal",
      "oil",
      "gas",
      "refining",
      "transport"
    ],
    "keywords": "煤炭 石油 天然气 炼油 管道 Coal, oil and gas industries",
    "related": [
      "K04-09",
      "K06-07",
      "K20-06"
    ],
    "flow": [
      [
        "开采处理",
        "Extraction and processing"
      ],
      [
        "炼制运输",
        "Refining and delivery"
      ],
      [
        "核算",
        "Accounting"
      ]
    ],
    "sections": [
      {
        "title": [
          "开采处理",
          "Extraction and processing"
        ],
        "text": [
          "煤经采掘洗选、储运；原油采出后分离送炼厂；天然气处理脱水脱杂并分离天然气液。依专业井控、矿山及环保设施。",
          "Coal is mined/washed; crude separated and sent to refineries; gas treated to remove water/impurities and recover liquids. Requires engineered mining/well and environmental controls."
        ],
        "refs": [
          "k25_oil",
          "k25_gas",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "炼制运输",
          "Refining and delivery"
        ],
        "text": [
          "炼厂分馏、转化、精制和调合出不同产品；管道、油轮、罐区及合格气体设施交付。不同燃料及化工原料按规格选择，不任意替换。",
          "Refineries fractionate, convert, treat and blend; pipelines, tankers and terminals deliver. Fuel and chemical feed specs limit substitution."
        ],
        "refs": [
          "k25_oil",
          "k25_gas",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "核算",
          "Accounting"
        ],
        "text": [
          "区分储量、产量、炼厂进料、产品与库存；不同密度导致原油和成品体积不简单守恒，分别算质量与能量。",
          "Separate reserves, production, refinery feed, products and stocks; different densities mean volume need not balance, account mass and energy."
        ],
        "refs": [
          "k25_oil",
          "k25_gas",
          "k25_energy"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-03",
    "title": [
      "电力、供水及公用事业",
      "Power, water and utilities"
    ],
    "tech": [
      "electricity",
      "water",
      "irrigation",
      "mechanics"
    ],
    "supply": [
      "power",
      "water",
      "construction",
      "services"
    ],
    "keywords": "公用事业 供电 供水 污水 Power, water and utilities",
    "related": [
      "K02-08",
      "K20-11",
      "K23-08"
    ],
    "flow": [
      [
        "公用事业链",
        "Utility chains"
      ],
      [
        "中断与替代",
        "Disruption and alternatives"
      ],
      [
        "指标",
        "Metrics"
      ]
    ],
    "sections": [
      {
        "title": [
          "公用事业链",
          "Utility chains"
        ],
        "text": [
          "发电—输配—交付；取水—处理—储配；污水收集处理及合规排放。依泵、电、管网、药剂、人员和维护。",
          "Generation-transmission-distribution, abstraction-treatment-storage/delivery, sewage collection/treatment/discharge. Depend on pumps, power, networks, chemicals and staff."
        ],
        "refs": [
          "k25_grid",
          "k25_water",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "中断与替代",
          "Disruption and alternatives"
        ],
        "text": [
          "备用电源、储水和多水源可缓冲，但需验证容量、补给及水质。医院、工业及居民服务等级不同；供水供电相互依赖。",
          "Backup power, storage and sources buffer outages subject to capacity, resupply and quality. Users differ; water/power interdepend."
        ],
        "refs": [
          "k25_grid",
          "k25_water",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "指标",
          "Metrics"
        ],
        "text": [
          "区分取水、供水、耗水与水质，发电与交付电量，注明年份地域；设施数量不代表实际服务量。",
          "Distinguish withdrawal, supply, consumption and quality; generation vs delivered energy. Date/region required, facilities not service output."
        ],
        "refs": [
          "k25_grid",
          "k25_water",
          "k25_energy"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-04",
    "title": [
      "钢铁与有色金属产业",
      "Steel and nonferrous industry"
    ],
    "tech": [
      "steel",
      "metallurgy",
      "mining",
      "electricity"
    ],
    "supply": [
      "steel",
      "ore",
      "minerals",
      "coal",
      "power"
    ],
    "keywords": "钢铁 有色 高炉 电炉 铝 铜 Steel and nonferrous industry",
    "related": [
      "K16-05",
      "K16-06",
      "K16-10",
      "K16-12"
    ],
    "flow": [
      [
        "钢铁链",
        "Steel routes"
      ],
      [
        "有色与回收",
        "Nonferrous and recycling"
      ],
      [
        "统计",
        "Statistics"
      ]
    ],
    "sections": [
      {
        "title": [
          "钢铁链",
          "Steel routes"
        ],
        "text": [
          "高炉转炉依矿石焦炭熔剂；废钢电炉依合格废钢电力；直接还原电炉依矿料、还原剂及电，后续均需铸坯轧制检验。",
          "BF-BOF uses ore/coke/flux; scrap EAF qualified scrap/power; DRI-EAF ore/reductant/power; casting/rolling/testing follow."
        ],
        "refs": [
          "k25_steel",
          "k25_min",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "有色与回收",
          "Nonferrous and recycling"
        ],
        "text": [
          "铜矿选冶或湿法；铝土矿—氧化铝—电解铝；废金属经分选精炼和成分检验回用，材料等级限制替代。",
          "Copper beneficiation/smelting or hydro routes; bauxite-alumina-electrolysis; sorted/refined scrap with chemistry checks, grade limits substitution."
        ],
        "refs": [
          "k25_steel",
          "k25_min",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "统计",
          "Statistics"
        ],
        "text": [
          "矿石吨、含金属吨、粗钢吨、成品吨不可混用；能耗需区分路线、厂界及产品。",
          "Do not mix ore, contained metal, crude steel and finished tonnes; energy needs route, plant boundary and product."
        ],
        "refs": [
          "k25_steel",
          "k25_min",
          "k25_energy"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-05",
    "title": [
      "化肥与基础化学产业",
      "Fertilizers and basic chemicals"
    ],
    "tech": [
      "industrychem",
      "chemistry",
      "mining"
    ],
    "supply": [
      "fertilizer",
      "chemicals",
      "gas",
      "minerals",
      "power"
    ],
    "keywords": "化肥 合成氨 氮磷钾 氯碱 Fertilizers and basic chemicals",
    "related": [
      "K10-06",
      "K15-13"
    ],
    "flow": [
      [
        "氮肥链",
        "Nitrogen chain"
      ],
      [
        "磷钾及化工",
        "P/K and chemicals"
      ],
      [
        "统计",
        "Statistics"
      ]
    ],
    "sections": [
      {
        "title": [
          "氮肥链",
          "Nitrogen chain"
        ],
        "text": [
          "工业氨以氮氢为原料，由专业装置生产并转化为合格肥料；氢可来自化石路线或合格电解路线，原料能与工艺能分开。",
          "Industrial ammonia uses N/H in engineered plants then fertilizer conversion; hydrogen from fossil or qualified electrolysis, separate feedstock/process energy."
        ],
        "refs": [
          "k25_nh3",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "磷钾及化工",
          "P/K and chemicals"
        ],
        "text": [
          "磷矿钾盐需开采选矿及专业加工；氯碱、纯碱、酸类有各自反应分离和危险控制设施。不提供危险化学合成配方，肥料按土壤与作物选择。",
          "Phosphate/potash need mining and processing; chlor-alkali, soda ash and acids need distinct separation and hazard controls. No hazardous recipes; select fertilizer by soil/crop."
        ],
        "refs": [
          "k25_nh3",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "统计",
          "Statistics"
        ],
        "text": [
          "分列商品质量及N、P₂O₅、K₂O养分当量，记录实际年份、地区、路线和施用损失。",
          "Separate product mass and N/P₂O₅/K₂O nutrient equivalents, date, region, route and losses."
        ],
        "refs": [
          "k25_nh3",
          "k25_min"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-06",
    "title": [
      "石油化工与高分子产业",
      "Petrochemicals and polymers"
    ],
    "tech": [
      "industrychem",
      "chemistry",
      "machining"
    ],
    "supply": [
      "oil",
      "gas",
      "refining",
      "chemicals",
      "machinery"
    ],
    "keywords": "石化 聚合 塑料 高分子 Petrochemicals and polymers",
    "related": [
      "K15-13",
      "K25-02"
    ],
    "flow": [
      [
        "原料至树脂",
        "Feed to resin"
      ],
      [
        "成形及替代",
        "Forming and alternatives"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "原料至树脂",
          "Feed to resin"
        ],
        "text": [
          "石脑油或天然气液等经专业裂解、分离得到基础原料，工业聚合、配混和检验形成树脂。需安全反应、排放及副产品管理。",
          "Naphtha/NGLs undergo engineered cracking/separation; polymerization, compounding and testing make resins, with process/emission/coproduct controls."
        ],
        "refs": [
          "k25_oil",
          "k25_gas"
        ],
        "type": "route"
      },
      {
        "title": [
          "成形及替代",
          "Forming and alternatives"
        ],
        "text": [
          "挤出、注塑、吹塑依产品形状和材料牌号选型；需模具、热工、设备。再生或生物基料需性能和用途认证，不通用替代。",
          "Extrusion, injection and blow molding depend on geometry/grade, tooling and equipment. Recycled/biobased feed needs performance qualification."
        ],
        "refs": [
          "k25_oil",
          "k25_gas"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "记录聚合物种类、添加剂、力学性能及用途；污染、混杂和老化降低回收质量，食品及电气用途另检。",
          "Record polymer, additives, properties and application; contamination/mixing/aging reduce recycling quality; food/electric grades separate."
        ],
        "refs": [
          "k25_oil",
          "k25_gas"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-07",
    "title": [
      "水泥、玻璃及建材产业",
      "Cement, glass and building materials"
    ],
    "tech": [
      "ceramic",
      "glass",
      "chemistry",
      "fire"
    ],
    "supply": [
      "cement",
      "minerals",
      "construction",
      "power"
    ],
    "keywords": "水泥 熟料 玻璃 建材 Cement, glass and building materials",
    "related": [
      "K09-07",
      "K14-07",
      "K20-01"
    ],
    "flow": [
      [
        "水泥链",
        "Cement chain"
      ],
      [
        "玻璃及建材",
        "Glass and alternatives"
      ],
      [
        "统计",
        "Statistics"
      ]
    ],
    "sections": [
      {
        "title": [
          "水泥链",
          "Cement chain"
        ],
        "text": [
          "石灰石和黏土原料粉磨、预热、煅烧及烧熟料，再配料研磨得水泥；混凝土另需骨料和水。燃料及碳酸盐分解均产生相关排放。",
          "Limestone/clay meal preheated, calcined, clinkered and ground with constituents; concrete also needs aggregates/water. Fuel and carbonate decomposition cause emissions."
        ],
        "refs": [
          "k25_cement",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "玻璃及建材",
          "Glass and alternatives"
        ],
        "text": [
          "硅质原料及助熔组分经熔制、成形、退火；碎玻璃须分类回用。砖石、木、钢与混凝土按受力、耐候及防火要求选型。",
          "Silica/flux melt, form and anneal; compatible cullet reused. Select brick/stone/wood/steel/concrete by loads, durability and fire."
        ],
        "refs": [
          "k25_cement",
          "k25_min"
        ],
        "type": "route"
      },
      {
        "title": [
          "统计",
          "Statistics"
        ],
        "text": [
          "熟料吨、水泥吨、混凝土m³、玻璃吨分开，记录燃料、电、水、排放和合格率。",
          "Separate clinker tonnes, cement tonnes, concrete m³ and glass tonnes; track fuel/power/water/emissions/yield."
        ],
        "refs": [
          "k25_cement",
          "k25_min"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-08",
    "title": [
      "机械设备与工业制造",
      "Machinery and industrial manufacturing"
    ],
    "tech": [
      "mechanics",
      "machining",
      "metallurgy",
      "measurement"
    ],
    "supply": [
      "machinery",
      "steel",
      "electronics",
      "services"
    ],
    "keywords": "机械设备 机床 零件 备件 Machinery and industrial manufacturing",
    "related": [
      "K19-06",
      "K19-08",
      "K19-10",
      "K16-08"
    ],
    "flow": [
      [
        "工艺链",
        "Process chain"
      ],
      [
        "生产组织",
        "Production organization"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "工艺链",
          "Process chain"
        ],
        "text": [
          "铸锻或板材—机加工—热处理—表面处理—检验—装配—功能测试；依图纸、材料等级、工装、量具及标准件。",
          "Casting/forming or sheet stock, machining, heat/surface treatment, inspection, assembly and functional test; drawings, grades, fixtures, gauges and standards."
        ],
        "refs": [
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "生产组织",
          "Production organization"
        ],
        "text": [
          "单件加工灵活，专用产线适合稳定批量但增加资本投入；刀具、润滑、备件、校准和人员决定长期产能。",
          "Job shops are flexible; dedicated lines suit stable volume but add capital. Tools, lubrication, spares, calibration and skills govern sustained output."
        ],
        "refs": [
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设串联工序10、8、12件/h，理想上限8件/h；实际扣换型、维修与废品。",
          "Hypothetical serial 10/8/12 units/h gives 8 upper bound before changeover, downtime and rejects."
        ],
        "refs": [
          "k25_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-09",
    "title": [
      "农业、食品与纺织产业",
      "Agriculture, food and textiles industries"
    ],
    "tech": [
      "farm",
      "textiles",
      "biomass",
      "mechanics"
    ],
    "supply": [
      "agriculture",
      "food",
      "biomass",
      "transport"
    ],
    "keywords": "农业 食品 纺织 产业链 Agriculture, food and textiles industries",
    "related": [
      "K10-10",
      "K12-09",
      "K13-10"
    ],
    "flow": [
      [
        "食品链",
        "Food chain"
      ],
      [
        "纺织链",
        "Textile chain"
      ],
      [
        "核算",
        "Accounting"
      ]
    ],
    "sections": [
      {
        "title": [
          "食品链",
          "Food chain"
        ],
        "text": [
          "土地、种苗、水、肥、农机劳动形成农畜产品；采收、分级、加工、卫生检验、包装、仓储运输形成交付，扣损耗及季节约束。",
          "Land, seed, water, fertilizer, machinery/labor yield farm products; harvest, grade, process, inspect, pack, store and ship, subject to loss and season."
        ],
        "refs": [
          "k25_fao",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "纺织链",
          "Textile chain"
        ],
        "text": [
          "天然或工业纤维经清理、纺纱、织造、染整与成衣；不同纤维需兼容设备和水能，替代改变性能及工艺。",
          "Natural/industrial fibre prepared, spun, woven, finished and sewn; compatible equipment/water/energy and performance matter."
        ],
        "refs": [
          "k25_fao",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "核算",
          "Accounting"
        ],
        "text": [
          "FAOSTAT按年度地区查询农业统计；鲜重、干重、可食部分、加工品分别计量，不能重复相加。",
          "FAOSTAT provides regional/year data; distinguish fresh, dry, edible and processed output without double-counting."
        ],
        "refs": [
          "k25_fao",
          "k25_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-10",
    "title": [
      "电子、半导体及通信产业",
      "Electronics, semiconductors and communications"
    ],
    "tech": [
      "semiconductor",
      "electronics",
      "telecom",
      "computing"
    ],
    "supply": [
      "semiconductor",
      "electronics",
      "communications",
      "water",
      "power"
    ],
    "keywords": "芯片 晶圆 设备 封测 供应链 Electronics, semiconductors and communications",
    "related": [
      "K24-05",
      "K24-06",
      "K24-10"
    ],
    "flow": [
      [
        "晶圆制造",
        "Wafer chain"
      ],
      [
        "系统生产",
        "System production"
      ],
      [
        "指标",
        "Metrics"
      ]
    ],
    "sections": [
      {
        "title": [
          "晶圆制造",
          "Wafer chain"
        ],
        "text": [
          "设计IP、晶圆材料、设备、晶圆制造、封装测试分别为不同能力。洁净厂依超纯水、电力、气体、光刻材料和设备维护。",
          "Design/IP, wafer materials, tools, fab and packaging/test are distinct. Clean fabs need ultrapure water, power, gases, lithography materials and service."
        ],
        "refs": [
          "k25_chip",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "系统生产",
          "System production"
        ],
        "text": [
          "芯片、无源器件、板件、连接器、软件和通信设施构成系统；替代需接口、功能、质量及软件适配，不是数量一比一。",
          "Chips, passives, boards, connectors, software and networks form systems; substitution needs interface/function/qualification/software."
        ],
        "refs": [
          "k25_chip",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "指标",
          "Metrics"
        ],
        "text": [
          "记录晶圆尺寸、工艺、产能、利用率、良率和交付；销售额不能直接作物理产量，封测产能不等于晶圆产能。",
          "Log wafer size/process, capacity/utilization/yield and delivery; sales not physical output, packaging not wafer capacity."
        ],
        "refs": [
          "k25_chip",
          "k25_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-11",
    "title": [
      "医药及社会基础服务",
      "Medical and essential services"
    ],
    "tech": [
      "measurement",
      "chemistry",
      "electronics",
      "water"
    ],
    "supply": [
      "health",
      "services",
      "power",
      "water",
      "transport"
    ],
    "keywords": "医药 医疗 基础服务 Medical and essential services",
    "related": [
      "K22-07",
      "K22-09",
      "K21-09"
    ],
    "flow": [
      [
        "医药链",
        "Medical chain"
      ],
      [
        "公共服务",
        "Essential services"
      ],
      [
        "评价",
        "Evaluation"
      ]
    ],
    "sections": [
      {
        "title": [
          "医药链",
          "Medical chain"
        ],
        "text": [
          "合格原料药、制剂、包装、批检、储运和分发组成药品供应；设备另依电子、精密机械及耗材。原料化学品不等于药品。",
          "Qualified API, formulation, packaging, lot release, storage/distribution supply medicine; devices need electronics, precision and consumables. Chemicals aren't drugs."
        ],
        "refs": [
          "k25_water",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "公共服务",
          "Essential services"
        ],
        "text": [
          "医疗、供水、物流、通信及建筑维护相互依赖；按服务对象配置人员、设备、备用水电及耗材，验证关键负荷。",
          "Health, water, logistics, communications and maintenance interdepend; allocate staff, devices, backup utilities and consumables by service and critical loads."
        ],
        "refs": [
          "k25_water",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Evaluation"
        ],
        "text": [
          "床位、人员、服务量、质量与中断时间分别记录，设施数量不直接等于健康成效。",
          "Separate beds, staff, service volume, quality and outages; facilities aren't health outcomes."
        ],
        "refs": [
          "k25_water",
          "k25_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-12",
    "title": [
      "回收、再制造与废物",
      "Recycling, remanufacturing and waste"
    ],
    "tech": [
      "chemistry",
      "metallurgy",
      "tools",
      "measurement"
    ],
    "supply": [
      "steel",
      "chemicals",
      "electronics",
      "biomass",
      "services"
    ],
    "keywords": "回收 再制造 废物 分选 Recycling, remanufacturing and waste",
    "related": [
      "K16-12",
      "K17-09",
      "K25-06"
    ],
    "flow": [
      [
        "回收路线",
        "Recovery routes"
      ],
      [
        "再制造",
        "Remanufacturing"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "回收路线",
          "Recovery routes"
        ],
        "text": [
          "金属分选再冶炼，纸分选再制浆，塑料按材质污染选机械或专业化学回收，电子废物专业处理；禁止烧炼危险电池和含毒废物。",
          "Sort/refine metal, sort/repulp paper, recycle polymer by material/contamination, licensed e-waste treatment; no burning hazardous batteries/toxics."
        ],
        "refs": [
          "k25_min",
          "k25_steel",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "再制造",
          "Remanufacturing"
        ],
        "text": [
          "可修件检测、修复及更换磨损件，经功能和安全验证复用；质量损失、回收成本、收集分选能力限制闭环。",
          "Inspect, repair and replace wear parts, qualify function/safety before reuse; quality loss, cost and collection/sorting limit loops."
        ],
        "refs": [
          "k25_min",
          "k25_steel",
          "k25_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设100 t废物，收集80、分选合格60、产出48 t；总得率48%，收集率80%，分选后回收率80%，分母不同。",
          "100 t waste, 80 collected, 60 qualified, 48 product: 48% overall, 80% collection, 80% post-sort recovery."
        ],
        "refs": [
          "k25_min",
          "k25_steel",
          "k25_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-13",
    "title": [
      "真实产业数据与替代依据",
      "Industrial data and substitution evidence"
    ],
    "tech": [
      "measurement",
      "computing",
      "mining"
    ],
    "supply": [
      "services",
      "minerals",
      "steel",
      "power"
    ],
    "keywords": "投入产出 真实统计 数据来源 替代 Industrial data and substitution evidence",
    "related": [
      "K18-07",
      "K16-12",
      "K25-01"
    ],
    "flow": [
      [
        "数据源",
        "Data sources"
      ],
      [
        "替代依据",
        "Substitution evidence"
      ],
      [
        "边界",
        "Boundary"
      ]
    ],
    "sections": [
      {
        "title": [
          "数据源",
          "Data sources"
        ],
        "text": [
          "OECD ICIO为国家行业货币投入产出，USGS MCS为矿产统计，IEA为能源统计，FAOSTAT为农业数据。记录版本、年份、地域、单位、产品和来源。",
          "OECD ICIO monetary interindustry flows, USGS MCS minerals, IEA energy, FAOSTAT agriculture. Record version, year, region, unit, product and source."
        ],
        "refs": [
          "k25_io",
          "k25_min",
          "k25_energy",
          "k25_fao"
        ],
        "type": "route"
      },
      {
        "title": [
          "替代依据",
          "Substitution evidence"
        ],
        "text": [
          "验证材料规格、产能、质量、设备兼容及物流；货币投入系数受价格影响，不能直接作为物料必要量或替代上限。",
          "Validate spec, capacity, quality, equipment and logistics; monetary coefficients reflect prices, not physical requirements or substitution ceilings."
        ],
        "refs": [
          "k25_io",
          "k25_min",
          "k25_energy",
          "k25_fao"
        ],
        "type": "route"
      },
      {
        "title": [
          "边界",
          "Boundary"
        ],
        "text": [
          "区分实测、统计、工程估计、教学假设及未知。当前只列来源方法，不采集全量数据，不更改T05系数。",
          "Distinguish measurements, statistics, estimates, assumptions and unknowns. Sources/method only, no full data ingestion or T05 coefficient changes."
        ],
        "refs": [
          "k25_io",
          "k25_min",
          "k25_energy",
          "k25_fao"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K25-14",
    "title": [
      "供应中断与模型接口",
      "Supply disruption and model interfaces"
    ],
    "tech": [
      "measurement",
      "computing",
      "industrychem"
    ],
    "supply": [
      "services",
      "transport",
      "power",
      "machinery"
    ],
    "keywords": "供应中断 瓶颈 替代上限 T05 Supply disruption and model interfaces",
    "related": [
      "K25-01",
      "K25-13",
      "K21-10"
    ],
    "flow": [
      [
        "工艺依赖",
        "Process dependencies"
      ],
      [
        "中断分析",
        "Disruption analysis"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "工艺依赖",
          "Process dependencies"
        ],
        "text": [
          "识别不可缺的材料、能源、设备、劳动及运输；替代路线需工艺、质量和可用产能验证。",
          "Identify indispensable feed, energy, machinery, labor and logistics; alternatives require process, quality and capacity evidence."
        ],
        "refs": [
          "k25_io",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "中断分析",
          "Disruption analysis"
        ],
        "text": [
          "核算库存、交付、替代和恢复时间，共用资源需分配；T05静态模型不含库存、时间、价格和共享分配，只描述结构性情景。",
          "Account stock, deliveries, alternatives and recovery; allocate shared resources. T05 excludes stocks, time, prices and shared allocation, structural scenarios only."
        ],
        "refs": [
          "k25_io",
          "k25_energy"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设A交付80单位、B每件需2单位A，其他充分则B至多40件；两个下游不能各自占80。非实际系数。",
          "A supplies hypothetical 80 and B requires 2 each: B at most 40, two buyers cannot both take all 80. Not actual coefficients."
        ],
        "refs": [
          "k25_io",
          "k25_energy"
        ],
        "type": "knowledge"
      }
    ]
  }
];
