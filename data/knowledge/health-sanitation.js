// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const healthSources = {
  "k22_water": [
    "WHO Drinking-water",
    "https://www.who.int/news-room/fact-sheets/detail/drinking-water/"
  ],
  "k22_hands": [
    "CDC About Handwashing",
    "https://www.cdc.gov/clean-hands/about/index.html"
  ],
  "k22_safe": [
    "WHO Five keys",
    "https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food/"
  ],
  "k22_first": [
    "IFRC International First Aid Guidelines 2025",
    "https://www.ifrc.org/document/ifrc-international-first-aid-resuscitation-and-education-guidelines-2025"
  ],
  "k22_ipc": [
    "CDC Core Infection Prevention and Control",
    "https://www.cdc.gov/infection-control/hcp/core-practices/index.html"
  ],
  "k22_sterile": [
    "CDC Disinfection and Sterilization",
    "https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/"
  ],
  "k22_waste": [
    "WHO Health-care waste",
    "https://www.who.int/news-room/fact-sheets/detail/health-care-waste"
  ],
  "k22_med": [
    "WHO Essential medicines",
    "https://www.who.int/news-room/fact-sheets/detail/essential-medicines"
  ],
  "k22_vax": [
    "WHO What is vaccination",
    "https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination"
  ],
  "k22_uhc": [
    "WHO Universal Health Coverage",
    "https://www.who.int/news-room/questions-and-answers/item/q-a-universal-health-coverage"
  ],
  "k22_d1": [
    "MedlinePlus: vital signs",
    "https://www.medlineplus.gov/ency/article/002341.htm"
  ],
  "k22_d2": [
    "WHO healthy diet",
    "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
  ],
  "k22_d3": [
    "WHO/UNICEF JMP health facility WASH report, 2015–2025",
    "https://www.who.int/publications/m/item/progress-on-water--sanitation--hygiene--environmental-cleaning-and-waste-management-in-health-care-facilities-2015-2025"
  ],
  "k22_d4": [
    "WHO sanitation",
    "https://www.who.int/news-room/fact-sheets/detail/sanitation"
  ],
  "k22_d5": [
    "CDC standard precautions",
    "https://www.cdc.gov/infection-control/hcp/basics/standard-precautions.html"
  ],
  "k22_d6": [
    "CDC transmission-based precautions",
    "https://www.cdc.gov/infection-control/hcp/basics/transmission-based-precautions.html"
  ],
  "k22_d7": [
    "WHO Basic Emergency Care programme",
    "https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/bec"
  ],
  "k22_d8": [
    "NCCIH herb-drug interactions",
    "https://www.nccih.nih.gov/health/providers/digest/herb-drug-interactions-science"
  ],
  "k22_d9": [
    "CDC steam sterilization guidance",
    "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/steam-sterilization.html"
  ],
  "k22_d10": [
    "CDC disinfection/sterilization recommendations",
    "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html"
  ],
  "k22_d11": [
    "WHO laboratory quality stepwise implementation",
    "https://extranet.who.int/lqsi/content/homepage"
  ],
  "k22_d12": [
    "WHO pharmaceutical quality assurance, GMP compendium, 10th ed.",
    "https://www.who.int/publications/i/item/9789240086081"
  ],
  "k22_d13": [
    "WHO vaccine supply chain",
    "https://www.who.int/teams/immunization-vaccines-and-biologicals/essential-programme-on-immunization/supply-chain"
  ],
  "k22_d14": [
    "WHO vaccine controlled temperature chain",
    "https://www.who.int/teams/immunization-vaccines-and-biologicals/essential-programme-on-immunization/supply-chain/controlled-temperature-chain-%28ctc%29"
  ],
  "k22_d15": [
    "WHO Global Health Estimates",
    "https://www.who.int/data/global-health-estimates"
  ],
  "k22_d16": [
    "WHO UHC fact sheet",
    "https://www.who.int/news-room/fact-sheets/detail/universal-health-coverage-%28uhc%29"
  ]
};
export const healthKnowledge = [
  {
    "id": "K22-01",
    "title": [
      "基础人体与健康",
      "Human body and basic health"
    ],
    "tech": [
      "farm",
      "measurement",
      "water"
    ],
    "supply": [
      "health",
      "food",
      "water"
    ],
    "keywords": "营养 体温 脱水 感染 创伤 health",
    "related": [
      "K13-01",
      "K18-05"
    ],
    "flow": [
      [
        "观察健康状况",
        "Observe health"
      ],
      [
        "记录变化",
        "Log changes"
      ],
      [
        "寻求适当医疗",
        "Seek care"
      ]
    ],
    "sections": [
      {
        "title": [
          "健康基础",
          "Health foundations"
        ],
        "text": [
          "充足安全水、均衡营养、休息、适宜温度及卫生是基本条件。体温、呼吸、意识、体重变化等可提供线索但不是诊断；按适用方法测量并记录趋势。",
          "Safe water, balanced nutrition, rest, thermal comfort and hygiene are foundations. Temperature, breathing, consciousness and weight changes are clues, not diagnoses; measure appropriately and log trends."
        ],
        "refs": [
          "k22_water",
          "k22_uhc"
        ],
        "type": "route"
      },
      {
        "title": [
          "感染与创伤",
          "Infection and injury"
        ],
        "text": [
          "感染、外伤、脱水和热冷应激可能出现重叠症状；严重呼吸困难、意识改变、大出血等需紧急救治，不以草药、单次体温或家用检测替代。",
          "Infection, injury, dehydration and thermal stress can overlap. Severe breathing problems, altered consciousness or major bleeding require emergency care, not herbs or one measurement."
        ],
        "refs": [
          "k22_first"
        ],
        "type": "route"
      },
      {
        "title": [
          "公共健康记录",
          "Population record"
        ],
        "text": [
          "分别统计发病、死亡、营养及医疗可达性，并按年龄与时间范围定义分母；不根据个体症状推断群体疾病率。",
          "Track incidence, deaths, nutrition and access with age/time denominators; individual symptoms do not establish population rates."
        ],
        "refs": [
          "k22_uhc"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "体征测量及解释",
          "Vital signs and interpretation"
        ],
        "text": [
          "MedlinePlus列出健康成人静息脉搏参考范围60–100次/min；年龄、运动、发热和药物均影响读数，不能将此值用于所有人。体温需记录测量部位和仪器，血压需适配袖带和规范测量。营养状态、感染症状与体征分别记录，异常或持续症状由专业人员评估。",
          "MedlinePlus lists 60–100 beats/min as an adult resting pulse reference; age, activity, fever and drugs alter readings. Record temperature site and instrument; use appropriate blood-pressure cuffs and technique. Record nutrition, symptoms and vital signs separately; persistent or concerning abnormalities require professional assessment."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d1",
          "k22_d2"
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
                  "脉搏",
                  "Pulse"
                ],
                [
                  "频率、节律、静息条件",
                  "Rate, rhythm, rest"
                ]
              ],
              [
                [
                  "体温",
                  "Temperature"
                ],
                [
                  "部位与方法",
                  "Site and method"
                ]
              ],
              [
                [
                  "营养",
                  "Nutrition"
                ],
                [
                  "饮食、体重趋势、必要检验",
                  "Diet, weight trends, relevant tests"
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
    "id": "K22-02",
    "title": [
      "饮水与个人卫生",
      "Drinking water and personal hygiene"
    ],
    "tech": [
      "water",
      "chemistry",
      "tools"
    ],
    "supply": [
      "water",
      "health",
      "food"
    ],
    "keywords": "洗手 肥皂 饮水 卫生 handwashing hygiene",
    "related": [
      "K02-08",
      "K13-11"
    ],
    "flow": [
      [
        "确保安全水",
        "Secure safe water"
      ],
      [
        "设置洗手点",
        "Set handwashing"
      ],
      [
        "维持卫生",
        "Maintain hygiene"
      ]
    ],
    "sections": [
      {
        "title": [
          "低设备卫生",
          "Low-equipment hygiene"
        ],
        "text": [
          "安全水配有盖容器和不回流取水口，避免手或杯反复浸入。CDC建议用清洁流动水和肥皂洗手，揉搓至少20秒、冲洗、清洁干燥；便后、备餐前、生食处理后尤其重要。临时水桶可设适配龙头并收集排水。",
          "Store safe water covered with non-backflow dispensing; avoid dipping hands/cups. CDC recommends clean running water and soap, scrub ≥20 seconds, rinse and dry; especially after toilets and before food. Temporary jug stations need suitable tap/drainage."
        ],
        "refs": [
          "k22_hands",
          "k22_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代个人防护",
          "Modern personal protection"
        ],
        "text": [
          "无肥皂水时适用至少60%酒精免洗产品（按说明）；明显脏污优先洗手。按活动采用适配手套、呼吸防护、眼部防护，手套不能替代洗手。",
          "If soap/water unavailable, use suitable ≥60% alcohol sanitizer as directed; wash visibly dirty hands. Use task-specific gloves/respiratory/eye protection; gloves do not replace hand hygiene."
        ],
        "refs": [
          "k22_hands",
          "k22_ipc"
        ],
        "type": "route"
      },
      {
        "title": [
          "检查",
          "Checks"
        ],
        "text": [
          "饮水净化详见K02，手卫生站检查水、肥皂、排水和维护；不凭清澈认定安全。",
          "See K02 for water treatment; check station water, soap, drainage and upkeep, not clarity as safety."
        ],
        "refs": [
          "k22_water"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "水、洗手与可达性",
          "Water, hand hygiene and access"
        ],
        "text": [
          "安全饮水链从受保护水源、适用处理到洁净储存与分配，按K02验证。洗手设施须有水、肥皂、排水及维护责任，不以安装数量代替实际可用性。WHO/UNICEF JMP 2015–2025医疗机构报告将水、卫生、个人卫生、环境清洁和废物服务分别统计。",
          "Safe water requires protected source, suitable treatment, clean storage and distribution, verified under K02. Handwashing stations need water, soap, drainage and maintenance, not merely installed fixtures. WHO/UNICEF's 2015–2025 facility report separates water, sanitation, hygiene, cleaning and waste services."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d3",
          "k22_d5"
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
                  "供水",
                  "Water"
                ],
                [
                  "水源、水质及中断记录",
                  "Source, quality, interruptions"
                ]
              ],
              [
                [
                  "洗手",
                  "Handwashing"
                ],
                [
                  "水、肥皂、排水、可达",
                  "Water, soap, drainage, access"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-02-process.svg",
            "alt": [
              "水、洗手与可达性",
              "Water, hand hygiene and access"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-03",
    "title": [
      "环境卫生",
      "Environmental sanitation"
    ],
    "tech": [
      "water",
      "ceramic",
      "wood",
      "chemistry"
    ],
    "supply": [
      "health",
      "water",
      "construction"
    ],
    "keywords": "厕所 污水 垃圾 通风 蚊虫 sanitation",
    "related": [
      "K02-08",
      "K01-08",
      "K22-02"
    ],
    "flow": [
      [
        "分离污染源",
        "Separate sources"
      ],
      [
        "设置卫生设施",
        "Provide sanitation"
      ],
      [
        "监测运行",
        "Monitor operation"
      ]
    ],
    "sections": [
      {
        "title": [
          "排泄物与安全水分离",
          "Excreta and safe water separation"
        ],
        "text": [
          "厕所、储污及处置路线依据地下水、洪水和土壤渗透及当地规范选址；简易厕所需安全封闭、洗手、清运及处理，不能直接排入水源。密闭污水系统需专业通风和维护，禁止进入未知气体空间。",
          "Site toilets/storage/treatment according to groundwater, flooding, infiltration and local standards. Basic facilities need containment, handwashing and safe removal/treatment, not discharge into water. Engineered systems need ventilation/maintenance; avoid confined spaces."
        ],
        "refs": [
          "k22_water",
          "k22_waste"
        ],
        "type": "route"
      },
      {
        "title": [
          "垃圾、媒介与空气",
          "Waste, vectors and air"
        ],
        "text": [
          "分离食物残渣、普通垃圾、锐器、医疗及危险废物；及时覆盖清运，消除积水和虫鼠食源，采用适配屏障。居住空间通风、燃烧设备独立排烟，避免室内烟气；医疗废物专业处理。",
          "Separate food scraps, ordinary waste, sharps, medical and hazardous waste; cover/remove, eliminate standing water and pest food, use barriers. Ventilate homes and vent combustion; medical waste needs qualified treatment."
        ],
        "refs": [
          "k22_waste",
          "k22_ipc"
        ],
        "type": "route"
      },
      {
        "title": [
          "检查",
          "Checks"
        ],
        "text": [
          "记录安全厕所、排水、垃圾收集覆盖及故障；污染监测以检测和现场检查为准。",
          "Record safe toilets, drainage, collection coverage and faults; use tests/inspection for pollution."
        ],
        "refs": [
          "k22_water",
          "k22_waste"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "卫生系统边界",
          "Sanitation system boundaries"
        ],
        "text": [
          "WHO指出卫生设施须安全管理排泄物，避免污染水、食物和生活环境。旱厕、化粪设施、管网与集中处理的工程前提不同；按地下水、洪涝、人口密度、土地和运维能力选择。生活垃圾、医疗锐器和感染性废物独立分类，专业收集处置。",
          "WHO sanitation guidance emphasizes safe excreta management to protect water, food and surroundings. Dry toilets, septic systems and sewered treatment need different conditions; consider groundwater, floods, density, land and operations. Separate household waste, sharps and infectious healthcare waste for appropriate disposal."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d4",
          "k22_d3"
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
                  "分散旱式",
                  "Dry decentralized"
                ],
                [
                  "当地土水条件、清掏与维护",
                  "Local soil/water, emptying, maintenance"
                ]
              ],
              [
                [
                  "水冲及管网",
                  "Waterborne"
                ],
                [
                  "供水、排污、处理与监测",
                  "Water, conveyance, treatment, monitoring"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-03-process.svg",
            "alt": [
              "卫生系统边界",
              "Sanitation system boundaries"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-04",
    "title": [
      "疾病传播与预防",
      "Disease transmission and prevention"
    ],
    "tech": [
      "measurement",
      "water",
      "chemistry"
    ],
    "supply": [
      "health",
      "water",
      "food"
    ],
    "keywords": "接触 空气 飞沫 媒介 隔离 疫病 transmission",
    "related": [
      "K22-02",
      "K22-03"
    ],
    "flow": [
      [
        "识别传播方式",
        "Identify transmission"
      ],
      [
        "分层防护",
        "Layer controls"
      ],
      [
        "监测及报告",
        "Monitor and report"
      ]
    ],
    "sections": [
      {
        "title": [
          "传播链",
          "Transmission chains"
        ],
        "text": [
          "病原可通过食水、接触、空气及媒介等传播，具体依病原和环境；洁净水、手卫生、通风、适配防护和病媒管理分别阻断不同环节。不能用一种消毒方式应付所有病原。",
          "Pathogens may spread via food/water, contact, air and vectors depending on agent/environment. Safe water, hands, ventilation, suitable protection and vector control interrupt different links; no universal disinfectant."
        ],
        "refs": [
          "k22_ipc",
          "k22_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "疾病识别和隔离",
          "Recognition and isolation"
        ],
        "text": [
          "疑似传染病依据当地卫生部门建议检测、减少接触、适当隔离和求诊；医疗设施按标准及传播途径采取措施，疫苗按适用计划接种。不得自行培养病原或用未经验证药方防治。",
          "Follow public-health guidance for testing, reduced contact, isolation and care. Facilities use standard and transmission-based precautions; vaccinate as recommended. Do not culture pathogens or use unvalidated remedies."
        ],
        "refs": [
          "k22_ipc",
          "k22_vax"
        ],
        "type": "route"
      },
      {
        "title": [
          "监测",
          "Monitoring"
        ],
        "text": [
          "记录病例定义、发病时间、暴露和检测口径；保护个人隐私，及时向适用卫生机构报告。",
          "Document case definitions, onset, exposure and testing basis; protect privacy and report as required."
        ],
        "refs": [
          "k22_ipc"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "感染传播链及屏障",
          "Transmission chain and barriers"
        ],
        "text": [
          "感染风险由病原来源、传播途径和易感者等环节组成。CDC医疗环境要求对所有患者实施标准预防，并对特定传播风险叠加相应防护。手卫生、通风、隔离、食品和水卫生、疫苗各针对不同环节，效果取决于病原及执行，不设统一百分比。",
          "Risk depends on source, transmission route and susceptible hosts. CDC healthcare guidance applies standard precautions to all patients, with additional route-specific precautions where indicated. Hand hygiene, ventilation, isolation, safe food/water and vaccines interrupt different links; effectiveness is pathogen- and implementation-specific."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d5",
          "k22_d6"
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
                  "接触",
                  "Contact"
                ],
                [
                  "手卫生、表面管理",
                  "Hand hygiene, surface management"
                ]
              ],
              [
                [
                  "呼吸传播",
                  "Respiratory"
                ],
                [
                  "适用通风、隔离与防护",
                  "Appropriate ventilation, isolation, protection"
                ]
              ],
              [
                [
                  "粪口",
                  "Fecal-oral"
                ],
                [
                  "水、食品、排泄物管理",
                  "Water, food, excreta management"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-04-process.svg",
            "alt": [
              "感染传播链及屏障",
              "Transmission chain and barriers"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-05",
    "title": [
      "急救与医疗服务条件",
      "First aid and medical service"
    ],
    "tech": [
      "tools",
      "water",
      "textiles",
      "measurement"
    ],
    "supply": [
      "health",
      "transport",
      "machinery"
    ],
    "keywords": "急救 复苏 出血 转运 emergency first aid",
    "related": [
      "K22-01",
      "K12-07"
    ],
    "flow": [
      [
        "确认现场安全",
        "Check scene safety"
      ],
      [
        "呼叫专业救援",
        "Call emergency help"
      ],
      [
        "提供适当急救",
        "Give appropriate aid"
      ]
    ],
    "sections": [
      {
        "title": [
          "急救原则",
          "First aid principles"
        ],
        "text": [
          "确保现场安全，呼叫当地急救，按调度指导处理。严重外出血可用清洁敷料直接持续压迫；无反应且无正常呼吸时按急救调度/受训程序实施CPR并使用可用AED。非受训者不进行侵入操作或自行给药。",
          "Ensure scene safety, call local emergency services and follow dispatcher guidance. Major external bleeding: direct sustained pressure with clean dressing. Unresponsive with abnormal/no breathing: dispatcher/training-guided CPR and available AED. No untrained invasive procedures or medication."
        ],
        "refs": [
          "k22_first"
        ],
        "type": "route"
      },
      {
        "title": [
          "服务体系与转运",
          "Service and transport"
        ],
        "text": [
          "建立基本急救包、通信、训练人员、可通行道路和转诊机构；记录病情变化与已做措施。疑似脊柱、严重创伤等按救援指导，除直接危险外避免不必要移动。",
          "Provide kits, communications, trained staff, access roads and referral facilities; log changes/actions. For suspected spinal or major trauma follow rescue guidance, avoiding unnecessary movement unless immediate danger."
        ],
        "refs": [
          "k22_first",
          "k22_uhc"
        ],
        "type": "route"
      },
      {
        "title": [
          "前置条件",
          "Prerequisites"
        ],
        "text": [
          "急救课程与实践训练由合格机构组织；本条不提供复杂诊疗技术、药物剂量或专业操作资格。",
          "Use qualified first-aid training; this entry does not confer clinical/procedural competence or medication dosing."
        ],
        "refs": [
          "k22_first"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "急救服务链与职责",
          "Emergency service chain and roles"
        ],
        "text": [
          "WHO BEC面向第一接触医护人员，强调系统评估、及时处置和转诊。社区急救建设需通信、受训人员、合适急救器材、交通与接收机构；现场先确保安全并呼叫当地急救服务。医疗操作以受训资质及当地规范为限，不自制侵入器械。",
          "WHO BEC is for first-contact health workers and emphasizes systematic assessment, timely care and referral. Community systems need communication, trained responders, appropriate supplies, transport and receiving facilities. Ensure scene safety and contact local emergency services. Clinical interventions require training and applicable protocols."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d7"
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
                  "现场",
                  "Scene"
                ],
                [
                  "安全、呼救、受训帮助",
                  "Safety, call, trained aid"
                ]
              ],
              [
                [
                  "转运",
                  "Transport"
                ],
                [
                  "通信、接收能力",
                  "Communication and destination capacity"
                ]
              ],
              [
                [
                  "机构",
                  "Facility"
                ],
                [
                  "专业人员、设备、记录",
                  "Staff, equipment, records"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-05-process.svg",
            "alt": [
              "急救服务链与职责",
              "Emergency service chain and roles"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-06",
    "title": [
      "药物与药材知识",
      "Medicines and medicinal materials"
    ],
    "tech": [
      "biomass",
      "chemistry",
      "measurement"
    ],
    "supply": [
      "health",
      "chemicals"
    ],
    "keywords": "药物 药材 剂量 证据 毒性 medicine",
    "related": [
      "K05-07",
      "K22-01"
    ],
    "flow": [
      [
        "确认疾病与证据",
        "Establish indication"
      ],
      [
        "选合规药品",
        "Select qualified product"
      ],
      [
        "专业使用监测",
        "Use and monitor"
      ]
    ],
    "sections": [
      {
        "title": [
          "药材识别与药品证据",
          "Plant identification and medicine evidence"
        ],
        "text": [
          "植物物种、部位、加工、成分及污染会改变作用；历史用药不等于现代有效性。优先有质量和临床证据的合规药品，药材按专业鉴定及适用药典，不采食或煎煮未知材料。",
          "Species, part, preparation, chemistry and contamination change effects; historical use is not clinical proof. Prefer qualified evidence-based medicines and professional botanical/pharmacopoeial identification, not unknown preparations."
        ],
        "refs": [
          "k22_med"
        ],
        "type": "route"
      },
      {
        "title": [
          "药品获得与使用",
          "Acquisition and use"
        ],
        "text": [
          "WHO基本药物清单为各国制定清单提供参考，不是个人处方。按专业诊断、药品标签、相互作用、禁忌及储藏要求使用；抗菌药、麻醉及其他处方药需依法由专业人员管理。",
          "WHO essential medicines list guides national lists, not individual prescriptions. Follow clinical indication, label, interactions, contraindications and storage; prescription medicines require appropriate professional management."
        ],
        "refs": [
          "k22_med"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Checks"
        ],
        "text": [
          "核对生产者、批次、有效期、保存和监管状态，异常向药师或医生咨询；不自制危险药品。",
          "Check manufacturer, lot, expiry, storage and regulatory status; seek pharmacist/clinician advice for discrepancies; no improvised dangerous medicines."
        ],
        "refs": [
          "k22_med"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "药物识别及证据等级",
          "Medicine identification and evidence"
        ],
        "text": [
          "药材应记录拉丁学名、部位、批次、鉴定及污染物检查；药品另核对有效成分、剂型、批准信息与有效期。传统用途不等于临床疗效，体外、动物、临床研究和监管审查不可混同。NCCIH指出草药与药物相互作用证据强弱不同；未经专业确认不得作为自行配药依据。",
          "Record botanical name, part, batch, identity and contaminant tests; for medicines verify active ingredient, dosage form, authorization and expiry. Traditional use is not clinical efficacy; distinguish in-vitro, animal, clinical and regulatory evidence. NCCIH describes varying evidence for herb–drug interactions; do not use this as a self-compounding guide."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d8",
          "k22_d12"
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
                  "来源",
                  "Identity"
                ],
                [
                  "物种/有效成分及批号",
                  "Species/ingredient and lot"
                ]
              ],
              [
                [
                  "证据",
                  "Evidence"
                ],
                [
                  "适应证、研究质量、监管",
                  "Indication, study quality, authorization"
                ]
              ],
              [
                [
                  "风险",
                  "Risk"
                ],
                [
                  "相互作用、污染、误用",
                  "Interactions, contamination, misuse"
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
    "id": "K22-07",
    "title": [
      "消毒、灭菌与无菌技术",
      "Disinfection and sterilization"
    ],
    "tech": [
      "water",
      "chemistry",
      "fire",
      "measurement"
    ],
    "supply": [
      "health",
      "water",
      "chemicals",
      "power"
    ],
    "keywords": "清洁 消毒 灭菌 蒸汽 高压灭菌 sterilization",
    "related": [
      "K22-02",
      "K22-04",
      "K06-08"
    ],
    "flow": [
      [
        "先清洁",
        "Clean first"
      ],
      [
        "按风险选择处理",
        "Choose risk-based process"
      ],
      [
        "验证及保存",
        "Validate and store"
      ]
    ],
    "sections": [
      {
        "title": [
          "清洁、消毒、灭菌",
          "Cleaning, disinfection, sterilization"
        ],
        "text": [
          "清洁去污为后续处理基础；消毒降低许多病原，灭菌在经验证过程中处理包括芽孢在内的活微生物。按物品接触完整皮肤、黏膜或无菌组织的风险分级；家庭清洁不能替代医疗器械灭菌。",
          "Cleaning removes soil before processing; disinfection inactivates many pathogens; validated sterilization addresses viable organisms including spores. Select by intact skin, mucosa or sterile tissue contact. Household cleaning is not medical sterilization."
        ],
        "refs": [
          "k22_sterile"
        ],
        "type": "route"
      },
      {
        "title": [
          "物理与化学处理",
          "Physical and chemical processing"
        ],
        "text": [
          "适配医疗蒸汽灭菌器、低温系统或登记消毒剂按厂家及医疗规范使用；验证时间温度、化学/生物指示及包装完整性。禁止自制高压灭菌器或混合漂白剂、酸及其他清洁剂。",
          "Use compatible validated steam/low-temperature systems or registered disinfectants per manufacturer/clinical guidance. Verify time/temp, chemical/biological indicators and packaging. No improvised pressure sterilizer or mixing bleach with acids/cleaners."
        ],
        "refs": [
          "k22_sterile",
          "k22_ipc"
        ],
        "type": "route"
      },
      {
        "title": [
          "记录",
          "Records"
        ],
        "text": [
          "记录批次、设备维护、验证结果、失败隔离及重新处理；沸水处理不能无条件保证医疗无菌。",
          "Record lot, maintenance, validation, failure quarantine/reprocessing; boiling alone cannot guarantee medical sterility."
        ],
        "refs": [
          "k22_sterile"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "消毒与灭菌质量关口",
          "Disinfection and sterilization quality gates"
        ],
        "text": [
          "清洁先去除污物，消毒与灭菌按器械用途及材料选择。蒸汽灭菌依饱和蒸汽、温度、时间、装载及排气条件，不能把锅内沸水视为已验证灭菌。CDC要求机械、化学和生物指示监测，失败负载依机构程序隔离、调查及重处理。",
          "Cleaning removes soil before appropriate disinfection or sterilization. Steam sterilization depends on saturated steam, temperature, time, loading and air removal; boiling water is not validated sterilization. CDC requires mechanical, chemical and biological monitoring, with failed loads quarantined, investigated and reprocessed under facility procedures."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d9",
          "k22_d10"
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
                  "物理记录",
                  "Mechanical"
                ],
                [
                  "时间温度压力",
                  "Time, temperature, pressure"
                ]
              ],
              [
                [
                  "化学指示",
                  "Chemical"
                ],
                [
                  "接触条件指示",
                  "Exposure indicator"
                ]
              ],
              [
                [
                  "生物指示",
                  "Biological"
                ],
                [
                  "适用指示物及验证",
                  "Appropriate indicator and validation"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-07-process.svg",
            "alt": [
              "消毒与灭菌质量关口",
              "Disinfection and sterilization quality gates"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-08",
    "title": [
      "医疗器械与检测",
      "Medical instruments and diagnostics"
    ],
    "tech": [
      "measurement",
      "optics",
      "electronics",
      "electricity"
    ],
    "supply": [
      "health",
      "machinery",
      "electronics",
      "power"
    ],
    "keywords": "体温计 血压计 显微镜 检测 成像 diagnostics",
    "related": [
      "K18-05",
      "K22-05",
      "K22-07"
    ],
    "flow": [
      [
        "定义临床用途",
        "Define indication"
      ],
      [
        "选合规仪器",
        "Choose device"
      ],
      [
        "校准及质量控制",
        "Calibrate and control"
      ]
    ],
    "sections": [
      {
        "title": [
          "基础器械",
          "Basic instruments"
        ],
        "text": [
          "体温计、血压计、称重及观察器具需要适用量程和校准、正确测量方法。显微镜提供放大观察但不能仅据形态诊断；检验需合格采样、试剂、对照和专业解释。",
          "Thermometers, BP cuffs, scales and observation tools need appropriate range/calibration and technique. Microscopy magnifies but morphology alone is not diagnosis. Tests need qualified sampling, reagents, controls and interpretation."
        ],
        "refs": [
          "k22_uhc",
          "k22_ipc"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代成像与检测链",
          "Modern imaging and testing"
        ],
        "text": [
          "超声、X射线、CT及实验室分析依不同传感、光学、电源、屏蔽、质量控制和培训；辐射、无菌及临床使用由专业设施。选型考虑耗材、维护、供电、转诊及废物。",
          "Ultrasound, X-ray, CT and lab systems need distinct sensors, optics, power, shielding, QC and training; radiation/sterile/clinical use requires qualified facilities. Account consumables, maintenance, power, referral and waste."
        ],
        "refs": [
          "k22_uhc",
          "k22_waste"
        ],
        "type": "route"
      },
      {
        "title": [
          "验证",
          "Validation"
        ],
        "text": [
          "区分筛查、确认诊断、灵敏度和特异度；设备读数非自行治疗依据。",
          "Distinguish screening and confirmation, sensitivity/specificity; device readings alone do not direct self-treatment."
        ],
        "refs": [
          "k22_uhc"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "检测链与质量管理",
          "Diagnostic chain and quality management"
        ],
        "text": [
          "医学检测区分样品采集、保存运输、分析及结果报告。显微镜依光学与制样，生化检测依反应和校准，影像设备依专用物理信号；每种系统需适用供电、清洁、试剂、维护和受训人员。WHO LQSI提供面向ISO 15189的质量体系实施路径；设备自检不能替代质量控制与专业解释。",
          "Diagnostic workflows separate collection, transport, analysis and reporting. Microscopy needs optics and preparation; biochemical testing needs reactions/calibration; imaging uses modality-specific signals. Systems require suitable power, hygiene, reagents, service and trained staff. WHO LQSI supports ISO 15189 quality management; self-tests do not replace QC or professional interpretation."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d11"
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
                  "显微",
                  "Microscopy"
                ],
                [
                  "光学、制样和质量检查",
                  "Optics, preparation, QC"
                ]
              ],
              [
                [
                  "化验",
                  "Laboratory assays"
                ],
                [
                  "试剂、校准和对照",
                  "Reagents, calibration, controls"
                ]
              ],
              [
                [
                  "影像",
                  "Imaging"
                ],
                [
                  "专用设备、屏蔽和人员",
                  "Dedicated equipment, protection, staff"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-08-process.svg",
            "alt": [
              "检测链与质量管理",
              "Diagnostic chain and quality management"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-09",
    "title": [
      "疫苗、药品与医疗工业",
      "Vaccines, medicines and medical industry"
    ],
    "tech": [
      "chemistry",
      "industrychem",
      "measurement",
      "electricity"
    ],
    "supply": [
      "health",
      "chemicals",
      "power",
      "machinery"
    ],
    "keywords": "疫苗 药品 GMP 冷链 医疗工业 vaccines",
    "related": [
      "K22-06",
      "K22-07",
      "K22-08"
    ],
    "flow": [
      [
        "研发与临床评价",
        "Develop and evaluate"
      ],
      [
        "合规生产检测",
        "Manufacture and test"
      ],
      [
        "冷链及监测",
        "Distribute and monitor"
      ]
    ],
    "sections": [
      {
        "title": [
          "疫苗与药品研发",
          "Vaccines and medicines development"
        ],
        "text": [
          "疫苗训练免疫系统识别目标，药品作用机制不同；研发需要质量、非临床/临床证据和监管批准。生产需受控原料、批次、无菌或其他质量体系；不提供病原培养或药品自制方法。",
          "Vaccines train immune recognition; medicines have varied mechanisms. Development requires quality, preclinical/clinical evidence and authorization. Manufacturing needs controlled feed/lots and appropriate sterile/quality systems; no pathogen culture or homemade drugs."
        ],
        "refs": [
          "k22_vax",
          "k22_med"
        ],
        "type": "route"
      },
      {
        "title": [
          "供应链与冷链",
          "Supply and cold chain"
        ],
        "text": [
          "按药品特定标签运输保存，监测温度偏离和批次，核验供应商及有效期；接种由合格人员依当地计划执行，建立不良事件监测。不要将所有疫苗设同一储藏温度。",
          "Transport/store per product label, monitor excursions/lots, verify supplier and expiry; qualified personnel follow vaccination schedules and adverse-event monitoring. No universal vaccine storage temperature."
        ],
        "refs": [
          "k22_vax",
          "k22_med"
        ],
        "type": "route"
      },
      {
        "title": [
          "产业前置",
          "Industrial prerequisites"
        ],
        "text": [
          "需要水、电、材料、分析、洁净设施、人员、冷链和监管；不以产量数字替代质量放行。",
          "Requires water, power, materials, analysis, clean facilities, staff, cold chain and regulation; output does not replace quality release."
        ],
        "refs": [
          "k22_uhc",
          "k22_med"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "医药工业质量链与冷链",
          "Medical manufacturing and cold chain"
        ],
        "text": [
          "WHO GMP将原料验收、受控生产、过程验证、质量检验、批放行、追溯与召回作为体系。许多疫苗长期冷链采用+2至+8°C，但不同产品可能要求冷冻或其他温度；WHO CTC只适用经批准的特定产品、时限及监测条件。无验证温度记录的偏差产品依专业程序处理。",
          "WHO GMP integrates material acceptance, controlled production, validation, QC, lot release, traceability and recall. Many vaccines use +2 to +8°C storage, while some require frozen or other conditions; WHO CTC applies only to approved product-specific time and monitoring conditions. Manage temperature excursions through professional procedures."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d12",
          "k22_d13",
          "k22_d14"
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
                  "制造",
                  "Manufacture"
                ],
                [
                  "GMP、验证、检验",
                  "GMP, validation, tests"
                ]
              ],
              [
                [
                  "配送",
                  "Distribution"
                ],
                [
                  "产品专用冷链、记录",
                  "Product-specific cold chain, logs"
                ]
              ],
              [
                [
                  "接种/用药",
                  "Use"
                ],
                [
                  "合规机构、追溯",
                  "Authorized care and traceability"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k22-09-process.svg",
            "alt": [
              "医药工业质量链与冷链",
              "Medical manufacturing and cold chain"
            ],
            "caption": [
              "服务与质量控制概念图，不代替医疗规程",
              "Service and quality-control schematic, not a clinical protocol"
            ],
            "credit": [
              "项目原创，依据本节资料",
              "Original illustration, based on section references"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K22-10",
    "title": [
      "人口健康与医疗可达性",
      "Population health and access"
    ],
    "tech": [
      "measurement",
      "farm"
    ],
    "supply": [
      "health",
      "services",
      "transport",
      "food"
    ],
    "keywords": "医疗可达性 死亡率 发病率 医疗资源 population health",
    "related": [
      "K22-03",
      "K22-05",
      "K22-09",
      "K10-10"
    ],
    "flow": [
      [
        "定义指标",
        "Define indicators"
      ],
      [
        "调查资源覆盖",
        "Survey access"
      ],
      [
        "区分模型假设",
        "Separate assumptions"
      ]
    ],
    "sections": [
      {
        "title": [
          "健康指标与口径",
          "Health indicators"
        ],
        "text": [
          "发病率用新发病例与风险人群/人时，患病率用现存病例比例；死亡率按人群与时间，年龄标准化与粗率不可混用。医院数不代表可达性，需考虑道路、费用、人员与质量。",
          "Incidence counts new cases per at-risk population/person-time, prevalence existing cases; mortality uses population/time, age-standardized differs from crude rates. Facility counts do not equal access: travel, cost, staffing and quality matter."
        ],
        "refs": [
          "k22_uhc"
        ],
        "type": "route"
      },
      {
        "title": [
          "服务能力与反馈",
          "Service capacity and feedback"
        ],
        "text": [
          "比较预防、基层诊疗、急救转诊、疫苗和药品的覆盖，记录用水卫生及能源中断；健康影响劳动和人口，但因果关系需真实研究，不能从仿真系数宣称预测。",
          "Compare preventive, primary, referral, vaccination and medicine coverage; track WASH/power interruptions. Health affects labor/population, but causal estimates need research, not model coefficients."
        ],
        "refs": [
          "k22_uhc",
          "k22_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "覆盖率",
          "Coverage example"
        ],
        "text": [
          "假设目标人群2000人，其中1500人实际获得某项规定服务，覆盖率75%；未覆盖原因及服务质量另查。",
          "Hypothetical 1500 of 2000 eligible people receive a defined service: 75% coverage; reasons/quality separate."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "健康统计与服务约束",
          "Health statistics and service constraints"
        ],
        "text": [
          "WHO GHE按年龄、性别、病因及时间提供寿命、死亡与疾病负担估计；DALY综合早死损失年和伤残生存损失年。UHC监测以服务覆盖与财务困难指标区分可及性和负担。聚落模拟应分开人力、床位、药品、运输时间和供水电力，不把全国统计或模型系数当本地实测。",
          "WHO GHE estimates life expectancy, mortality and burden by age, sex, cause and time. DALYs combine years of life lost and years lived with disability. UHC monitoring separates service coverage and financial hardship. A settlement model should distinguish staff, beds, medicines, travel time, water and electricity, not treat national estimates or model coefficients as local measurements."
        ],
        "type": "knowledge",
        "refs": [
          "k22_d15",
          "k22_d16"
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
                  "疾病负担",
                  "Burden"
                ],
                [
                  "死亡、伤残、人口口径",
                  "Mortality, disability, population basis"
                ]
              ],
              [
                [
                  "服务可达",
                  "Access"
                ],
                [
                  "覆盖、距离、能力、费用",
                  "Coverage, distance, capacity, cost"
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
