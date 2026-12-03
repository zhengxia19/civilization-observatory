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
  ],
  "k15_d1": [
    "OpenStax classification and conservation of matter",
    "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"
  ],
  "k15_d2": [
    "OpenStax dissolution process",
    "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process"
  ],
  "k15_d3": [
    "National Lime Association: How Lime is Made",
    "https://www.lime.org/resource/how-lime-is-made/"
  ],
  "k15_d4": [
    "EPA industrial wastewater treatment technologies",
    "https://watersgeo.epa.gov/iwtt/treatment-technologies"
  ],
  "k15_d5": [
    "OSHA hazard communication standard",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200"
  ],
  "k15_d6": [
    "OSHA safety data sheet sections",
    "https://www.osha.gov/hazcom/appendix-d"
  ],
  "k15_d7": [
    "DOE alternative fuels: ethanol production",
    "https://afdc.energy.gov/fuels/ethanol-production"
  ],
  "k15_d8": [
    "EPA greener paints and coatings",
    "https://www.epa.gov/greenerproducts/identifying-greener-paints-and-coatings"
  ],
  "k15_d9": [
    "EPA VOC impacts",
    "https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality"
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
      },
      {
        "title": [
          "守恒、浓度与相区",
          "Conservation, concentration and phase regions"
        ],
        "text": [
          "物理分离不改变物质的化学身份；反应改变组成，但封闭体系满足元素与质量守恒。质量分数以溶质质量除溶液质量，物质的量浓度以mol/L表示，二者不能混用。例如10 g食盐与90 g水构成10%质量分数的溶液（假设全部溶解）。压力—温度相图表示平衡相区及相界，实际过程还受动力学和传热约束。",
          "Physical separation preserves chemical identity; reactions change composition but conserve elements and mass in a closed system. Mass fraction uses solute mass divided by solution mass; molarity is mol/L, not interchangeable. For example, 10 g salt plus 90 g water gives 10% by mass if fully dissolved. Pressure–temperature phase diagrams show equilibrium regions and boundaries; actual processes also depend on kinetics and heat transfer."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d1",
          "k15_d2",
          "k15_mol"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "质量分数",
                    "Mass fraction"
                  ],
                  [
                    "g/g或%",
                    "g/g or %"
                  ]
                ],
                [
                  [
                    "浓度",
                    "Molarity"
                  ],
                  [
                    "mol/L，注明温度",
                    "mol/L, specify temperature"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "盐源及盐分收支",
          "Salt sources and salt balance"
        ],
        "text": [
          "海水与盐湖卤水可通过蒸发浓缩与结晶获得盐类；岩盐矿采用矿业开采或专业溶采。混合盐的杂质、母液夹带和洗涤损失影响实际回收。假设100 kg卤水含NaCl 3.5 kg，则理论NaCl上限为3.5 kg，不能当作所有海水的实际NaCl比例或产量。食用盐必须满足对应食品标准及污染物控制。",
          "Seawater and saline-lake brines can yield salts by evaporation and crystallization; rock salt is mined or solution-mined professionally. Mixed salts, mother-liquor retention and washing losses affect recovery. For an assumed 100 kg brine containing 3.5 kg NaCl, the theoretical NaCl limit is 3.5 kg, not a universal seawater composition or actual yield. Food salt requires applicable food and contaminant standards."
        ],
        "type": "knowledge",
        "refs": [
          "k15_salt"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "卤水",
                    "Brine"
                  ],
                  [
                    "离子组成、杂质及结晶回收",
                    "Ion composition, impurities and recovery"
                  ]
                ],
                [
                  [
                    "岩盐",
                    "Rock salt"
                  ],
                  [
                    "矿物学、开采及产品等级",
                    "Mineralogy, mining and product grade"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "石灰物料循环与工业检验",
          "Lime material cycle and industrial checks"
        ],
        "text": [
          "石灰岩、白云石等原料的碳酸盐组成和杂质决定产品类型；工业石灰过程包括矿山供料、热处理、产品分级及适用时水合。生石灰、熟石灰和石灰石不是同一物质；水合强烈放热，粉尘和高温均需专业控制。产品检验需明确有效组分、粒度、反应性及用途标准，避免以颜色判断纯度。",
          "Carbonate content and impurities in limestone or dolomite determine product types. Industrial lime production comprises feed preparation, thermal conversion, grading and hydration where required. Quicklime, hydrated lime and limestone differ chemically; hydration releases heat and dust/high-temperature hazards require professional controls. Verify active composition, size, reactivity and application specifications."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d3",
          "k15_lime"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "碳酸盐",
                    "Carbonate"
                  ],
                  [
                    "原料矿物、杂质",
                    "Mineralogy, impurities"
                  ]
                ],
                [
                  [
                    "石灰产品",
                    "Lime product"
                  ],
                  [
                    "成分、反应性、粒度及用途",
                    "Composition, reactivity, size and use"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k15-03-process.svg",
            "alt": [
              "石灰物料循环与工业检验",
              "Lime material cycle and industrial checks"
            ],
            "caption": [
              "工业功能单元示意，不含危险工艺参数",
              "Industrial functional-unit schematic; no hazardous process parameters"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "碱类的化学身份与来源",
          "Alkali identity and sources"
        ],
        "text": [
          "草木灰中可溶盐组成随植物和燃烧条件变化，常含钾盐，不能作为纯碳酸钾或氢氧化钾。天然纯碱来自天然碱矿或含碳酸钠卤水；合成纯碱来自工业化学体系。碳酸钠、碳酸钾和强碱的腐蚀性及应用不同，使用前应确认化学身份与等级，不将未检验灰液用于食品或皮肤。",
          "Soluble salts in wood ash vary with biomass and combustion and often contain potassium salts; ash is not pure potassium carbonate or hydroxide. Natural soda ash is derived from trona or carbonate brines; synthetic soda ash comes from industrial processes. Sodium carbonate, potassium carbonate and strong alkalis differ in corrosivity and use; verify identity and grade before use."
        ],
        "type": "knowledge",
        "refs": [
          "k15_soda",
          "k15_d5"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "草木灰",
                    "Wood ash"
                  ],
                  [
                    "成分波动；不可代替纯试剂",
                    "Variable composition; not pure reagent"
                  ]
                ],
                [
                  [
                    "纯碱",
                    "Soda ash"
                  ],
                  [
                    "Na₂CO₃；天然与合成路线",
                    "Na₂CO₃; natural and synthetic routes"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "酸碱性质与相容性",
          "Acid/base properties and compatibility"
        ],
        "text": [
          "酸碱强弱、浓度与危险性属于不同维度，pH也不等同于物质总酸度。酸碱体系须按具体产品SDS确认储存、相容材料、暴露控制及废物处理；中和可能放热或释放气体，不凭标签颜色或经验混合。工业酸生产与处理仅以原料、工艺单元和产品功能描述，不提供危险物质制备参数。",
          "Strength, concentration and hazard are distinct; pH is not total acidity. Consult each product's SDS for storage, compatible materials, exposure controls and disposal. Neutralization can release heat or gases; do not mix by label colour or guesswork. Industrial acid production is described at functional-unit level without hazardous preparation parameters."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d5",
          "k15_d6",
          "k15_safe"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "酸碱体系",
                    "Acid/base system"
                  ],
                  [
                    "pH、浓度、SDS及暴露风险",
                    "pH, concentration, SDS and exposure"
                  ]
                ],
                [
                  [
                    "材料",
                    "Materials"
                  ],
                  [
                    "按化学品和温度验证相容性",
                    "Verify compatibility for chemical and temperature"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "固液分离与结晶设备",
          "Solid–liquid separation and crystallization"
        ],
        "text": [
          "沉淀池以重力分出颗粒，滤器依介质截留固体，结晶器利用溶解度差生成晶体；化学沉淀则是把溶解组分转成固相后分离。EPA的工业废水数据库区分这些技术功能。假设进料含目标物8 kg、合格产品含目标物6 kg，回收率75%；产品总重不能直接作为目标组分回收量。",
          "Settling tanks separate particles by gravity, filters retain solids and crystallizers use solubility differences; chemical precipitation converts dissolved species into a separable solid. EPA's wastewater technology database distinguishes these functions. For assumed 8 kg target in feed and 6 kg in accepted product, recovery is 75%; total product mass is not recovered target mass."
        ],
        "type": "knowledge",
        "refs": [
          "k15_sep",
          "k15_d4"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "沉降/过滤",
                    "Settling/filtration"
                  ],
                  [
                    "粒径、浊度、滤渣及损失",
                    "Particle size, turbidity, residue and losses"
                  ]
                ],
                [
                  [
                    "结晶",
                    "Crystallization"
                  ],
                  [
                    "晶体纯度、母液、回收",
                    "Crystal purity, mother liquor, recovery"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k15-06-process.svg",
            "alt": [
              "固液分离与结晶设备",
              "Solid–liquid separation and crystallization"
            ],
            "caption": [
              "工业功能单元示意，不含危险工艺参数",
              "Industrial functional-unit schematic; no hazardous process parameters"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "相平衡、热量和分离边界",
          "Phase equilibrium, energy and separation boundaries"
        ],
        "text": [
          "蒸发关注除去溶剂，蒸馏依气液平衡分离挥发性组分，液液萃取依分配平衡。设备能耗须考虑显热、潜热、散热及热回收；同一回收率下比较单位合格产品耗能。挥发性、易燃和腐蚀性混合物须使用合规工业设备及监控，不能以简易容器或开放加热替代。",
          "Evaporation removes solvent, distillation uses vapour–liquid equilibrium and liquid–liquid extraction uses partitioning. Energy accounting includes sensible heat, latent heat, losses and recovery; compare energy per accepted product at equal recovery. Volatile, flammable or corrosive mixtures require compliant industrial equipment and monitoring, not improvised vessels or open heating."
        ],
        "type": "knowledge",
        "refs": [
          "k15_sep",
          "k15_d5"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "蒸发",
                    "Evaporation"
                  ],
                  [
                    "浓缩、溶剂去除、能耗",
                    "Concentration, solvent removal, energy"
                  ]
                ],
                [
                  [
                    "蒸馏/萃取",
                    "Distillation/extraction"
                  ],
                  [
                    "相平衡、选择性、溶剂回收",
                    "Equilibrium, selectivity, solvent recovery"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k15-07-process.svg",
            "alt": [
              "相平衡、热量和分离边界",
              "Phase equilibrium, energy and separation boundaries"
            ],
            "caption": [
              "工业功能单元示意，不含危险工艺参数",
              "Industrial functional-unit schematic; no hazardous process parameters"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "肥皂与表面活性剂选择",
          "Soap and surfactant selection"
        ],
        "text": [
          "油脂皂化涉及脂肪酸盐与甘油等产物；表面活性剂通过降低界面张力并帮助分散油污发挥清洁作用。硬水中的钙镁离子可能形成不溶性皂垢。清洁性能需按污垢类型、材料和水质比较，皮肤及食品接触用途使用合格产品，不能以泡沫多寡或未经检验的碱液判断。",
          "Saponification of fats produces fatty-acid salts and glycerol; surfactants lower interfacial tension and help disperse oily soils. Calcium and magnesium in hard water may form insoluble soap scum. Compare cleaning by soil, substrate and water quality. Skin and food-contact applications need qualified products; foam or untested alkali is not a quality measure."
        ],
        "type": "knowledge",
        "refs": [
          "k15_soap",
          "k15_d5"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "肥皂",
                    "Soap"
                  ],
                  [
                    "硬水皂垢、用途等级",
                    "Hard-water scum, use grade"
                  ]
                ],
                [
                  [
                    "清洁剂",
                    "Detergent"
                  ],
                  [
                    "去污、冲洗、材料与残留",
                    "Cleaning, rinse, compatibility and residues"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "发酵产业链与质量区别",
          "Fermentation chain and quality classes"
        ],
        "text": [
          "糖类或经适用转化的淀粉原料可进入微生物发酵体系；工业乙醇产业将原料处理、生物转化、产品分离和副产物利用纳入统一收支。食品发酵必须符合食品微生物和卫生要求，燃料及工业级酒精不能作为饮料。酒精、发酵废液与二氧化碳须按工业安全和环境规范管理。",
          "Sugars or suitably converted starch feedstocks may enter microbial fermentation. Industrial ethanol production accounts for feed preparation, bioconversion, product separation and coproducts. Food fermentation requires food-grade microbiological and hygiene controls; fuel and industrial alcohol are not beverages. Alcohol, effluent and carbon dioxide require industrial safety and environmental controls."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d7"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "食品",
                    "Food"
                  ],
                  [
                    "卫生、菌种与食品质量",
                    "Hygiene, cultures and food quality"
                  ]
                ],
                [
                  [
                    "工业",
                    "Industrial"
                  ],
                  [
                    "物料收支、副产物与产品规格",
                    "Material balance, coproducts and specification"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k15-09-process.svg",
            "alt": [
              "发酵产业链与质量区别",
              "Fermentation chain and quality classes"
            ],
            "caption": [
              "工业功能单元示意，不含危险工艺参数",
              "Industrial functional-unit schematic; no hazardous process parameters"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "涂层和胶接的验证",
          "Coating and adhesion qualification"
        ],
        "text": [
          "染料依溶解及亲和作用着色，颜料通常以颗粒分散在载体中；胶黏剂形成连接界面，涂层形成保护或装饰膜。按基材、湿度、耐候、磨损及使用环境选择，检查附着、色牢度、耐水及排放。EPA指出油漆、密封剂与胶可能释放VOC，应选择符合用途和排放要求的合格材料。",
          "Dyes colour through solubility and affinity; pigments are generally dispersed particles. Adhesives create bonded interfaces while coatings form protective or decorative films. Select by substrate, humidity, weathering, abrasion and service conditions; check adhesion, colourfastness, water resistance and emissions. EPA identifies paints, sealants and adhesives as potential VOC sources."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d8",
          "k15_d9"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "胶接",
                    "Adhesive"
                  ],
                  [
                    "粘结、耐湿、材料相容",
                    "Bond, moisture resistance, compatibility"
                  ]
                ],
                [
                  [
                    "涂层",
                    "Coating"
                  ],
                  [
                    "附着、耐候、VOC及膜完整性",
                    "Adhesion, weathering, VOC, film integrity"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "试剂等级与质量记录",
          "Reagent grades and quality records"
        ],
        "text": [
          "试剂身份、纯度、杂质、浓度、批号和有效期应与检验方法对应；标准溶液的标称浓度需按质量体系核对。定量分析依据校准、空白、重复测量和不确定度判断。SDS的储存及相容性章节决定危害管理，不依字母顺序混存不相容化学品。",
          "Match reagent identity, purity, impurities, concentration, batch and expiry to the test method; verify nominal reference-solution concentration under the quality system. Quantitative analysis uses calibration, blanks, replicates and uncertainty. SDS storage and compatibility sections govern hazard management; do not store incompatible materials alphabetically together."
        ],
        "type": "knowledge",
        "refs": [
          "k15_analysis",
          "k15_d6"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "试剂",
                    "Reagent"
                  ],
                  [
                    "批号、纯度、浓度及有效期",
                    "Batch, purity, concentration and expiry"
                  ]
                ],
                [
                  [
                    "数据",
                    "Data"
                  ],
                  [
                    "校准、空白、重复和不确定度",
                    "Calibration, blanks, repeats and uncertainty"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "职业危害与废物流向",
          "Workplace hazards and waste routing"
        ],
        "text": [
          "依据SDS识别腐蚀、毒性、易燃性及反应性，优先替代、隔离和工程控制，再考虑管理措施与适配个人防护。废物按实际危险分类、相容性、来源和处置要求分流，未知废液不混合。EPA废水技术库提供处理类型，实际排放许可及处置标准仍以所在地规定和专业检测为准。",
          "Identify corrosivity, toxicity, flammability and reactivity from SDS; prioritize substitution, isolation and engineering controls before administrative controls and suitable PPE. Segregate waste by hazard, compatibility, origin and disposal requirements; do not combine unidentified liquids. EPA lists treatment technologies, while discharge permits and disposal criteria depend on local regulation and testing."
        ],
        "type": "knowledge",
        "refs": [
          "k15_d4",
          "k15_d5",
          "k15_d6"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "危害",
                    "Hazard"
                  ],
                  [
                    "识别、替代、工程控制、培训",
                    "Identify, substitute, engineering controls, training"
                  ]
                ],
                [
                  [
                    "废物",
                    "Waste"
                  ],
                  [
                    "分类、标识、合规转运与处置",
                    "Classify, label, compliant transfer and disposal"
                  ]
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "化工产业输入输出关系",
          "Chemical industry input–output relationships"
        ],
        "text": [
          "无机化工以矿物、水、空气及能源为输入，生产盐类、胶凝料等基础产品；有机化工以化石或生物碳源为输入，经工业转化和分离形成有机中间品及材料。肥料、聚合物、涂层和清洁用品的产业链共享公用工程及质量体系，但不能用相同能耗、产率或危险控制参数。关联K04矿产、K09燃料、K10农业、K14建筑、K20能源及K25产业系统。",
          "Inorganic chemicals use minerals, water, air and energy to supply salts and binders; organic chemicals use fossil or biological carbon with industrial conversion and separation to make intermediates and materials. Fertilizer, polymers, coatings and cleaning products share utilities and quality systems but not identical energy, yield or hazard controls. Links: K04 minerals, K09 fuels, K10 agriculture, K14 building, K20 energy, K25 industry."
        ],
        "type": "knowledge",
        "refs": [
          "k15_soda",
          "k15_lime",
          "k15_d7",
          "k15_d5"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "对象",
                "Object"
              ],
              [
                "条件与核查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  [
                    "无机化工",
                    "Inorganic"
                  ],
                  [
                    "矿物、能源、公用工程",
                    "Minerals, energy, utilities"
                  ]
                ],
                [
                  [
                    "有机化工",
                    "Organic"
                  ],
                  [
                    "碳源、中间品、分离和材料",
                    "Carbon, intermediates, separation, materials"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k15-13-process.svg",
            "alt": [
              "化工产业输入输出关系",
              "Chemical industry input–output relationships"
            ],
            "caption": [
              "工业功能单元示意，不含危险工艺参数",
              "Industrial functional-unit schematic; no hazardous process parameters"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  }
];
