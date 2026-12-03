// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const animalSources = {
  "k11_breed": [
    "FAO animal genetics",
    "https://www.fao.org/animal-genetics/about/en"
  ],
  "k11_farm": [
    "FAO dairy farm practices",
    "https://www.fao.org/dairy-production-products/production/farm-practices/en/"
  ],
  "k11_mech": [
    "FAO sustainable agricultural mechanization",
    "https://www.fao.org/sustainable-agricultural-mechanization/overview/en"
  ],
  "k11_skin": [
    "FAO small ruminant byproducts and skin preservation",
    "https://www.fao.org/4/x6552e/X6552E10.htm"
  ],
  "k11_tan": [
    "FAO tannery processes",
    "https://www.fao.org/4/X6114E/x6114e05.htm"
  ],
  "k11_history": [
    "Newcastle University Co-Curate: Tanners",
    "https://co-curate.ncl.ac.uk/tanners-leather-working/"
  ],
  "k11_food": [
    "WHO Five keys to safer food",
    "https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food/"
  ],
  "k11_d1": [
    "FAO domestic animal diversity database",
    "https://www.fao.org/dad-is/"
  ],
  "k11_d2": [
    "FAO small-scale dairy farming, feeding",
    "https://www.fao.org/4/t1265e/t1275e01.htm"
  ],
  "k11_d3": [
    "FAO feeding cattle and buffalo used for work",
    "https://www.fao.org/4/W2650T/w2650t05.htm"
  ],
  "k11_d4": [
    "CDC raw milk safety",
    "https://www.cdc.gov/food-safety/foods/raw-milk.html"
  ],
  "k11_d5": [
    "FAO small-ruminant hides and skins preservation",
    "https://www.fao.org/4/X6552E/X6552E10.htm"
  ],
  "k11_d6": [
    "Leather Working Group: modern leather production",
    "https://www.leatherworkinggroup.com/learn-more/features/get-to-know-how-modern-leather-is-made/"
  ],
  "k11_d7": [
    "FAO traditional vegetable tanning case",
    "https://www.fao.org/4/a0917e/a0917e02.htm"
  ],
  "k11_d8": [
    "Leather Working Group manufacturing standard",
    "https://www.leatherworkinggroup.com/certification/leather-manufacturer-standard/"
  ],
  "k11_d9": [
    "Leather Working Group terminology",
    "https://www.leatherworkinggroup.com/learn-more/features/74-essential-leather-industry-terms/"
  ],
  "k11_d10": [
    "Daly et al., 2021, ancient goat genomes, Smithsonian research record",
    "https://profiles.si.edu/display/sro_160071"
  ],
  "k11_d11": [
    "MacHugh et al., Taming the Past: Ancient DNA and the Study of Animal Domestication",
    "https://doi.org/10.1146/annurev-animal-022516-022747"
  ],
  "k11_d12": [
    "Canadian Conservation Institute: caring for leather, skin and fur, figures 6–8",
    "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/caring-leather-skin-fur.html"
  ],
  "k11_d13": [
    "Experimental observations on leather, skin and parchment for radiocarbon dating (2023)",
    "https://doi.org/10.1017/RDC.2023.88"
  ],
  "k11_d14": [
    "Vegetable Tannins Used in the Manufacture of Historic Leathers (2018), table 1",
    "https://www.mdpi.com/1420-3049/23/5/1081"
  ],
  "k11_d15": [
    "Kew POWO: Acacia mearnsii",
    "https://powo.science.kew.org/taxon/470860-1"
  ],
  "k11_d16": [
    "Kew POWO: Castanea sativa",
    "https://powo.science.kew.org/taxon/295349-1"
  ],
  "k11_d17": [
    "Kew POWO: Quercus suber",
    "https://powo.science.kew.org/taxon/296785-1"
  ],
  "k11_d18": [
    "British Museum: carved bone spindle-whorl, RRM168568",
    "https://islamicworld.britishmuseum.org/collection/RRM168568/"
  ],
  "k11_d19": [
    "Society for Historical Archaeology: conservation of bone and antler",
    "https://sha.org/conservation-treatments/"
  ]
};
export const animalKnowledge = [
  {
    "id": "K11-01",
    "title": [
      "驯化与畜种选择",
      "Domestication and livestock choice"
    ],
    "tech": [
      "farm",
      "biomass",
      "tools"
    ],
    "supply": [
      "agriculture",
      "food",
      "biomass"
    ],
    "keywords": "驯化 牛 羊 猪 鸡 畜种 domestication breed",
    "related": [
      "K05-06",
      "K10-01"
    ],
    "flow": [
      [
        "确定产品",
        "Define products"
      ],
      [
        "核算饲料水",
        "Account feed and water"
      ],
      [
        "选择畜种",
        "Choose livestock"
      ]
    ],
    "sections": [
      {
        "title": [
          "畜种选择",
          "Species choice"
        ],
        "text": [
          "牛适合乳、肉、役用的不同品种；羊山羊利用部分牧草和灌木，猪鸡可利用适配饲料但不能喂不安全废物。比较气候耐受、饲料、繁殖、疾病与产品，野生捕获个体不等于驯化畜群。",
          "Cattle breeds differ in dairy, meat and draft use; sheep/goats use suitable forage/browse, pigs/poultry appropriate feed, not unsafe waste. Compare climate, feed, breeding, disease and products; captured wildlife is not domesticated stock."
        ],
        "refs": [
          "k11_breed",
          "k11_farm"
        ],
        "type": "route"
      },
      {
        "title": [
          "引种与适应",
          "Stock acquisition"
        ],
        "text": [
          "优先当地适应、来源可追溯、检疫合格的家畜，先小群建立饲养及兽医保障；不直接引入野生种或混群。保留不同品系与繁殖记录。",
          "Prefer locally adapted, traceable, health-cleared stock; begin small with husbandry/veterinary support. Do not introduce wildlife or mix unquarantined herds. Track lineages."
        ],
        "refs": [
          "k11_breed"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Assessment"
        ],
        "text": [
          "按每年可食产出、饲料干物质、水量、土地和死亡率比较，不凭成年体重推断产能；驯化史需单独考古证据。",
          "Compare annual edible output, feed dry matter, water, land and mortality, not adult size; historical domestication needs archaeological evidence."
        ],
        "refs": [
          "k11_farm"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "品种资源与选择矩阵",
          "Breed resources and choice matrix"
        ],
        "text": [
          "FAO DAD-IS 按国家与品种记录家畜资源，可用于检索适应性和品种保护资料，不是所有品种在当地都适养的证明。牛、羊、山羊、猪和鸡的产出及饲料体系不同，选择时先验证饲料供给、疫病、供水及兽医条件。驯化遗址和年代证据仍需具体考古资料。",
          "FAO DAD-IS records animal genetic resources by country and breed; it supports breed research, not proof of local suitability. Cattle, sheep, goats, pigs and chickens require different feeding and product systems. Check feed, disease, water and veterinary support first. Site-specific domestication dates still require archaeological evidence."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d1",
          "k11_d2"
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
                  "反刍动物",
                  "Ruminants"
                ],
                [
                  "粗饲料、反刍管理",
                  "Forage and rumen management"
                ]
              ],
              [
                [
                  "猪鸡",
                  "Pigs/poultry"
                ],
                [
                  "专用日粮与生物安全",
                  "Species-specific diets and biosecurity"
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": [
          "早期畜群管理证据",
          "Early herd management evidence"
        ],
        "text": [
          "Daly等2021年研究综合Ganj Dareh古基因组、年龄性别结构等资料，支持伊朗扎格罗斯约公元前8200年已经管理家山羊，形态变化约晚千年。这是特定地点的证据，不是所有家畜的唯一驯化日期。动物体型、屠宰年龄与古DNA需交叉使用。",
          "Daly et al. (2021) combine Ganj Dareh ancient genomes and demographic profiles to support goat management in the Zagros by about 8200 cal BC, with morphological changes about a millennium later. This is site-specific, not a universal domestication date. Compare morphology, age/sex profiles and ancient DNA."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d10",
          "k11_d11"
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K11-02",
    "title": [
      "饲养与繁殖",
      "Feeding and reproduction"
    ],
    "tech": [
      "farm",
      "biomass",
      "water"
    ],
    "supply": [
      "agriculture",
      "water",
      "food",
      "health"
    ],
    "keywords": "饲料 饮水 圈舍 配种 兽医 feed breeding",
    "related": [
      "K10-06",
      "K11-01"
    ],
    "flow": [
      [
        "准备饲料",
        "Prepare feed"
      ],
      [
        "建立圈舍卫生",
        "Establish housing"
      ],
      [
        "记录健康繁殖",
        "Log health and breeding"
      ]
    ],
    "sections": [
      {
        "title": [
          "饲养系统",
          "Feeding systems"
        ],
        "text": [
          "放牧、舍饲和混合路线按牧草季节、干物质、能量蛋白和水源核算。清洁饮水、干燥休息处、通风、遮阳与适宜密度必需；饲料配方须按物种及阶段由专业人员制定，不能以谷物随意替代粗饲料。",
          "Pasture, housing and mixed systems depend on seasonal forage, dry matter, energy, protein and water. Provide clean water, dry rest, ventilation, shade and appropriate stocking; species/stage rations require qualified formulation."
        ],
        "refs": [
          "k11_farm",
          "k11_breed"
        ],
        "type": "route"
      },
      {
        "title": [
          "繁殖与防疫",
          "Breeding and health"
        ],
        "text": [
          "记录亲缘、配种、产仔、断奶和生长，避免近交与过早繁殖。建立检疫、兽医疫苗与寄生虫管理，病畜隔离并求诊；不自行使用抗生素或激素。",
          "Record lineage, mating, births, weaning and growth; avoid inbreeding and premature breeding. Establish quarantine, veterinary vaccination and parasite plans; isolate illness and seek care, not improvised drugs."
        ],
        "refs": [
          "k11_farm",
          "k11_breed"
        ],
        "type": "route"
      },
      {
        "title": [
          "饲料存量",
          "Feed stock"
        ],
        "text": [
          "假设10头动物日均各需5 kg干物质，30天需1500 kg干物质，鲜料重量按含水换算；5 kg非物种饲喂建议。",
          "Hypothetical ten animals at 5 kg dry matter/day need 1500 kg in 30 days; convert fresh weights by moisture. Not a ration recommendation."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "饲料干物质与圈舍",
          "Feed dry matter and housing"
        ],
        "text": [
          "FAO 奶牛饲养手册区分饲料水分与干物质，采食量还受消化率、天气及供水影响。假设鲜草含干物质20%，10 kg鲜草仅含2 kg干物质。圈舍设置清洁水点、饲喂区、干燥休息区、排污与隔离区；繁殖周期按具体品种和兽医记录，不采用统一周期。",
          "FAO distinguishes feed water and dry matter; intake depends on digestibility, weather and water. Illustratively, 10 kg grass at 20% DM supplies 2 kg DM. Provide separate clean water, feeding, dry resting, waste and isolation areas; use breed-specific veterinary reproduction records."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d2"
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
                  "放牧",
                  "Grazing"
                ],
                [
                  "季节草量、围栏、饮水",
                  "Seasonal forage, fencing, water"
                ]
              ],
              [
                [
                  "舍饲",
                  "Housing"
                ],
                [
                  "日粮、通风、粪污处理",
                  "Rations, ventilation, manure handling"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-02-process.svg",
            "alt": [
              "饲料干物质与圈舍",
              "Feed dry matter and housing"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-03",
    "title": [
      "役用动物",
      "Draft animals"
    ],
    "tech": [
      "farm",
      "mechanics",
      "wood"
    ],
    "supply": [
      "agriculture",
      "transport",
      "machinery"
    ],
    "keywords": "畜力 牛耕 挽具 牵引 draft traction",
    "related": [
      "K11-01",
      "K11-02",
      "K08-08",
      "K10-09"
    ],
    "flow": [
      [
        "确定任务",
        "Define duty"
      ],
      [
        "适配挽具",
        "Fit harness"
      ],
      [
        "记录工作与休息",
        "Log work and rest"
      ]
    ],
    "sections": [
      {
        "title": [
          "牵引与载运",
          "Traction and transport"
        ],
        "text": [
          "役用牛、马、驴等选择适合任务的体型、训练和健康状况，使用分散压力的合格挽具、适配犁车和专业训练；避免过载、磨伤、热应激。坡地和泥泞降低效率，不能按体重固定推算载重。",
          "Choose trained healthy species/individuals, fitted pressure-distributing harness and compatible carts/plows with professional training. Avoid overload, sores and heat stress. Slope/mud reduce efficiency; body mass alone cannot rate loads."
        ],
        "refs": [
          "k11_mech",
          "k11_farm"
        ],
        "type": "route"
      },
      {
        "title": [
          "替代动力",
          "Alternative power"
        ],
        "text": [
          "人力前置少、畜力依饲料与休息、水力依稳定水头、发动机依燃料配件；在农时高峰比较实际有效作业率、维护和总成本。",
          "Manual power has few prerequisites, animals require feed/rest, water power head, engines fuel/spares. Compare effective seasonal capacity, maintenance and total cost."
        ],
        "refs": [
          "k11_mech"
        ],
        "type": "route"
      },
      {
        "title": [
          "效率演算",
          "Capacity example"
        ],
        "text": [
          "假设实测作业率0.05 ha/h、日有效4 h，则0.2 ha/日；不将假设工作时长作为动物负荷规范。",
          "Hypothetical effective 0.05 ha/h for four hours gives 0.2 ha/day; not a welfare work-limit recommendation."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "牵引系统与功率",
          "Traction system and power"
        ],
        "text": [
          "畜力通过适配挽具把动物牵引力传给农具，压力分散与牵引线位置影响舒适及效率。功率P=Fv；仅作为力学演算，假设200 N、0.8 m/s为160 W，不是推荐动物负荷。FAO指出农忙时役畜可能遇到旱季饲料短缺，须核算工作与维持所需营养。",
          "Harness transfers draft force to an implement; load distribution and line of pull affect comfort and efficiency. P=Fv; illustrative 200 N at 0.8 m/s gives 160 W, not a prescribed animal load. FAO highlights feed scarcity near the working season; budget maintenance and work nutrition."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d3"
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
                  "牵引",
                  "Draft"
                ],
                [
                  "合适挽具、农具、路况",
                  "Compatible harness, implement, ground"
                ]
              ],
              [
                [
                  "驮运",
                  "Pack"
                ],
                [
                  "重心、健康与适配装备",
                  "Balance, health, fitted equipment"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-03-process.svg",
            "alt": [
              "牵引系统与功率",
              "Traction system and power"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-04",
    "title": [
      "乳、肉、脂与副产品",
      "Milk, meat, fat and byproducts"
    ],
    "tech": [
      "farm",
      "biomass",
      "chemistry"
    ],
    "supply": [
      "food",
      "agriculture",
      "health"
    ],
    "keywords": "乳 肉 脂 冷却 巴氏 奶 milk meat fat",
    "related": [
      "K11-02",
      "K05-06",
      "K10-08"
    ],
    "flow": [
      [
        "检查来源",
        "Check provenance"
      ],
      [
        "卫生收集",
        "Collect hygienically"
      ],
      [
        "冷链加工",
        "Cool and process"
      ]
    ],
    "sections": [
      {
        "title": [
          "乳品收集",
          "Milk collection"
        ],
        "text": [
          "健康动物、洁净乳房和容器、挤奶后及时冷却，按验证程序巴氏杀菌或使用合格乳品。生乳即使闻起来正常也可能含病原；药物休药期由兽医和标签确认。",
          "Use healthy stock, clean udders/equipment, rapid cooling and validated pasteurization or qualified milk. Normal-smelling raw milk may carry pathogens; follow veterinary drug withdrawal requirements."
        ],
        "refs": [
          "k11_farm",
          "k11_food"
        ],
        "type": "route"
      },
      {
        "title": [
          "肉脂与副产品",
          "Meat, fat and byproducts"
        ],
        "text": [
          "屠宰与肉检由合规设施和人员完成，冷却分割与皮骨、内脏、脂肪分流；食用脂用经检验原料，制革原料与食品隔离，不食用来源不明病死动物。",
          "Use qualified slaughter and meat inspection; cool and separate meat, hides, bone, offal and fat. Edible fat requires inspected feed; keep leather feed separate; avoid unknown carcasses."
        ],
        "refs": [
          "k11_skin",
          "k11_food"
        ],
        "type": "route"
      },
      {
        "title": [
          "产品收支",
          "Product accounting"
        ],
        "text": [
          "假设某批100 kg合规原料产生60 kg可售产品、15 kg副产品、25 kg其他损耗，各股质量合计100 kg；非屠宰产率数据。",
          "Hypothetical 100 kg feed yields 60 kg saleable, 15 kg byproducts and 25 kg other streams; not measured slaughter yields."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "产品链与冷却",
          "Product chain and cooling"
        ],
        "text": [
          "乳、肉、脂的食品流与皮骨等工业副产品须在合规加工中隔离。原奶冷却只减缓部分微生物生长，不代替巴氏杀菌；CDC指出巴氏杀菌显著降低生乳病原风险。质量放行依卫生、时间温度记录、检验和适用规范。",
          "Separate edible milk, meat and fat from industrial hide/bone streams in regulated facilities. Cooling raw milk slows some microbial growth but does not replace pasteurization; CDC identifies pasteurization as crucial for safety. Release requires hygiene, time-temperature records, testing and applicable standards."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d4",
          "k11_d5"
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
                  "乳",
                  "Milk"
                ],
                [
                  "收集→冷却→验证杀菌",
                  "Collect → cool → validated pasteurization"
                ]
              ],
              [
                [
                  "肉脂",
                  "Meat/fat"
                ],
                [
                  "检验→分割→冷链",
                  "Inspection → cutting → cold chain"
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
    "id": "K11-05",
    "title": [
      "生皮鉴别与保存",
      "Raw hide identification and curing"
    ],
    "tech": [
      "biomass",
      "tools",
      "textiles"
    ],
    "supply": [
      "biomass",
      "chemicals"
    ],
    "keywords": "生皮 牛皮 羊皮 盐藏 风干 hide curing",
    "related": [
      "K05-06",
      "K11-04"
    ],
    "flow": [
      [
        "识别皮种",
        "Identify hide"
      ],
      [
        "分级检查",
        "Grade"
      ],
      [
        "选择保存路线",
        "Choose curing"
      ]
    ],
    "sections": [
      {
        "title": [
          "生皮分级",
          "Hide grading"
        ],
        "text": [
          "牛皮面积大、厚度变化明显，羊山羊皮较薄且性质不同；查颈背腹部厚度、刀伤、虫孔、脱毛、黏滑及腐败迹象。必须来自检疫合格来源，接触生皮需防护，病死动物皮不处理。",
          "Cattle hides are large with variable thickness; sheep/goat skins are thinner with distinct properties. Inspect thickness zones, cuts, holes, hair slip, slime and decay. Use veterinary-cleared sources/PPE; do not handle unknown carcasses."
        ],
        "refs": [
          "k11_skin"
        ],
        "type": "route"
      },
      {
        "title": [
          "冷藏、盐藏和风干",
          "Chilling, salting and air curing"
        ],
        "text": [
          "及时送专业加工或冷藏；传统盐藏靠降低水分活度，风干需洁净通风架和均匀失水，避免折叠积湿及虫害。盐藏参数依皮种、温度、运输及专业工艺；保存不等于鞣制或消毒。含盐废液收集处理。",
          "Prompt professional processing or chilling; salting lowers water activity, air drying needs clean ventilated frames and even drying. Parameters depend on hide, temperature and transport. Curing is neither tanning nor disinfection; collect saline waste."
        ],
        "refs": [
          "k11_skin",
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "记录鲜重、保存方式、到货时间、面积、损伤等级；明显腐败拒收，不用浸水或香料掩盖。",
          "Log fresh mass, cure, transit, area and defect grade; reject decay rather than masking it."
        ],
        "refs": [
          "k11_skin"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "保存路线及缺陷",
          "Curing routes and defects"
        ],
        "text": [
          "FAO小反刍动物手册比较架上通风干燥与地面干燥，指出后者易褶皱、开裂及霉腐；盐藏与干燥属于临时保存，不是鞣制。记录皮种、有效面积、厚度、刀伤与保存时间，污染或病死来源拒收。实际盐耗及保存期取决于设施和经验证工艺。",
          "FAO's small-ruminant manual compares suspended air curing with ground drying, which can produce folds, cracks and deterioration. Salting/drying are temporary preservation, not tanning. Record species, usable area, thickness, cuts and curing time; reject unsafe origins. Salt use and holding times are process-specific."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d5"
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
                  "通风架",
                  "Air-curing frame"
                ],
                [
                  "四周通风、均匀干燥",
                  "Air circulation on both faces"
                ]
              ],
              [
                [
                  "盐藏",
                  "Salting"
                ],
                [
                  "排液、盐污染控制",
                  "Drainage and salt pollution control"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-05-process.svg",
            "alt": [
              "保存路线及缺陷",
              "Curing routes and defects"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-06",
    "title": [
      "生皮预处理",
      "Beamhouse preparation"
    ],
    "tech": [
      "biomass",
      "tools",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "water"
    ],
    "keywords": "浸水 去肉 脱毛 脱灰 软化 beamhouse",
    "related": [
      "K11-05",
      "K07-01",
      "K05-06"
    ],
    "flow": [
      [
        "检查保存皮",
        "Inspect cured hide"
      ],
      [
        "恢复含水去杂",
        "Rehydrate and clean"
      ],
      [
        "准备鞣制",
        "Prepare pelt"
      ]
    ],
    "sections": [
      {
        "title": [
          "浸水和去肉",
          "Soaking and fleshing"
        ],
        "text": [
          "盐藏皮在专业流程用适配水质恢复含水、除盐和污物，再用专用弧面支承及去肉设备去掉残脂肉，防破坏真皮。需分离废液和组织；家庭学习用已处理皮料或皮革边角料而非不明生皮。",
          "Professional soaking restores moisture/removes salt; suitable supports/fleshing equipment remove residual flesh/fat without damaging dermis. Separate effluent/tissue; learn with prepared hides or scraps, not unknown raw skins."
        ],
        "refs": [
          "k11_tan",
          "k11_history"
        ],
        "type": "route"
      },
      {
        "title": [
          "保毛、脱毛和软化",
          "Hair-on, unhairing and bating"
        ],
        "text": [
          "毛皮路线保留毛囊；皮革路线常需脱毛、去灰和酶软化，使胶原适于鞣液。工业碱、硫化物与酸接触可释放危险气体，必须由专业闭环工艺控制，不自行混配。",
          "Hair-on processing retains follicles; leather often needs unhairing, deliming and enzymatic bating to prepare collagen. Industrial alkali/sulfide contacting acid can release hazardous gas; use engineered processes, no improvised mixing."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量门槛",
          "Quality gate"
        ],
        "text": [
          "检查皮面完整、脂肉残留、毛根、均匀含水和厚度；后续鞣剂根据皮料与用途确定。",
          "Inspect grain integrity, residual flesh/fat, hair roots, uniform moisture and thickness; choose tannage by material and duty."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "制革前处理流程",
          "Beamhouse sequence"
        ],
        "text": [
          "现代制革的预处理先恢复含水与清洁，再去除不需要的组织、调节纤维结构，以利后续鞣剂进入。保毛与去毛路线分流；脱毛、去灰、软化不能互相替代。转鼓、去肉机、分流废水与职业防护属于专业设施，不以家庭试验替代。",
          "Modern beamhouse operations restore moisture and clean the material, remove unwanted tissue and prepare the fibre structure for tanning. Hair-on and hair-off routes diverge; unhairing, deliming and bating are distinct. Drums, fleshing machines, segregated effluent and worker protection require professional facilities."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d6",
          "k11_d8"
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
                  "浸水",
                  "Soaking"
                ],
                [
                  "恢复含水、去盐",
                  "Rehydrate, remove salt"
                ]
              ],
              [
                [
                  "去肉",
                  "Fleshing"
                ],
                [
                  "去除多余组织",
                  "Remove excess tissue"
                ]
              ],
              [
                [
                  "软化",
                  "Bating"
                ],
                [
                  "为鞣制准备纤维",
                  "Prepare fibres for tanning"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-06-process.svg",
            "alt": [
              "制革前处理流程",
              "Beamhouse sequence"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-07",
    "title": [
      "脂鞣、烟熏与传统软化",
      "Oil tanning and traditional softening"
    ],
    "tech": [
      "biomass",
      "textiles",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "chemicals"
    ],
    "keywords": "脂鞣 烟熏 揉皮 软化 chamois oil tanning",
    "related": [
      "K11-06",
      "K05-04",
      "K06-10"
    ],
    "flow": [
      [
        "选已预处理皮",
        "Choose prepared pelt"
      ],
      [
        "比较软化路线",
        "Compare softening"
      ],
      [
        "验证干湿性能",
        "Check wet/dry behavior"
      ]
    ],
    "sections": [
      {
        "title": [
          "脂鞣与机械软化",
          "Oil tannage and working"
        ],
        "text": [
          "传统油鞣利用特定油脂氧化产物与皮胶原作用；揉拉有助纤维束活动，单纯涂油或揉软并不等于稳定鞣制。工业麂皮等需适配油、氧化和洗涤条件。低风险练习采用已鞣皮进行拉伸、揉软和边角对比。",
          "Oil tanning uses oxidation products of suitable oils interacting with collagen; working mobilizes fibres, but oiling or rubbing alone is not stable tannage. Industrial chamois needs controlled oils/oxidation/washing. Practice on tanned scraps."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "烟处理的历史边界",
          "Historical smoke treatment"
        ],
        "text": [
          "传统软皮工艺中烟气成分可能改变皮的耐水和保存表现，具体方法、皮种和历史证据需逐案核实；烟熏不是灭菌或防水认证。禁止在室内或密闭空间烟熏皮料。",
          "Smoke constituents in some traditional dressing may change wet behavior and preservation; methods, species and historical evidence require case review. Smoking is neither sterilization nor waterproof certification; no indoor/enclosed smoking."
        ],
        "refs": [
          "k11_history",
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Checks"
        ],
        "text": [
          "比较同尺寸试片干湿弯折、吸水、干后硬化、破裂及气味；不用未验证软皮制作承重带或饮水容器。",
          "Compare bending wet/dry, uptake, hardening, cracks and odor on matched specimens; unqualified leather is not for load straps or drinking vessels."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "传统软皮路线的验证边界",
          "Validation of traditional soft leather"
        ],
        "text": [
          "机械揉软改变纤维束活动度，脂类与烟处理可能影响湿干循环表现。使用同源、已安全处理试片，在相同湿度下比较弯折、干后柔软度和尺寸变化；耐水需独立测试。尚未取得可定位考古实验数据，传统路线的效果不作定量断言。",
          "Mechanical working changes fibre mobility; oils and smoke may affect wet-dry behaviour. Compare safely processed matched samples under equal conditioning for flexing, softness and dimensions; water resistance requires separate testing. No located archaeological experiment data yet; do not quantify historical performance."
        ],
        "type": "knowledge",
        "refs": [
          "k11_tan",
          "k11_history"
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
                  "机械软化",
                  "Mechanical working"
                ],
                [
                  "手感与弯折",
                  "Hand and flex"
                ]
              ],
              [
                [
                  "脂/烟处理",
                  "Oil/smoke treatment"
                ],
                [
                  "湿干循环另验",
                  "Verify wet-dry cycling"
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": [
          "传统半鞣皮与实验研究",
          "Traditional semi-tanned skins and experimental research"
        ],
        "text": [
          "加拿大文物保护研究所图7、8记录半鞣皮制鞋及烟处理皮件。脂乳液与机械操作主要维持柔软性，不等于完全化学鞣制；烟与胶原相互作用可改善耐水性，但半鞣皮仍有水敏感风险。Radiocarbon 2023研究比较皮革处理及外源碳对测年的影响，不能将其结果当作耐水等级认证。",
          "CCI figures 7–8 document semi-tanned footwear and smoked skins. Fat emulsions and working primarily maintain flexibility, rather than necessarily producing full chemical tannage; smoke interaction with collagen can improve water resistance, but semi-tanned skins remain water-sensitive. The 2023 Radiocarbon study examines treatment and exogenous carbon in dating, not certified waterproof ratings."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d12",
          "k11_d13"
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K11-08",
    "title": [
      "植物鞣制",
      "Vegetable tanning"
    ],
    "tech": [
      "biomass",
      "chemistry",
      "textiles"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "water"
    ],
    "keywords": "植物鞣 单宁 栎树皮 五倍子 tannin vegetable tanning",
    "related": [
      "K05-05",
      "K11-06",
      "K11-10"
    ],
    "flow": [
      [
        "确认鞣质原料",
        "Verify tannin source"
      ],
      [
        "专业配液与渗透",
        "Control liquor and penetration"
      ],
      [
        "后整理和检验",
        "Finish and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "单宁来源与作用",
          "Tannin sources and action"
        ],
        "text": [
          "栎树皮、栗木、金合欢树皮或虫瘿等可提供不同水溶性多酚；与胶原相互作用提高稳定性。来源、萃取、有效鞣质和杂质需要检测；任意树皮浸液不是同等鞣液。",
          "Oak bark, chestnut wood, wattle bark or galls supply different soluble polyphenols interacting with collagen. Analyze source, extraction, active tannin and impurities; arbitrary bark liquor is not equivalent."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "浸鞣路线",
          "Vat tanning"
        ],
        "text": [
          "专业植物鞣常让已预处理皮依次接触不同浓度鞣液，控制渗透和结合，避免表层过快结合阻碍内部；厚皮所需时间受厚度、配液、温度和运动影响。工艺后水洗、适配加脂、干燥和整理；不承诺固定天数或树皮重量。",
          "Professional vegetable tannage often progresses through liquors of differing concentration, balancing penetration and fixation. Time depends on thickness, chemistry, temperature and movement. Follow with appropriate washing, fatliquoring, drying and finishing; no universal days or bark mass."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "收支",
          "Mass balance"
        ],
        "text": [
          "假设干基植物原料10 kg、提取液中实测可用鞣质1.5 kg，则回收15%；不能用总溶解固体替代鞣质分析。",
          "Hypothetical 10 kg dry bark yielding 1.5 kg measured active tannin gives 15%; total dissolved solids are not active tannin."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "鞣质来源与渗透检查",
          "Tannin sources and penetration"
        ],
        "text": [
          "植物鞣使用树皮、木材或果实中的有效鞣质；FAO历史报道展示传统盐藏及植物鞣的时间劳动成本，但单一工场不能代表通用周期。厚度、提取物组成和扩散决定工艺；用专业截面渗透检查及成品性能验证。单宁原料实际图鉴仍待补。",
          "Vegetable tanning uses effective tannins from bark, wood or fruit. An FAO historical report illustrates the labor and time of a traditional tannery, not a universal duration. Thickness, extract chemistry and diffusion matter; professional cross-section and product tests verify performance. Actual botanical specimen plates remain pending."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d7",
          "k11_d6"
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
                  "栎/栗/金合欢",
                  "Oak/chestnut/acacia"
                ],
                [
                  "物种和有效鞣质分析",
                  "Species and effective tannin assay"
                ]
              ],
              [
                [
                  "厚皮/薄皮",
                  "Thick/thin hides"
                ],
                [
                  "渗透距离与用途",
                  "Penetration distance and use"
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": [
          "鞣质植物分类与识别依据",
          "Tannin plants and identification references"
        ],
        "text": [
          "历史皮革鞣质研究表1区分黑荆树 Acacia mearnsii 的树皮缩合鞣质、欧洲栗 Castanea sativa 木材的水解型鞣质及栓皮栎 Quercus suber 内树皮的混合鞣质。Kew物种页提供学名、分布与参考图像入口；物种识别和鞣质分析必须分别验证。植物图像保留原站链接，不复制未授权图像。",
          "Table 1 of the historic leather tannin study distinguishes condensed tannins in Acacia mearnsii bark, hydrolysable tannins in Castanea sativa wood, and mixed tannins in Quercus suber inner bark. Kew species pages provide names, distribution and reference imagery. Verify taxonomy and tannin concentration independently. Link original images rather than copying unlicensed photographs."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d14",
          "k11_d15",
          "k11_d16",
          "k11_d17"
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K11-09",
    "title": [
      "铝盐及工业鞣制",
      "Alum and industrial tanning"
    ],
    "tech": [
      "chemistry",
      "industrychem",
      "biomass"
    ],
    "supply": [
      "chemicals",
      "biomass",
      "water"
    ],
    "keywords": "铝盐 明矾 铬鞣 铬三价 mineral tanning",
    "related": [
      "K11-06",
      "K11-08"
    ],
    "flow": [
      [
        "定义皮革性能",
        "Define performance"
      ],
      [
        "选择专业鞣剂",
        "Select tannage"
      ],
      [
        "处理废水并验收",
        "Treat effluent and qualify"
      ]
    ],
    "sections": [
      {
        "title": [
          "铝盐与植物路线",
          "Alum and vegetable routes"
        ],
        "text": [
          "传统铝盐处理可形成较白软皮，但水中稳定性依体系，部分铝鞣可逆；植物鞣适合部分厚实皮革，周期和资源不同。根据弯折、湿态、颜色及用途选合格商品皮，不用明矾简单浸泡代替完整鞣制。",
          "Traditional alum dressing can yield pale soft leather but wet stability varies and some is reversible. Vegetable tannage serves some firm leather with different time/resources. Choose qualified stock by flex, wet use and color, not a simple alum soak."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "工业铬鞣及替代",
          "Industrial chrome and alternatives"
        ],
        "text": [
          "三价铬鞣常用于鞋面等柔软皮革，需受控前处理、酸碱、铬结合及废水回收；无铬合成鞣剂和组合路线仍有独立环境及质量约束。六价铬风险须检测控制；不提供危险化学配液或家庭铬鞣方案。",
          "Cr(III) tannage often serves flexible upper leather, requiring controlled pretreatment, pH, fixation and effluent recovery. Chrome-free and combined systems have separate quality/environment constraints; control/test Cr(VI). No improvised chemical recipes."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "废物流",
          "Waste streams"
        ],
        "text": [
          "含铬、含硫化物、盐和有机负荷废水分类收集，专业处理；不得混入普通下水或农业灌溉。按目标市场检测成品及排放。",
          "Segregate chrome, sulfide, saline and organic effluents for treatment; not drains or irrigation. Test products/emissions to applicable requirements."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "鞣制路线与环境条件",
          "Tanning routes and environmental conditions"
        ],
        "text": [
          "植物鞣、铝盐处理、铬鞣与其他无铬体系使胶原稳定化的方式不同，实际湿态性能取决于配方与后整理。工业铬鞣需专业反应设备、药剂管理、废水分类和成品检测；无铬不表示无污染。依据LWG制造标准管理追溯、化学品及排放，不提供危险浴液参数。",
          "Vegetable, alum, chrome and other chrome-free systems differ in collagen stabilization and wet performance depends on process and finishing. Chrome tanning requires professional equipment, chemical control, effluent separation and testing; chrome-free does not mean pollution-free. LWG standards address traceability, chemicals and emissions."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d6",
          "k11_d8",
          "k11_d9"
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
                  "植物",
                  "Vegetable"
                ],
                [
                  "鞣质原料；有机负荷",
                  "Tannins; organic load"
                ]
              ],
              [
                [
                  "铝盐",
                  "Alum"
                ],
                [
                  "水稳定性依体系",
                  "Water stability process-specific"
                ]
              ],
              [
                [
                  "工业铬鞣",
                  "Industrial chrome"
                ],
                [
                  "铬控制与专业废水",
                  "Chromium control and professional treatment"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-09-process.svg",
            "alt": [
              "鞣制路线与环境条件",
              "Tanning routes and environmental conditions"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-10",
    "title": [
      "皮革后整理与用途",
      "Leather finishing and applications"
    ],
    "tech": [
      "tools",
      "textiles",
      "wood",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "machinery",
      "transport"
    ],
    "keywords": "皮革 加脂 干燥 拉伸 缝制 风箱 leather finishing",
    "related": [
      "K11-08",
      "K11-09",
      "K07-06",
      "K06-09"
    ],
    "flow": [
      [
        "按用途选皮",
        "Choose leather"
      ],
      [
        "裁切缝合",
        "Cut and sew"
      ],
      [
        "检验维修",
        "Inspect and maintain"
      ]
    ],
    "sections": [
      {
        "title": [
          "后整理",
          "Finishing"
        ],
        "text": [
          "鞣后依产品压水、整平、加脂、干燥及机械软化；染色、涂饰调节颜色、触感和耐污。湿干张力、厚度和胶原结构影响成品，不随意高温烘烤使其脆化。",
          "Post-tanning may include dewatering, setting, fatliquoring, drying and staking; dyes/coatings change color, feel and stain resistance. Tension, thickness and fibre structure matter; avoid uncontrolled overheating."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "皮件制造",
          "Leather articles"
        ],
        "text": [
          "轻型袋或鞋面样品按纸样划线、裁切、预打孔、用适配针线缝接，检查孔缘和接缝；风箱柔性腔需耐反复弯折及气密，传动带需强度及接头检验。承力、承压、防护和食品接触使用认证材料。",
          "For light bags or uppers use templates, cut, prepare holes and sew with compatible thread, checking seams. Bellows need flex fatigue and air tightness; belts need strength/termination tests. Rated safety, pressure and food use require qualified materials."
        ],
        "refs": [
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "裁切利用率",
          "Cutting yield"
        ],
        "text": [
          "假设2 m²皮面裁出1.4 m²合格件，面积利用率70%；不同部位强度与厚度不同，不能只追求最大面积。",
          "Hypothetical 2 m² yielding 1.4 m² accepted parts is 70% area utilization; account thickness and strength by location."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "后整理与用途验收",
          "Finishing and use qualification"
        ],
        "text": [
          "干燥、机械软化、表面处理和裁切应根据皮革用途组织；记录多点厚度、有效面积、接缝质量及规定的拉伸、撕裂或弯折检验。鞋面要求柔顺和耐弯折，传动带需额定强度、接头和尺寸稳定性，风箱需气密和循环耐久。不得用同一手感判定所有用途。",
          "Organize drying, mechanical softening, finishing and cutting by application. Record thickness, usable area, seam quality and specified tensile, tear or flex testing. Footwear needs flex, belts rated strength and dimensional stability, bellows airtightness and cycling durability; hand-feel is not a universal criterion."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d6",
          "k11_d9"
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
                  "鞋面",
                  "Footwear"
                ],
                [
                  "厚度、弯折、接缝",
                  "Thickness, flex, seam"
                ]
              ],
              [
                [
                  "风箱",
                  "Bellows"
                ],
                [
                  "气密、循环",
                  "Leak and cycle performance"
                ]
              ],
              [
                [
                  "带材",
                  "Belts"
                ],
                [
                  "额定强度、接头",
                  "Rated strength and joints"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k11-10-process.svg",
            "alt": [
              "后整理与用途验收",
              "Finishing and use qualification"
            ],
            "caption": [
              "工序或功能关系概念图，非施工尺寸图",
              "Conceptual process or functional diagram; not a construction drawing"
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
    "id": "K11-11",
    "title": [
      "骨角筋与其他动物材料",
      "Bone, horn, sinew and other materials"
    ],
    "tech": [
      "biomass",
      "tools",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "machinery"
    ],
    "keywords": "骨角筋 胶原 骨胶 筋腱 sinew horn bone",
    "related": [
      "K05-06",
      "K07-04",
      "K07-07",
      "K11-04"
    ],
    "flow": [
      [
        "分流组织",
        "Separate tissues"
      ],
      [
        "选择材料用途",
        "Choose duty"
      ],
      [
        "验收保存",
        "Inspect and store"
      ]
    ],
    "sections": [
      {
        "title": [
          "骨与角",
          "Bone and horn"
        ],
        "text": [
          "骨鹿角为矿物胶原复合，真角主要角蛋白；已合规清洁干燥的材料可按K07做锥、柄、装饰或小件。硬度、脆裂及组织方向不同，控制粉尘和锋利碎屑。",
          "Bone/antler are mineral-collagen composites; true horn mainly keratin. Clean qualified stock can serve K07 awls, handles and ornaments. Grain/brittleness differ; control dust/chips."
        ],
        "refs": [
          "k11_skin"
        ],
        "type": "route"
      },
      {
        "title": [
          "筋与胶原副产物",
          "Sinew and collagen streams"
        ],
        "text": [
          "已安全处理的筋腱纤维可作低负荷绑扎或缝合候选；皮骨胶原经专业加工得到动物胶。原料需卫生分流，不能把腐败骨皮直接煮制食品或胶，重要连接用合格材料。",
          "Processed sinew fibres may serve light bindings/sewing; collagen is professionally processed into animal glue. Separate sanitary streams; do not boil spoiled hides/bone for food/glue. Use rated critical connections."
        ],
        "refs": [
          "k11_skin",
          "k11_tan"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "检查污染、霉变、裂纹、含水与批次；同材料的化学或力学性能按实测而不是动物名称推断。",
          "Inspect contamination, mold, cracks, moisture and lot; measure chemistry/mechanics rather than infer from species alone."
        ],
        "refs": [
          "k11_skin"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "骨角筋的材料边界",
          "Bone, horn and tendon distinctions"
        ],
        "text": [
          "骨含矿物与胶原复合结构，角主要为角蛋白，筋以定向胶原纤维为主，不能使用同样的热湿处理或强度数据。清洁、合法、可追溯的副产品按用途分级；骨角工具与木石替代比较硬度、韧性和加工性，胶原黏结材料参见K07。具体考古器物和材料试验尚待补。",
          "Bone combines mineral and collagen, horn is largely keratin, and tendon has oriented collagen fibres; their thermal and mechanical data are not interchangeable. Grade clean legal traceable byproducts by purpose; compare tool alternatives for hardness, toughness and workability, and see K07 for collagen adhesives. Specific artifact and material tests remain pending."
        ],
        "type": "knowledge",
        "refs": [
          "k11_skin",
          "k11_tan"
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
                  "骨",
                  "Bone"
                ],
                [
                  "刚性、裂纹检查",
                  "Rigidity, crack check"
                ]
              ],
              [
                [
                  "角",
                  "Horn"
                ],
                [
                  "角蛋白、方向与湿热",
                  "Keratin, orientation and moisture/heat"
                ]
              ],
              [
                [
                  "筋",
                  "Tendon"
                ],
                [
                  "纤维方向、来源卫生",
                  "Fibre orientation and source hygiene"
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": [
          "器物与纤维材料实证",
          "Artifact and fibre-material evidence"
        ],
        "text": [
          "大英博物馆伊斯兰艺术馆RRM168568为车削、穿孔骨质纺轮，证明骨料可用于纺纱工具；历史考古学会资料将鹿角与骨的矿物—胶原组成及加工用途区分。加拿大文保研究所图6记录20世纪初白令海海兽肠膜衣与筋线，说明筋线实际缝接用途。馆藏用途不提供承载强度，材料性能需检验。",
          "British Museum object RRM168568 is a turned and perforated bone spindle-whorl, demonstrating bone use in textile tools. SHA conservation guidance compares mineral/collagen bone and antler materials. CCI figure 6 records an early-20th-century Bering Sea gut-skin parka sewn with sinew. Artifact use does not establish load ratings; test material properties."
        ],
        "type": "knowledge",
        "refs": [
          "k11_d18",
          "k11_d19",
          "k11_d12"
        ]
      }
    ],
    "reviewed": "2026-12-03"
  }
];
