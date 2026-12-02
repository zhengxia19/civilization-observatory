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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
  }
];
