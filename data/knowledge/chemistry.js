// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const chemistrySources = {
  "k15_reaction": [
    "OpenStax chemical reactions",
    "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
  ],
  "k15_mol": [
    "OpenStax molarity",
    "https://openstax.org/books/chemistry-2e/pages/3-3-molarity"
  ],
  "k15_analysis": [
    "OpenStax quantitative analysis",
    "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis"
  ],
  "k15_sep": [
    "LibreTexts separation techniques",
    "https://chem.libretexts.org/Courses/Manchester_University/CHEM_235%3A_Analytical_Chemistry_%28Davis%29/08%3A_Analysis_and_Separation_of_Mixtures/8.02%3A_Classifying_Separation_Techniques"
  ],
  "k15_salt": [
    "USGS Salt",
    "https://www.usgs.gov/centers/national-minerals-information-center/salt-statistics-and-information"
  ],
  "k15_soda": [
    "USGS Soda Ash",
    "https://www.usgs.gov/centers/national-minerals-information-center/soda-ash-statistics-and-information"
  ],
  "k15_lime": [
    "USGS Lime",
    "https://www.usgs.gov/centers/national-minerals-information-center/lime-statistics-and-information"
  ],
  "k15_soap": [
    "ACS soap chemistry",
    "https://www.acs.org/pressroom/tiny-matters/soap-civilizations-and-famous-art.html"
  ],
  "k15_safe": [
    "OSHA laboratory chemical hygiene",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1450AppA"
  ]
};
export const chemistryKnowledge = [
  {
    "id": "K15-01",
    "title": [
      "物质、溶液与反应",
      "Matter, solutions and reactions"
    ],
    "tech": [
      "chemistry",
      "measurement"
    ],
    "supply": [
      "chemicals",
      "water"
    ],
    "keywords": "溶解 浓度 酸碱 氧化还原 Matter, solutions and reactions",
    "related": [
      "K18-01",
      "K18-03"
    ],
    "flow": [
      [
        "溶液与相变",
        "Solutions and phases"
      ],
      [
        "反应分类",
        "Reaction classes"
      ],
      [
        "浓度",
        "Concentration"
      ]
    ],
    "sections": [
      {
        "title": [
          "溶液与相变",
          "Solutions and phases"
        ],
        "text": [
          "用已知食盐水观察溶解及结晶；溶解不一定反应，温度影响溶解度，饱和不等于纯净。",
          "Observe known saltwater dissolution and crystallization; dissolution need not react; temperature affects solubility, saturation is not purity."
        ],
        "refs": [
          "k15_reaction",
          "k15_mol"
        ],
        "type": "route"
      },
      {
        "title": [
          "反应分类",
          "Reaction classes"
        ],
        "text": [
          "酸碱、沉淀和氧化还原机制不同，氧化还原转移电子。质量守恒须计气液固各股；不混未知化学品。",
          "Acid-base, precipitation and redox differ; redox transfers electrons. Account all phases; no unknown mixing."
        ],
        "refs": [
          "k15_reaction",
          "k15_mol"
        ],
        "type": "route"
      },
      {
        "title": [
          "浓度",
          "Concentration"
        ],
        "text": [
          "5 g盐加95 g水为5%质量分数，不是5 g/100 mL；记录单位及温度。",
          "5 g salt plus 95 g water is 5 mass %, not 5 g/100 mL; log units/temperature."
        ],
        "refs": [
          "k15_reaction",
          "k15_mol"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-02",
    "title": [
      "盐及卤水",
      "Salt and brines"
    ],
    "tech": [
      "chemistry",
      "mining",
      "water"
    ],
    "supply": [
      "minerals",
      "chemicals",
      "food"
    ],
    "keywords": "岩盐 海盐 卤水 Salt and brines",
    "related": [
      "K04-07",
      "K15-06"
    ],
    "flow": [
      [
        "盐源",
        "Salt sources"
      ],
      [
        "精制",
        "Refining"
      ],
      [
        "收支",
        "Balance"
      ]
    ],
    "sections": [
      {
        "title": [
          "盐源",
          "Salt sources"
        ],
        "text": [
          "岩盐合规开采、破碎或溶采；盐湖海水通过适配蒸发池浓缩，依气候、杂盐和水质。未知晶体不食用。",
          "Rock salt is mined/graded or solution-mined; lake/seawater brine concentrates in managed ponds depending on climate/impurities. Don't eat unknown crystals."
        ],
        "refs": [
          "k15_salt",
          "k15_sep"
        ],
        "type": "route"
      },
      {
        "title": [
          "精制",
          "Refining"
        ],
        "text": [
          "溶解、澄清、过滤、重结晶和干燥可减少部分杂质，溶解杂盐需化验。食品与工业级独立认证。",
          "Dissolve, clarify, filter, recrystallize and dry; dissolved impurities require assay. Food/industrial grades separate."
        ],
        "refs": [
          "k15_salt",
          "k15_sep"
        ],
        "type": "route"
      },
      {
        "title": [
          "收支",
          "Balance"
        ],
        "text": [
          "100 kg假设含5 kg NaCl卤水最多理论5 kg纯盐，母液和损失降低产率。",
          "Hypothetical 100 kg brine with 5 kg NaCl gives at most 5 kg pure salt before losses."
        ],
        "refs": [
          "k15_salt",
          "k15_sep"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-03",
    "title": [
      "石灰与碳酸盐",
      "Lime and carbonates"
    ],
    "tech": [
      "chemistry",
      "stone",
      "fire",
      "ceramic"
    ],
    "supply": [
      "cement",
      "chemicals",
      "minerals"
    ],
    "keywords": "生石灰 熟石灰 石灰石 煅烧 Lime and carbonates",
    "related": [
      "K03-02",
      "K06-08",
      "K09-06"
    ],
    "flow": [
      [
        "石灰循环",
        "Lime cycle"
      ],
      [
        "来源用途",
        "Feed and use"
      ],
      [
        "化学计量",
        "Stoichiometry"
      ]
    ],
    "sections": [
      {
        "title": [
          "石灰循环",
          "Lime cycle"
        ],
        "text": [
          "CaCO₃煅烧生成CaO和CO₂，CaO水化放热生成Ca(OH)₂，碳化可恢复碳酸盐；煅烧及消化需专业设备。",
          "CaCO₃ calcines to CaO and CO₂, hydration releases heat to Ca(OH)₂, carbonation reforms carbonate; use engineered equipment."
        ],
        "refs": [
          "k15_lime",
          "k15_reaction"
        ],
        "type": "route"
      },
      {
        "title": [
          "来源用途",
          "Feed and use"
        ],
        "text": [
          "石灰石、白垩、部分贝壳候选；含镁白云质材料性能不同。按纯度、活性及用途采购石灰，不把未知料用于饮水。",
          "Limestone/chalk/shell candidates; dolomitic feed differs. Buy grade/activity by duty, not unknown material in water."
        ],
        "refs": [
          "k15_lime",
          "k15_reaction"
        ],
        "type": "route"
      },
      {
        "title": [
          "化学计量",
          "Stoichiometry"
        ],
        "text": [
          "理想100.09 kg纯CaCO₃→56.08 kg CaO+44.01 kg CO₂，非实际产率。",
          "Ideal 100.09 kg pure CaCO₃ gives 56.08 kg CaO and 44.01 kg CO₂, not plant yield."
        ],
        "refs": [
          "k15_lime",
          "k15_reaction"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-04",
    "title": [
      "天然碱与工业碱",
      "Natural and industrial alkalis"
    ],
    "tech": [
      "chemistry",
      "biomass",
      "industrychem"
    ],
    "supply": [
      "chemicals",
      "minerals",
      "biomass"
    ],
    "keywords": "草木灰 天然碱 纯碱 烧碱 Natural and industrial alkalis",
    "related": [
      "K05-04",
      "K09-07"
    ],
    "flow": [
      [
        "天然碱",
        "Natural alkali"
      ],
      [
        "工业路线",
        "Industrial route"
      ],
      [
        "检测",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "天然碱",
          "Natural alkali"
        ],
        "text": [
          "天然碱矿/卤水供碳酸钠；草木灰水溶物含多种盐，来源和有效碱需检测，不将未知灰浸液接触食品皮肤。",
          "Trona/brines supply sodium carbonate; ash soluble salts vary and need assay, not food/skin use."
        ],
        "refs": [
          "k15_soda",
          "k15_salt",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "工业路线",
          "Industrial route"
        ],
        "text": [
          "纯碱由天然矿加工或合成；NaOH不同于碳酸钠，氯碱电解依卤水、电力、隔膜及危险气体控制，不自制强碱。",
          "Soda ash mineral/synthesis; NaOH distinct, chlor-alkali requires brine, electricity, membranes and gas controls; no homemade caustics."
        ],
        "refs": [
          "k15_soda",
          "k15_salt",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "检测",
          "Checks"
        ],
        "text": [
          "碱度、碳酸盐、杂质及产品等级按分析，pH不等于总碱量。",
          "Assay alkalinity, carbonates, impurities and grade; pH is not total alkalinity."
        ],
        "refs": [
          "k15_soda",
          "k15_salt",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-05",
    "title": [
      "酸类与酸碱控制",
      "Acids and pH control"
    ],
    "tech": [
      "chemistry",
      "measurement",
      "industrychem"
    ],
    "supply": [
      "chemicals",
      "water"
    ],
    "keywords": "酸 硫酸 盐酸 醋酸 中和 Acids and pH control",
    "related": [
      "K15-01",
      "K18-07"
    ],
    "flow": [
      [
        "用途",
        "Uses"
      ],
      [
        "控制",
        "Control"
      ],
      [
        "口径",
        "Basis"
      ]
    ],
    "sections": [
      {
        "title": [
          "用途",
          "Uses"
        ],
        "text": [
          "食品级有机酸与工业盐酸硫酸用途、腐蚀及相容性不同，不从酸味或浓度推断安全。",
          "Food organic acids and industrial mineral acids differ in use/corrosion/compatibility; taste/concentration cannot establish safety."
        ],
        "refs": [
          "k15_reaction",
          "k15_analysis",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "控制",
          "Control"
        ],
        "text": [
          "安全教学以已知低危险样品和校验pH仪；专业滴定用标准液和终点，工业中和控制放热、气体、沉淀，不制备浓酸。",
          "Use known low-hazard samples and calibrated pH meter; qualified titration uses standards/endpoints; industrial neutralization controls heat/gas/solids; no acid manufacture."
        ],
        "refs": [
          "k15_reaction",
          "k15_analysis",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "口径",
          "Basis"
        ],
        "text": [
          "pH为活度相关对数指标，缓冲、温度及离子影响读数，废液分类交专业处理。",
          "pH is activity-related logarithmic; buffers, temperature and ions matter; segregate waste."
        ],
        "refs": [
          "k15_reaction",
          "k15_analysis",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-06",
    "title": [
      "过滤、沉淀与结晶",
      "Filtration, precipitation and crystallization"
    ],
    "tech": [
      "chemistry",
      "water",
      "measurement"
    ],
    "supply": [
      "water",
      "chemicals",
      "minerals"
    ],
    "keywords": "过滤 沉降 沉淀 结晶 Filtration, precipitation and crystallization",
    "related": [
      "K02-08",
      "K15-01"
    ],
    "flow": [
      [
        "物理分离",
        "Physical separation"
      ],
      [
        "结晶沉淀",
        "Crystallization and precipitation"
      ],
      [
        "回收率",
        "Recovery"
      ]
    ],
    "sections": [
      {
        "title": [
          "物理分离",
          "Physical separation"
        ],
        "text": [
          "悬浮泥砂可沉降、倾析、过滤，孔径、压差及堵塞影响流量；普通滤布不除溶解盐。",
          "Settle, decant and filter suspended solids; aperture, pressure drop and clogging matter; ordinary cloth cannot remove dissolved salts."
        ],
        "refs": [
          "k15_sep",
          "k15_reaction"
        ],
        "type": "route"
      },
      {
        "title": [
          "结晶沉淀",
          "Crystallization and precipitation"
        ],
        "text": [
          "过饱和经蒸发或降温结晶，沉淀可由反应生成固体，母液夹带影响纯度；未知化学废液勿处理。",
          "Supersaturation by evaporation/cooling forms crystals, reactions may precipitate solids; retained liquor affects purity; no unknown waste."
        ],
        "refs": [
          "k15_sep",
          "k15_reaction"
        ],
        "type": "route"
      },
      {
        "title": [
          "回收率",
          "Recovery"
        ],
        "text": [
          "假设20 g目标盐回收18 g纯品，回收90%，总晶体质量不等于纯盐质量。",
          "Hypothetical 18 g pure from 20 g target =90%; total crystals not pure mass."
        ],
        "refs": [
          "k15_sep",
          "k15_reaction"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-07",
    "title": [
      "蒸发、蒸馏与萃取",
      "Evaporation, distillation and extraction"
    ],
    "tech": [
      "chemistry",
      "fire",
      "measurement"
    ],
    "supply": [
      "chemicals",
      "water",
      "power"
    ],
    "keywords": "蒸发 蒸馏 冷凝 萃取 Evaporation, distillation and extraction",
    "related": [
      "K15-06",
      "K06-08"
    ],
    "flow": [
      [
        "蒸发蒸馏",
        "Evaporation/distillation"
      ],
      [
        "萃取",
        "Extraction"
      ],
      [
        "收支",
        "Balance"
      ]
    ],
    "sections": [
      {
        "title": [
          "蒸发蒸馏",
          "Evaporation/distillation"
        ],
        "text": [
          "蒸发浓缩非挥发溶质；蒸馏依挥发性差异、汽化冷凝。不能保证除全部挥发污染，严禁加热密闭容器。",
          "Evaporation concentrates nonvolatile solute; distillation vaporizes/condenses by volatility, not all volatile contaminants removed; never heat sealed vessels."
        ],
        "refs": [
          "k15_sep",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "萃取",
          "Extraction"
        ],
        "text": [
          "茶水浸取展示液固分配；工业溶剂萃取需防火、相容、通风和回收，不使用未知挥发溶剂。",
          "Tea illustrates solid/liquid extraction; industrial solvents need fire, compatibility, ventilation and recovery controls."
        ],
        "refs": [
          "k15_sep",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "收支",
          "Balance"
        ],
        "text": [
          "假设100 kg含10 kg不挥发物，蒸发50 kg纯水后20%浓度，未计析晶损失。",
          "Hypothetical 100 kg with 10 kg solute minus 50 kg pure water gives 20%, excluding losses/crystals."
        ],
        "refs": [
          "k15_sep",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-08",
    "title": [
      "油脂、肥皂与清洁材料",
      "Fats, soaps and cleaners"
    ],
    "tech": [
      "chemistry",
      "biomass",
      "industrychem"
    ],
    "supply": [
      "chemicals",
      "biomass",
      "health"
    ],
    "keywords": "肥皂 皂化 清洁剂 Fats, soaps and cleaners",
    "related": [
      "K05-04",
      "K13-06",
      "K15-04"
    ],
    "flow": [
      [
        "皂化",
        "Saponification"
      ],
      [
        "清洁选择",
        "Cleaning choice"
      ],
      [
        "检验",
        "QA"
      ]
    ],
    "sections": [
      {
        "title": [
          "皂化",
          "Saponification"
        ],
        "text": [
          "三酸甘油酯碱水解生成脂肪酸盐与甘油；钠钾皂性质不同，生产需测皂化值、碱纯度及游离碱，不用未知草木灰碱制皂。",
          "Triglycerides hydrolyze with alkali to fatty acid salts and glycerol; Na/K soaps differ. Production needs saponification value, alkali assay and free alkali checks, not unknown ash lye."
        ],
        "refs": [
          "k15_soap",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "清洁选择",
          "Cleaning choice"
        ],
        "text": [
          "表面活性剂分散油污，硬水可使皂沉淀；合规清洁剂按标签及表面使用，不混用化学品。",
          "Surfactants disperse oils; hard water may precipitate soap; use qualified cleaner per label/surface, no chemical mixing."
        ],
        "refs": [
          "k15_soap",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "QA"
        ],
        "text": [
          "清洁不等于灭菌；记录成分、相容性、pH、残留及废水。",
          "Cleaning is not sterilization; log composition, compatibility, pH, residues and effluent."
        ],
        "refs": [
          "k15_soap",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-09",
    "title": [
      "发酵、酒精与有机原料",
      "Fermentation, alcohol and organic feedstocks"
    ],
    "tech": [
      "chemistry",
      "biomass",
      "industrychem"
    ],
    "supply": [
      "food",
      "chemicals",
      "biomass"
    ],
    "keywords": "乙醇 发酵 有机酸 Fermentation, alcohol and organic feedstocks",
    "related": [
      "K13-07",
      "K15-07"
    ],
    "flow": [
      [
        "转化",
        "Conversion"
      ],
      [
        "分离",
        "Separation"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "转化",
          "Conversion"
        ],
        "text": [
          "适配酵母把部分糖转化为乙醇和CO₂，其他菌种可形成有机酸；工业依合格菌种、原料、温度、pH和污染控制。",
          "Qualified yeast converts sugars to ethanol/CO₂, other cultures organic acids; industry controls strains, feed, temperature, pH and contamination."
        ],
        "refs": [
          "k15_reaction",
          "k15_sep",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "分离",
          "Separation"
        ],
        "text": [
          "发酵液中产物、水、未反应物及副产物按挥发或溶解性分离，工业乙醇易燃、受监管，采用专业设备。",
          "Separate broth product/water/residuals/byproducts by volatility/solubility; industrial ethanol is flammable/regulated and needs engineered equipment."
        ],
        "refs": [
          "k15_reaction",
          "k15_sep",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "记录产物实测含量、批次、能耗与废液；气泡不等于产率，不自行培养病原。",
          "Log assay, lot, energy and effluent; bubbles not yield; no pathogen cultivation."
        ],
        "refs": [
          "k15_reaction",
          "k15_sep",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-10",
    "title": [
      "染料、胶与涂料",
      "Dyes, adhesives and coatings"
    ],
    "tech": [
      "chemistry",
      "biomass",
      "textiles"
    ],
    "supply": [
      "chemicals",
      "biomass",
      "construction"
    ],
    "keywords": "染料 胶 涂层 Dyes, adhesives and coatings",
    "related": [
      "K07-07",
      "K12-06"
    ],
    "flow": [
      [
        "色素及胶",
        "Colorants and adhesives"
      ],
      [
        "成膜",
        "Film formation"
      ],
      [
        "验证",
        "Qualification"
      ]
    ],
    "sections": [
      {
        "title": [
          "色素及胶",
          "Colorants and adhesives"
        ],
        "text": [
          "染料可溶或结合纤维，颜料颗粒分散；胶依黏附内聚。天然原料见K07/K12，工业产品按基材和危害选择。",
          "Dyes dissolve/bind, pigments disperse particles; adhesives rely on adhesion/cohesion. K07/K12 cover natural feed; choose industrial products by substrate/hazard."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "成膜",
          "Film formation"
        ],
        "text": [
          "油蜡、乳液、树脂等表面层依洁净、湿度、固化；小试片比较附着、划伤及水接触，控制溶剂和喷雾。",
          "Oil/wax, emulsions/resins need preparation, moisture and cure; compare adhesion/scratch/water on samples, control solvents/aerosols."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "验证",
          "Qualification"
        ],
        "text": [
          "食品、防火及承重须专用认证，未知涂料不燃烧；记录批号、膜厚、固化和老化。",
          "Food/fire/structural duties need certification; no burning unknown coatings; log lot, thickness, cure and aging."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-11",
    "title": [
      "基础试剂及质量检测",
      "Reagents and quality analysis"
    ],
    "tech": [
      "chemistry",
      "measurement"
    ],
    "supply": [
      "chemicals",
      "health",
      "machinery"
    ],
    "keywords": "试剂 纯度 滴定 标准液 Reagents and quality analysis",
    "related": [
      "K15-01",
      "K18-07"
    ],
    "flow": [
      [
        "检测选择",
        "Choose test"
      ],
      [
        "校准储藏",
        "Calibration/storage"
      ],
      [
        "纯度",
        "Purity"
      ]
    ],
    "sections": [
      {
        "title": [
          "检测选择",
          "Choose test"
        ],
        "text": [
          "食品、技术、分析级不同；pH、滴定、质量及光谱根据被测量选方法，用空白、标准及重复。",
          "Food, technical and analytical grades differ; select pH, titration, mass or spectroscopy by analyte, with blank/reference/repeats."
        ],
        "refs": [
          "k15_analysis",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "校准储藏",
          "Calibration/storage"
        ],
        "text": [
          "有证参考物、校验仪器及量程；标签写批次、有效期、浓度和SDS，按相容性分存，不混未知物。",
          "Certified references, verified instruments/ranges; label lot, expiry, concentration and SDS, segregate incompatibles."
        ],
        "refs": [
          "k15_analysis",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "纯度",
          "Purity"
        ],
        "text": [
          "假设10 g试样含9.5 g目标物，纯度95%，剩余成分另查。",
          "Hypothetical 9.5 g target in 10 g =95%; identify remainder."
        ],
        "refs": [
          "k15_analysis",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-12",
    "title": [
      "化工安全与废物处理",
      "Chemical safety and waste"
    ],
    "tech": [
      "chemistry",
      "tools",
      "measurement"
    ],
    "supply": [
      "chemicals",
      "health",
      "water"
    ],
    "keywords": "废液 SDS 通风 防护 Chemical safety and waste",
    "related": [
      "K15-05",
      "K15-11",
      "K22-03"
    ],
    "flow": [
      [
        "危害控制",
        "Hazard control"
      ],
      [
        "废物分类",
        "Waste segregation"
      ],
      [
        "档案",
        "Records"
      ]
    ],
    "sections": [
      {
        "title": [
          "危害控制",
          "Hazard control"
        ],
        "text": [
          "优先替代低危害材料、密闭与排风，再依SDS和工况配防护；酸与漂白剂、硫化物与酸等不混。",
          "Substitute safer feed, enclose/exhaust, then PPE by SDS/risk; never mix acid/bleach or acid/sulfide."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "废物分类",
          "Waste segregation"
        ],
        "text": [
          "酸碱、溶剂、含金属及生物废物分流，标签、相容容器、二次围护并交专业机构，泄漏撤离通知救援。",
          "Segregate acids/bases, solvents, metals and biological waste; label, contain and use qualified disposal; evacuate on leaks."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "档案",
          "Records"
        ],
        "text": [
          "保存SDS、库存、培训、监测和事故；变更设备重新评估，不自行中和未知物。",
          "Retain SDS, inventory, training, monitoring/incidents; reassess changes, no unknown neutralization."
        ],
        "refs": [
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K15-13",
    "title": [
      "工业化工路线索引",
      "Industrial chemical routes"
    ],
    "tech": [
      "industrychem",
      "chemistry",
      "mechanics"
    ],
    "supply": [
      "chemicals",
      "fertilizer",
      "oil",
      "refining"
    ],
    "keywords": "合成氨 化肥 石油化工 聚合物 Industrial chemical routes",
    "related": [
      "K15-02",
      "K15-04",
      "K25-05",
      "K25-06"
    ],
    "flow": [
      [
        "基础化工",
        "Basic chains"
      ],
      [
        "石化",
        "Petrochemicals"
      ],
      [
        "数据",
        "Data"
      ]
    ],
    "sections": [
      {
        "title": [
          "基础化工",
          "Basic chains"
        ],
        "text": [
          "氯碱依盐水电力，纯碱依矿物或合成，氮肥依合成氨及下游，磷钾肥依矿产精制；专业设施分离、控制及环保。",
          "Chlor-alkali brine/power, soda ash mineral/synthesis, nitrogen fertilizer ammonia/downstream, P/K ores/refining; engineered separation/control/emissions."
        ],
        "refs": [
          "k15_salt",
          "k15_soda",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "石化",
          "Petrochemicals"
        ],
        "text": [
          "油气处理提供烃，专业裂解聚合产生单体和聚合物；生物及回收替代需成分与工艺验证。危险反应不提供制造参数。",
          "Oil/gas supply hydrocarbons; industrial cracking/polymerization make monomers/polymers; biobased/recycled substitutes need qualification. No hazardous recipes."
        ],
        "refs": [
          "k15_salt",
          "k15_soda",
          "k15_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "数据",
          "Data"
        ],
        "text": [
          "分列物料、能耗、产量、副产品、排放及产能；理论化学式不是工业消耗，详K25。",
          "Separate feed, energy, output, byproducts, emissions and capacity; theory not plant consumption, see K25."
        ],
        "refs": [
          "k15_salt",
          "k15_soda",
          "k15_safe"
        ],
        "type": "knowledge"
      }
    ]
  }
];
