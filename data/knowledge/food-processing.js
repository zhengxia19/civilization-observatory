// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const foodSources = {
  "k13_safe": [
    "WHO Five keys to safer food",
    "https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food/"
  ],
  "k13_grain": [
    "FAO post-harvest systems",
    "https://www.fao.org/4/ac301e/AC301e03.htm"
  ],
  "k13_mill": [
    "FAO Grain and post-harvest systems",
    "https://www.fao.org/4/T0522E/T0522E03.htm"
  ],
  "k13_oil": [
    "FAO Oilseeds quality assurance",
    "https://www.fao.org/4/v5380e/V5380E07.htm"
  ],
  "k13_quality": [
    "FAO Quality assurance for rural food industries",
    "https://www.fao.org/4/v5380e/v5380e06.htm"
  ],
  "k13_ferment": [
    "University of Minnesota Extension fermentation",
    "https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/fermentation"
  ],
  "k13_dry": [
    "UMN Extension drying",
    "https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/drying"
  ],
  "k13_can": [
    "UMN Extension canning",
    "https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/canning"
  ],
  "k13_cold": [
    "USDA FSIS leftovers safely",
    "https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely"
  ],
  "k13_heat": [
    "USDA FSIS reheating",
    "https://ask.fsis.usda.gov/article/What-methods-of-reheating-food-are-safe"
  ],
  "k13_d1": [
    "WHO healthy diet",
    "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
  ],
  "k13_d2": [
    "FAO rural food industries, commodity quality assurance",
    "https://www.fao.org/4/v5380e/v5380e06.htm"
  ],
  "k13_d3": [
    "FAO manual crop processing equipment",
    "https://www.fao.org/family-farming/detail/es/c/1619210/"
  ],
  "k13_d4": [
    "USDA FSIS safe internal temperatures",
    "https://ask.fsis.usda.gov/article/What-is-a-safe-internal-temperature-for-cooking-meat-and-poultry"
  ],
  "k13_d5": [
    "FDA flour safety",
    "https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know"
  ],
  "k13_d6": [
    "NCHFP general fermentation guidance",
    "https://nchfp.uga.edu/how/ferment/general-information-on-fermenting/general-information-on-fermenting/"
  ],
  "k13_d7": [
    "FDA water activity in foods",
    "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods"
  ],
  "k13_d8": [
    "USDA FSIS leftovers guidance",
    "https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely"
  ],
  "k13_d9": [
    "NCHFP canning preservation principles",
    "https://nchfp.uga.edu/how/can/general-information/how-canning-preserves-foods/"
  ],
  "k13_d10": [
    "FAO grain storage structures",
    "https://www.fao.org/4/s1250e/S1250E0w.htm"
  ],
  "k13_d11": [
    "FDA HACCP principles",
    "https://www.fda.gov/food/hazard-analysis-critical-control-point-haccp/haccp-principles-application-guidelines"
  ],
  "k13_d12": [
    "IRRI head rice yield laboratory method",
    "https://isl.irri.org/services/rice-plant-grain-and-soil-physico-chemical-analyses/hry"
  ]
};
export const foodKnowledge = [
  {
    "id": "K13-01",
    "title": [
      "食物原料与营养",
      "Food materials and nutrition"
    ],
    "tech": [
      "farm",
      "biomass",
      "measurement"
    ],
    "supply": [
      "food",
      "agriculture",
      "health"
    ],
    "keywords": "营养 蛋白 脂肪 碳水 微量营养 food nutrition",
    "related": [
      "K10-10",
      "K11-04",
      "K22-01"
    ],
    "flow": [
      [
        "识别可食原料",
        "Identify edible sources"
      ],
      [
        "核算营养",
        "Account nutrients"
      ],
      [
        "检查饮食多样性",
        "Check diversity"
      ]
    ],
    "sections": [
      {
        "title": [
          "原料选择",
          "Food choice"
        ],
        "text": [
          "粮食薯类主要供碳水，豆类及动物食品供蛋白及其他营养，油脂提供高能量，蔬果提供纤维及多种微量营养。按实际食物成分及人群需求搭配，避免单一谷物或仅按热量估算营养。",
          "Grains/tubers mainly supply carbohydrate, legumes/animal foods protein and other nutrients, fats concentrated energy, produce fibre/micronutrients. Use actual composition and population needs, not grain alone or calories alone."
        ],
        "refs": [
          "k13_safe",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "可食率与缺乏风险",
          "Edible portion and deficiencies"
        ],
        "text": [
          "排除不可食部位、损失及污染，注意铁、碘、维生素等缺乏风险及不同人群需求；不自行识别未知野生食材或用补充剂替代诊疗。",
          "Deduct inedible portions, losses and contamination; consider iron, iodine, vitamin deficiencies and different needs. Avoid unknown wild foods and substituting supplements for medical care."
        ],
        "refs": [
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "能量演算",
          "Energy example"
        ],
        "text": [
          "假设可利用碳水60 g、蛋白10 g、脂肪10 g，按常用近似4、4、9 kcal/g计算约370 kcal；纤维及其他成分另计。",
          "Hypothetical 60 g available carbohydrate, 10 g protein, 10 g fat at approximate 4/4/9 kcal/g gives 370 kcal; other components excluded."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "食物组及需求口径",
          "Food groups and requirement basis"
        ],
        "text": [
          "WHO强调健康膳食的充足、平衡、适度与多样性；不能从某种谷物供给量推断完整营养。按可食部和每100 g含水状态比较食物成分，并区分儿童、孕期、成人和高劳动人群需求。实际配给需引用适用食物成分数据库及专业指南。",
          "WHO emphasizes adequacy, balance, moderation and diversity; grain supply alone cannot establish nutritional adequacy. Compare edible portions and moisture basis per 100 g; distinguish children, pregnancy, adults and heavy labor. Real rations need applicable composition data and professional guidance."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d1"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "谷薯",
                  "Cereals/tubers"
                ],
                [
                  "淀粉与部分蛋白",
                  "Starch and some protein"
                ]
              ],
              [
                [
                  "豆类/动物食品",
                  "Legumes/animal foods"
                ],
                [
                  "蛋白和各异微量营养",
                  "Protein and differing micronutrients"
                ]
              ],
              [
                [
                  "油脂/蔬果",
                  "Fats/produce"
                ],
                [
                  "能量/维生素纤维",
                  "Energy/vitamins and fibre"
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
    "id": "K13-02",
    "title": [
      "清洗、分选与脱壳",
      "Washing, sorting and dehulling"
    ],
    "tech": [
      "farm",
      "water",
      "tools"
    ],
    "supply": [
      "food",
      "agriculture",
      "water",
      "machinery"
    ],
    "keywords": "清洗 筛分 扬场 脱壳 hulling sorting",
    "related": [
      "K10-08",
      "K02-08",
      "K07-01"
    ],
    "flow": [
      [
        "分批验收",
        "Inspect lots"
      ],
      [
        "去杂分级",
        "Clean and grade"
      ],
      [
        "脱壳检验",
        "Hull and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "分选与清洗",
          "Sorting and washing"
        ],
        "text": [
          "谷物先用筛、风选和人工拣除石块、秸壳、异物；蔬果用安全水清洗，去除腐败品，避免洗后长时间湿存。筛孔与风量按粒径密度选择；食品接触表面洁净，与矿石设备分开。",
          "Screen/winnow grains and hand-sort stones/chaff; wash produce with safe water, reject decay and avoid prolonged wet storage. Select sieve/airflow by size/density; separate food and ore equipment."
        ],
        "refs": [
          "k13_grain",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "脱壳路线",
          "Dehulling"
        ],
        "text": [
          "稻谷可用适配砻谷设备分离壳，再按需求碾白；豆类有浸泡或干法脱皮等特定路线。手工臼可做小批，但需控制破碎；机械需调间隙并回收副产物。",
          "Rice hullers remove husk before optional polishing; pulses have crop-specific soaking/dry dehulling routes. Mortars suit small batches but control breakage; adjust machinery and collect byproducts."
        ],
        "refs": [
          "k13_mill"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量收支",
          "Mass balance"
        ],
        "text": [
          "假设100 kg原料清选去杂3 kg、脱壳17 kg、合格品80 kg，合格率80%；不是特定谷物产率。",
          "Hypothetical 100 kg minus 3 kg impurities and 17 kg hulls gives 80 kg accepted, 80%; not a crop yield."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "分选与脱壳的质量关口",
          "Cleaning and hulling quality gates"
        ],
        "text": [
          "粒径筛去大杂小杂，风选按空气动力学差异分离轻杂，砻谷将稻壳与糙米分离，后续碾白另去糠。IRRI整精米测定分阶段称重；同时记录原粮、杂质、壳、糠、碎米与整米，统一水分基准。",
          "Screens remove oversized and undersized matter; air separation removes lighter fractions. Hulling separates husk from brown rice; polishing removes bran. IRRI head rice testing weighs intermediate stages; record raw grain, trash, husk, bran, broken and whole rice on a consistent moisture basis."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d2",
          "k13_d12"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "筛/风选",
                  "Screen/winnow"
                ],
                [
                  "尺寸、轻杂与损失",
                  "Size, light trash and loss"
                ]
              ],
              [
                [
                  "脱壳",
                  "Hulling"
                ],
                [
                  "未脱壳、破碎、壳回收",
                  "Unhulled, broken grain, husk"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-02-process.svg",
            "alt": [
              "分选与脱壳的质量关口",
              "Cleaning and hulling quality gates"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-03",
    "title": [
      "粉碎与研磨",
      "Crushing and milling"
    ],
    "tech": [
      "tools",
      "stone",
      "mechanics",
      "waterpower"
    ],
    "supply": [
      "food",
      "machinery",
      "agriculture"
    ],
    "keywords": "石磨 石臼 辊磨 筛粉 milling quern",
    "related": [
      "K07-03",
      "K10-08",
      "K13-02"
    ],
    "flow": [
      [
        "清选谷物",
        "Clean grain"
      ],
      [
        "选择磨具",
        "Select mill"
      ],
      [
        "筛分检验",
        "Sieve and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "石磨与臼",
          "Querns and mortars"
        ],
        "text": [
          "清洁干燥谷物在食品适用磨盘与手石间摩擦，分批研磨、筛分，粗粒回磨；石臼杵适合小量压碎。检查磨料掉粒、石粉和交叉污染，未知矿石及含铅器具不用作磨具。",
          "Grind clean dry grain between food-qualified stone surfaces; sieve batches and regrind coarse fraction. Mortar/pestle suits small crushing. Check shedding, grit and cross-contamination; no unknown ores or lead-bearing tools."
        ],
        "refs": [
          "k13_mill",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "辊磨及分级",
          "Roller milling and grading"
        ],
        "text": [
          "辊磨逐步破碎与磨细，并用筛分分离麸皮、胚乳等；全谷粉保留更多原组分，精制粉与麸皮产率不同。机械设备需防卷入、防粉尘爆炸，成品控制水分、虫霉和粒度。",
          "Roller milling progressively breaks/reduces grain and sifts bran/endosperm. Wholegrain retains more fractions than refined flour. Machines require guarding/dust explosion control; check moisture, pests and size."
        ],
        "refs": [
          "k13_mill",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "筛分算例",
          "Screening example"
        ],
        "text": [
          "假设10 kg清洁谷物磨后得到7.5 kg细粉、2 kg粗粒、0.5 kg损失，细粉得率75%；粗粒回磨另计。",
          "Hypothetical 10 kg grain yields 7.5 kg fine flour, 2 kg coarse and 0.5 kg losses; 75% fine yield, regrind separately."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "磨具结构与质量比较",
          "Mill structures and quality comparison"
        ],
        "text": [
          "臼杵以冲击压碎，盘磨利用两个相对运动磨面，辊磨将压碎、磨细和筛分组合。测定单位工时产量、筛上物与筛下物、发热及异物。不同磨机必须以相同粒度规格比较；工业粉尘需防护。实际设备产能数据仍按机型待补。",
          "Mortar/pestle use impact, querns use relative grinding surfaces, and roller mills combine crushing, grinding and screening. Measure accepted throughput, retained/passing fractions, heating and contamination. Compare equal particle specifications; industrial dust requires protection. Measured machine-specific capacity is not yet stored."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d2",
          "k13_d3"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "臼杵",
                  "Mortar/pestle"
                ],
                [
                  "小批、粗碎",
                  "Small batches, coarse crushing"
                ]
              ],
              [
                [
                  "盘磨/辊磨",
                  "Quern/roller"
                ],
                [
                  "连续进料及分级",
                  "Continuous feed and grading"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-03-process.svg",
            "alt": [
              "磨具结构与质量比较",
              "Mill structures and quality comparison"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-04",
    "title": [
      "烹饪及热加工",
      "Cooking and thermal processing"
    ],
    "tech": [
      "fire",
      "ceramic",
      "wood"
    ],
    "supply": [
      "food",
      "biomass",
      "power"
    ],
    "keywords": "煮 蒸 烤 炖 熟制 温度 cooking steaming",
    "related": [
      "K06-08",
      "K09-04",
      "K13-01"
    ],
    "flow": [
      [
        "选择热源容器",
        "Choose heat and vessel"
      ],
      [
        "均匀加热",
        "Heat evenly"
      ],
      [
        "测熟制及保存",
        "Check doneness and storage"
      ]
    ],
    "sections": [
      {
        "title": [
          "煮蒸烤路线",
          "Boiling, steaming and baking"
        ],
        "text": [
          "煮用液体传热，蒸利用蒸汽凝结，烤以辐射和热空气为主；谷物需水及适合容器，直接火烤需防外焦内生。使用食品适用锅具，不把普通陶器或密封容器直接置火。",
          "Boiling uses liquid, steaming condensation, baking radiation/hot air. Grain needs water and suitable vessels; direct roasting risks surface charring before core heating. Use food-rated cookware, no ordinary pottery or sealed vessels over fire."
        ],
        "refs": [
          "k13_safe",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "温度与卫生",
          "Temperature and hygiene"
        ],
        "text": [
          "用适配食品温度计测厚部核心，按食材及权威熟制标准而非颜色判断；熟食与生料器具分离。USDA建议剩菜再加热到165°F（约74°C），但再加热不能挽救超时变质食物。",
          "Measure thickest core with a food thermometer and follow food-specific authority guidance, not color. Separate raw/cooked equipment. USDA recommends reheating leftovers to 165°F (~74°C); reheating cannot rescue abused food."
        ],
        "refs": [
          "k13_safe",
          "k13_heat"
        ],
        "type": "route"
      },
      {
        "title": [
          "热耗",
          "Heat example"
        ],
        "text": [
          "假设1 kg水升温60 K，吸热约251 kJ；实际加热还计容器、蒸发和热损失。",
          "Hypothetical 1 kg water heated 60 K absorbs ~251 kJ before vessel, evaporation and losses."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "传热装置及熟制依据",
          "Heat transfer and cooking criteria"
        ],
        "text": [
          "煮、蒸和烤分别通过液体、凝结蒸汽、热空气/辐射向食物传热；锅、蒸架、烤炉均需适合食品与热源。USDA家用指南：整块牛猪羊肉内部至少145°F（约63°C）并休息3分钟，绞肉160°F（约71°C），禽肉165°F（约74°C）。这些是美国指南对应类别，不用于罐藏。",
          "Boiling, steaming and baking transfer heat through liquid, condensing steam, and hot air/radiation. Use suitable food-contact vessels and heat sources. USDA household guidance: whole beef/pork/lamb cuts at least 145°F (~63°C) plus 3-minute rest, ground meat 160°F (~71°C), poultry 165°F (~74°C). These apply to specified US categories, not canning."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d4"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "煮",
                  "Boil"
                ],
                [
                  "液体传热",
                  "Liquid heat transfer"
                ]
              ],
              [
                [
                  "蒸",
                  "Steam"
                ],
                [
                  "蒸汽凝结",
                  "Steam condensation"
                ]
              ],
              [
                [
                  "烤",
                  "Bake"
                ],
                [
                  "热空气、辐射",
                  "Hot air, radiation"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-04-process.svg",
            "alt": [
              "传热装置及熟制依据",
              "Heat transfer and cooking criteria"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-05",
    "title": [
      "面食与谷物加工",
      "Dough and grain foods"
    ],
    "tech": [
      "farm",
      "fire",
      "ceramic",
      "chemistry"
    ],
    "supply": [
      "food",
      "agriculture",
      "biomass"
    ],
    "keywords": "面粉 面团 发酵 面包 粥 面条 dough bread",
    "related": [
      "K13-03",
      "K13-04",
      "K13-07"
    ],
    "flow": [
      [
        "选择谷物或粉",
        "Choose flour/grain"
      ],
      [
        "调水成形",
        "Hydrate and shape"
      ],
      [
        "熟制及储藏",
        "Cook and store"
      ]
    ],
    "sections": [
      {
        "title": [
          "粥、薄饼与面团",
          "Porridge, flatbread and dough"
        ],
        "text": [
          "整粒、粗粒和细粉吸水与熟制时间不同。粥加安全水煮熟；无酵薄饼以面粉水揉合成可塑面团、分片压薄并彻底烙熟。小麦面筋形成网络，其他谷粉未必能同样拉伸；不同面制品用不同含水量。",
          "Whole, coarse and fine grain hydrate/cook differently. Cook porridge in safe water; mix flour/water for unleavened flatbread, portion, flatten and cook thoroughly. Wheat gluten forms networks unlike many other grains; hydration is product-specific."
        ],
        "refs": [
          "k13_mill",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "发酵面包",
          "Fermented bread"
        ],
        "text": [
          "用已知面包酵母或维护良好的合格酸种，混合、揉合/折叠、发酵、整形、最终醒发、烘烤和冷却。观察体积、弹性及面团状态，温度与配方影响发酵；生面粉不可直接食用。",
          "Use known baker's yeast or properly maintained starter; mix, knead/fold, ferment, shape, proof, bake and cool. Volume, elasticity and dough condition guide progress; temperature/formula matter. Do not eat raw flour."
        ],
        "refs": [
          "k13_quality",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "烘焙百分比",
          "Baker's percentage"
        ],
        "text": [
          "假设500 g粉、350 g水，含水率70%（以面粉为基准）；若盐10 g则2%，与湿基水分不同。",
          "500 g flour and 350 g water gives hypothetical 70% baker hydration; 10 g salt gives 2%, not wet-basis moisture."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "面粉到面制品的工序差异",
          "Flour-to-food processing routes"
        ],
        "text": [
          "同一粉料可走粥、无酵面饼、发酵面包路线；筛分和混合影响均匀，水合和机械操作影响面团网络，发酵气体膨胀需与面团持气性配合。烘焙后冷却再包装以减小冷凝。FDA强调普通面粉是生食品，不以面团外观或发酵判断安全。",
          "The same flour can yield porridge, unleavened flatbread or leavened bread. Screening and mixing affect uniformity; hydration and working develop dough structure; fermentation gas requires gas retention. Cool baked goods before packing to reduce condensation. FDA treats ordinary flour as raw; appearance or fermentation does not establish safety."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d2",
          "k13_d5"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "粥/薄饼",
                  "Porridge/flatbread"
                ],
                [
                  "不依赖发酵",
                  "No fermentation required"
                ]
              ],
              [
                [
                  "面包",
                  "Bread"
                ],
                [
                  "持气、醒发、烘烤",
                  "Gas retention, proofing, baking"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-05-process.svg",
            "alt": [
              "面粉到面制品的工序差异",
              "Flour-to-food processing routes"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-06",
    "title": [
      "油脂提取与加工",
      "Oil extraction and processing"
    ],
    "tech": [
      "biomass",
      "tools",
      "chemistry",
      "mechanics"
    ],
    "supply": [
      "food",
      "agriculture",
      "chemicals"
    ],
    "keywords": "榨油 压榨 熬脂 油饼 精炼 oil pressing",
    "related": [
      "K05-04",
      "K11-04",
      "K13-02"
    ],
    "flow": [
      [
        "检查油料",
        "Inspect feed"
      ],
      [
        "预处理压榨",
        "Prepare and press"
      ],
      [
        "澄清储存",
        "Clarify and store"
      ]
    ],
    "sections": [
      {
        "title": [
          "机械压榨",
          "Mechanical pressing"
        ],
        "text": [
          "芝麻、花生等经食品级清选、按作物脱壳和适配预处理，使用合格手动螺旋/液压或机械榨油设备，收集油与饼，沉降过滤。温度与水分影响得率、风味及质量，花生等需检测霉菌毒素。",
          "Clean edible oilseeds, dehull/precondition as appropriate, use rated manual screw/hydraulic or mechanical press, collect oil/cake, settle/filter. Moisture and heat affect yield/flavor/quality; test susceptible feed for mycotoxins."
        ],
        "refs": [
          "k13_oil"
        ],
        "type": "route"
      },
      {
        "title": [
          "熬脂及工业精炼",
          "Rendering and industrial refining"
        ],
        "text": [
          "合规动物脂可经验证食品工艺热分离、水分去除和过滤；工业溶剂萃取、脱胶、精炼及脱臭依专业设备和食品检验，不能用汽油等自行萃油。避光密封按品种储藏，酸败或污染油不使用。",
          "Inspected animal fat can be rendered through validated food processes, dewatered and filtered. Industrial solvent extraction/degumming/refining/deodorization needs engineered food plants, never improvised solvents. Store sealed/protected by oil type; reject rancid/contaminated oil."
        ],
        "refs": [
          "k13_oil",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "油回收率",
          "Oil recovery"
        ],
        "text": [
          "假设10 kg油料含油3 kg，得到2.4 kg合格油，原料质量产率24%、油回收率80%，两个指标不同。",
          "Hypothetical 10 kg seed containing 3 kg oil yields 2.4 kg qualified oil: 24% mass yield and 80% oil recovery."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "压榨物料与品质指标",
          "Pressing mass balance and quality"
        ],
        "text": [
          "FAO手动加工技术含框架、压榨腔和活塞原理；榨油将液态油与固体饼分离，过滤去悬浮固体不等于去除溶解污染物。记录含油率、油得率、饼残油、酸价、过氧化值与批次。动物脂另需合规来源和验证热处理；实际限值按油品规范。",
          "FAO manual processing describes a frame, pressing chamber and piston. Pressing separates liquid oil from cake; filtering particles does not remove dissolved contaminants. Record oil content, yield, residual cake oil, acid/peroxide values and batch. Animal fats need inspected sources and validated thermal processing; limits are oil-specific."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d3",
          "k13_d2"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "机械压榨",
                  "Mechanical press"
                ],
                [
                  "清选、压榨、过滤",
                  "Clean, press, filter"
                ]
              ],
              [
                [
                  "动物脂熬炼",
                  "Rendering"
                ],
                [
                  "合规原料与热工验证",
                  "Inspected input and validated heat"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-06-process.svg",
            "alt": [
              "压榨物料与品质指标",
              "Pressing mass balance and quality"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-07",
    "title": [
      "发酵食品",
      "Fermented foods"
    ],
    "tech": [
      "chemistry",
      "farm",
      "biomass"
    ],
    "supply": [
      "food",
      "agriculture",
      "water"
    ],
    "keywords": "发酵 酵母 乳酸 菌种 酸度 fermentation",
    "related": [
      "K13-01",
      "K13-04",
      "K11-04"
    ],
    "flow": [
      [
        "选已知菌种配方",
        "Choose tested culture/recipe"
      ],
      [
        "控制环境",
        "Control conditions"
      ],
      [
        "检测与冷藏",
        "Test and store"
      ]
    ],
    "sections": [
      {
        "title": [
          "酵母和乳酸路线",
          "Yeast and lactic fermentation"
        ],
        "text": [
          "酵母将部分糖转化为CO₂等，面包利用气体膨松；乳酸菌降低某些食品pH，蔬菜和乳品需要产品专用、经验证的菌种或配方，温度、盐、酸、时间及卫生控制不同。不得把起泡或酸味当安全。",
          "Yeast converts sugars including CO₂ for dough rise; lactic cultures acidify foods. Produce and dairy need product-specific validated cultures/recipes and temperature, salt, acidity, time and hygiene controls. Bubbles or sourness are not safety proof."
        ],
        "refs": [
          "k13_ferment",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "过程监测",
          "Process monitoring"
        ],
        "text": [
          "采用研究验证配方及合规食材，器具卫生，监测规定时间、温度和pH（适用时）；未经验证不得常温密封低酸食品，异常霉变、腐败或偏离关键控制要求则弃置。冷藏与后处理遵循配方。",
          "Use research-tested recipes, qualified feed and clean equipment; monitor time, temperature and pH where specified. Do not improvise shelf-stable sealed low-acid food; discard deviations/spoilage and follow recipe storage."
        ],
        "refs": [
          "k13_ferment",
          "k13_can"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Quality"
        ],
        "text": [
          "发酵与腐败是不同过程，需明确目标微生物与产品安全指标；不以未经检测的传统配方代替经验证工艺。",
          "Fermentation differs from spoilage; define target organisms and safety criteria, not untested traditional recipes."
        ],
        "refs": [
          "k13_ferment"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "发酵体系与监控指标",
          "Fermentation systems and monitoring"
        ],
        "text": [
          "面包酵母产生二氧化碳，乳酸发酵食品通过适配微生物及基质条件形成酸度。NCHFP要求发酵/腌渍遵循研究验证配方，不随意改变醋、水、食材比例及盐量。不同乳品和蔬菜不能共用参数；记录菌种来源、温度、时间、pH及偏差，未验证批次不放行。",
          "Bread yeast generates carbon dioxide; lactic-fermented foods depend on suitable organisms and substrate conditions. NCHFP requires tested formulations without arbitrary changes to vinegar, water, ingredients or salt. Dairy and vegetables need separate parameters; record culture, time, temperature, pH and deviations; do not release unvalidated batches."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d6",
          "k13_d11"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "酵母",
                  "Yeast"
                ],
                [
                  "膨松与风味",
                  "Leavening and flavor"
                ]
              ],
              [
                [
                  "乳酸菌",
                  "Lactic bacteria"
                ],
                [
                  "酸化；产品专用验证",
                  "Acidification; product validation"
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
    "id": "K13-08",
    "title": [
      "干燥、盐藏与烟熏",
      "Drying, salting and smoking"
    ],
    "tech": [
      "fire",
      "biomass",
      "chemistry"
    ],
    "supply": [
      "food",
      "biomass",
      "agriculture"
    ],
    "keywords": "干燥 盐藏 烟熏 水分活度 aw jerky drying",
    "related": [
      "K13-04",
      "K10-08",
      "K06-10"
    ],
    "flow": [
      [
        "选择验证工艺",
        "Choose tested process"
      ],
      [
        "控制水分与温度",
        "Control moisture and heat"
      ],
      [
        "包装及监测",
        "Pack and monitor"
      ]
    ],
    "sections": [
      {
        "title": [
          "干燥及水分活度",
          "Drying and water activity"
        ],
        "text": [
          "薄层晒干、太阳能干燥和合规脱水机有不同气候与温控条件；使用针对食材的验证预处理和温度/时间，防虫防尘，检查均匀干燥。含水量不等于水分活度aw，干燥不必然杀灭已有病原。",
          "Sun/solar drying and approved dehydrators differ in weather/temperature control. Use validated food-specific pretreatment and conditions, exclude pests/dust and check uniformity. Moisture content differs from water activity; drying need not kill pathogens."
        ],
        "refs": [
          "k13_dry"
        ],
        "type": "route"
      },
      {
        "title": [
          "盐藏和烟熏",
          "Salting and smoking"
        ],
        "text": [
          "盐降低水分活度，烟赋味并可能参与保藏，但肉鱼等需经验证盐浓度、热处理和冷藏条件；冷烟熏不等于熟制。禁止用单一盐比例、气味或烟色推断可常温保存，使用合规烟熏设备。",
          "Salt lowers water activity; smoke adds flavor and may aid preservation, but meat/fish need validated salt, heat and storage controls. Cold smoking is not cooking. No universal salt ratio or visual/smell shelf-stability rule; use approved equipment."
        ],
        "refs": [
          "k13_dry",
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "干物质演算",
          "Dry matter example"
        ],
        "text": [
          "假设2 kg原料含水80%湿基，干物质0.4 kg；干至假设20%则0.5 kg。此含水率不是安全保藏标准。",
          "2 kg at hypothetical 80% MC has 0.4 kg dry matter; at 20% it weighs 0.5 kg, not a safe-storage specification."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "水分活度及保藏设备",
          "Water activity and preservation equipment"
        ],
        "text": [
          "FDA定义水分活度为同温条件食品平衡水蒸气压与纯水蒸气压的比值；含水量相同不意味着aw相同。干燥设备由气流、热源、托盘及排湿构成，盐藏降低可用水，烟熏不是统一灭菌方法。选择针对食材验证的工艺、包装与冷链；测量aw不单独证明安全。",
          "FDA defines water activity as equilibrium vapor pressure relative to pure water at the same temperature; equal moisture content does not imply equal aw. Dryers use airflow, heat, trays and exhaust; salting reduces available water; smoking is not universal sterilization. Use validated food-specific processes, packaging and refrigeration; aw alone does not prove safety."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d7",
          "k13_d11"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "干燥",
                  "Dry"
                ],
                [
                  "水分迁移与排湿",
                  "Moisture movement and exhaust"
                ]
              ],
              [
                [
                  "盐藏/烟熏",
                  "Salt/smoke"
                ],
                [
                  "适用配方、冷链及验证",
                  "Applicable formulation, cold chain, validation"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-08-process.svg",
            "alt": [
              "水分活度及保藏设备",
              "Water activity and preservation equipment"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-09",
    "title": [
      "冷却、冷藏与罐藏",
      "Cooling, refrigeration and canning"
    ],
    "tech": [
      "mechanics",
      "chemistry",
      "fire",
      "ceramic"
    ],
    "supply": [
      "food",
      "power",
      "machinery",
      "health"
    ],
    "keywords": "冷藏 冷冻 罐藏 肉毒 低酸 pressure canning",
    "related": [
      "K13-04",
      "K13-07",
      "K13-08"
    ],
    "flow": [
      [
        "区分食品风险",
        "Classify food risk"
      ],
      [
        "选冷链或验证罐藏",
        "Choose cold chain or tested canning"
      ],
      [
        "检查时间温度",
        "Check time/temperature"
      ]
    ],
    "sections": [
      {
        "title": [
          "冷却冷藏",
          "Cooling and refrigeration"
        ],
        "text": [
          "分浅容器快速冷却、及时冷藏；USDA家用建议冷藏≤40°F（4.4°C）、易腐剩菜常温不超过2小时，环境超过90°F（32.2°C）时1小时。冰窖、蒸发冷却受气候影响，温度未经验证不能代替冰箱。冷冻不必然杀菌。",
          "Cool in shallow containers and refrigerate promptly. USDA household advice: ≤40°F (4.4°C), perishables out no more than two hours or one above 90°F (32.2°C). Ice stores/evaporative cooling cannot replace verified refrigeration; freezing need not kill pathogens."
        ],
        "refs": [
          "k13_cold"
        ],
        "type": "route"
      },
      {
        "title": [
          "罐藏",
          "Canning"
        ],
        "text": [
          "高酸/酸化食品与低酸食品需不同研究验证工艺；低酸罐藏必须采用适配压力罐及权威配方，按食物、容器、海拔和设备执行。普通沸水罐藏、密封玻璃瓶、烤箱或自制压力器具不能替代。疑似不安全罐头不品尝。",
          "High-acid/acidified and low-acid foods need distinct tested processes. Low-acid canning requires appropriate pressure canner and authoritative recipe for food, jar, altitude and equipment. Boiling water, sealed jars, ovens or improvised pressure devices do not substitute. Never taste suspect cans."
        ],
        "refs": [
          "k13_can"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Checks"
        ],
        "text": [
          "记录冷链时间温度、罐藏批次及验证程序、密封情况和异常；密封成功本身不证明安全。",
          "Log cold-chain time/temp, canning batch/process, seal and deviations; a seal alone does not prove safety."
        ],
        "refs": [
          "k13_can",
          "k13_cold"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "冷链与罐藏不可互换",
          "Cold chain versus canning"
        ],
        "text": [
          "USDA家用建议冷藏不高于40°F（约4.4°C），易腐剩菜两小时内冷藏，环境高于90°F（约32.2°C）则一小时。罐藏依食品酸度和经验证热处理；NCHFP指出低酸食品需适用压力罐及专用程序，不以普通煮沸或自制密封设备替代。",
          "USDA household guidance uses refrigeration at or below 40°F (~4.4°C), within two hours for perishables or one hour above 90°F (~32.2°C). Canning depends on acidity and validated thermal processing; NCHFP requires appropriate pressure canning for low-acid foods, not ordinary boiling or improvised sealed equipment."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d8",
          "k13_d9"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "冷藏",
                  "Refrigeration"
                ],
                [
                  "连续温控和记录",
                  "Continuous temperature control"
                ]
              ],
              [
                [
                  "罐藏",
                  "Canning"
                ],
                [
                  "经验证酸度/热处理/容器",
                  "Validated acidity, heating and container"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-09-process.svg",
            "alt": [
              "冷链与罐藏不可互换",
              "Cold chain versus canning"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-10",
    "title": [
      "粮仓、包装与运输",
      "Granaries, packaging and transport"
    ],
    "tech": [
      "wood",
      "farm",
      "ceramic",
      "tools"
    ],
    "supply": [
      "food",
      "agriculture",
      "transport",
      "construction"
    ],
    "keywords": "粮仓 仓储 包装 虫霉 密闭储粮 granary",
    "related": [
      "K10-08",
      "K08-06",
      "K13-08"
    ],
    "flow": [
      [
        "检验粮食水分",
        "Check grain moisture"
      ],
      [
        "选仓储容器",
        "Choose storage"
      ],
      [
        "监测批次",
        "Monitor lots"
      ]
    ],
    "sections": [
      {
        "title": [
          "仓储路线",
          "Storage systems"
        ],
        "text": [
          "干燥谷物可用合格袋、密闭储粮袋、罐或通风仓，按气候、粮种和水分选型；离地防雨、避免冷凝，清扫陈粮及虫源。密闭储粮依足够干燥与气密，不能用来保存湿粮。",
          "Dried grain may use qualified sacks, hermetic bags, bins or ventilated stores by climate/crop/moisture. Raise above ground, prevent rain/condensation, remove old grain and pest sources. Hermetic storage requires suitable dryness and seal, not wet grain."
        ],
        "refs": [
          "k13_grain",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "物流及损耗",
          "Logistics and losses"
        ],
        "text": [
          "标批次、含水、日期，先进先出或按保质期先出；运输防雨、污染、挤压及虫害。分层测温、湿度、虫霉和质量变化；受污染粮按专业标准处置，不与合格粮混合。",
          "Label lot, MC and date; FIFO or expiry-based release. Protect transport from rain, contamination, crushing and pests. Monitor layered temperature, moisture, insects and quality; segregate contaminated grain."
        ],
        "refs": [
          "k13_grain",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "库存收支",
          "Stock balance"
        ],
        "text": [
          "假设初存1000 kg、入库200 kg、发出300 kg、检出损耗20 kg，账面余880 kg，需核对实际称量及水分变化。",
          "Hypothetical opening 1000 kg +200 received −300 issued −20 losses =880 kg; reconcile measured mass/moisture."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "粮仓构成与损耗核对",
          "Granary components and losses"
        ],
        "text": [
          "FAO粮仓资料要求防雨、防鼠虫、保持干燥并控制温度；仓壁冷点可凝结水分，局部热点提示呼吸、虫霉或受潮。袋仓离地，通风仓按外界湿度决定通风。库存账按相同水分折算质量，水分下降不全是干物质损失。",
          "FAO storage guidance calls for water exclusion, pest protection, dryness and temperature control. Cold walls can cause condensation; hot spots indicate respiration, infestation or moisture. Elevate bags and ventilate only under suitable humidity. Normalize stock mass to a common moisture basis; water loss is not all dry-matter loss."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d10"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "袋仓",
                  "Bag store"
                ],
                [
                  "托盘、检查通道",
                  "Pallets and inspection aisles"
                ]
              ],
              [
                [
                  "散装仓",
                  "Bulk store"
                ],
                [
                  "防水、测温、通风条件",
                  "Water exclusion, temperature, aeration"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k13-10-process.svg",
            "alt": [
              "粮仓构成与损耗核对",
              "Granary components and losses"
            ],
            "caption": [
              "功能与工序概念图，非工程尺寸图",
              "Functional/process diagram, not dimensioned engineering drawing"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original project illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K13-11",
    "title": [
      "食品卫生与加工质量",
      "Food hygiene and process quality"
    ],
    "tech": [
      "water",
      "chemistry",
      "measurement"
    ],
    "supply": [
      "food",
      "health",
      "water"
    ],
    "keywords": "食品卫生 交叉污染 HACCP 过敏原 食品安全",
    "related": [
      "K13-02",
      "K13-04",
      "K13-09",
      "K22-02"
    ],
    "flow": [
      [
        "识别危害",
        "Identify hazards"
      ],
      [
        "设置控制",
        "Establish controls"
      ],
      [
        "记录及纠偏",
        "Log and correct"
      ]
    ],
    "sections": [
      {
        "title": [
          "基础卫生",
          "Basic hygiene"
        ],
        "text": [
          "WHO五项核心措施：保持清洁、生熟分开、彻底加热、保持安全温度、使用安全水和原料。用可清洗台面、专用器具、手卫生和虫害控制，区分食品接触与非食品设施。",
          "WHO's five key practices cover cleanliness, raw/cooked separation, thorough cooking, safe temperatures and safe water/raw materials. Use cleanable surfaces, dedicated utensils, hand hygiene and pest controls."
        ],
        "refs": [
          "k13_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "危害与过程控制",
          "Hazards and process controls"
        ],
        "text": [
          "分别识别微生物、化学、物理及过敏原危害，按产品设置关键温度、时间、pH、水分活度等经验证限值及纠偏。外观气味不能排除病原或毒素；无法确认关键过程时隔离批次。",
          "Identify microbial, chemical, physical and allergen hazards; establish validated product-specific time/temp/pH/aw limits and corrective actions. Appearance/odor cannot rule out pathogens/toxins; isolate uncertain lots."
        ],
        "refs": [
          "k13_safe",
          "k13_quality"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验和追溯",
          "Testing and traceability"
        ],
        "text": [
          "记录原料批次、加工、冷链、清洁、过敏原及抽检，按适用食品标准验证与召回。假设产率不能当卫生验证。",
          "Log feed lots, process, cold chain, sanitation, allergens and sampling; validate/recall under applicable standards. Yield examples are not safety validation."
        ],
        "refs": [
          "k13_quality"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "危害分析与放行记录",
          "Hazard analysis and release records"
        ],
        "text": [
          "FDA HACCP将危害分析、关键控制点、限值、监测、纠偏、验证和记录分开。先通过清洁与生熟隔离控制普遍风险，再按产品判断需要关键控制的环节。微生物、化学、物理和过敏原检测各有目的，抽样合格不能代替失控过程纠偏。",
          "FDA HACCP separates hazard analysis, critical control points, limits, monitoring, corrective action, verification and records. Control baseline risks through sanitation and separation, then identify product-specific critical steps. Microbial, chemical, physical and allergen testing serve different purposes; sample acceptance cannot excuse process failure."
        ],
        "type": "knowledge",
        "refs": [
          "k13_d11",
          "k13_safe"
        ],
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "路线/对象",
                "Route/object"
              ],
              [
                "条件与检查",
                "Conditions/checks"
              ]
            ],
            "rows": [
              [
                [
                  "微生物",
                  "Microbial"
                ],
                [
                  "经验证热工、卫生、冷链",
                  "Validated heat, hygiene, cold chain"
                ]
              ],
              [
                [
                  "化学/过敏原",
                  "Chemical/allergen"
                ],
                [
                  "来源、标签、隔离",
                  "Source, labels, separation"
                ]
              ],
              [
                [
                  "物理",
                  "Physical"
                ],
                [
                  "筛检与设备检查",
                  "Screens and equipment inspection"
                ]
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  }
];
