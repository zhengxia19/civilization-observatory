// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const buildingSources = {
  "k14_earth": [
    "FAO Earth as building material",
    "https://www.fao.org/4/s1250e/S1250E06.htm"
  ],
  "k14_base": [
    "FAO Footings and foundations",
    "https://www.fao.org/4/S1250E/S1250E0h.htm"
  ],
  "k14_wall": [
    "FAO Walls",
    "https://www.fao.org/4/s1250e/S1250E0j.htm"
  ],
  "k14_cement": [
    "American Cement Association How Cement Is Made",
    "https://www.cement.org/cement-concrete/how-cement-is-made/"
  ],
  "k14_concrete": [
    "American Cement Association Applications",
    "https://www.cement.org/cement-concrete/applications-of-cement/"
  ],
  "k14_historic": [
    "Historic England building materials",
    "https://historicengland.org.uk/advice/technical-advice/buildings/building-materials-for-historic-buildings/"
  ],
  "k14_masonry": [
    "Historic England masonry",
    "https://historicengland.org.uk/advice/technical-advice/flooding-and-historic-buildings/building-construction/masonry-buildings/"
  ],
  "k14_air": [
    "DOE Air/vapor barriers",
    "https://bsesc.energy.gov/energy-basics/building-enclosure-air-barriers-vs-vapor-barriers-continuous-sealed-wrb-walls"
  ]
};
export const buildingKnowledge = [
  {
    "id": "K14-01",
    "title": [
      "选址、地基与排水",
      "Site, foundations and drainage"
    ],
    "tech": [
      "stone",
      "wood",
      "measurement"
    ],
    "supply": [
      "construction",
      "water"
    ],
    "keywords": "地基 沉降 排水 Site, foundations and drainage",
    "related": [
      "K01-01",
      "K01-04",
      "K02-07"
    ],
    "flow": [
      [
        "调查场地",
        "Survey site"
      ],
      [
        "选择基础",
        "Select footing"
      ],
      [
        "排水及检验",
        "Drain and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "调查场地",
          "Survey site"
        ],
        "text": [
          "利用地形、历史洪痕、土层和地下水调查，排除不稳定边坡、洪泛地和未经验证填土。",
          "Survey topography, flood evidence, soil and groundwater; exclude unstable slopes, floodplains and unqualified fill."
        ],
        "refs": [
          "k14_base"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择基础",
          "Select footing"
        ],
        "text": [
          "条基、独立基础、筏板和桩基分别依荷载、土层、沉降选择；基础扩大传力面积，承重设计需岩土及结构工程。",
          "Strip, pad, raft and piles depend on soil, loads and settlement; footings distribute load, requiring engineering."
        ],
        "refs": [
          "k14_base"
        ],
        "type": "route"
      },
      {
        "title": [
          "排水及检验",
          "Drain and inspect"
        ],
        "text": [
          "屋面水及地面径流导离基础，毛细隔断与排水设施按工况设计。假设100 N均布于0.02 m²为5 kPa，仅几何演算；记录沉降裂缝。",
          "Route runoff away, design capillary breaks/drainage. Hypothetical 100 N on .02 m² gives 5 kPa, not design capacity; monitor settlement/cracks."
        ],
        "refs": [
          "k14_base"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-02",
    "title": [
      "土质建筑",
      "Earth construction"
    ],
    "tech": [
      "stone",
      "ceramic",
      "tools"
    ],
    "supply": [
      "construction",
      "minerals"
    ],
    "keywords": "土坯 夯土 泥墙 adobe Earth construction",
    "related": [
      "K09-01",
      "K01-04"
    ],
    "flow": [
      [
        "筛选土料",
        "Screen soils"
      ],
      [
        "成形路线",
        "Forming routes"
      ],
      [
        "防水与验收",
        "Water protection and acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "筛选土料",
          "Screen soils"
        ],
        "text": [
          "用已确认安全土样比较砂黏比例、湿态成形、干缩及水冲蚀，不能将所有泥土当建材。",
          "Compare clean soil samples by sand/clay, wet forming, shrinkage and erosion."
        ],
        "refs": [
          "k14_earth"
        ],
        "type": "route"
      },
      {
        "title": [
          "成形路线",
          "Forming routes"
        ],
        "text": [
          "土坯用适配湿土模压、脱模风干；夯土用模板分层压实适宜含水土；泥草墙依木骨架或整体泥体。先做非承重试块，不套统一配比。",
          "Adobe molds and air-dries soil; rammed earth compacts layers in forms; cob/daub uses suitable fibre and soil. Test nonstructural samples, no universal recipe."
        ],
        "refs": [
          "k14_earth"
        ],
        "type": "route"
      },
      {
        "title": [
          "防水与验收",
          "Water protection and acceptance"
        ],
        "text": [
          "离地台基、檐口、排水、兼容表层；假设200 mm湿坯干后194 mm，线缩3%。抗震、承重及耐水由专业测试。",
          "Raised base, eaves, drainage and compatible finish; hypothetical 200→194 mm is 3% shrinkage. Engineer seismic/load/water resistance."
        ],
        "refs": [
          "k14_earth"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-03",
    "title": [
      "木构建筑",
      "Timber buildings"
    ],
    "tech": [
      "wood",
      "tools",
      "mechanics"
    ],
    "supply": [
      "construction",
      "biomass"
    ],
    "keywords": "梁柱 屋架 斜撑 Timber buildings",
    "related": [
      "K08-07",
      "K08-05",
      "K14-01"
    ],
    "flow": [
      [
        "选体系",
        "Select system"
      ],
      [
        "传力及防潮",
        "Load path and moisture"
      ],
      [
        "检查",
        "Inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "选体系",
          "Select system"
        ],
        "text": [
          "圆木节省制材、梁柱榫接需精配、轻型框架及工程木需标准构件。",
          "Log construction reduces milling; timber joinery requires fit; light framing/engineered wood needs standardized stock."
        ],
        "refs": [
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "传力及防潮",
          "Load path and moisture"
        ],
        "text": [
          "屋面经梁柱传至地基，斜撑或结构面板提供侧向约束。木材离地、通风，节点控制湿胀和排水，连接防腐防火。",
          "Roof loads pass to beams/posts/foundation; braces/panels resist racking. Keep wood dry/ventilated and allow movement; protect connections/fire."
        ],
        "refs": [
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "检查",
          "Inspect"
        ],
        "text": [
          "纸条铰接四边形加斜撑可演示几何，不代表真实承载。建筑按等级、规范及专业设计验收。",
          "A braced paper-strip rectangle illustrates geometry, not load capacity. Buildings need grading, code and engineered inspection."
        ],
        "refs": [
          "k14_wall"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-04",
    "title": [
      "石砌建筑",
      "Stone masonry"
    ],
    "tech": [
      "stone",
      "tools",
      "mechanics"
    ],
    "supply": [
      "construction",
      "minerals"
    ],
    "keywords": "干砌 石砌 拱 Stone masonry",
    "related": [
      "K03-04",
      "K03-08",
      "K14-01"
    ],
    "flow": [
      [
        "干砌或砂浆",
        "Dry or mortared masonry"
      ],
      [
        "拱与挡墙",
        "Arches and retaining walls"
      ],
      [
        "维修",
        "Maintenance"
      ]
    ],
    "sections": [
      {
        "title": [
          "干砌或砂浆",
          "Dry or mortared masonry"
        ],
        "text": [
          "选无明显裂损石块，低矮展示样品错开竖缝、确保接触和搭接；砂浆需匹配石材强度、吸水及透湿。",
          "Choose sound stone; stagger joints and ensure bearing in low display models. Mortar must match stone strength, absorption and permeability."
        ],
        "refs": [
          "k14_base",
          "k14_masonry"
        ],
        "type": "route"
      },
      {
        "title": [
          "拱与挡墙",
          "Arches and retaining walls"
        ],
        "text": [
          "拱传压并产生侧推；挡墙受土水压力和滑移倾覆。实际承重拱、挡墙与高墙必须专业设计。",
          "Arches transmit compression and thrust; retaining walls face soil/water pressure, sliding/overturning. Engineer service structures."
        ],
        "refs": [
          "k14_base",
          "k14_masonry"
        ],
        "type": "route"
      },
      {
        "title": [
          "维修",
          "Maintenance"
        ],
        "text": [
          "查鼓胀、松动、剥落、排水；旧墙相容石灰砂浆往往比不透湿高强水泥适合，但需逐案验证。",
          "Inspect bulging, looseness, spalling and drainage; compatible lime mortar often suits historic walls better than impermeable cement, case-dependent."
        ],
        "refs": [
          "k14_base",
          "k14_masonry"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-05",
    "title": [
      "砖瓦与砌块",
      "Bricks, tiles and blocks"
    ],
    "tech": [
      "ceramic",
      "stone",
      "fire"
    ],
    "supply": [
      "construction",
      "cement",
      "minerals"
    ],
    "keywords": "砖瓦 土坯 砌块 Bricks, tiles and blocks",
    "related": [
      "K09-01",
      "K09-03",
      "K14-02"
    ],
    "flow": [
      [
        "烧结路线",
        "Fired route"
      ],
      [
        "非烧结路线",
        "Unfired route"
      ],
      [
        "质量数量",
        "Quality and count"
      ]
    ],
    "sections": [
      {
        "title": [
          "烧结路线",
          "Fired route"
        ],
        "text": [
          "黏土除杂、均化、模压或挤出、切割干燥及适配窑烧；瓦的搭接、排水和冻融需验证。",
          "Clean/homogenize clay, mold/extrude, cut, dry and fire; qualify tile laps, drainage and freeze-thaw."
        ],
        "refs": [
          "k14_earth",
          "k14_historic"
        ],
        "type": "route"
      },
      {
        "title": [
          "非烧结路线",
          "Unfired route"
        ],
        "text": [
          "土坯风干、稳定土块压实、混凝土砌块水化；根据燃料、原料和使用环境选择。",
          "Adobe dries, stabilized blocks compact, concrete blocks hydrate. Choose by fuel, feed and duty."
        ],
        "refs": [
          "k14_earth",
          "k14_historic"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量数量",
          "Quality and count"
        ],
        "text": [
          "尺寸、强度、吸水及耐久按产品标准；假设展示墙2 m²、每块含缝0.02 m²需100块，另计切割。",
          "Test geometry, strength, absorption and durability; hypothetical 2 m² / .02 m² per module =100 units plus cuts."
        ],
        "refs": [
          "k14_earth",
          "k14_historic"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-06",
    "title": [
      "石灰、砂浆及胶凝材料",
      "Lime, mortar and binders"
    ],
    "tech": [
      "chemistry",
      "stone",
      "ceramic",
      "fire"
    ],
    "supply": [
      "cement",
      "construction",
      "chemicals"
    ],
    "keywords": "石灰 砂浆 气硬 水硬 Lime, mortar and binders",
    "related": [
      "K15-03",
      "K14-04"
    ],
    "flow": [
      [
        "胶凝机理",
        "Binder mechanisms"
      ],
      [
        "相容选择",
        "Compatibility"
      ],
      [
        "验收",
        "Qualification"
      ]
    ],
    "sections": [
      {
        "title": [
          "胶凝机理",
          "Binder mechanisms"
        ],
        "text": [
          "气硬石灰通过碳化硬化，水硬石灰或适配火山灰体系可发生水硬反应；砂浆包含适配胶凝料、砂、水。",
          "Air lime carbonates; hydraulic lime/pozzolanic systems develop hydraulic products; mortar uses compatible binder, sand and water."
        ],
        "refs": [
          "k14_historic",
          "k14_masonry"
        ],
        "type": "route"
      },
      {
        "title": [
          "相容选择",
          "Compatibility"
        ],
        "text": [
          "旧软石砖优先试验透湿、变形相容砂浆；水工或承重需专用体系，非通用配比。生石灰放热腐蚀，由专业设施消化。",
          "Trial compatible breathable mortar for soft historic masonry; water/structural duties need engineered mixes. Quicklime slaking is hot and caustic, professionally controlled."
        ],
        "refs": [
          "k14_historic",
          "k14_masonry"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Qualification"
        ],
        "text": [
          "记录牌号、砂级配、基材、养护及试件结果；不能单凭早期硬度判断长期性能。",
          "Record grade, sand, substrate, cure and tests; early hardness does not establish durability."
        ],
        "refs": [
          "k14_historic",
          "k14_masonry"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-07",
    "title": [
      "水泥与混凝土",
      "Cement and concrete"
    ],
    "tech": [
      "chemistry",
      "ceramic",
      "fire",
      "industrychem"
    ],
    "supply": [
      "cement",
      "construction",
      "power"
    ],
    "keywords": "水泥 熟料 混凝土 养护 水胶比 Cement and concrete",
    "related": [
      "K14-06",
      "K09-06"
    ],
    "flow": [
      [
        "熟料生产",
        "Clinker manufacture"
      ],
      [
        "混凝土",
        "Concrete"
      ],
      [
        "水胶比",
        "Water-binder ratio"
      ]
    ],
    "sections": [
      {
        "title": [
          "熟料生产",
          "Clinker manufacture"
        ],
        "text": [
          "石灰石、黏土质及校正料破碎均化，专业窑烧成熟料、冷却，与石膏等粉磨。水泥是胶凝料，煅烧耗热并排CO₂。",
          "Crush/blend limestone, clay and correctives, kiln to clinker, cool and grind with gypsum. Cement is binder; calcination uses heat and emits CO₂."
        ],
        "refs": [
          "k14_cement",
          "k14_concrete"
        ],
        "type": "route"
      },
      {
        "title": [
          "混凝土",
          "Concrete"
        ],
        "text": [
          "合格水泥/其他胶凝料、砂石、水和适配外加剂计量拌和、浇筑、密实、养护和检测；不得随意加水。",
          "Batch qualified binder, aggregate, water and admixtures, mix/place/compact/cure/test; no arbitrary water addition."
        ],
        "refs": [
          "k14_cement",
          "k14_concrete"
        ],
        "type": "route"
      },
      {
        "title": [
          "水胶比",
          "Water-binder ratio"
        ],
        "text": [
          "假设45 kg有效水与100 kg胶凝料，水胶比0.45；不是结构配比。强度和耐久需标准试验。",
          "Hypothetical 45 kg water/100 kg binder=.45, not a structural recipe; test strength/durability."
        ],
        "refs": [
          "k14_cement",
          "k14_concrete"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-08",
    "title": [
      "金属及复合结构",
      "Metal and composite structures"
    ],
    "tech": [
      "steel",
      "metallurgy",
      "mechanics"
    ],
    "supply": [
      "steel",
      "construction",
      "machinery"
    ],
    "keywords": "钢结构 钢筋混凝土 预制 Metal and composite structures",
    "related": [
      "K14-07",
      "K07-08",
      "K16-06"
    ],
    "flow": [
      [
        "选结构",
        "Choose structure"
      ],
      [
        "预制及复合",
        "Precast and composites"
      ],
      [
        "工程检查",
        "Engineering inspection"
      ]
    ],
    "sections": [
      {
        "title": [
          "选结构",
          "Choose structure"
        ],
        "text": [
          "钢梁柱依等级、稳定及焊栓连接；钢筋混凝土组合压缩与设计拉力，依锚固、保护层及粘结。",
          "Steel frames need grades, stability and weld/bolt joints; reinforced concrete combines compression with designed tension via anchorage, cover and bond."
        ],
        "refs": [
          "k14_concrete",
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "预制及复合",
          "Precast and composites"
        ],
        "text": [
          "预制依模具、运输、吊装、节点；钢木或纤维复合需界面相容和长期性能验证，不能等质量替换。",
          "Precast needs molds, transport, lifting and joints; steel/wood/fibre composites need interface and long-term validation, not equal-mass substitution."
        ],
        "refs": [
          "k14_concrete",
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "工程检查",
          "Engineering inspection"
        ],
        "text": [
          "核对证书、尺寸、连接、裂缝、保护层和专业试验，施工与承载必须由合格人员设计。",
          "Check certificates, dimensions, joints, cracks, cover and qualified tests; engineer erection and loading."
        ],
        "refs": [
          "k14_concrete",
          "k14_wall"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-09",
    "title": [
      "屋面、保温及防水",
      "Roofs, insulation and waterproofing"
    ],
    "tech": [
      "wood",
      "ceramic",
      "chemistry"
    ],
    "supply": [
      "construction",
      "biomass",
      "cement"
    ],
    "keywords": "屋顶 保温 防水 隔汽 Roofs, insulation and waterproofing",
    "related": [
      "K08-07",
      "K09-04"
    ],
    "flow": [
      [
        "屋面排水",
        "Roof drainage"
      ],
      [
        "围护热湿",
        "Enclosure heat/moisture"
      ],
      [
        "热阻",
        "Resistance"
      ]
    ],
    "sections": [
      {
        "title": [
          "屋面排水",
          "Roof drainage"
        ],
        "text": [
          "茅草、木瓦、陶瓦、金属板和卷材按坡度、搭接、风和维护选择；檐沟、泛水和穿透节点连续导水。",
          "Thatch, shingles, tiles, metal and membranes differ in slope, laps, wind and service; gutters/flashing/penetrations drain continuously."
        ],
        "refs": [
          "k14_air",
          "k14_historic"
        ],
        "type": "route"
      },
      {
        "title": [
          "围护热湿",
          "Enclosure heat/moisture"
        ],
        "text": [
          "保温减少传热、气密层控制空气、水密层挡液水，隔汽策略依气候，防冷凝霉变及排烟回流。",
          "Insulation limits heat, air barriers leakage, water layers liquid; vapor control depends on climate, preventing condensation/mold/backdraft."
        ],
        "refs": [
          "k14_air",
          "k14_historic"
        ],
        "type": "route"
      },
      {
        "title": [
          "热阻",
          "Resistance"
        ],
        "text": [
          "假设均质材料0.10 m厚、k=.04 W/(m·K)，R=2.5 m²K/W，未计热桥和湿度；正式屋面须设计。",
          "Hypothetical .10 m/k=.04 gives R=2.5 m²K/W excluding bridges/moisture; roofs need engineering."
        ],
        "refs": [
          "k14_air",
          "k14_historic"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-10",
    "title": [
      "道路、水工、桥梁与公共设施",
      "Roads, waterworks and public infrastructure"
    ],
    "tech": [
      "stone",
      "wood",
      "mechanics",
      "water"
    ],
    "supply": [
      "construction",
      "transport",
      "water"
    ],
    "keywords": "道路 桥梁 水工 Roads, waterworks and public infrastructure",
    "related": [
      "K14-01",
      "K14-07",
      "K02-07"
    ],
    "flow": [
      [
        "道路桥梁",
        "Roads and bridges"
      ],
      [
        "水工公共设施",
        "Waterworks"
      ],
      [
        "维护",
        "Maintenance"
      ]
    ],
    "sections": [
      {
        "title": [
          "道路桥梁",
          "Roads and bridges"
        ],
        "text": [
          "按地形、土基、交通、排水选土路、碎石、铺装；过水需核实洪水、冲刷、航道及荷载。",
          "Choose earth, gravel or pavement by terrain, subgrade, traffic and drainage; crossings need floods, scour, navigation and loads."
        ],
        "refs": [
          "k14_base",
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "水工公共设施",
          "Waterworks"
        ],
        "text": [
          "引水、储水、排水、厕所综合考虑水量水质、地形和维护；坝、桥、隧道及深挖专业设计。",
          "Integrate water quantity/quality, terrain and maintenance for canals, storage, drainage and toilets; engineer dams, bridges, tunnels and deep cuts."
        ],
        "refs": [
          "k14_base",
          "k14_wall"
        ],
        "type": "route"
      },
      {
        "title": [
          "维护",
          "Maintenance"
        ],
        "text": [
          "记录容量、责任、故障和替代路线；清淤检查和专业验收后使用。",
          "Log capacity, owner, failures and alternatives; inspect and qualify before use."
        ],
        "refs": [
          "k14_base",
          "k14_wall"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K14-11",
    "title": [
      "工程测量与结构安全",
      "Engineering surveying and structural safety"
    ],
    "tech": [
      "measurement",
      "mechanics",
      "stone"
    ],
    "supply": [
      "construction",
      "machinery"
    ],
    "keywords": "测量 公差 荷载 Engineering surveying and structural safety",
    "related": [
      "K18-02",
      "K18-07",
      "K14-08"
    ],
    "flow": [
      [
        "控制点和量具",
        "Datums and gauges"
      ],
      [
        "结构安全",
        "Structural safety"
      ],
      [
        "应力示例",
        "Stress example"
      ]
    ],
    "sections": [
      {
        "title": [
          "控制点和量具",
          "Datums and gauges"
        ],
        "text": [
          "设置标高轴线、校验仪器、反向或闭合复测，保留原始记录；材料以等级、样品和批次验收。",
          "Set elevations/axes, calibrate, reverse/closure check and retain raw records; qualify grades/lots."
        ],
        "refs": [
          "k14_base",
          "k14_concrete"
        ],
        "type": "route"
      },
      {
        "title": [
          "结构安全",
          "Structural safety"
        ],
        "text": [
          "恒载、活载、风、震、水及温度作用按规范组合，核验基础、构件、连接、防火和施工；异常裂损停用。",
          "Combine dead/live/wind/seismic/water/thermal actions by code, inspect soil, members, joints, fire and construction; stop for damage."
        ],
        "refs": [
          "k14_base",
          "k14_concrete"
        ],
        "type": "route"
      },
      {
        "title": [
          "应力示例",
          "Stress example"
        ],
        "text": [
          "假设非关键试件200 N/100 mm²为2 MPa名义应力，不是允许应力。",
          "Hypothetical 200 N/100 mm² =2 MPa nominal stress, not allowable."
        ],
        "refs": [
          "k14_base",
          "k14_concrete"
        ],
        "type": "knowledge"
      }
    ]
  }
];
