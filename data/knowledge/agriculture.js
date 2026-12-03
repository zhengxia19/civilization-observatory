// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const agricultureSources = {
  "k10_seed": [
    "FAO vegetable seed drying and storage guide",
    "https://www.fao.org/family-farming/detail/en/c/1708951/"
  ],
  "k10_crop": [
    "FAO crop production",
    "https://www.fao.org/sustainable-agricultural-mechanization/guidelines-operations/crop-production/en/"
  ],
  "k10_water": [
    "FAO crop water needs",
    "https://www.fao.org/4/s2022e/s2022e02.htm"
  ],
  "k10_aq": [
    "FAO AQUASTAT",
    "https://www.fao.org/aquastat/en/data-analysis/irrig-water-use/irrig-water-requirement/"
  ],
  "k10_soil": [
    "USDA NRCS soil health on cropland",
    "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-on-cropland"
  ],
  "k10_rotate": [
    "USDA Farmers.gov soil health practices",
    "https://www.farmers.gov/conservation/soil-health"
  ],
  "k10_ipm": [
    "FAO Plant Production and Protection",
    "https://www.fao.org/plant-production-protection/about/nsp-division/en"
  ],
  "k10_mech": [
    "FAO sustainable mechanization",
    "https://www.fao.org/sustainable-agricultural-mechanization/overview/what-is-sustainable-mechanization/en/"
  ],
  "k10_clim": [
    "WorldClim 2.1",
    "https://worldclim.org/data/worldclim21.html"
  ],
  "k10_texture": [
    "NCAT Soil Health Indicators and Tests",
    "https://www.ncat.org/publication/soil-health-indicators-and-tests/"
  ],
  "k10_d1": [
    "FAO irrigation water requirements, ch. 4",
    "https://www.fao.org/4/s2022e/s2022e08.htm"
  ],
  "k10_d2": [
    "FAO agronomic factors",
    "https://www.fao.org/4/x5648e/x5648e0e.htm"
  ],
  "k10_d3": [
    "Rice domestication in China, archaeological review (2023)",
    "https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2023.1180376/full"
  ],
  "k10_d4": [
    "University of Minnesota Extension: starting seeds indoors",
    "https://extension.umn.edu/garden-and-home/yard-and-garden/starting-seeds-indoors"
  ],
  "k10_d5": [
    "University of Minnesota Extension: soil health",
    "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
  ],
  "k10_d6": [
    "University of Minnesota Extension: crop rotations",
    "https://extension.umn.edu/agriculture/crop-production/small-grains/small-grain-crop-rotations"
  ],
  "k10_d7": [
    "USDA NRCS nutrient management",
    "https://www.nrcs.usda.gov/getting-assistance/other-topics/nutrient-management"
  ],
  "k10_d8": [
    "FAO IPM monitoring and thresholds",
    "https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/scpi-home/managing-ecosystems/integrated-pest-management/ipm-how/es/"
  ],
  "k10_d9": [
    "IRRI head rice yield test, sample moisture",
    "https://isl.irri.org/services/rice-plant-grain-and-soil-physico-chemical-analyses/hry"
  ],
  "k10_d10": [
    "Iowa State Extension: machinery field capacity",
    "https://www.extension.iastate.edu/AGDM/crops/html/a3-24.html"
  ],
  "k10_d11": [
    "FAO water quality and salinity",
    "https://www.fao.org/4/T0234e/T0234E03.htm"
  ]
};
export const agricultureKnowledge = [
  {
    "id": "K10-01",
    "title": [
      "农业起点与作物选择",
      "Agricultural origins and crop choice"
    ],
    "tech": [
      "farm",
      "biomass",
      "water",
      "irrigation"
    ],
    "supply": [
      "agriculture",
      "food",
      "water"
    ],
    "keywords": "驯化 作物 水稻 小麦 粟 玉米 马铃薯 crop selection",
    "related": [
      "K01-02",
      "K05-07",
      "K10-02"
    ],
    "flow": [
      [
        "核对当地气候",
        "Check climate"
      ],
      [
        "选种与小区",
        "Select seed and plots"
      ],
      [
        "记录收获",
        "Record harvest"
      ]
    ],
    "sections": [
      {
        "title": [
          "农业起点",
          "Agricultural starting point"
        ],
        "text": [
          "驯化是代际选择改变性状，不是把野草种一次就得到稳定作物。禾谷类可提供淀粉，豆类蛋白与轮作机会，根茎类可利用营养繁殖。选择已确认安全食用、适应当地日长、霜期、水热和土壤的种源，不采食不明野生植物。",
          "Domestication changes traits over generations; one planting does not produce a stable crop. Cereals supply starch, legumes protein/rotation, roots/tubers vegetative options. Choose known edible seed suited to daylength, frost, water and soil; avoid unknown wild plants."
        ],
        "refs": [
          "k10_ipm",
          "k10_clim"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "旱作、水田及薯类比较",
          "Dryland, paddy and tuber routes"
        ],
        "text": [
          "小麦、大麦、粟、高粱等旱作路线依当地品种和水分；水稻有雨养、灌溉水田及旱稻类型，不是都需持续淹水；马铃薯、甘薯等需健康繁殖材料及适宜温度。先小区测试播期、病害、成熟天数和可食干物质产量，再扩大。",
          "Wheat, barley, millet and sorghum dryland options depend on local varieties/moisture; rice includes rainfed, irrigated paddy and upland types, not universally submerged. Potato/sweet potato need healthy propagation stock and suitable temperatures. Trial planting dates, disease, maturity and edible dry yield before scaling."
        ],
        "refs": [
          "k10_crop",
          "k10_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "产量比较",
          "Yield comparison"
        ],
        "text": [
          "假设0.1 ha试验田收谷物300 kg，同一含水基准产量3 t/ha；另一个块茎鲜重产量不可与干谷直接比较，须统一干物质或可食能量。",
          "A hypothetical 0.1 ha yielding 300 kg grain gives 3 t/ha on the stated moisture basis; fresh tubers need dry matter or edible energy normalization."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "适生性与驯化证据",
          "Suitability and domestication evidence"
        ],
        "text": [
          "先以当地无霜期、有效积温、日长、根区排水及水量筛选品种，再测试小区。中国早期稻作研究以植硅体、遗存及落粒性变化解释驯化过程；发现稻遗存不单独证明已经驯化。土地需求须用可食干重、种子留存及年际低产率核算。",
          "Screen varieties for local frost-free season, heat accumulation, photoperiod, drainage and water, then trial plots. Archaeological rice remains, phytoliths and shattering traits inform domestication; presence alone does not prove domestication. Estimate land from edible dry yield, retained seed and low-yield years."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d2",
          "k10_d3"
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
                  "冷凉季小麦、大麦",
                  "Cool-season wheat/barley"
                ],
                [
                  "避高温成熟期；土壤排水",
                  "Avoid hot maturation; drainage"
                ]
              ],
              [
                [
                  "暖季粟、高粱",
                  "Warm-season millet/sorghum"
                ],
                [
                  "品种适应热量与旱情",
                  "Variety-specific heat and drought adaptation"
                ]
              ],
              [
                [
                  "稻",
                  "Rice"
                ],
                [
                  "水热、田面调控，旱稻另选",
                  "Heat/water and field control; upland alternatives"
                ]
              ],
              [
                [
                  "薯类",
                  "Tubers"
                ],
                [
                  "疏松土壤、健康种薯",
                  "Loose soil, healthy planting stock"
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
    "id": "K10-02",
    "title": [
      "种子、育种与繁殖",
      "Seeds, breeding and propagation"
    ],
    "tech": [
      "farm",
      "biomass",
      "measurement"
    ],
    "supply": [
      "agriculture",
      "food"
    ],
    "keywords": "选种 发芽率 育种 扦插 嫁接 杂交 seed germination",
    "related": [
      "K10-01",
      "K05-08",
      "K18-07"
    ],
    "flow": [
      [
        "分批选种",
        "Select lots"
      ],
      [
        "发芽试验",
        "Test germination"
      ],
      [
        "保藏或繁殖",
        "Store or propagate"
      ]
    ],
    "sections": [
      {
        "title": [
          "发芽和保存",
          "Germination and storage"
        ],
        "text": [
          "从同批多处随机取代表性种子，按作物适用温度、湿度和观察天数测试，记录正常苗而非仅裂壳。成熟种子清理、适当干燥、标批次，防虫、防返潮；耐干燥种子可低温干藏，但顽拗性种子不耐通用干燥冷冻程序。",
          "Sample representative seeds, test at crop-specific temperature/moisture/duration and count normal seedlings, not merely split coats. Clean, dry appropriately, label, protect from pests/rewetting. Orthodox seeds tolerate dry cool storage; recalcitrant seeds do not tolerate universal drying/freezing."
        ],
        "refs": [
          "k10_seed"
        ],
        "type": "route"
      },
      {
        "title": [
          "选种与无性繁殖",
          "Selection and vegetative propagation"
        ],
        "text": [
          "留种选多株健康且符合目标的成熟材料，隔离或控制授粉须适合物种繁殖方式。F1杂交种后代可能性状分离；种薯、插条、分株和嫁接可保留母本性状但也可能传播病原。选健康母本、洁净工具及适配季节，优先认证无病繁殖材料。",
          "Save mature seed from several healthy target plants; manage pollen according to mating system. F1 progeny may segregate; tubers, cuttings, divisions and grafts retain parental traits but may transmit pathogens. Use healthy stock, clean tools, proper season and certified disease-free material when available."
        ],
        "refs": [
          "k10_seed",
          "k10_ipm"
        ],
        "type": "route"
      },
      {
        "title": [
          "发芽率与种量",
          "Germination and seed count"
        ],
        "text": [
          "假设100粒中85粒正常发芽，发芽率85%；目标1000株、另假设田间成苗率80%（针对已发芽种子），理论需1000/(0.85×0.8)≈1471粒，非通用播种率。",
          "85 normal seedlings from 100 gives 85%; with hypothetical field establishment 80% of germinated seed, 1000 plants require about 1471 seeds."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "种子批次检验",
          "Seed lot verification"
        ],
        "text": [
          "同一批次随机取多个重复样本，分别计数正常苗、异常苗和未发芽种子；按品种资料设定温度、基质及天数。干藏种子防返潮，发芽率不足先查老化、休眠及温度，而非盲目加倍播种。块茎及插条应单独记录病害和繁殖倍率。",
          "Test replicate random samples for normal, abnormal and ungerminated seedlings under crop-specific medium, temperature and time. Keep dry-storable seed free of rewetting; investigate age, dormancy and temperature before increasing rates. Record pathogen status and multiplication separately for tubers and cuttings."
        ],
        "type": "knowledge",
        "refs": [
          "k10_seed",
          "k10_d4"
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
                  "种子",
                  "Seeds"
                ],
                [
                  "正常苗比例、纯度、批号",
                  "Normal seedlings, purity, lot"
                ]
              ],
              [
                [
                  "插条/种薯",
                  "Cuttings/tubers"
                ],
                [
                  "母本健康与成活",
                  "Mother plant health and survival"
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
    "id": "K10-03",
    "title": [
      "土壤判断与耕作",
      "Soil assessment and tillage"
    ],
    "tech": [
      "farm",
      "tools",
      "measurement"
    ],
    "supply": [
      "agriculture",
      "fertilizer",
      "machinery"
    ],
    "keywords": "土壤 手测 砂壤土 pH 耕作 土壤结构 soil tillage",
    "related": [
      "K01-04",
      "K07-01",
      "K18-07"
    ],
    "flow": [
      [
        "分区取样",
        "Sample zones"
      ],
      [
        "测质地与pH",
        "Test texture and pH"
      ],
      [
        "选择耕作",
        "Choose tillage"
      ]
    ],
    "sections": [
      {
        "title": [
          "湿搓与取样",
          "Feel and sampling"
        ],
        "text": [
          "安全清洁湿土用手搓：砂粒粗涩、粉粒较滑、黏粒可搓较长泥带；只能初筛质地，实验室粒径分析确认。按地块管理历史分区，取同深度多点混样，检测pH、盐分、有机质和养分，异常点单采。",
          "Feel moist clean soil: sand gritty, silt smooth, clay forms ribbons. Screen only; laboratory particle analysis confirms. Stratify by field history, sample multiple points at consistent depth, test pH, salts, organics and nutrients; sample anomalies separately."
        ],
        "refs": [
          "k10_texture",
          "k10_soil"
        ],
        "type": "route"
      },
      {
        "title": [
          "手工与减耕",
          "Hand tillage and reduced tillage"
        ],
        "text": [
          "木棒、石锄或金属锄可松土和除草；犁翻土效率较高但可能破坏结构、增加裸露及侵蚀。减耕、覆盖和适用直接播种可保持土壤，需配合杂草管理；湿土不重压，板结先查原因。",
          "Digging sticks and hoes loosen soil/control weeds; plows turn soil faster but can disturb structure and increase erosion. Reduced tillage, cover and direct seeding conserve soil with weed management. Avoid wet-soil compaction; diagnose hardpan."
        ],
        "refs": [
          "k10_crop",
          "k10_soil"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Checks"
        ],
        "text": [
          "比较出苗、积水、土团稳定、根系深度、侵蚀沟及土壤检测结果；不按土色或单次pH确定施肥剂量。",
          "Compare emergence, ponding, aggregate stability, rooting, rills and tests; do not prescribe fertilizer from color or one pH reading."
        ],
        "refs": [
          "k10_soil"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "地块诊断顺序",
          "Field diagnosis sequence"
        ],
        "text": [
          "分管理区采集代表土样，检测质地、pH、电导率、有机质和养分；另以入渗观察、根系和排水记录诊断板结。质地基本稳定，结构可随耕作变化；湿土重耕会增加压实风险。保护残茬、等高耕作或覆盖用于降低裸土侵蚀。",
          "Sample management zones for texture, pH, conductivity, organic matter and nutrients; check infiltration, roots and drainage for compaction. Texture is relatively stable, structure changes with management. Heavy tillage of wet soil raises compaction risk; residue, contour farming or cover reduce exposed-soil erosion."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d5",
          "k10_soil"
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
                  "砂质土",
                  "Sandy"
                ],
                [
                  "易渗漏，分次供水",
                  "Rapid drainage; split irrigation"
                ]
              ],
              [
                [
                  "黏质土",
                  "Clayey"
                ],
                [
                  "排水与作业时机优先",
                  "Drainage and work timing"
                ]
              ],
              [
                [
                  "覆盖/减耕",
                  "Cover/reduced till"
                ],
                [
                  "减少裸土；配合草害监测",
                  "Less exposure; monitor weeds"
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
    "id": "K10-04",
    "title": [
      "种植制度",
      "Cropping systems"
    ],
    "tech": [
      "farm",
      "irrigation",
      "measurement"
    ],
    "supply": [
      "agriculture",
      "food"
    ],
    "keywords": "轮作 间作 休耕 播种 密度 crop rotation intercropping",
    "related": [
      "K10-01",
      "K10-02",
      "K10-03"
    ],
    "flow": [
      [
        "确定播期",
        "Choose planting window"
      ],
      [
        "设计密度",
        "Set spacing"
      ],
      [
        "记录轮作",
        "Track rotations"
      ]
    ],
    "sections": [
      {
        "title": [
          "播种与密度",
          "Sowing and spacing"
        ],
        "text": [
          "根据品种成熟期和霜旱风险倒推播种时间。点播、条播、撒播各需不同整地及除草；深度按种子大小、土质和品种说明，小种子通常较浅，不能统一。过密争光水养分，过稀浪费地；以小区比较。",
          "Work back from maturity and frost/drought risk. Hill, row and broadcast sowing differ in seedbed/weeding; depth is crop/soil-specific, small seeds often shallower. Excess density competes; sparse stands waste space. Trial plots guide spacing."
        ],
        "refs": [
          "k10_crop"
        ],
        "type": "route"
      },
      {
        "title": [
          "轮作、间作与休耕",
          "Rotation, intercropping and fallow"
        ],
        "text": [
          "连续同科作物可能累积专性病害；禾谷—豆科等轮作按病虫宿主及养分选择，豆科固氮依根瘤共生与条件。间作利用不同冠层或生育期但可能争水、增加收割难度；休耕需覆盖避免侵蚀。",
          "Repeated related crops can build host-specific disease. Choose rotations such as cereal-legume by pest/nutrient constraints; fixation depends on symbiosis and conditions. Intercropping can complement canopies/seasons or compete for water and complicate harvest. Cover fallows to prevent erosion."
        ],
        "refs": [
          "k10_rotate",
          "k10_soil"
        ],
        "type": "route"
      },
      {
        "title": [
          "密度",
          "Plant density"
        ],
        "text": [
          "假设行距0.5 m、株距0.2 m，每株占0.1 m²，理论10株/m²即100000株/ha，未扣道路和缺苗。",
          "Hypothetical 0.5×0.2 m spacing gives 10 plants/m², 100,000/ha before access paths and missing plants."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "农事历与轮作对照",
          "Calendar and rotation comparison"
        ],
        "text": [
          "按当地霜期和适宜播期安排整地、播种、间苗、管理、收获和贮藏；轮作按植物科属、病原宿主与根系类型选择。例如冷季禾谷与适合当地的豆科轮作可分散农时与病害压力。比较同等面积、投入和含水基准的多年产量，不把假设轮作收益当实测。",
          "Schedule preparation, planting, thinning, management, harvest and storage around local frost and planting dates. Select rotation by plant family, pathogen host and roots; a cool-season cereal and locally adapted legume can spread work and disease pressure. Compare multiyear yields on equal area, inputs and moisture basis."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d6"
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
                  "单作",
                  "Monoculture"
                ],
                [
                  "工序集中；专性病害风险",
                  "Concentrated work; host-specific disease"
                ]
              ],
              [
                [
                  "轮作",
                  "Rotation"
                ],
                [
                  "农时分散；需多种种源",
                  "Staggered work; multiple seed sources"
                ]
              ],
              [
                [
                  "间作",
                  "Intercropping"
                ],
                [
                  "冠层利用与竞争并存",
                  "Canopy use and competition"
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
    "id": "K10-05",
    "title": [
      "水管理",
      "Agricultural water management"
    ],
    "tech": [
      "water",
      "irrigation",
      "farm",
      "waterpower"
    ],
    "supply": [
      "water",
      "agriculture",
      "machinery"
    ],
    "keywords": "灌溉 雨养 滴灌 排水 蒸散 ET irrigation drainage",
    "related": [
      "K02-07",
      "K10-03",
      "K18-05"
    ],
    "flow": [
      [
        "估作物需水",
        "Estimate demand"
      ],
      [
        "检查水源",
        "Check supply"
      ],
      [
        "选择灌排",
        "Choose irrigation/drainage"
      ]
    ],
    "sections": [
      {
        "title": [
          "雨养与重力灌溉",
          "Rainfed and gravity irrigation"
        ],
        "text": [
          "雨养靠降水和土壤储水，覆盖与适配播期减少缺水；沟灌、畦灌依水头、地形、渗透性和排水。先测水平坡度及入渗，防漫流冲蚀和积盐；水田须按作物阶段调度水位，不能任意淹田。",
          "Rainfed cropping relies on rain/soil storage; cover and timing reduce deficits. Furrow/basin irrigation depends on head, topography, infiltration and drainage. Survey slope/infiltration, prevent erosion and salinity; paddy water follows crop stage."
        ],
        "refs": [
          "k10_water",
          "k10_aq"
        ],
        "type": "route"
      },
      {
        "title": [
          "喷灌、滴灌与排水",
          "Sprinkler, drip and drainage"
        ],
        "text": [
          "喷灌需泵、管和适配风况；滴灌需过滤、压力调节与维护，可局部供水但盐分和堵塞需管理。排水与灌溉同时规划，监测根区含水、地下水和盐分，避免把抽水量等同作物净耗水。",
          "Sprinklers need pumps/pipes and suitable wind; drip needs filtration, pressure regulation and maintenance and can localize water but needs salt/clog control. Plan drainage together; monitor root-zone moisture, water table and salts. Withdrawal differs from crop consumption."
        ],
        "refs": [
          "k10_water",
          "k10_aq"
        ],
        "type": "route"
      },
      {
        "title": [
          "水量",
          "Water budget"
        ],
        "text": [
          "假设日ETc 5 mm、有效雨2 mm、无储水变化，净灌溉3 mm/日；1 ha需30 m³/日，若田间供水效率75%则40 m³/日。假设效率不代表流域节水。",
          "Hypothetical ETc 5 mm/day, effective rain 2 mm and no storage change gives 3 mm net, 30 m³/ha/day; at 75% field efficiency gross 40 m³. Not basin savings."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "根区水量与排水设计",
          "Root-zone budget and drainage"
        ],
        "text": [
          "FAO 用作物蒸散减有效降雨估算灌溉净需求，水层1 mm覆盖1 ha为10 m³。实际还需计土壤储水变化、灌溉损失和盐分淋洗。重力沟渠需可控坡降；滴灌需水源、过滤、调压及末端冲洗。地下水位过高可引起盐分向上累积，不能只增供水。",
          "FAO estimates net irrigation from crop evapotranspiration less effective rainfall; 1 mm over 1 ha is 10 m³. Account for storage change, losses and leaching. Gravity channels require controlled grade; drip requires filtration, pressure control and flushing. A shallow water table can drive salt accumulation."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d1",
          "k10_d11"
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
                  "沟渠",
                  "Channel"
                ],
                [
                  "重力、田面坡降、排水",
                  "Gravity, grade, drainage"
                ]
              ],
              [
                [
                  "滴灌",
                  "Drip"
                ],
                [
                  "过滤、压力、堵塞检查",
                  "Filter, pressure, clogging check"
                ]
              ],
              [
                [
                  "喷灌",
                  "Sprinkler"
                ],
                [
                  "泵与喷头；风影响均匀性",
                  "Pump/nozzles; wind affects uniformity"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k10-05-process.svg",
            "alt": [
              "根区水量与排水设计",
              "Root-zone budget and drainage"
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
    "id": "K10-06",
    "title": [
      "养分与肥料",
      "Nutrients and fertilizers"
    ],
    "tech": [
      "farm",
      "biomass",
      "chemistry",
      "industrychem"
    ],
    "supply": [
      "fertilizer",
      "agriculture",
      "chemicals"
    ],
    "keywords": "氮磷钾 堆肥 粪肥 绿肥 肥料 nutrient compost",
    "related": [
      "K10-03",
      "K05-09",
      "K10-04"
    ],
    "flow": [
      [
        "测土及缺素",
        "Test soil"
      ],
      [
        "选择养分来源",
        "Choose sources"
      ],
      [
        "记录施用与收获",
        "Log inputs and removal"
      ]
    ],
    "sections": [
      {
        "title": [
          "有机来源与绿肥",
          "Organic sources and green manure"
        ],
        "text": [
          "清洁植物残料和适用粪肥可经受控堆肥转化；需适当通气、湿度、碳氮物料、温度时间及成熟检验。未处理粪便可能含病原，不用于即食作物直接接触；绿肥需选择适宜种类和翻压/覆盖时机，不等于所有豆类自动补足氮。",
          "Clean plant residues and suitable manure may be composted under controlled aeration, moisture, carbon/nitrogen balance, time-temperature and maturity verification. Raw manure may carry pathogens; avoid direct contact with ready-to-eat crops. Green manure depends on species and timing; legumes do not automatically meet nitrogen needs."
        ],
        "refs": [
          "k10_soil",
          "k10_rotate"
        ],
        "type": "route"
      },
      {
        "title": [
          "矿物及工业肥",
          "Mineral and industrial fertilizers"
        ],
        "text": [
          "氮、磷、钾及微量元素按土壤检测和作物需求补充。矿物肥如适配磷矿、钾盐需有效性与杂质检验；工业氮肥依化工产能。分次施用、避开暴雨和水体缓冲区，控制淋失、挥发、盐分及富营养化；不提供危险化肥合成操作。",
          "Apply N, P, K and micronutrients based on soil tests and crop need. Mineral phosphate/potash require availability and contaminant tests; industrial nitrogen depends on chemical plants. Split where appropriate, avoid storms/water buffers, control leaching, volatilization, salinity and eutrophication."
        ],
        "refs": [
          "k10_soil",
          "k10_ipm"
        ],
        "type": "route"
      },
      {
        "title": [
          "养分收支",
          "Nutrient balance"
        ],
        "text": [
          "假设收获带走40 kg N/ha，肥料实际投入50 kg N/ha，差10 kg/ha只是两项差额，未计固氮、沉降、土壤库存和损失，不能直接认定过剩量。",
          "Hypothetical 50 kg N/ha applied and 40 removed leaves a 10 kg difference, not a complete surplus without fixation, deposition, soil stocks and losses."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "养分预算与污染约束",
          "Nutrient budget and pollution constraints"
        ],
        "text": [
          "USDA NRCS 以合适肥源、量、时机和位置管理养分。土壤测试与预期产量决定预算；粪肥按化验养分浓度和可利用比例计入，避免与矿物肥重复计算。区分元素P、K与肥料标签的P₂O₅、K₂O。堆肥成熟度、病原及重金属需要按用途验证。",
          "USDA NRCS manages nutrient source, rate, timing and placement. Base budgets on soil tests and realistic yields; credit analyzed manure nutrients and availability without double-counting mineral fertilizer. Distinguish elemental P and K from label P₂O₅ and K₂O. Verify compost maturity, pathogens and contaminants for its intended use."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d7"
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
                  "堆肥/粪肥",
                  "Compost/manure"
                ],
                [
                  "养分可变；检测及卫生",
                  "Variable nutrients; tests and hygiene"
                ]
              ],
              [
                [
                  "绿肥",
                  "Green manure"
                ],
                [
                  "覆盖与归还生物量",
                  "Cover and biomass return"
                ]
              ],
              [
                [
                  "矿物肥",
                  "Mineral fertilizer"
                ],
                [
                  "成分可计量；防流失",
                  "Measurable nutrient content; prevent losses"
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
    "id": "K10-07",
    "title": [
      "病虫草害管理",
      "Integrated pest and weed management"
    ],
    "tech": [
      "farm",
      "biomass",
      "chemistry"
    ],
    "supply": [
      "agriculture",
      "food",
      "chemicals"
    ],
    "keywords": "病虫草害 IPM 轮作 防虫网 监测 pest management",
    "related": [
      "K10-02",
      "K10-04",
      "K18-07"
    ],
    "flow": [
      [
        "鉴定症状",
        "Identify symptoms"
      ],
      [
        "监测严重度",
        "Monitor severity"
      ],
      [
        "分级防治",
        "Select controls"
      ]
    ],
    "sections": [
      {
        "title": [
          "识别与非化学防治",
          "Identification and nonchemical control"
        ],
        "text": [
          "区分缺水、营养失衡、病原、虫害和机械伤。记录叶片、根及地块分布，识别害虫和天敌；采用健康种苗、轮作、卫生清理、适配防虫网、人工除草或机械措施，监测再发生。",
          "Distinguish water/nutrient stress, pathogens, insects and injury. Record symptoms/distribution and identify pests and beneficial organisms. Use healthy stock, rotation, sanitation, appropriate netting, hand/mechanical weeding and monitor recurrence."
        ],
        "refs": [
          "k10_ipm",
          "k10_rotate"
        ],
        "type": "route"
      },
      {
        "title": [
          "生物和合规化学路线",
          "Biological and regulated chemical options"
        ],
        "text": [
          "生物防治使用经当地验证与许可的天敌或微生物产品，避免随意引入外来物种。若达到适用防治阈值，选择登记用于该作物和对象的药剂，严格标签、采收间隔、个人防护、环境条件及抗性管理；不自行配制农药。",
          "Use locally approved biological agents; avoid uncontrolled nonnative releases. If validated thresholds justify treatment, use registered crop/pest products per label, preharvest interval, PPE, environment and resistance management; no homemade pesticides."
        ],
        "refs": [
          "k10_ipm"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Evaluation"
        ],
        "text": [
          "同一采样方法记录处理前后病株比例、损害程度、天敌与产量；未鉴定对象不盲喷，不能仅凭杀虫数量认定增产。",
          "Compare pre/post incidence, severity, beneficial organisms and yield with consistent sampling. Do not spray unidentified problems or infer yield from kill counts alone."
        ],
        "refs": [
          "k10_ipm"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "田间监测与防治阈值",
          "Scouting and decision thresholds"
        ],
        "text": [
          "沿固定采样路线记录病株数、受害部位、虫体或病斑图像和生育阶段。缺素、干旱和病原症状可能相似，必要时送检。FAO IPM以预防、监测和适用经济阈值作为选择防治的依据；阈值按作物、害虫和当地经济条件变化，不能设为通用虫数。",
          "Use consistent scouting routes; record affected plants, organs, pest/lesion images and growth stage. Deficiency, drought and infection can resemble one another; obtain diagnosis when needed. FAO IPM uses prevention, monitoring and applicable economic thresholds; no universal insect count applies."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d8"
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
                  "咀嚼伤",
                  "Chewing injury"
                ],
                [
                  "查虫体、取食迹象",
                  "Check organism and feeding signs"
                ]
              ],
              [
                [
                  "斑点/萎蔫",
                  "Spots/wilt"
                ],
                [
                  "查分布、根系、病原检验",
                  "Distribution, roots, diagnosis"
                ]
              ],
              [
                [
                  "杂草",
                  "Weeds"
                ],
                [
                  "鉴别种类及竞争阶段",
                  "Species and competition stage"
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
    "id": "K10-08",
    "title": [
      "收割、脱粒与干燥",
      "Harvesting, threshing and drying"
    ],
    "tech": [
      "farm",
      "tools",
      "mechanics"
    ],
    "supply": [
      "agriculture",
      "food",
      "machinery"
    ],
    "keywords": "收割 脱粒 扬场 干燥 含水率 harvesting threshing",
    "related": [
      "K10-01",
      "K05-08",
      "K07-09"
    ],
    "flow": [
      [
        "判成熟",
        "Check maturity"
      ],
      [
        "收割脱粒",
        "Harvest and thresh"
      ],
      [
        "干燥分级",
        "Dry and grade"
      ]
    ],
    "sections": [
      {
        "title": [
          "人工收获和清选",
          "Manual harvest and cleaning"
        ],
        "text": [
          "按品种成熟、籽粒状态及天气判收获；用适配镰具或收集工具，减少落粒和泥土污染。谷物脱粒可用低负荷敲打、踩踏的专门清洁场地或机械脱粒，再用筛和风选分离秸壳，保留样品检查破碎与损失。",
          "Judge crop maturity and weather. Use suitable harvesting tools, reduce shattering and soil contamination. Thresh on clean dedicated surfaces or machinery, sieve/winnow chaff; sample breakage and losses."
        ],
        "refs": [
          "k10_mech",
          "k10_crop"
        ],
        "type": "route"
      },
      {
        "title": [
          "干燥与机械路线",
          "Drying and mechanization"
        ],
        "text": [
          "薄层摊晒在清洁防雨设施、定期翻动，或采用适配机械干燥；不同谷物、种用与食用有不同允许温度、目标水分和贮藏条件。联合收割减少工序但需调节、维护和燃料；用含水仪与代表取样检验，发霉粮不靠晒干恢复安全。",
          "Dry thin layers on clean protected surfaces, turn them, or use appropriate dryers. Crop, seed/food use and storage determine temperatures and target moisture. Combines reduce operations but need adjustment, maintenance and fuel. Test MC representatively; drying moldy grain does not restore safety."
        ],
        "refs": [
          "k10_mech",
          "k10_seed"
        ],
        "type": "route"
      },
      {
        "title": [
          "水分收支",
          "Moisture balance"
        ],
        "text": [
          "假设100 kg粮食湿基含水20%，干物质80 kg，干至假设12%后90.91 kg，去水9.09 kg；12%并非所有粮的储藏标准。",
          "100 kg grain at hypothetical 20% wet-basis MC has 80 kg dry matter; at 12% it weighs 90.91 kg, losing 9.09 kg water. Not a universal target."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "收获损失与稻米指标",
          "Harvest loss and rice metric"
        ],
        "text": [
          "分开记录割前落粒、割后漏收、脱粒未脱净、风选损失及储存损失，统一含水基准。IRRI整精米率实验室测定要求样品含水率12%–14%，这是该试验适宜范围，并非所有粮食的长期贮藏标准。先验证干燥均匀与发芽或加工质量。",
          "Record preharvest shattering, uncollected crop, unthreshed grain, cleaning and storage losses separately on a common moisture basis. IRRI's head-rice-yield test specifies 12–14% sample moisture; this is a test range, not a universal storage limit. Verify uniform drying and seed or milling quality."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d9",
          "k10_mech"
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
                  "手割+脱粒",
                  "Manual cut + thresh"
                ],
                [
                  "劳动多，可小批分选",
                  "Labor intensive; small batches"
                ]
              ],
              [
                [
                  "联合收获",
                  "Combine"
                ],
                [
                  "割台、脱粒、清选；需维护",
                  "Header, threshing, cleaning; maintenance"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k10-08-process.svg",
            "alt": [
              "收获损失与稻米指标",
              "Harvest loss and rice metric"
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
    "id": "K10-09",
    "title": [
      "农业设施与机械化",
      "Facilities and farm mechanization"
    ],
    "tech": [
      "farm",
      "mechanics",
      "waterpower",
      "wood",
      "tools"
    ],
    "supply": [
      "agriculture",
      "machinery",
      "power",
      "transport"
    ],
    "keywords": "农具 畜力 温室 水泵 播种机 mechanization greenhouse",
    "related": [
      "K07-01",
      "K08-08",
      "K10-05"
    ],
    "flow": [
      [
        "识别劳动瓶颈",
        "Identify bottleneck"
      ],
      [
        "比较动力设备",
        "Compare power"
      ],
      [
        "检验维护",
        "Test and maintain"
      ]
    ],
    "sections": [
      {
        "title": [
          "人力、畜力和机械",
          "Manual, animal and motor power"
        ],
        "text": [
          "人力锄、手播具适合小地块；适配畜力犁和车需饲料、兽医、合格挽具；机械播种、泵灌及收获提高作业能力但需能源、配件、技能和地块适配。根据农时可用小时和服务能力比较租用、共享及购置。",
          "Hoes and hand seeders suit small plots; animal plows/carts need feed, veterinary care and suitable harnesses. Motorized planting, pumping and harvesting require energy, spares, skill and terrain fit. Compare rental/sharing/ownership by seasonal working hours and support."
        ],
        "refs": [
          "k10_mech",
          "k10_crop"
        ],
        "type": "route"
      },
      {
        "title": [
          "设施农业",
          "Protected cultivation"
        ],
        "text": [
          "冷床、遮阳网、简易防雨棚及温室分别解决霜冻、过热、雨滴或环境控制。温室须同时考虑通风、光照、温湿度、授粉、水肥及结构抗风雪，不能只封闭塑料膜。大型设施需专业结构和电气设计。",
          "Cold frames, shade nets, rain shelters and greenhouses address distinct frost, heat, rain and environment goals. Greenhouses need ventilation, light, humidity, pollination, nutrients and wind/snow engineering, not just plastic enclosure."
        ],
        "refs": [
          "k10_mech",
          "k10_ipm"
        ],
        "type": "route"
      },
      {
        "title": [
          "作业时间",
          "Work time"
        ],
        "text": [
          "假设播种设备实际有效作业率0.25 ha/h、目标5 ha，则20 h，另计转场、补料、故障和天气；用实际田间测试替换假设。",
          "At hypothetical effective capacity 0.25 ha/h, 5 ha takes 20 h plus transit, filling, failures and weather."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "设施与有效作业率",
          "Facilities and effective field capacity"
        ],
        "text": [
          "田间理论作业率=幅宽m×速度km/h÷10，乘田间效率得到有效ha/h。假设2 m幅宽、5 km/h、70%效率，得0.7 ha/h；5 ha需约7.14有效小时。温室另需覆盖层、骨架、通风及水源，机械路线需能源、护罩与检修能力。",
          "Theoretical field capacity equals width in m times speed in km/h divided by 10; multiply by field efficiency. An illustrative 2 m, 5 km/h, 70% gives 0.7 ha/h; 5 ha requires about 7.14 effective hours. Greenhouses need structure, cover, ventilation and water; machines require power, guards and servicing."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d10"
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
                  "人力/畜力",
                  "Human/animal"
                ],
                [
                  "小地块适配，劳动或饲养",
                  "Small fields; labor or feed"
                ]
              ],
              [
                [
                  "机械",
                  "Machines"
                ],
                [
                  "作业幅宽、油料和备件",
                  "Width, fuel and parts"
                ]
              ],
              [
                [
                  "温室",
                  "Greenhouse"
                ],
                [
                  "结构、光热水与通风",
                  "Structure, light, heat, water, ventilation"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k10-09-process.svg",
            "alt": [
              "设施与有效作业率",
              "Facilities and effective field capacity"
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
    "id": "K10-10",
    "title": [
      "农业产能与生态约束",
      "Agricultural capacity and ecological limits"
    ],
    "tech": [
      "farm",
      "irrigation",
      "measurement"
    ],
    "supply": [
      "agriculture",
      "food",
      "water",
      "fertilizer"
    ],
    "keywords": "产量 人口供养 粮食 热量 土地 yield carrying capacity",
    "related": [
      "K01-09",
      "K10-05",
      "K10-06",
      "K10-08"
    ],
    "flow": [
      [
        "核算可用地",
        "Account land"
      ],
      [
        "扣除损耗与投入",
        "Deduct losses and inputs"
      ],
      [
        "评估波动",
        "Stress-test variability"
      ]
    ],
    "sections": [
      {
        "title": [
          "可食产量及人地关系",
          "Edible output and land"
        ],
        "text": [
          "产量以面积、季节、作物和含水基准记录；扣种子、饲料、不可食部分、储藏损失和交易后得到可供食用量。以实际营养成分及人群需要换算，热量并非完整营养。种植复种面积和物理土地面积分开。",
          "Record crop yield by area, season and moisture basis. Deduct seed, feed, inedible fractions, storage losses and trade for edible availability; convert with food composition and population needs. Calories are not complete nutrition. Separate harvested and physical area."
        ],
        "refs": [
          "k10_crop",
          "k10_mech"
        ],
        "type": "route"
      },
      {
        "title": [
          "限制因子与生态反馈",
          "Limits and feedback"
        ],
        "text": [
          "同时计算农时劳动、水、肥料、土地退化、能源和储藏；产量受气候与病虫影响，应比较多年正常及低产情景。覆盖、轮作和养分平衡保护后续产能；不把最高小区产量乘全区面积。",
          "Account seasonal labor, water, nutrients, degradation, energy and storage. Compare normal and low-yield years; cover, rotations and nutrient balance sustain capacity. Do not extrapolate best trial yield across the region."
        ],
        "refs": [
          "k10_soil",
          "k10_water",
          "k10_rotate"
        ],
        "type": "route"
      },
      {
        "title": [
          "供养演算",
          "Food support example"
        ],
        "text": [
          "假设10 ha单季谷物3 t/ha，扣20%全部损耗和非食用用途，净24 t；假设每人每年需200 kg该谷物，则120人份谷物，不代表完整食谱或实际人口承载。",
          "Hypothetical 10 ha×3 t/ha less 20% yields 24 t; at assumed 200 kg grain/person/year, 120 grain rations, not complete diets or actual carrying capacity."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "约束联合核算",
          "Joint constraint accounting"
        ],
        "text": [
          "分别核算可收获面积、农时有效作业能力、季节用水、肥料、仓容与可食产量。假设5 ha×2 t/ha=10 t，扣种子0.5 t、损失1 t得8.5 t；如需水净深200 mm则为10000 m³。所有值均为算例，实际地区气候、土壤与多年实测产量尚未入库。",
          "Budget harvestable area, seasonal field capacity, water, nutrients, storage and edible output separately. Illustrative 5 ha × 2 t/ha = 10 t, minus 0.5 t seed and 1 t loss gives 8.5 t; 200 mm net water equals 10,000 m³. These are examples; local climate, soil and multiyear measured yields are not yet stored."
        ],
        "type": "knowledge",
        "refs": [
          "k10_d1",
          "k10_d2",
          "k10_d10"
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
                  "正常年",
                  "Normal year"
                ],
                [
                  "按当地实测中位产量",
                  "Use local measured median"
                ]
              ],
              [
                [
                  "低产年",
                  "Low-yield year"
                ],
                [
                  "校核食物储备和水源",
                  "Check reserves and water"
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
