// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const paperSources = {
  "k17_rag": [
    "LOC Papermaking: A Rags to Riches Story",
    "https://blogs.loc.gov/bibliomania/2024/12/05/papermaking-a-rags-to-riches-story/"
  ],
  "k17_mold": [
    "Smithsonian Museum Conservation Institute: handmade paper equipment",
    "https://mci.si.edu/node/1260148"
  ],
  "k17_watermark": [
    "LOC historic watermarks",
    "https://blogs.loc.gov/preservation/2026/08/historic-watermarks/"
  ],
  "k17_pulp": [
    "FAO pulp and paper industry",
    "https://www.fao.org/4/v9933e/v9933e03.htm"
  ],
  "k17_fib": [
    "FAO nonwood fibre",
    "https://www.fao.org/4/w7990e/w7990e08.htm"
  ],
  "k17_print": [
    "LOC Gutenberg Bible bibliography",
    "https://guides.loc.gov/gutenberg/bibliography"
  ],
  "k17_vellum": [
    "LOC Gutenberg Bible FAQ",
    "https://guides.loc.gov/gutenberg/questions"
  ],
  "k17_pres": [
    "LOC Paper preservation FAQ",
    "https://www.loc.gov/preservation/about/faqs/paper.html"
  ]
};
export const paperKnowledge = [
  {
    "id": "K17-01",
    "title": [
      "记录载体与选择",
      "Recording media and selection"
    ],
    "tech": [
      "wood",
      "ceramic",
      "textiles",
      "tools"
    ],
    "supply": [
      "biomass",
      "minerals",
      "services"
    ],
    "keywords": "泥板 木简 竹简 纸莎草 羊皮纸 记录 Recording media and selection",
    "related": [
      "K08-04",
      "K09-02",
      "K11-10"
    ],
    "flow": [
      [
        "早期记录",
        "Early media"
      ],
      [
        "皮与纸",
        "Skin and paper"
      ],
      [
        "验收",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "早期记录",
          "Early media"
        ],
        "text": [
          "湿泥板可刻划、干燥或烧成，木竹简修整后书写并编连；材料可得、耐久、重量及编辑成本不同。纸莎草由茎髓条排列压合，不是抄纸。",
          "Wet clay tablets are inscribed and dried/fired, wooden/bamboo slips prepared and bound. Availability, durability, weight and editing differ. Papyrus uses pith strips, not pulp sheetmaking."
        ],
        "refs": [
          "k17_vellum",
          "k17_rag",
          "k17_pres"
        ],
        "type": "route"
      },
      {
        "title": [
          "皮与纸",
          "Skin and paper"
        ],
        "text": [
          "羊皮纸/犊皮纸以专业处理皮膜成面，与鞣革不同；纸由分散纤维成网、脱水和干燥，可批量制片。按用途、湿度、保存及可复制性选择。",
          "Parchment/vellum is professionally prepared skin, not ordinary tanned leather; paper forms a drained fibre web. Choose by duty, humidity, preservation and reproducibility."
        ],
        "refs": [
          "k17_vellum",
          "k17_rag",
          "k17_pres"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Checks"
        ],
        "text": [
          "用非贵重试片比较书写附着、折叠和耐湿，保存原件不做破坏试验。LOC记录古腾堡圣经有纸与犊皮纸版本。",
          "Compare writing, fold and moisture on expendable samples; no destructive archival testing. LOC documents paper and vellum Gutenberg copies."
        ],
        "refs": [
          "k17_vellum",
          "k17_rag",
          "k17_pres"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-02",
    "title": [
      "造纸原料",
      "Papermaking fibres"
    ],
    "tech": [
      "biomass",
      "textiles",
      "wood"
    ],
    "supply": [
      "biomass",
      "chemicals"
    ],
    "keywords": "造纸 构树 麻 竹 木浆 旧布 Papermaking fibres",
    "related": [
      "K05-03",
      "K12-02",
      "K08-09"
    ],
    "flow": [
      [
        "非木纤维",
        "Nonwood fibres"
      ],
      [
        "木材和废纸",
        "Wood and recovered paper"
      ],
      [
        "得率",
        "Yield"
      ]
    ],
    "sections": [
      {
        "title": [
          "非木纤维",
          "Nonwood fibres"
        ],
        "text": [
          "构树等韧皮、麻、竹、草和棉麻旧布可提供纤维；需去木质/胶结组织、杂质和色料，长纤维利于结合但处理与分散难度不同。",
          "Bast, hemp/flax, bamboo, grasses and cotton/linen rags can supply fibres; remove binding tissue and contaminants. Long fibres aid bonding but processing/dispersion differ."
        ],
        "refs": [
          "k17_fib",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "木材和废纸",
          "Wood and recovered paper"
        ],
        "text": [
          "工业木浆依木材、去皮、切片和制浆；废纸路线节省原生纤维但可能含油墨、胶、涂层和短纤维。低设备练习用干净无涂层纸和洁净水，避免未知防腐木。",
          "Industrial wood pulp needs debarking/chips/pulping; recovered paper can contain ink, adhesives, coatings and short fibres. Use clean uncoated paper/water for craft, no treated wood."
        ],
        "refs": [
          "k17_fib",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "得率",
          "Yield"
        ],
        "text": [
          "假设1 kg干原料得0.6 kg干净纤维，60%质量回收；分列干基、杂质、废水和纤维长度。",
          "Hypothetical 1 kg dry feed to .6 kg clean dry fibre=60%; track dry basis, impurities, effluent and length."
        ],
        "refs": [
          "k17_fib",
          "k17_rag"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-03",
    "title": [
      "纤维分离与制浆",
      "Fibre separation and pulping"
    ],
    "tech": [
      "biomass",
      "chemistry",
      "tools",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "machinery",
      "water"
    ],
    "keywords": "制浆 打浆 沤制 机械浆 化学浆 Fibre separation and pulping",
    "related": [
      "K17-02",
      "K15-06",
      "K12-02"
    ],
    "flow": [
      [
        "低设备打浆",
        "Low-equipment pulping"
      ],
      [
        "工业路线",
        "Industrial routes"
      ],
      [
        "检验",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "低设备打浆",
          "Low-equipment pulping"
        ],
        "text": [
          "用洁净无涂层废纸撕小片、在清水浸软，手撕捣散或用仅作纸浆的适配设备低负荷分散；筛去胶带和杂物，不把纸浆设备用于食品。天然韧皮需分离胶结组织并清洗，不能直接照搬废纸法。",
          "Tear clean uncoated wastepaper, soak in water, break apart manually or with dedicated suitable equipment, screen tape/debris; keep out of food use. Raw bast needs distinct separation/washing."
        ],
        "refs": [
          "k17_pulp",
          "k17_rag",
          "k17_fib"
        ],
        "type": "route"
      },
      {
        "title": [
          "工业路线",
          "Industrial routes"
        ],
        "text": [
          "机械浆以磨解分离纤维、保留较多木质素；化学浆用专业受控蒸煮溶出部分木质素并清洗，需化学回收和废水控制。打浆改善纤维结合但过度会降低排水。",
          "Mechanical pulp separates fibres mechanically, retains more lignin; chemical pulping uses engineered digestion/removal and chemical recovery/effluent controls. Refining improves bonding but excess slows drainage."
        ],
        "refs": [
          "k17_pulp",
          "k17_rag",
          "k17_fib"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Checks"
        ],
        "text": [
          "记录干料、浆浓、筛渣、打浆程度、排水和成纸强度；不自行采用强碱高压蒸煮。",
          "Log dry feed, consistency, rejects, refining, drainage and sheet strength; no improvised caustic pressure digesters."
        ],
        "refs": [
          "k17_pulp",
          "k17_rag",
          "k17_fib"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-04",
    "title": [
      "抄纸、成形及脱水",
      "Sheet forming and dewatering"
    ],
    "tech": [
      "textiles",
      "wood",
      "tools",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "machinery",
      "water"
    ],
    "keywords": "抄纸 帘网 抄纸框 压榨 干燥 deckle Sheet forming and dewatering",
    "related": [
      "K17-03",
      "K08-05",
      "K12-05"
    ],
    "flow": [
      [
        "抄纸框与抄造",
        "Mould and sheet forming"
      ],
      [
        "揭纸压榨",
        "Couching and pressing"
      ],
      [
        "定量",
        "Basis weight"
      ]
    ],
    "sections": [
      {
        "title": [
          "抄纸框与抄造",
          "Mould and sheet forming"
        ],
        "text": [
          "小型手工框由张紧细网的底框和可拆上框组成。将洁净纸浆在水槽内充分分散，框水平入浆提起并轻晃均布纤维，沥水后去上框。用固定尺寸框重复制作。",
          "Small hand mould uses taut mesh and removable deckle. Disperse clean pulp in vat, lift level, gently shake to distribute fibres, drain and remove deckle. Repeat with fixed dimensions."
        ],
        "refs": [
          "k17_mold",
          "k17_watermark",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "揭纸压榨",
          "Couching and pressing"
        ],
        "text": [
          "湿纸转移到洁净吸水布层，叠放并用适配小型压具均匀脱水，随后在平整通风条件干燥；湿纸脆弱，过快或不均干燥会翘曲。避免超载自制压力设备。",
          "Couch wet sheet onto clean absorbent cloth, stack and press evenly with suitable small press, then dry flat/ventilated. Wet sheets fragile; uneven drying warps. Avoid improvised overloaded presses."
        ],
        "refs": [
          "k17_mold",
          "k17_watermark",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "定量",
          "Basis weight"
        ],
        "text": [
          "假设0.10 m²干纸重8 g，定量80 g/m²；实际需规定调湿条件。孔洞、厚薄、掉纤及收缩是检查项。",
          "Hypothetical 8 g dry over .10 m² is 80 g/m²; condition appropriately. Inspect holes, uniformity, shedding and shrinkage."
        ],
        "refs": [
          "k17_mold",
          "k17_watermark",
          "k17_rag"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-05",
    "title": [
      "施胶、填料及表面处理",
      "Sizing, fillers and surfaces"
    ],
    "tech": [
      "chemistry",
      "biomass",
      "textiles"
    ],
    "supply": [
      "biomass",
      "chemicals"
    ],
    "keywords": "施胶 填料 淀粉 涂布 吸水 sizing Sizing, fillers and surfaces",
    "related": [
      "K17-04",
      "K07-07"
    ],
    "flow": [
      [
        "内部与表面施胶",
        "Internal and surface sizing"
      ],
      [
        "填料和涂布",
        "Fillers and coating"
      ],
      [
        "检查",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "内部与表面施胶",
          "Internal and surface sizing"
        ],
        "text": [
          "无施胶纸毛细吸水强，书写易洇墨；适配浆内施胶或表面施胶调吸水。低负荷练习用已知淀粉浆薄涂试片并干燥，与未处理纸比墨迹扩散和起皱。",
          "Unsized paper absorbs strongly and ink feathers; internal or surface size adjusts absorption. Compare known starch size on expendable paper against untreated samples for spread and curl."
        ],
        "refs": [
          "k17_pulp",
          "k17_pres"
        ],
        "type": "route"
      },
      {
        "title": [
          "填料和涂布",
          "Fillers and coating"
        ],
        "text": [
          "合格矿物填料可改善白度、不透明及平滑，但降低部分纤维结合；涂布为表面层，压光改善平滑。纸种按印刷、包装、过滤和保存设计。",
          "Qualified mineral fillers can improve brightness/opacity/smoothness but reduce some bonding; coatings are surface layers, calendering smooths. Design by print, pack, filter or archival duty."
        ],
        "refs": [
          "k17_pulp",
          "k17_pres"
        ],
        "type": "route"
      },
      {
        "title": [
          "检查",
          "Checks"
        ],
        "text": [
          "记录定量、厚度、吸水、墨线、折强和老化条件；酸性及污染影响保存，食品接触用合格材料。",
          "Log basis weight, thickness, uptake, feathering, folds and aging; acidity/contaminants affect preservation; food-grade materials for contact."
        ],
        "refs": [
          "k17_pulp",
          "k17_pres"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-06",
    "title": [
      "笔墨与书写技术",
      "Pens, inks and writing"
    ],
    "tech": [
      "tools",
      "biomass",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "services"
    ],
    "keywords": "毛笔 芦苇笔 墨 炭黑 墨水 writing ink Pens, inks and writing",
    "related": [
      "K05-04",
      "K17-01",
      "K17-05"
    ],
    "flow": [
      [
        "书写工具",
        "Writing implements"
      ],
      [
        "墨与载体",
        "Ink and substrate"
      ],
      [
        "检验",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "书写工具",
          "Writing implements"
        ],
        "text": [
          "泥板用刻划工具，毛笔以适合纤维和柄，芦苇笔等以整形端部配墨，现代笔依储墨和流量控制。先在废片试线宽、吸水及刮伤。",
          "Stylus for clay, suitable fibres/handle for brush, shaped reed for ink, modern pens control reservoir/flow. Test line width, absorption and scratches on scrap."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "墨与载体",
          "Ink and substrate"
        ],
        "text": [
          "炭黑类颜料墨需稳定分散与适配胶，染料墨溶解性与耐光不同；历史铁胆墨可能造成纸腐蚀。使用已知安全墨水，不制未知金属盐墨，墨和纸按保存目的匹配。",
          "Carbon pigment inks need dispersion/binder; dye inks differ in solubility/lightfastness; historic iron-gall ink can corrode paper. Use known safe ink and compatible paper."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Checks"
        ],
        "text": [
          "比较洇墨、透背、耐水、摩擦及干燥，不在珍贵原件做试验。",
          "Compare feathering, strike-through, water/rub resistance and drying on expendable samples."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-07",
    "title": [
      "雕版与活字印刷",
      "Block printing and movable type"
    ],
    "tech": [
      "wood",
      "tools",
      "metallurgy",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "machinery",
      "services"
    ],
    "keywords": "雕版 活字 排版 印刷 油墨 Block printing and movable type",
    "related": [
      "K08-04",
      "K17-05",
      "K17-06"
    ],
    "flow": [
      [
        "雕版",
        "Block printing"
      ],
      [
        "活字",
        "Movable type"
      ],
      [
        "效率",
        "Efficiency"
      ]
    ],
    "sections": [
      {
        "title": [
          "雕版",
          "Block printing"
        ],
        "text": [
          "在低风险软材料或经适配木板上制作反向凸起图文，滚/涂合规印墨，纸面接触并均匀施压，试印校正方向和缺墨。整版适合反复同页，改字通常需修版。",
          "Make reversed relief text/image on safe soft material or suitable wood, apply approved ink, contact paper with even pressure; proof for direction and coverage. Whole blocks repeat a page; edits require repair."
        ],
        "refs": [
          "k17_print",
          "k17_vellum"
        ],
        "type": "route"
      },
      {
        "title": [
          "活字",
          "Movable type"
        ],
        "text": [
          "可复用单字依统一字高和排版格组成版面，锁版试印、校对、批量压印后拆版归类。泥木金属活字各有精度、耐久和材料依赖。LOC指出亚洲雕版及早期活字先于欧洲古腾堡。",
          "Reusable uniform-height characters compose a page, lock/proof/correct, print then redistribute. Clay, wood and metal differ in precision/life. LOC notes Asian block and movable type predated Gutenberg."
        ],
        "refs": [
          "k17_print",
          "k17_vellum"
        ],
        "type": "route"
      },
      {
        "title": [
          "效率",
          "Efficiency"
        ],
        "text": [
          "假设制版2 h，每页印30 s，100页印刷约0.83 h另加制版2 h；未计干燥、换纸和废品。",
          "Hypothetical 2 h setup and 30 s/page gives .83 h for 100 impressions plus setup, excluding drying/rejects."
        ],
        "refs": [
          "k17_print",
          "k17_vellum"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-08",
    "title": [
      "机械印刷与现代纸业",
      "Mechanical printing and modern paper industry"
    ],
    "tech": [
      "mechanics",
      "industrychem",
      "wood",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "machinery",
      "power",
      "chemicals",
      "water"
    ],
    "keywords": "造纸机 长网 压榨 烘缸 胶印 废纸 Mechanical printing and modern paper industry",
    "related": [
      "K17-03",
      "K17-04",
      "K17-07"
    ],
    "flow": [
      [
        "连续造纸",
        "Continuous papermaking"
      ],
      [
        "印刷及回收",
        "Printing and recycling"
      ],
      [
        "验收",
        "QA"
      ]
    ],
    "sections": [
      {
        "title": [
          "连续造纸",
          "Continuous papermaking"
        ],
        "text": [
          "纸浆备料、净化、流浆箱布浆到网部，连续脱水、压榨、烘干、施胶/涂布及卷取裁切。依水、电、蒸汽、网毯和控制系统；废水和化学回收是生产条件。",
          "Stock prep/cleaning, headbox and forming wire, drainage, press, drying, sizing/coating, winding/cutting. Needs water, power, steam, fabrics and control; effluent/chemical recovery integral."
        ],
        "refs": [
          "k17_pulp",
          "k17_fib"
        ],
        "type": "route"
      },
      {
        "title": [
          "印刷及回收",
          "Printing and recycling"
        ],
        "text": [
          "凸版直接转印、胶印间接转印、数字印刷无传统固定版；按批量、图文、质量和换版成本比较。废纸分选、碎解、筛净、必要脱墨及再抄，纤维损失需补原料。",
          "Letterpress direct relief, offset indirect transfer, digital without fixed plates; compare volume, content, quality and setup. Recovered paper sort, repulp, screen/deink as needed; replenish fibre losses."
        ],
        "refs": [
          "k17_pulp",
          "k17_fib"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "QA"
        ],
        "text": [
          "记录干浆/成纸吨位、用水能耗边界、定量、强度、废品和再生含量；不得把循环用水量当新取水。",
          "Record dry pulp/paper tonnes, water/energy boundary, basis weight, strength, rejects and recycled content; recirculation is not fresh withdrawal."
        ],
        "refs": [
          "k17_pulp",
          "k17_fib"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K17-09",
    "title": [
      "装订、存储与信息保存",
      "Binding, storage and preservation"
    ],
    "tech": [
      "wood",
      "textiles",
      "tools",
      "computing"
    ],
    "supply": [
      "biomass",
      "services",
      "electronics"
    ],
    "keywords": "装订 档案 保存 索引 数字化 Binding, storage and preservation",
    "related": [
      "K17-01",
      "K17-07",
      "K12-07"
    ],
    "flow": [
      [
        "装订和索引",
        "Binding and indexing"
      ],
      [
        "长期保存",
        "Long-term preservation"
      ],
      [
        "检验",
        "Checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "装订和索引",
          "Binding and indexing"
        ],
        "text": [
          "散页可折叠成书帖、排序校页、用适配针线或低负荷胶装并加封面；保留翻页余量及书脊活动。档案标识题名、日期、版本、来源和位置。",
          "Fold loose sheets into sections, collate, sew or use suitable light adhesive and covers; allow opening at spine. Index title, date, version, provenance and location."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "长期保存",
          "Long-term preservation"
        ],
        "text": [
          "洁净、稳定温湿、避光、防虫水火及合适无酸档案容器；贵重纸张不自行漂白、湿洗或胶带修补。数字化用图像、文本、元数据和多副本完整性校验，原件仍需保存。",
          "Stable clean climate, light/pest/water/fire protection and archival enclosures; no DIY bleaching, wet cleaning or tape on valuable paper. Digitize with images/text/metadata and checked copies while preserving originals."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "route"
      },
      {
        "title": [
          "检验",
          "Checks"
        ],
        "text": [
          "定期检查霉、脆裂、墨腐蚀、虫害及文件可读性；LOC强调预防性保存而非事后修补。",
          "Inspect mold, brittleness, ink corrosion, pests and file readability; LOC stresses preventive preservation."
        ],
        "refs": [
          "k17_pres",
          "k17_rag"
        ],
        "type": "knowledge"
      }
    ]
  }
];
