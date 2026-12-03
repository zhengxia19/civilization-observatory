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
  ],
  "k14_d1": [
    "FHWA subsurface investigation",
    "https://www.fhwa.dot.gov/engineering/geotech/subsurface/"
  ],
  "k14_d2": [
    "Building Science Corporation: groundwater control",
    "https://buildingscience.com/documents/information-sheets/groundwater-control"
  ],
  "k14_d3": [
    "NPS Tumacácori: earthen architecture",
    "https://www.nps.gov/articles/000/earthen-architecture-faqs.htm"
  ],
  "k14_d4": [
    "AWC 2024 Wood Frame Construction Manual",
    "https://awc.org/resources/2024-wfcm/"
  ],
  "k14_d5": [
    "NPS Waterfall Bridge masonry arch",
    "https://www.nps.gov/places/waterfall-bridge.htm"
  ],
  "k14_d6": [
    "NPS compatible historic mortar",
    "https://www.nps.gov/articles/000/sharing-the-mysteries-of-mortar.htm"
  ],
  "k14_d7": [
    "CMHA: Sampling and Testing Concrete Masonry Units",
    "https://www.cmha.org/resource/tek-18-02c/"
  ],
  "k14_d8": [
    "CMHA: minimum required masonry compressive strength",
    "https://www.cmha.org/resource/cmu-faq-004/"
  ],
  "k14_d9": [
    "ACA: Cement and Concrete FAQ",
    "https://www.cement.org/cement-concrete/cement-concrete-faq/"
  ],
  "k14_d10": [
    "AISC RCSC Standard",
    "https://www.aisc.org/aisc/publications/current-standards/rcsc-standard/"
  ],
  "k14_d11": [
    "DOE High-R Attics",
    "https://bsesc.energy.gov/energy-basics/high-r-attics"
  ],
  "k14_d12": [
    "FHWA roadside drainage",
    "https://www.fhwa.dot.gov/clas/ctip/roadside_design_and_restoration/ch_3_2.aspx"
  ],
  "k14_d13": [
    "ASCE 7-22",
    "https://www.asce.org/publications-and-news/codes-and-standards/asce-sei-7-22"
  ],
  "k14_d14": [
    "FHWA National Bridge Inspection Standards Q&A",
    "https://www.fhwa.dot.gov/bridge/nbis2022/qanda/08.cfm"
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
      },
      {
        "title": [
          "地基与地下水剖面",
          "Foundation and groundwater section"
        ],
        "text": [
          "先查历史用地、洪水、坡体、地下水及既有管线，再通过勘探、取样和试验确定地层与承载条件。浅基础依赖近地面合格土层；软弱或沉降敏感场地可能需要改良或深基础。地表坡向建筑外、排水管及毛细隔断的作用不同，不能以排水代替承载验算。",
          "Investigate prior land use, floods, slopes, groundwater and utilities before sampling and testing subsurface conditions. Shallow foundations depend on suitable near-surface strata; weak or settlement-sensitive sites may need improvement or deep foundations. Surface grading, drains and capillary breaks have different functions and do not substitute for bearing checks."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d1",
          "k14_d2"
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
                    "浅基础",
                    "Shallow"
                  ],
                  [
                    "近地表合格土；验算承载及沉降",
                    "Suitable near-surface soil; bearing and settlement checks"
                  ]
                ],
                [
                  [
                    "深基础",
                    "Deep"
                  ],
                  [
                    "桩端或侧摩阻传力；须专项勘察",
                    "End bearing or shaft resistance; specialist investigation"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-01-section.svg",
            "alt": [
              "地基与地下水剖面",
              "Foundation and groundwater section"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "土墙耐水维护",
          "Earth wall moisture management"
        ],
        "text": [
          "土坯由模具成形后干燥，夯土在模板内分层压实；土料筛分、试块干缩和强度检验应先于正式施工。墙脚抬高、屋檐和相容表层可降低雨蚀。Tumacácori遗址的土质建筑维护展示雨水侵蚀与持续修补的重要性，不能将历史建筑形式直接当成现代承重规范。",
          "Adobe is moulded and dried; rammed earth is compacted in layers within formwork. Screen soils and test shrinkage and strength before construction. Raised bases, eaves and compatible finishes limit erosion. Tumacácori illustrates the importance of rain erosion and recurring maintenance, not a modern structural design standard."
        ],
        "type": "knowledge",
        "refs": [
          "k14_earth",
          "k14_d3"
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
                    "土坯",
                    "Adobe"
                  ],
                  [
                    "模制、干燥、砌筑；查裂纹",
                    "Mould, dry, lay; inspect cracks"
                  ]
                ],
                [
                  [
                    "夯土",
                    "Rammed earth"
                  ],
                  [
                    "分层压实；查密度、接缝、试样",
                    "Layered compaction; density, joints and specimens"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-02-section.svg",
            "alt": [
              "土墙耐水维护",
              "Earth wall moisture management"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "木框架传力及防火",
          "Timber load path and fire boundary"
        ],
        "text": [
          "屋面荷载经椽架或桁架传给墙柱、梁和基础；横向荷载通过支撑或受力面板和连接件连续传递。2024 WFCM提供特定适用条件内的木框架设计体系；跨度、风雪地震、节点、耐火构造及当地法规须由合格人员核对，不从示意图选构件。",
          "Roof loads travel through rafters or trusses into beams, posts or walls and foundations. Lateral loads require bracing or structural sheathing and continuous connections. The 2024 WFCM provides a system within defined limits; spans, wind/snow/seismic actions, joints, fire assemblies and local code require qualified review."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d4",
          "k14_d13"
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
                    "竖向",
                    "Vertical"
                  ],
                  [
                    "屋架—梁柱—基础",
                    "Roof frame—beam/post—foundation"
                  ]
                ],
                [
                  [
                    "水平",
                    "Lateral"
                  ],
                  [
                    "受力面板或支撑—锚固",
                    "Sheathing or bracing—anchors"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-03-section.svg",
            "alt": [
              "木框架传力及防火",
              "Timber load path and fire boundary"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "石拱与砂浆相容性",
          "Stone arches and compatible mortar"
        ],
        "text": [
          "石拱的楔形拱石形成压缩传力路径，拱脚和桥台抵抗水平推力；施工阶段与成桥受力不同。NPS记录的Waterfall Bridge为花岗岩砌面与钢筋混凝土组合，不能误认为纯干砌拱。维修砂浆须适应原石材的孔隙、变形与湿迁移，过硬或不透水材料可能促使原石材损坏。",
          "Wedge-shaped voussoirs form a compression path; springings and abutments resist horizontal thrust. Construction and service loads differ. NPS describes Waterfall Bridge as granite masonry over reinforced concrete, not a dry-stone arch. Repair mortar must suit existing stone porosity, deformation and moisture movement; overly rigid or impermeable repairs can damage masonry."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d5",
          "k14_d6"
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
                    "干砌",
                    "Dry masonry"
                  ],
                  [
                    "接触、摩擦、几何咬合",
                    "Contact, friction, interlocking"
                  ]
                ],
                [
                  [
                    "砂浆砌筑",
                    "Mortared masonry"
                  ],
                  [
                    "相容性、接缝及排水",
                    "Compatibility, joints and drainage"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-04-section.svg",
            "alt": [
              "石拱与砂浆相容性",
              "Stone arches and compatible mortar"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "砌块生产与抽检",
          "Masonry unit production and sampling"
        ],
        "text": [
          "烧结砖通常经历选料、成形、干燥与烧成；混凝土砌块经拌合、模压和养护。进场按产品标准核对尺寸、缺损、强度和吸水；CMHA说明混凝土砌块的ASTM C140试验与产品规范配套，不能直接套用于土坯或黏土砖。CMHA所述特定ASTM C90砌块配S或M型砂浆的组合强度示例为13.8 MPa，不是单块通用指标。",
          "Fired bricks typically pass through raw-material selection, shaping, drying and firing; concrete units are mixed, moulded and cured. Check dimensions, damage, strength and absorption under the relevant product standard. CMHA relates ASTM C140 tests to concrete units, not adobe or clay bricks. Its specific C90 unit and Type S/M mortar assembly example gives 13.8 MPa, not a universal unit strength."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d7",
          "k14_d8"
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
                    "烧结砖",
                    "Fired brick"
                  ],
                  [
                    "成形—干燥—烧成；检验对应标准",
                    "Form—dry—fire; relevant testing"
                  ]
                ],
                [
                  [
                    "混凝土砌块",
                    "Concrete block"
                  ],
                  [
                    "模压—养护；尺寸、吸水、抗压",
                    "Mould—cure; dimensions, absorption, compression"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-05-section.svg",
            "alt": [
              "砌块生产与抽检",
              "Masonry unit production and sampling"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "胶凝机制与材料性能",
          "Binder mechanisms and properties"
        ],
        "text": [
          "气硬性石灰以碳化为主；水硬性石灰及水泥类体系以水化等反应获得硬化。砂浆不是单纯追求最高抗压强度，历史软砖或多孔石材需匹配变形、透湿及盐害条件。CMHA的13.8 MPa示例为特定砌块—砂浆组合性能，不能当作石灰砂浆试验值；具体配比与性能由试件和适用规范确定。",
          "Air lime hardens mainly by carbonation; hydraulic lime and cementitious systems harden through hydration and related reactions. Mortar is not selected solely for maximum compression strength: historic porous masonry needs compatible movement, vapour transport and salt exposure. CMHA's 13.8 MPa is a specified unit–mortar assembly example, not measured lime mortar strength; verify mix performance by testing."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d6",
          "k14_d8",
          "k14_d9"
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
                    "气硬石灰",
                    "Air lime"
                  ],
                  [
                    "碳化；适合性取决于湿环境与基层",
                    "Carbonation; suitability depends on moisture and substrate"
                  ]
                ],
                [
                  [
                    "水硬胶凝料",
                    "Hydraulic binder"
                  ],
                  [
                    "水化；检验强度、耐久与相容",
                    "Hydration; verify strength, durability, compatibility"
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
      },
      {
        "title": [
          "水泥—混凝土质量链",
          "Cement–concrete quality chain"
        ],
        "text": [
          "石灰质和硅铝质原料经均化、预热、窑内形成熟料，冷却后与适用组分粉磨。混凝土再由胶凝料、骨料、水及可选外加剂拌制。成型后须保持适宜水分和温度促进水化，试件与现场养护条件应明确区分；以规定龄期、取样和试验方法评估强度，不用单一水胶比推定安全。",
          "Calcareous and siliceous/aluminous feedstocks are blended, preheated and converted to clinker in a kiln, cooled and ground with suitable constituents. Concrete is then mixed from binder, aggregates, water and optional admixtures. Moisture and temperature support hydration after placement. Distinguish specimen and field curing; assess strength under specified age, sampling and test methods, not water–binder ratio alone."
        ],
        "type": "knowledge",
        "refs": [
          "k14_cement",
          "k14_concrete",
          "k14_d9"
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
                    "水泥厂",
                    "Cement plant"
                  ],
                  [
                    "原料—预热—熟料—粉磨",
                    "Feed—preheat—clinker—grind"
                  ]
                ],
                [
                  [
                    "工地",
                    "Site"
                  ],
                  [
                    "拌合—运输—成型—养护—检验",
                    "Mix—transport—place—cure—test"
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
      },
      {
        "title": [
          "钢构连接与钢筋混凝土",
          "Steel connections and reinforced concrete"
        ],
        "text": [
          "钢结构节点按传递轴力、剪力和弯矩的要求设计；螺栓连接与焊接均须检验材料、安装及质量。钢筋混凝土中钢筋与混凝土依粘结共同受力，保护层、锚固与裂缝控制影响耐久。RCSC标准规定结构钢螺栓连接的设计、安装与检查；不将概念图作为节点施工图。",
          "Steel joints are designed for required axial, shear and moment transfer; bolts and welds need material, installation and quality checks. Reinforced concrete relies on bond between steel and concrete, with cover, anchorage and crack control affecting durability. RCSC addresses design, installation and inspection of structural bolted joints; the schematic is not a connection detail."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d10",
          "k14_concrete",
          "k14_d13"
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
                    "钢框架",
                    "Steel frame"
                  ],
                  [
                    "节点、稳定、腐蚀、防火",
                    "Connections, stability, corrosion, fire"
                  ]
                ],
                [
                  [
                    "钢筋混凝土",
                    "Reinforced concrete"
                  ],
                  [
                    "保护层、锚固、养护、裂缝",
                    "Cover, anchorage, curing, cracking"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-08-section.svg",
            "alt": [
              "钢构连接与钢筋混凝土",
              "Steel connections and reinforced concrete"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "围护层次及热阻",
          "Envelope layers and thermal resistance"
        ],
        "text": [
          "屋面外层排雨，排水层处理入渗，连续气密层限制空气携湿，保温层降低传热；水汽控制取决于气候与材料组合。均质材料热阻R=d/λ，例如厚0.10 m、假设导热系数0.040 W/(m·K)，R=2.5 m²K/W。该值为演算，并非具体材料检验；热桥及湿态性能会改变整屋面表现。",
          "Roof covering sheds rain, drainage layers handle infiltration, continuous air barriers limit air-carried moisture and insulation reduces heat flow; vapour control depends on climate and assembly. For a homogeneous layer R=d/λ: with assumed 0.10 m and 0.040 W/(m·K), R=2.5 m²K/W. This is an illustrative calculation, not measured product performance; thermal bridges and moisture affect assembly results."
        ],
        "type": "knowledge",
        "refs": [
          "k14_air",
          "k14_d11"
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
                    "气密与防雨",
                    "Air and rain control"
                  ],
                  [
                    "连续性、搭接、穿孔及排水",
                    "Continuity, laps, penetrations and drainage"
                  ]
                ],
                [
                  [
                    "保温",
                    "Insulation"
                  ],
                  [
                    "导热系数、厚度、热桥与湿态",
                    "Conductivity, thickness, bridges and moisture"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-09-section.svg",
            "alt": [
              "围护层次及热阻",
              "Envelope layers and thermal resistance"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "道路桥梁与水工系统",
          "Road, bridge and water infrastructure"
        ],
        "text": [
          "道路由面层、基层及路基等承载并需横坡和侧沟排水；桥梁由桥面、上部结构、支座（适用时）及下部结构传力。水工设施还须评估流量、冲刷、漫溢和上下游影响。施工需测量、土方、压实、吊装及材料检验设备，配置由工程量与地形确定。",
          "Roads carry loads through surface, base and subgrade and require crossfall and drainage. Bridges transfer loads through deck, superstructure, bearings where used and substructure. Waterworks require flow, scour, overtopping and upstream/downstream assessment. Survey, earthmoving, compaction, lifting and test equipment depend on quantities and terrain."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d12",
          "k14_d14",
          "k14_base"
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
                    "道路",
                    "Road"
                  ],
                  [
                    "排水、压实、平整度",
                    "Drainage, compaction, smoothness"
                  ]
                ],
                [
                  [
                    "桥梁水工",
                    "Bridge/waterworks"
                  ],
                  [
                    "基础、冲刷、接缝、检查通道",
                    "Foundations, scour, joints, inspection access"
                  ]
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k14-10-section.svg",
            "alt": [
              "道路桥梁与水工系统",
              "Road, bridge and water infrastructure"
            ],
            "caption": [
              "原创原理示意，非施工图",
              "Original conceptual schematic, not a construction drawing"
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
      },
      {
        "title": [
          "工程测量与验收记录",
          "Survey and acceptance records"
        ],
        "text": [
          "测量由稳定控制点建立坐标与高程基准，经闭合或独立复测核对偏差；材料进场记录批号、尺寸和试验报告，隐蔽工程在覆盖前检查。ASCE 7-22提供美国建筑及其他结构荷载标准示例；项目采用所在地规范、批准图纸、专业验算及验收标准，不以美国标准直接替代。",
          "Establish position and level from stable control points; verify deviations with closure or independent checks. Record material batches, dimensions and test reports; inspect concealed work before covering. ASCE 7-22 is an example of US structural load standards; actual work follows local codes, approved drawings, qualified calculations and acceptance criteria."
        ],
        "type": "knowledge",
        "refs": [
          "k14_d1",
          "k14_d13",
          "k14_d14"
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
                    "测量",
                    "Survey"
                  ],
                  [
                    "控制点、复测、偏差记录",
                    "Control, repeat check, deviation record"
                  ]
                ],
                [
                  [
                    "验收",
                    "Acceptance"
                  ],
                  [
                    "试验、隐蔽记录、签认、维护",
                    "Tests, concealed work records, sign-off, maintenance"
                  ]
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
