// K02: bilingual authored knowledge. Reference pages consulted 2026-12-02; examples explicitly hypothetical.
export const waterSources = {
  "earth": [
    "USGS · How Much Water is There on Earth? (2019)",
    "https://www.usgs.gov/water-science-school/science/how-much-water-there-earth"
  ],
  "cycle": [
    "USGS · Water Cycle",
    "https://www.usgs.gov/water-science-school/water-cycle"
  ],
  "surface": [
    "USGS · Freshwater and the Water Cycle",
    "https://www.usgs.gov/water-science-school/science/freshwater-lakes-and-rivers-and-water-cycle"
  ],
  "spring": [
    "USGS · Springs and the Water Cycle",
    "https://www.usgs.gov/water-science-school/science/springs-and-water-cycle"
  ],
  "aquifer": [
    "USGS · Aquifers and Groundwater",
    "https://www.usgs.gov/water-science-school/science/aquifers-and-groundwater"
  ],
  "locate": [
    "USGS · How Do Hydrologists Locate Groundwater?",
    "https://www.usgs.gov/water-science-school/science/how-do-hydrologists-locate-groundwater"
  ],
  "flow": [
    "USGS · How Streamflow is Measured",
    "https://www.usgs.gov/water-science-school/science/how-streamflow-measured"
  ],
  "well": [
    "USGS · Groundwater Wells",
    "https://www.usgs.gov/water-science-school/science/groundwater-wells"
  ],
  "rural": [
    "USGS · Ground Water and the Rural Homeowner",
    "https://pubs.usgs.gov/gip/gw_ruralhomeowner/gw_ruralhomeowner_new.html"
  ],
  "private": [
    "USGS · Domestic (Private) Supply Wells",
    "https://www.usgs.gov/mission-areas/water-resources/science/domestic-private-supply-wells"
  ],
  "protect": [
    "EPA · Protect Your Home's Water",
    "https://www.epa.gov/privatewells/protect-your-homes-water"
  ],
  "who": [
    "WHO · Domestic Water Quantity, Service Level and Health (2020)",
    "https://www.who.int/publications/i/item/9789240015241"
  ],
  "emergency": [
    "WHO · Humanitarian Emergencies",
    "https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/environmental-health-in-emergencies/humanitarian-emergencies"
  ],
  "irrigation": [
    "FAO · Irrigation Water Requirements",
    "https://www.fao.org/4/w4347e/w4347e0c.htm"
  ],
  "et": [
    "FAO · Irrigation Water Needs",
    "https://www.fao.org/4/s2022e/s2022e08.htm"
  ],
  "industry": [
    "EPA · Lean & Water Toolkit, chapter 2",
    "https://www.epa.gov/sustainability/lean-water-toolkit-chapter-2"
  ],
  "rain": [
    "CDC · Collecting Rainwater and Your Health",
    "https://www.cdc.gov/drinking-water/about/collecting-rainwater-and-your-health-an-overview.html"
  ],
  "treat": [
    "CDC · How to Make Water Safe in an Emergency",
    "https://www.cdc.gov/water-emergency/about/"
  ],
  "household": [
    "CDC · Household Water Treatment",
    "https://www.cdc.gov/global-water-sanitation-hygiene/about/about-household-water-treatment.html"
  ],
  "filters": [
    "CDC · About Choosing Home Water Filters",
    "https://www.cdc.gov/drinking-water/prevention/about-choosing-home-water-filters.html"
  ],
  "travel": [
    "CDC · Water Treatment When Hiking, Camping or Traveling",
    "https://www.cdc.gov/drinking-water/prevention/water-treatment-hiking-camping-traveling.html"
  ],
  "standards": [
    "WHO · Guidelines for Drinking-water Quality",
    "https://www.who.int/publications/i/item/9789240121225"
  ],
  "lifting": [
    "FAO · Water Lifting Devices",
    "https://www.fao.org/4/ah810e/AH810E05.htm"
  ],
  "pump": [
    "FAO · Water Lifting Devices — selection",
    "https://www.fao.org/4/ah810e/AH810E07.htm"
  ],
  "qanat": [
    "UNESCO · The Persian Qanat (2016 inscription)",
    "https://whc.unesco.org/en/list/1506"
  ],
  "storage": [
    "CDC · Safe Water Storage",
    "https://www.cdc.gov/global-water-sanitation-hygiene/about/about-safe-water-storage.html"
  ],
  "reserve": [
    "CDC · Create and Store an Emergency Water Supply",
    "https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html"
  ],
  "tech": [
    "EPA · Overview of Drinking Water Treatment Technologies",
    "https://www.epa.gov/sdwa/overview-drinking-water-treatment-technologies"
  ],
  "desal": [
    "US DOE · Desalination Basics",
    "https://www.energy.gov/cmei/ito/desalination-basics"
  ],
  "solar": [
    "US DOE · Solar Desalination",
    "https://www.energy.gov/cmei/systems/solar-desalination"
  ],
  "reuse": [
    "EPA · Basic Information about Water Reuse",
    "https://www.epa.gov/waterreuse/basic-information-about-water-reuse"
  ],
  "waste": [
    "EPA · Orientation to Wastewater Treatment Operation",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9101K4BL.TXT"
  ]
};
export const waterKnowledge = [
  {
    "id": "K02-01",
    "title": [
      "淡水需求与水源分类",
      "Freshwater needs and source types"
    ],
    "tech": [
      "water",
      "farm",
      "irrigation"
    ],
    "supply": [
      "water",
      "agriculture",
      "food"
    ],
    "keywords": "水量 需求 水资源 freshwater demand",
    "flow": [
      [
        "确定用途",
        "Define use"
      ],
      [
        "估算需求",
        "Estimate demand"
      ],
      [
        "筛选水源",
        "Screen sources"
      ],
      [
        "评估可靠性",
        "Assess reliability"
      ],
      [
        "处理与输送",
        "Treat and deliver"
      ]
    ],
    "related": [
      "K02-02",
      "K02-03",
      "K02-08",
      "K02-10"
    ],
    "sections": [
      {
        "title": [
          "资源概念",
          "Resource concept"
        ],
        "text": [
          "淡水含盐量相对较低，但不等同于安全饮用水。USGS 全球水储量估计中，淡水约占全部水的2.5%，其中多数储存在冰雪和地下。储量不是可持续取水量。",
          "Freshwater is relatively low in salts, not necessarily potable. USGS estimates that about 2.5% of Earth's water is fresh, mostly stored in ice and groundwater. Stored volume is not sustainable yield."
        ],
        "refs": [
          "earth",
          "cycle"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "地表水",
          "Surface water"
        ],
        "text": [
          "河流易于集中取水但随季节变化；湖泊具备蓄水能力但可能遭遇藻华和污染。需要取水、搬运或输配设施，按用途处理。",
          "Rivers are accessible but seasonal; lakes store water but may experience blooms and pollution. Intake, conveyance and treatment must match end use."
        ],
        "refs": [
          "surface"
        ],
        "type": "route"
      },
      {
        "title": [
          "泉与地下水",
          "Springs and groundwater"
        ],
        "text": [
          "泉为地下水自然出露，井用于取得含水层水。需核实干季流量、补给、水位和化学污染；不能认为地下水必然洁净。",
          "Springs discharge groundwater; wells tap aquifers. Verify dry-season yield, recharge, water level and chemical hazards rather than assuming purity."
        ],
        "refs": [
          "aquifer",
          "spring"
        ],
        "type": "route"
      },
      {
        "title": [
          "雨水、雪与冰",
          "Rain, snow and ice"
        ],
        "text": [
          "雨水路线依赖降水、集水面积和储罐；雪冰路线还需融化热量，均应评价污染和跨季节可靠性。",
          "Rain harvesting depends on rainfall, catchment area and storage. Snow/ice also require melting heat; assess contamination and seasonal reliability."
        ],
        "refs": [
          "rain",
          "cycle"
        ],
        "type": "route"
      },
      {
        "title": [
          "按用途分级",
          "Fit-for-purpose quality"
        ],
        "text": [
          "饮用、烹饪和食品接触要符合适用卫生标准；农业关注作物、土壤、盐度与暴露；工业冷却、锅炉、化学反应及半导体清洗的水质不同。分别计量取水、循环水和消耗量。",
          "Drinking, cooking and food-contact water require applicable hygiene standards. Agriculture depends on crop, soil, salinity and exposure. Cooling, boilers, chemical reactions and chip cleaning have different quality needs. Distinguish withdrawal, circulation and consumption."
        ],
        "refs": [
          "standards",
          "irrigation",
          "industry"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "生活用水参考",
          "Domestic reference demand"
        ],
        "text": [
          "WHO 人道主义应急资料建议尽快保证至少15 L/人·日，基本个人及食品卫生约需20 L/人·日。这些是应急服务参考，不是长期宜居标准，也不包括生产用水。",
          "WHO humanitarian guidance calls for at least 15 L/person/day as soon as possible and about 20 L/person/day for basic personal and food hygiene. These are emergency service references, not long-term living standards or production demand."
        ],
        "refs": [
          "emergency",
          "who"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "聚落与灌溉算例",
          "Settlement and irrigation example"
        ],
        "text": [
          "假设100人每天各用20 L，则生活需求2,000 L/日。1 ha作物假设净缺水4 mm/日，田间需40 m³/日；若综合灌溉效率假设70%，水源供水约57.1 m³/日。1 mm·ha=10 m³；缺水深度和效率均为算例假设。",
          "100 people at an assumed 20 L/person/day need 2,000 L/day. A 1 ha crop with a hypothetical deficit of 4 mm/day needs 40 m³/day; at assumed 70% efficiency, abstraction is about 57.1 m³/day. 1 mm over 1 ha equals 10 m³; deficit and efficiency are illustrative."
        ],
        "refs": [
          "irrigation",
          "et",
          "emergency"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "选型与失败",
          "Selection and failure"
        ],
        "text": [
          "优先比较枯水期可供量、需求高峰、取水高差、净化难度、储备及维修能力。丰水期有水不代表全年可用，原水合格也不保证储配后安全。",
          "Compare dry-season supply, peak demand, lift, treatment, reserve and maintenance. Wet-season abundance does not guarantee year-round yield; good raw water does not guarantee safe distribution."
        ],
        "refs": [
          "cycle",
          "standards"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-02",
    "title": [
      "寻找地表水与泉",
      "Finding surface water and springs"
    ],
    "tech": [
      "water",
      "irrigation"
    ],
    "supply": [
      "water"
    ],
    "keywords": "河流 湖泊 泉水 流量 stream spring river lake",
    "flow": [
      [
        "识别汇水地形",
        "Map catchments"
      ],
      [
        "调查常流水",
        "Locate persistent flow"
      ],
      [
        "检查上游污染",
        "Survey upstream hazards"
      ],
      [
        "测量流量",
        "Measure discharge"
      ],
      [
        "选择取水点",
        "Select intake"
      ]
    ],
    "related": [
      "K02-01",
      "K02-03",
      "K02-07",
      "K02-08"
    ],
    "sections": [
      {
        "title": [
          "寻找线索",
          "Reconnaissance"
        ],
        "text": [
          "用等高线辨识坡向、沟谷汇合、流域；调查谷坡、岩层接触处、裂隙或泉口。潮湿地面、植物和动物活动仅是线索，不证明流量或安全。区分常年河流与雨后短时径流。",
          "Use contours to locate slope direction, converging valleys and catchments; survey slopes, contacts, fractures and spring outlets. Wet ground, plants and animals are clues only, not proof of yield or safety. Distinguish perennial streams from storm runoff."
        ],
        "refs": [
          "spring",
          "cycle"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "河流取水",
          "River intake"
        ],
        "text": [
          "从稳定河岸或高处调查常流水段、枯水水位、上游排污与洪水痕迹。小规模容器搬运；大规模需拦污、沉砂、取水口和输水。避开洪水急流，不进入危险水体测量。",
          "Survey persistent reaches, dry-season levels, upstream discharge and flood marks from safe banks. Small volumes can be carried; larger systems need intake, screens, sediment control and conveyance. Do not enter hazardous water."
        ],
        "refs": [
          "surface",
          "flow"
        ],
        "type": "route"
      },
      {
        "title": [
          "保护泉口",
          "Protected spring capture"
        ],
        "text": [
          "先确认稳定出露及补给区；有条件可建设集水室、溢流、防地表污水结构，保护泉的自然排水及下游。泉水仍可能含天然化学污染物。",
          "Confirm persistent discharge and recharge area. A collection chamber, overflow and surface-runoff protection may be suitable while preserving natural discharge and downstream flow. Natural chemical contamination remains possible."
        ],
        "refs": [
          "spring",
          "locate"
        ],
        "type": "route"
      },
      {
        "title": [
          "湖塘与水库",
          "Lakes, ponds and reservoirs"
        ],
        "text": [
          "记录水位波动、面积、蓄水变化、藻华、蒸发和污染，不凭水面面积直接估计可用水量。水库涉及坝体、溢洪、调度和生态流量。",
          "Record level changes, area, storage, blooms, evaporation and hazards; area alone does not determine yield. Reservoirs require dam safety, spillways, operation and environmental flows."
        ],
        "refs": [
          "surface",
          "cycle"
        ],
        "type": "route"
      },
      {
        "title": [
          "泉流量算例",
          "Spring discharge example"
        ],
        "text": [
          "安全可接近的出水口30秒装满6 L，瞬时流量0.2 L/s。若全天恒定，通过量17,280 L/日；假设可取其中20%，为3,456 L/日。该比例非允许取水标准。河流流量通常用分段断面面积乘平均流速求和。",
          "A safely accessible outlet fills 6 L in 30 s: 0.2 L/s. Constant flow would total 17,280 L/day; an illustrative 20% share gives 3,456 L/day, not a permitted withdrawal rule. Stream discharge is commonly estimated by summing segment area × mean velocity."
        ],
        "refs": [
          "flow"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "长期记录及失败",
          "Monitoring and failure"
        ],
        "text": [
          "记录日期、天气、位置、上游污染、流量和水样。重复测量不同季节；水位与流量关系需实测校准。若有化学污染迹象，优先更换可靠水源；饮用处理另见K02-08/09。",
          "Record date, weather, location, upstream hazards, discharge and samples. Repeat seasonally; calibrate stage–discharge relations. If hazardous chemical pollution is suspected, use another reliable source; see K02-08/09."
        ],
        "refs": [
          "flow",
          "treat"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-03",
    "title": [
      "地下水寻找与评估",
      "Groundwater prospecting and assessment"
    ],
    "tech": [
      "water",
      "mining"
    ],
    "supply": [
      "water"
    ],
    "keywords": "含水层 地下水 潜水 井点 水位 aquifer groundwater pumping",
    "flow": [
      [
        "查地质与井记录",
        "Review geology and wells"
      ],
      [
        "调查出露补给",
        "Survey recharge"
      ],
      [
        "专业勘查",
        "Investigate"
      ],
      [
        "试抽及恢复",
        "Pump and recover"
      ],
      [
        "水质与长期监测",
        "Test and monitor"
      ]
    ],
    "related": [
      "K02-02",
      "K02-05",
      "K02-06",
      "K02-08"
    ],
    "sections": [
      {
        "title": [
          "含水层原理",
          "Aquifer principles"
        ],
        "text": [
          "地下水多存在于岩土孔隙、裂隙中，不通常是地下河。含水层既能储水又能传水；黏土可含水但不易向井供水。潜水面会随补给与抽水变化；承压井水位可高于含水层顶部但不一定自流。",
          "Groundwater usually occupies pores and fractures, not underground rivers. Aquifers store and transmit water; clay can hold water yet yield little. Water tables change with recharge and pumping. Confined well levels may rise above the aquifer top without flowing at the surface."
        ],
        "refs": [
          "aquifer",
          "rural"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "低设备寻找路线",
          "Low-equipment reconnaissance"
        ],
        "text": [
          "优先查谷底冲积层、砂砾层、泉、已有井及旱季水位记录；调查地层、裂隙和补给地形。湿地、植物或探水棒不能单独证明有足够淡水。候选井点仍需验证。",
          "Investigate valley alluvium, sand/gravel, springs, existing wells and dry-season records; survey strata, fractures and recharge terrain. Wetlands, plants or dowsing do not establish adequate freshwater. Candidate sites require verification."
        ],
        "refs": [
          "locate"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代水文地质勘查",
          "Hydrogeological investigation"
        ],
        "text": [
          "收集地质图、井柱状图、地形、降水、已有水质；地球物理勘查用于间接推断地层，需要钻孔等证据验证。低电阻可能来自黏土或盐水，不能直接判为淡水。",
          "Combine maps, borehole logs, terrain, rainfall and chemistry. Geophysics indirectly infers subsurface structure and needs verification; low resistivity may reflect clay or saline water, not freshwater."
        ],
        "refs": [
          "locate",
          "aquifer"
        ],
        "type": "route"
      },
      {
        "title": [
          "试井与抽水评估",
          "Test wells and pumping"
        ],
        "text": [
          "记录静水位、抽水流量、动水位、停泵恢复及邻井响应。试验持续时间和抽水级别由水文地质专业设计确定；一次短时出水不是长期可持续水量。",
          "Record static level, pumping rate, drawdown, recovery and nearby well response. Test duration and stages depend on professional design; short-term discharge is not sustainable yield."
        ],
        "refs": [
          "locate"
        ],
        "type": "route"
      },
      {
        "title": [
          "比出水量算例",
          "Specific capacity example"
        ],
        "text": [
          "静水位深4 m，抽水时深7 m，假设流量0.6 L/s，则降深3 m，比出水量0.2 L/(s·m)。这个指标只描述该次试验，不能线性外推任意抽水量。",
          "Static depth 4 m, pumping depth 7 m, assumed discharge 0.6 L/s: drawdown 3 m and specific capacity 0.2 L/(s·m). This describes the test, not unrestricted yield or linear scaling."
        ],
        "refs": [
          "locate"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "选点与验收",
          "Site selection and acceptance"
        ],
        "text": [
          "要求满足需求、水质、旱季水量及长期补给；考虑沿海咸水入侵、污染迁移、沉降和邻井影响。形成调查表、试抽曲线和实验室水质报告后再定井型。",
          "Require adequate demand coverage, quality, dry-season yield and long-term recharge. Consider coastal salinization, pollution migration, subsidence and neighboring wells. Use survey, pumping curves and laboratory results to select the well."
        ],
        "refs": [
          "rural",
          "protect"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-04",
    "title": [
      "雨水集蓄",
      "Rainwater harvesting"
    ],
    "tech": [
      "water",
      "ceramic",
      "wood"
    ],
    "supply": [
      "water"
    ],
    "keywords": "雨水 初期弃流 屋面 储水 rain harvesting catchment",
    "flow": [
      [
        "集水面",
        "Catchment"
      ],
      [
        "拦污弃流",
        "Screen and divert"
      ],
      [
        "储罐",
        "Storage"
      ],
      [
        "按用途处理",
        "Treat for use"
      ],
      [
        "溢流与维护",
        "Overflow and maintain"
      ]
    ],
    "related": [
      "K02-01",
      "K02-08",
      "K02-09",
      "K02-10"
    ],
    "sections": [
      {
        "title": [
          "直接集水",
          "Direct collection"
        ],
        "text": [
          "降雨可靠时可用洁净适宜的承雨面、沟槽、带盖容器。设备少但面积有限，雨季以外需要备份。避免有害涂层、鸟粪和泥沙。",
          "A suitable clean catchment, channels and covered containers can capture rainfall. Equipment is simple but area-limited and requires dry-season backup. Avoid harmful coatings, droppings and sediment."
        ],
        "refs": [
          "rain"
        ],
        "type": "route"
      },
      {
        "title": [
          "屋面与水窖",
          "Roof catchment and cistern"
        ],
        "text": [
          "典型结构：屋面、檐沟、落水管、拦污网、初期弃流装置、储罐、溢流和取水口。按屋面污染和降雨设计弃流量，无通用固定数值。弃流不能代替净化。",
          "Typical components: roof, gutter, downpipe, screen, first-flush diverter, tank, overflow and outlet. Size diversion for contamination and rainfall; no universal volume. Diversion does not replace treatment."
        ],
        "refs": [
          "rain"
        ],
        "type": "route"
      },
      {
        "title": [
          "地面径流集蓄",
          "Ground runoff capture"
        ],
        "text": [
          "农业可选汇水沟、塘坝、渗蓄等路线；泥沙和农药等更易进入，需要沉砂、排洪和稳定工程设计。不可把普通地面径流直接当饮水。",
          "Agriculture may use runoff channels, ponds and infiltration storage; sediment and pesticides require controls, spillways and engineered stability. Do not assume ordinary runoff is potable."
        ],
        "refs": [
          "cycle",
          "irrigation"
        ],
        "type": "route"
      },
      {
        "title": [
          "收集量计算",
          "Catchment yield"
        ],
        "text": [
          "V(L)=P(mm)×A(m²)×C；C为综合收集系数。例：80 m²屋面、20 mm雨、假设C=0.8，得1,280 L；若另弃流50 L，净入库1,230 L。系数及弃流为算例假设，不得重复扣损失。",
          "V(L)=P(mm)×A(m²)×C. For an 80 m² roof, 20 mm rain and assumed C=0.8, yield is 1,280 L. With a separate hypothetical 50 L diversion, storage gains 1,230 L. Do not deduct the same loss twice."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "跨干季储量",
          "Dry-season storage"
        ],
        "text": [
          "20人每日各20 L、连续30天无有效雨，需12,000 L生活用水；另计不可用底水、蒸发、漏损和储备。按逐日或逐月收支定容，不只看全年降水。",
          "20 people at 20 L/day for 30 rainless days need 12,000 L. Add dead storage, losses and reserve; size by daily/monthly balance, not annual rainfall alone."
        ],
        "refs": [
          "emergency"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "水质、维护及验收",
          "Quality and upkeep"
        ],
        "text": [
          "清理沟槽、防虫防动物、遮光、检修及溢流；非饮用雨水管与饮用管物理隔离。测量实际收水量、漏损及水质，饮用前检测与针对性处理。",
          "Maintain gutters, insect/animal exclusion, shade, inspection and overflow. Keep nonpotable and potable pipes separate. Measure actual capture, leaks and water quality; test and treat for drinking."
        ],
        "refs": [
          "rain",
          "storage"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-05",
    "title": [
      "浅井与取水",
      "Shallow wells and abstraction"
    ],
    "tech": [
      "water",
      "tools",
      "wood"
    ],
    "supply": [
      "water"
    ],
    "keywords": "浅井 挖井 井点 滤管 shallow dug well driven",
    "flow": [
      [
        "水文调查",
        "Survey"
      ],
      [
        "选择井型",
        "Select type"
      ],
      [
        "井壁支护及隔离",
        "Support and seal"
      ],
      [
        "提水试验",
        "Test yield"
      ],
      [
        "保护维护",
        "Protect and maintain"
      ]
    ],
    "related": [
      "K02-03",
      "K02-06",
      "K02-07",
      "K02-08"
    ],
    "sections": [
      {
        "title": [
          "适用条件",
          "Suitability"
        ],
        "text": [
          "浅井利用近地表含水层。渗透性砂砾、浅水位及足够补给有利；严重污染、硬岩、旱季水位大幅下降或地层不稳时需要其他路线。",
          "Shallow wells tap near-surface aquifers. Permeable sediments, shallow water table and recharge favor them; severe pollution, hard rock, major seasonal decline or unstable ground may require alternatives."
        ],
        "refs": [
          "well",
          "rural"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "传统大直径挖井",
          "Traditional dug well"
        ],
        "text": [
          "使用挖掘、土石提升和衬砌能力，井筒可形成储水空间。坍塌、涌水、缺氧和污染是关键风险；须专业支护、排水和受限空间方案，不进入无支护或未经安全评估井筒。",
          "Excavation, spoil lifting and lining form a larger shaft with internal storage. Collapse, inflow, oxygen deficiency and pollution are hazards. Professional support, dewatering and confined-space design are required; never enter an unsupported or unassessed shaft."
        ],
        "refs": [
          "well",
          "rural"
        ],
        "type": "route"
      },
      {
        "title": [
          "打入式井点",
          "Driven well point"
        ],
        "text": [
          "用带滤水井点的小直径管进入适宜浅层砂砾含水层，通常配泵；硬岩与大块石层不适合。井筒小，占地少，出水受滤管和地层限制。",
          "A screened small-diameter pipe taps suitable shallow sand/gravel, typically with a pump. Unsuitable for hard rock or large cobbles. Compact, but yield depends on formation and screen."
        ],
        "refs": [
          "private",
          "rural"
        ],
        "type": "route"
      },
      {
        "title": [
          "替代：泉水引水",
          "Alternative: spring intake"
        ],
        "text": [
          "可靠且有高差的泉可比较集水室、重力引水与浅井的建设、维修、旱季流量和污染风险；不必为开井而开井。",
          "Where a reliable elevated spring exists, compare spring capture and gravity conveyance with wells for construction, maintenance, dry-season yield and pollution."
        ],
        "refs": [
          "spring",
          "locate"
        ],
        "type": "route"
      },
      {
        "title": [
          "结构与防污染",
          "Structure and contamination protection"
        ],
        "text": [
          "井壁支护/套管保持稳定；滤水结构按地层粒径选型；卫生封隔防止污水沿井筒进入。井口防雨洪和落物，周围排水远离井口。与厕所、粪污、燃料等的距离按当地地质和规范设计。",
          "Lining/casing provides stability; screen selection depends on sediment; sanitary seals limit pollution. Protect wellhead from floodwater and debris and drain runoff away. Separation from latrines, manure and fuel depends on local geology and standards."
        ],
        "refs": [
          "private",
          "protect"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "验收和故障",
          "Acceptance and failure"
        ],
        "text": [
          "记录静/动水位、试抽流量及恢复、出砂、浑浊、旱季枯竭和实验室水质；洪水或结构异常后暂停使用并由专业人员检查。无实测不设统一井深及出水量。",
          "Record static/pumping levels, yield, recovery, sand, turbidity, dry-season failure and laboratory quality. Suspend after flooding or structural problems pending qualified inspection. No universal depth or yield without measurements."
        ],
        "refs": [
          "locate",
          "protect"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-06",
    "title": [
      "深井与钻探",
      "Drilled and deeper wells"
    ],
    "tech": [
      "water",
      "machining",
      "mechanics"
    ],
    "supply": [
      "water",
      "machinery"
    ],
    "keywords": "深井 钻探 钻头 套管 滤管 borehole drilling casing",
    "flow": [
      [
        "水文设计",
        "Design"
      ],
      [
        "钻进记录",
        "Drill and log"
      ],
      [
        "成井封隔",
        "Complete and seal"
      ],
      [
        "试抽与水质",
        "Test yield and quality"
      ],
      [
        "泵送监测",
        "Pump and monitor"
      ]
    ],
    "related": [
      "K02-03",
      "K02-05",
      "K02-07",
      "K02-08"
    ],
    "sections": [
      {
        "title": [
          "适用性",
          "When to drill"
        ],
        "text": [
          "浅层不足、污染或目标含水层较深时考虑钻井。钻井不一定很深，深井也不能保证饮用安全；盐、砷及过抽仍需核查。",
          "Drilling may suit insufficient or contaminated shallow sources or deeper targets. Drilled wells need not be deep, and deeper water is not automatically safe; salinity, arsenic and over-pumping remain concerns."
        ],
        "refs": [
          "rural",
          "private"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "冲击钻进",
          "Percussion drilling"
        ],
        "text": [
          "反复冲击破碎地层，再排出钻屑。依赖钻具、提升/驱动和排屑能力；效率、孔径、稳定性取决于地层及专业设计。",
          "Repeated impacts break formation material and cuttings are removed. Requires tools, lifting/drive and cuttings removal; rate, diameter and stability depend on design."
        ],
        "refs": [
          "rural"
        ],
        "type": "route"
      },
      {
        "title": [
          "回转钻进",
          "Rotary drilling"
        ],
        "text": [
          "旋转钻头切削地层，适配循环介质排屑、冷却与稳定井壁。需要钻机、动力、钻头、专业施工人员及记录；钻具及循环方式按岩土选择。",
          "A rotating bit cuts the formation; an appropriate circulating medium removes cuttings, cools and stabilizes. Requires rig, power, bits, skilled operators and records; select by formation."
        ],
        "refs": [
          "well",
          "rural"
        ],
        "type": "route"
      },
      {
        "title": [
          "浅井或引水替代",
          "Shallow well or conveyance alternative"
        ],
        "text": [
          "浅井所需设备较少但易受污染、旱季影响；深井可达深部或裂隙含水层，但施工与维修更复杂。比较持续水量、总扬程、水质、能耗及维护。",
          "Shallow wells need less industrial equipment but may face pollution and dry-season decline. Drilling can reach deeper/fractured aquifers but costs more capability. Compare yield, head, chemistry, energy and maintenance."
        ],
        "refs": [
          "well",
          "pump"
        ],
        "type": "route"
      },
      {
        "title": [
          "井的结构",
          "Completion components"
        ],
        "text": [
          "套管保持井壁；松散层通常需滤管和必要级配滤料，环空卫生封隔减少污染及含水层串通。坚固岩石可采用适用开放孔段。完井清除残余钻屑、试抽、恢复及采样。",
          "Casing supports the bore; unconsolidated formations often need screens and graded packs. Sanitary annular seals reduce pollution and cross-aquifer flow; competent rock may permit open sections. Develop, pump-test, recover and sample."
        ],
        "refs": [
          "private",
          "rural"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "运行与故障",
          "Operation and failure"
        ],
        "text": [
          "保存地层柱状图、井深、滤管位置、水位、流量及水质。选泵按总扬程与可持续流量；记录出砂、电耗、降深。水量下降可能是水位降低、井堵塞或泵故障，先诊断再调整。",
          "Retain logs, depth, screen intervals, levels, discharge and chemistry. Size pump for total head and sustainable yield; track sand, energy and drawdown. Declining yield may be aquifer decline, clogging or pump failure; diagnose before adjusting."
        ],
        "refs": [
          "locate",
          "pump",
          "protect"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-07",
    "title": [
      "提水与输水",
      "Water lifting and conveyance"
    ],
    "tech": [
      "water",
      "irrigation",
      "waterpower",
      "mechanics",
      "windpower"
    ],
    "supply": [
      "water",
      "agriculture",
      "machinery",
      "power"
    ],
    "keywords": "提水 水车 桔槔 辘轳 虹吸 水泵 扬程 pump shaduf water wheel siphon qanat",
    "flow": [
      [
        "识别高差",
        "Measure elevation"
      ],
      [
        "按扬程流量选型",
        "Select head and flow"
      ],
      [
        "提水或引水",
        "Lift or convey"
      ],
      [
        "蓄水分配",
        "Store and distribute"
      ],
      [
        "计量维护",
        "Meter and maintain"
      ]
    ],
    "related": [
      "K02-02",
      "K02-05",
      "K02-06",
      "K02-10"
    ],
    "sections": [
      {
        "title": [
          "人力提水",
          "Human-powered lifting"
        ],
        "text": [
          "桶、绳适合小批量；辘轳改善操作方式，桔槔以杠杆和配重减小反复提水劳动。需牢固支架、容器、绳索及防坠落措施；按高差和劳动量选择。",
          "Bucket and rope suit small batches; windlasses improve handling, shadufs use leverage and counterweight. Sound supports, vessels, ropes and fall protection are needed. Select by head and labor."
        ],
        "refs": [
          "lifting"
        ],
        "type": "route"
      },
      {
        "title": [
          "重力、明渠与虹吸",
          "Gravity, canals and siphons"
        ],
        "text": [
          "有持续高差优先评估重力输水。明渠需坡度和防冲淤，管道需承压防漏；虹吸需连续液柱及低于源水面的出口，不能无能量持续向更高处输水。空气进入和水头损失限制能力。",
          "Assess gravity first where elevation permits. Canals need slope and erosion/sediment control; pipes need pressure and leak management. Siphons need a continuous liquid column and outlet below source level, not perpetual uphill delivery. Air ingress and head losses limit them."
        ],
        "refs": [
          "lifting",
          "pump"
        ],
        "type": "route"
      },
      {
        "title": [
          "水轮、链式及螺旋提水",
          "Water wheel, chain and screw lifts"
        ],
        "text": [
          "轮上容器提升水，链式设备连续搬运，螺旋提水适合某些低扬程大流量工况。依赖木工或机械、轴承、传动及人畜、水流或其他动力；比较流量和扬程。",
          "Wheel-mounted vessels lift water; chain lifts move it continuously; screws suit some low-head/high-flow duties. Require structures, bearings, transmission and human/animal/stream or other power. Compare head and discharge."
        ],
        "refs": [
          "lifting",
          "pump"
        ],
        "type": "route"
      },
      {
        "title": [
          "容积泵、离心泵与深井泵",
          "Positive-displacement, centrifugal and downhole pumps"
        ],
        "text": [
          "容积泵利用容积变化和阀门，适合部分手动、小流量或高扬程；离心泵通过叶轮输水，需匹配系统曲线及吸入条件。深井常用井内泵或潜水泵，避免长距离地面吸水。",
          "Positive-displacement pumps use chamber volume changes and valves for some manual, low-flow or high-head duties. Centrifugal pumps use impellers and require matched system curves and suction conditions. Deep wells often use downhole/submersible pumps."
        ],
        "refs": [
          "lifting",
          "pump"
        ],
        "type": "route"
      },
      {
        "title": [
          "扬程与功率算例",
          "Head and power example"
        ],
        "text": [
          "P=ρgQH；输入功率至少P/η。假设Q=0.001 m³/s、总扬程10 m、ρ≈1000 kg/m³、g≈9.81 m/s²、总效率50%，水力功率98.1 W，输入约196 W；1小时送3.6 m³，耗能约0.196 kWh。扬程含摩擦等损失。",
          "P=ρgQH; input is at least P/η. With Q=0.001 m³/s, total head 10 m, density ≈1000 kg/m³, gravity ≈9.81 m/s² and assumed overall efficiency 50%, hydraulic power is 98.1 W, input ≈196 W; one hour delivers 3.6 m³ using ≈0.196 kWh. Head includes friction."
        ],
        "refs": [
          "pump"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "历史案例：波斯坎儿井",
          "Historical example: Persian qanat"
        ],
        "text": [
          "UNESCO 2016年列入世界遗产的波斯坎儿井利用上游冲积含水层、地下缓坡隧道与竖井把水重力引至聚落。依赖测量、适当水文地质和隧道工程，并非普适。",
          "The Persian Qanat, inscribed in 2016, conveys water by gravity from upstream alluvial aquifers through gently sloping tunnels with access shafts. It requires surveying, suitable hydrogeology and tunnel engineering; not universal."
        ],
        "refs": [
          "qanat"
        ],
        "type": "history"
      },
      {
        "title": [
          "选型、质量与安全",
          "Selection, quality and safety"
        ],
        "text": [
          "比较日需水量、峰值流量、总扬程、水源补给、设备及维护；实测出水、压力、能耗、漏损和水位。深井、压力管道、电气及隧道按专业设计。",
          "Compare daily/peak demand, head, recharge, equipment and maintenance; measure discharge, pressure, energy, leaks and levels. Deep wells, pressure piping, electrical and tunnel works need professional design."
        ],
        "refs": [
          "pump"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-08",
    "title": [
      "水质识别与检测",
      "Water quality assessment and testing"
    ],
    "tech": [
      "water",
      "measurement",
      "chemistry"
    ],
    "supply": [
      "water",
      "health",
      "food"
    ],
    "keywords": "水质 浊度 砷 硝酸盐 大肠菌 TDS E coli water quality testing",
    "flow": [
      [
        "调查危害",
        "Survey hazards"
      ],
      [
        "规范采样",
        "Sample"
      ],
      [
        "现场筛查",
        "Screen"
      ],
      [
        "实验室分析",
        "Analyze"
      ],
      [
        "按用途判定",
        "Determine use"
      ]
    ],
    "related": [
      "K02-01",
      "K02-03",
      "K02-09",
      "K02-10"
    ],
    "sections": [
      {
        "title": [
          "污染类别",
          "Hazard classes"
        ],
        "text": [
          "颗粒引起浊度；细菌、病毒和原生动物可能致病；硝酸盐、砷、铅、盐、有机物等溶解物可无色无味。单一指标不能判定全部水质。",
          "Particles cause turbidity; bacteria, viruses and protozoa can cause disease. Dissolved nitrate, arsenic, lead, salts and organics may be invisible. No single indicator establishes overall quality."
        ],
        "refs": [
          "standards",
          "filters"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "现场筛查",
          "Field screening"
        ],
        "text": [
          "记录颜色、气味、浊度、温度、pH、电导率/TDS以发现异常。TDS反映总体溶解物而非特定毒物，清澈无味和低TDS不能证明饮水安全。",
          "Record color, odor, turbidity, temperature, pH and conductivity/TDS to screen anomalies. TDS does not identify particular toxicants; clear, odorless, low-TDS water is not proof of safety."
        ],
        "refs": [
          "filters"
        ],
        "type": "route"
      },
      {
        "title": [
          "微生物检验",
          "Microbiological testing"
        ],
        "text": [
          "由合格实验室提供采样容器、采样保存及递送要求；按当地标准检验大肠菌群、大肠埃希氏菌等指标。检测方法和采样量影响结果，自制培养不能替代正式检验。",
          "Use qualified laboratory sampling containers, preservation and delivery instructions; test indicator organisms such as coliforms and E. coli against local standards. Method and sample volume matter; unvalidated culturing is not formal testing."
        ],
        "refs": [
          "standards",
          "protect"
        ],
        "type": "route"
      },
      {
        "title": [
          "针对性化学分析",
          "Targeted chemistry"
        ],
        "text": [
          "农业区关注硝酸盐、农药；矿区相关金属；沿海盐分；燃料或工业场所针对具体有机物或其他污染物。按风险选择实验室项目、方法及检出限，不只检常规几项。",
          "Target nitrate/pesticides near farms, relevant metals near mines, salinity near coasts and specific contaminants near industry or fuel. Select methods and detection limits based on risk, not only a generic panel."
        ],
        "refs": [
          "protect",
          "standards"
        ],
        "type": "route"
      },
      {
        "title": [
          "频率参考",
          "Testing frequency"
        ],
        "text": [
          "美国EPA私人井指南建议每年测试总大肠菌群、硝酸盐、TDS、pH；洪水、维修、新井或异常时增加项目或频次。此为美国私人井指导而非全球法定要求。",
          "US EPA private-well guidance recommends annual total coliform, nitrate, TDS and pH checks, with more testing after floods, repairs, new wells or abnormal changes. This is US guidance, not a global legal schedule."
        ],
        "refs": [
          "protect"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "记录和判定",
          "Records and decisions"
        ],
        "text": [
          "分开记录原水、处理后和末端样品；保存地点、时间、方法、单位、检出限、标准版本。超标或疑似污染时暂停受影响用途，调查原因并复测处理效果。",
          "Record raw, treated and endpoint samples separately; keep place, date, method, units, detection limit and standard version. Suspend affected uses on exceedance/suspicion, investigate and retest."
        ],
        "refs": [
          "standards",
          "treat"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-09",
    "title": [
      "净水与消毒",
      "Water treatment and disinfection"
    ],
    "tech": [
      "water",
      "fire",
      "ceramic",
      "chemistry"
    ],
    "supply": [
      "water",
      "health",
      "chemicals"
    ],
    "keywords": "净水 沉淀 过滤 慢砂 煮沸 氯 消毒 treatment filtration disinfection",
    "flow": [
      [
        "污染评估",
        "Assess hazards"
      ],
      [
        "预处理",
        "Pretreat"
      ],
      [
        "针对性分离",
        "Remove targets"
      ],
      [
        "消毒",
        "Disinfect"
      ],
      [
        "安全储存",
        "Store safely"
      ]
    ],
    "related": [
      "K02-08",
      "K02-10",
      "K02-11"
    ],
    "sections": [
      {
        "title": [
          "多屏障原理",
          "Multiple barriers"
        ],
        "text": [
          "选污染较少的源水，针对颗粒、病原和溶解物组合处理。澄清、过滤、消毒、脱盐不是同一过程；自制过滤器出水清澈不能视为饮用安全。",
          "Select less contaminated sources and combine barriers for particles, pathogens and dissolved substances. Clarification, filtration, disinfection and desalination differ; clear homemade-filter output is not proof of potability."
        ],
        "refs": [
          "standards",
          "household"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "沉淀与粗滤",
          "Settling and rough filtration"
        ],
        "text": [
          "静置使部分悬浮物沉降，取上层较清水；干净布或合适滤材减少颗粒，作为后续处理前的预处理。不能可靠去除病原、盐或多数溶解物。",
          "Settling removes some particles; draw clarified upper water. Clean cloth or suitable media reduce particles before subsequent treatment. Neither reliably removes pathogens, salts or most dissolved hazards."
        ],
        "refs": [
          "treat"
        ],
        "type": "route"
      },
      {
        "title": [
          "慢砂与陶瓷过滤",
          "Slow sand and ceramic filtration"
        ],
        "text": [
          "慢砂以细砂床及成熟生物层等作用降低浊度及微生物，需要适当进水、流速、成熟和维护。陶瓷滤器依赖孔径、完整性及验证性能；不能假定去除病毒和化学物。",
          "Slow sand uses a fine bed and mature biological layer among other mechanisms; feed, flow, maturation and upkeep matter. Ceramic filters depend on pore size, integrity and validated performance; do not assume virus or chemical removal."
        ],
        "refs": [
          "household",
          "filters"
        ],
        "type": "route"
      },
      {
        "title": [
          "煮沸消毒",
          "Boiling for disinfection"
        ],
        "text": [
          "有耐热容器及热源、且无已知或疑似有害化学污染时，CDC应急指南要求清澈水充分沸腾1分钟；海拔高于6,500英尺（约1,981 m）沸腾3分钟。冷却后洁净带盖保存。煮沸不能去除燃油、有毒化学物、放射性污染或盐。",
          "With suitable vessel and heat, and no suspected hazardous chemical pollution, CDC emergency guidance calls for a rolling boil for 1 minute, or 3 minutes above 6,500 ft (about 1,981 m). Cool and store covered. Boiling does not remove fuel, toxic chemicals, radioactive contamination or salts."
        ],
        "refs": [
          "travel",
          "treat"
        ],
        "type": "route"
      },
      {
        "title": [
          "化学消毒及UV",
          "Chemical disinfection and UV"
        ],
        "text": [
          "合规饮用水消毒剂按产品标签的浓度、接触时间、温度与浊度要求使用；氯对某些病原效果有限。UV需足够透光性、经验证剂量及能源。不得以不明浓度药剂自行配制。",
          "Use approved potable-water disinfectants per labeled dose, time, temperature and turbidity requirements; chlorine has limitations for some pathogens. UV needs adequate transmittance, validated dose and power. Do not improvise unknown-strength chemicals."
        ],
        "refs": [
          "household",
          "travel"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代集中处理",
          "Centralized treatment"
        ],
        "text": [
          "地表水典型组合混凝、絮凝、沉淀、颗粒过滤与消毒；目标溶解物可选活性炭、离子交换、膜等验证工艺，产生污泥、废滤材或浓水，需适当处理。",
          "Conventional systems combine coagulation, flocculation, settling, granular filtration and disinfection. Validated adsorption, ion exchange or membranes may target dissolved contaminants; manage sludge, spent media and concentrate."
        ],
        "refs": [
          "tech"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收与故障",
          "Acceptance and failure"
        ],
        "text": [
          "按K02-08检查原水和末端水；注意堵塞、破损、旁通、消毒失效和再污染。怀疑有毒化学或放射性污染时更换安全来源或专业处理，不依靠普通煮沸、消毒或过滤。",
          "Test feed and endpoint water per K02-08; watch clogging, breakage, bypass, failed disinfection and recontamination. For suspected toxic or radioactive hazards, use a verified alternative or specialized treatment, not ordinary boiling, disinfection or filtration."
        ],
        "refs": [
          "treat",
          "standards"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-10",
    "title": [
      "储水与配水",
      "Water storage and distribution"
    ],
    "tech": [
      "water",
      "wood",
      "ceramic",
      "irrigation"
    ],
    "supply": [
      "water",
      "construction",
      "transport"
    ],
    "keywords": "储水 陶罐 水窖 水池 水箱 管网 storage cistern tank distribution",
    "flow": [
      [
        "核算容量",
        "Size storage"
      ],
      [
        "选择材料",
        "Select materials"
      ],
      [
        "防污染防漏",
        "Protect and seal"
      ],
      [
        "取水配水",
        "Distribute"
      ],
      [
        "巡检",
        "Inspect"
      ]
    ],
    "related": [
      "K02-04",
      "K02-07",
      "K02-08",
      "K02-09"
    ],
    "sections": [
      {
        "title": [
          "陶罐与小容器",
          "Jars and small containers"
        ],
        "text": [
          "早期路线使用完整陶器、适用木容器等，比较吸水渗漏、冲击、重量和清洗；饮水使用安全接触材料，带盖、窄口或龙头，避免手或器物浸入。",
          "Early routes use sound ceramics or suitable wood; compare leakage, impacts, mass and cleaning. Potable water needs safe contact materials and covered narrow openings or taps, avoiding hands/utensils entering."
        ],
        "refs": [
          "storage",
          "reserve"
        ],
        "type": "route"
      },
      {
        "title": [
          "蓄水池与水箱",
          "Cisterns and tanks"
        ],
        "text": [
          "防渗池、地埋水窖、地面或架高水箱适合较大需求；地埋需结构、防污染、检修，架高有重力压力但需工程支撑。不得使用装过有毒化学物的容器。",
          "Lined cisterns, buried, ground or elevated tanks suit larger volumes. Buried tanks need structural and contamination protection; elevated tanks need engineered support. Never reuse containers that held toxic chemicals."
        ],
        "refs": [
          "reserve"
        ],
        "type": "route"
      },
      {
        "title": [
          "集中管网",
          "Distribution network"
        ],
        "text": [
          "由蓄水池、管线、阀、取水点、计量、防回流组成。重力输水依赖高差，泵送需能源；饮用与非饮用隔离，避免负压漏损和交叉连接。",
          "Reservoirs, pipes, valves, outlets, metering and backflow protection form distribution. Gravity depends on elevation; pumping needs power. Separate potable and nonpotable systems and control negative pressure, leaks and cross-connections."
        ],
        "refs": [
          "rain",
          "pump"
        ],
        "type": "route"
      },
      {
        "title": [
          "材料选择",
          "Material choice"
        ],
        "text": [
          "未施釉多孔陶器可渗漏，釉料需确认安全；木桶接缝及内衬须防漏并能清洗。现代食品接触级容器更易标准化。评价材料迁移、日晒老化、腐蚀及维修条件，不以传统材料天然无害作为判断。",
          "Porous unglazed ceramics can leak; glazes need safety verification. Wooden seams/liners need sealing and cleaning. Modern food-contact containers are easier to standardize. Evaluate migration, weathering, corrosion and repair, not assumed natural safety."
        ],
        "refs": [
          "storage",
          "reserve"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "日水量平衡",
          "Daily water balance"
        ],
        "text": [
          "S次日=min(C,max(0,S今日+入流−实际供水−损失))；缺水=需求−实际供水（不低于0）。假设初始600 L、入250 L、供700 L、损失20 L、容量1,000 L，则余130 L；需另考虑日内供水时序和溢流。",
          "Next stock=min(C,max(0,stock+inflow−actual delivery−losses)); shortage=max(0,demand−delivery). With 600 L opening, 250 L inflow, 700 L delivered, 20 L losses and 1,000 L capacity, 130 L remains. Consider timing and overflow separately."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "可靠性与验收",
          "Reliability and acceptance"
        ],
        "text": [
          "量化干旱或设备故障储备，检查渗漏、内衬、盖、防虫、溢流、取水口和清洁可达性；分开记录入库、出库及水质。净化后仍可能二次污染，大水池不无资质进入清洗。",
          "Size reserves for drought/outages; check leaks, liner, cover, insect screens, overflow, outlets and safe cleaning access. Track inflow, delivery and quality. Treated water may be recontaminated; large tanks need qualified confined-space maintenance."
        ],
        "refs": [
          "storage",
          "reserve"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-11",
    "title": [
      "脱盐与特殊水源",
      "Desalination and alternative sources"
    ],
    "tech": [
      "water",
      "fire",
      "glass",
      "chemistry",
      "electricity"
    ],
    "supply": [
      "water",
      "power",
      "chemicals",
      "machinery"
    ],
    "keywords": "海水 淡化 蒸馏 反渗透 RO desalination distillation brine",
    "flow": [
      [
        "盐水源",
        "Saline feed"
      ],
      [
        "预处理",
        "Pretreat"
      ],
      [
        "热法或膜法",
        "Thermal or membrane"
      ],
      [
        "后处理检测",
        "Condition and test"
      ],
      [
        "浓水处理",
        "Manage brine"
      ]
    ],
    "related": [
      "K02-01",
      "K02-08",
      "K02-09",
      "K02-10"
    ],
    "sections": [
      {
        "title": [
          "热蒸馏",
          "Thermal distillation"
        ],
        "text": [
          "水蒸发，大部分非挥发性盐留在原液，再冷凝蒸汽。需耐热耐蚀蒸发器、冷凝器、热源和容器；工业多效蒸馏可回收热。挥发性污染可随蒸汽进入产品，不能视为万能净水。",
          "Evaporation leaves most nonvolatile salts behind, then vapor condenses. Requires heat/corrosion-compatible evaporator, condenser, heat and collector; industrial multi-effect systems recover heat. Volatile contamination may carry over."
        ],
        "refs": [
          "desal"
        ],
        "type": "route"
      },
      {
        "title": [
          "太阳能蒸馏",
          "Solar still"
        ],
        "text": [
          "太阳热驱动蒸发与冷凝，工业设备要求低但受日照、面积、温度及热损失限制，适合某些小流量场景。不能以样机产量作为通用值。",
          "Solar heat drives evaporation and condensation; lower industrial equipment needs but weather, area and heat loss limit output. May suit small flows; prototype yields are not universal."
        ],
        "refs": [
          "solar"
        ],
        "type": "route"
      },
      {
        "title": [
          "反渗透",
          "Reverse osmosis"
        ],
        "text": [
          "用压力克服渗透压及系统损失，使水通过选择性膜；需预处理、高压泵、膜组件、压力控制、后处理和排浓水。结垢、污堵、膜损伤需要专业维护和备件。",
          "Pressure overcomes osmotic pressure and losses to drive water through a selective membrane. Pretreatment, high-pressure pump, modules, controls, conditioning and brine management are needed. Scaling, fouling and damage require maintenance/spares."
        ],
        "refs": [
          "desal",
          "tech"
        ],
        "type": "route"
      },
      {
        "title": [
          "回收率与盐平衡",
          "Recovery and salt balance"
        ],
        "text": [
          "假设进水100 L、回收率40%，产品40 L、浓水60 L；若进水35 g/L且盐完全截留，浓水约58.3 g/L。实际产品含盐及其他损失需测量。所有输入均为演算示例。",
          "Hypothetical 100 L feed and 40% recovery give 40 L product and 60 L concentrate. At assumed 35 g/L feed salinity and complete salt rejection, concentrate ≈58.3 g/L. Measure real product salt and losses; inputs illustrative."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "能源和选型",
          "Energy and selection"
        ],
        "text": [
          "对比雨水、输水、回用和脱盐。DOE指出热法通常比RO耗能更多；废热条件可能改变选择。按每m³合格产品的热耗、电耗、设备、备件、源盐度与浓水能力比较；没有设备依据不编造统一能耗。",
          "Compare rain capture, conveyance, reuse and desalination. DOE notes thermal desalination generally uses more energy than RO; waste heat may change selection. Compare heat, electricity, capital, spares, salinity and brine management per m³ of compliant product; no universal intensity assumed."
        ],
        "refs": [
          "desal",
          "solar"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "其他来源与验收",
          "Other sources and quality"
        ],
        "text": [
          "冰雪融化、雾收集和大气冷凝受温湿、面积及能量制约；不能用理论含水量代表实际供水。淡化产水检测盐度、化学和微生物，必要时稳定水质与消毒；浓水不能无控制排放。",
          "Snowmelt, fog and atmospheric condensation depend on humidity, temperature, area and energy; theoretical atmospheric water is not achievable yield. Test desalinated water for salts, chemicals and microbes; stabilize/disinfect as needed; manage concentrate."
        ],
        "refs": [
          "cycle",
          "standards",
          "desal"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K02-12",
    "title": [
      "污水处理与回用",
      "Wastewater treatment and reuse"
    ],
    "tech": [
      "water",
      "chemistry",
      "irrigation"
    ],
    "supply": [
      "water",
      "agriculture",
      "chemicals",
      "services"
    ],
    "keywords": "灰水 黑水 污水 回用 中水 活性污泥 wastewater greywater sewage reuse",
    "flow": [
      [
        "源头分类",
        "Segregate"
      ],
      [
        "固液分离",
        "Separate"
      ],
      [
        "生物或化学处理",
        "Treat"
      ],
      [
        "深度处理消毒",
        "Polish"
      ],
      [
        "分级回用排放",
        "Reuse or discharge"
      ]
    ],
    "related": [
      "K02-01",
      "K02-08",
      "K02-09",
      "K02-10",
      "K02-11"
    ],
    "sections": [
      {
        "title": [
          "源水分类",
          "Wastewater classes"
        ],
        "text": [
          "灰水一般为部分生活洗涤排水，不一定无病原；厕所及混合生活污水污染负荷不同；工业废水可能含盐、金属、油、有机物或高温。源头分类可降低处理难度。",
          "Greywater usually means some domestic washwater, not pathogen-free; toilet and mixed sewage have different loads. Industrial wastewater may contain salts, metals, oils, organics or heat. Segregation can reduce treatment complexity."
        ],
        "refs": [
          "reuse",
          "waste"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "适用非饮用回用",
          "Fit-for-purpose nonpotable reuse"
        ],
        "text": [
          "符合当地要求的灰水或工艺排水经针对性处理可用于合适非饮用用途，控制储存、病原、盐、化学成分和接触。未经处理污水不可直接用于饮用、食品接触或不合规灌溉。",
          "Suitable process water or greywater may be reclaimed for approved nonpotable uses after targeted treatment and exposure control. Control storage, pathogens, salts and chemistry. Untreated sewage is not suitable for drinking, food contact or unrestricted irrigation."
        ],
        "refs": [
          "reuse"
        ],
        "type": "route"
      },
      {
        "title": [
          "集中生活污水处理",
          "Municipal wastewater treatment"
        ],
        "text": [
          "格栅等预处理去大杂物；初级沉淀分离部分固体；二级生物处理降低可生化有机物；按用途进行营养盐去除、过滤及消毒。需收集系统、反应设施、能源、监测和污泥处理。",
          "Screening removes debris, primary settling removes solids, secondary biology reduces biodegradable organics. Nutrient removal, filtration and disinfection may be needed. Requires collection, units, power, monitoring and sludge treatment."
        ],
        "refs": [
          "waste",
          "reuse"
        ],
        "type": "route"
      },
      {
        "title": [
          "工业废水与高级回用",
          "Industrial and advanced reuse"
        ],
        "text": [
          "按污染物选油水分离、沉淀、吸附、膜及生物处理等。高级饮用回用需专门工程、多屏障、持续验证及公共卫生监管，二级污水处理不等于饮用水。",
          "Choose oil separation, precipitation, adsorption, membranes or biological methods by hazard. Potable reuse needs dedicated engineering, multiple barriers, continuous verification and oversight; secondary effluent is not drinking water."
        ],
        "refs": [
          "reuse",
          "tech"
        ],
        "type": "route"
      },
      {
        "title": [
          "回用收支算例",
          "Reuse balance example"
        ],
        "text": [
          "假设清洗需要100 m³/日，收集80 m³/日废水，处理后可回用60 m³/日，补充新水40 m³/日；20 m³处理损失/浓水及最初20 m³未收集或消耗另计。循环水不是净新增水源。",
          "Assumed wash demand 100 m³/day, captured wastewater 80, reclaimed water 60: fresh makeup 40 m³/day. Account separately for 20 m³ treatment loss/concentrate and 20 m³ initial uncaptured/consumed flow. Circulation is not new water creation."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "验收与产业关联",
          "Verification and industry links"
        ],
        "text": [
          "按用途及当地标准监测流量、微生物、盐、有机物、营养盐与特定化学物；检查旁通、交叉连接、污泥和浓水去向。文明重建与世界依赖需区分回用水质量，不能把全部废水直接视为淡水。",
          "Monitor flow, microbes, salts, organics, nutrients and targeted chemicals against local fit-for-purpose standards. Inspect bypasses, cross-connections, sludge and concentrate disposal. Models must distinguish reclaimed quality rather than count all wastewater as freshwater."
        ],
        "refs": [
          "reuse",
          "standards"
        ],
        "type": "knowledge"
      }
    ]
  }
];
