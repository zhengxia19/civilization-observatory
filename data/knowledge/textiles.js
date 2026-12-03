// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const textileSources = {
  "k12_fibre": [
    "FAO coir fibre processing",
    "https://www.fao.org/4/y3612e/y3612e04.htm"
  ],
  "k12_silk": [
    "FAO silk reeling and testing",
    "https://www.fao.org/4/x2099e/x2099e03.htm"
  ],
  "k12_loom": [
    "Smithsonian loom, weaving and tools",
    "https://www.si.edu/object/loom-unfinished-weaving-and-weaving-tools%3ANMAI_28461"
  ],
  "k12_andean": [
    "Smithsonian Andean weaving, spindle and natural dyes",
    "https://folklife.si.edu/magazine/quechua-women-weavers-peru"
  ],
  "k12_pulp": [
    "FAO non-wood fibre supply",
    "https://www.fao.org/4/w7990e/w7990e08.htm"
  ],
  "k12_d1": [
    "CCI natural fibre identification, microscopy reference images",
    "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/identification-natural-fibres.html"
  ],
  "k12_d2": [
    "CottonWorks cotton opening and cleaning",
    "https://cottonworks.com/product-innovation/nonwovens/technical-and-performance-guide/"
  ],
  "k12_d3": [
    "FAO AGRIS: retting of bast fibre crops review",
    "https://agris.fao.org/search/en/providers/122436/records/6759c1d20ce2cede71cb1040"
  ],
  "k12_d4": [
    "IWTO wool first-stage processing",
    "https://iwto.org/wool-supply-chain/first-stage-processing/"
  ],
  "k12_d5": [
    "FAO silk reeling and testing, chapter 6",
    "https://www.fao.org/4/x2099e/x2099e07.htm"
  ],
  "k12_d6": [
    "CottonWorks weaving basics",
    "https://cottonworks.com/learning-hub/weaving/weaving-basics/"
  ],
  "k12_d7": [
    "CottonWorks knit basics",
    "https://cottonworks.com/learning-hub/knitting/knit-basics/"
  ],
  "k12_d8": [
    "CottonWorks dyeing basics",
    "https://cottonworks.com/learning-hub/dyeing/dyeing-basics/"
  ],
  "k12_d9": [
    "CottonWorks quality testing",
    "https://cottonworks.com/learning-hub/quality-assurance/quality-testing/"
  ],
  "k12_d10": [
    "CottonWorks garment construction",
    "https://cottonworks.com/learning-hub/garment-manufacturing/garment-construction/"
  ],
  "k12_d11": [
    "UNEP textile value chain global stocktaking",
    "https://wedocs.unep.org/items/2769638e-ab44-4d60-8236-b527328ade61"
  ]
};
export const textileKnowledge = [
  {
    "id": "K12-01",
    "title": [
      "纤维分类与鉴别",
      "Fibre classification and identification"
    ],
    "tech": [
      "textiles",
      "biomass",
      "chemistry"
    ],
    "supply": [
      "biomass",
      "chemicals",
      "agriculture"
    ],
    "keywords": "棉 麻 羊毛 蚕丝 化纤 纤维 fibre cotton wool",
    "related": [
      "K05-03",
      "K05-06"
    ],
    "flow": [
      [
        "查来源",
        "Check provenance"
      ],
      [
        "观察纤维",
        "Inspect fibres"
      ],
      [
        "按用途选料",
        "Select by use"
      ]
    ],
    "sections": [
      {
        "title": [
          "识别分类",
          "Identify fibre groups"
        ],
        "text": [
          "棉为种毛、麻为韧皮/其他植物组织纤维，羊毛和蚕丝主要蛋白质；再生纤维素与合成聚合物纤维是不同工业路线。放大观察长度、卷曲、粗细及截面，辅以来源和专业显微/光谱，不用燃烧未知纤维鉴定。",
          "Cotton is seed hair, flax/bast other plant fibres; wool/silk mainly proteins. Regenerated cellulose differs from synthetic polymers. Inspect length, crimp, fineness/section, provenance and microscopy/spectroscopy; don't burn unknown fibres."
        ],
        "refs": [
          "k12_fibre",
          "k12_silk"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择材料",
          "Material choice"
        ],
        "text": [
          "棉麻适合多种织物，羊毛卷曲利于蓬松保温，丝为长丝候选；椰棕粗而耐某些湿态工况，不能等同细纺纤维。比较湿强、耐磨、手感及清洗需求。",
          "Cotton/flax serve many fabrics; wool crimp aids loft, silk offers filament; coarse coir suits some wet duties, not fine spinning. Compare wet strength, abrasion, handle and cleaning."
        ],
        "refs": [
          "k12_fibre",
          "k12_silk"
        ],
        "type": "route"
      },
      {
        "title": [
          "分级",
          "Grading"
        ],
        "text": [
          "记录物种、批次、平均长度、杂质、含水、线密度和用途，不由天然/合成直接判定质量。",
          "Record species, lot, length, impurities, moisture, linear density and duty; natural/synthetic is not a quality grade."
        ],
        "refs": [
          "k12_fibre"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "显微识别与替代条件",
          "Microscopy and substitution"
        ],
        "text": [
          "CCI显微参考图可区分棉的扁带扭转、亚麻的节状特征、羊毛鳞片和丝的平滑长丝。混纺、染整及老化会妨碍识别；需与已知样品比对或由实验室分析。纤维性能须在规定湿度、样长和方法下测定，实际强度数据未入库。",
          "CCI microscopy reference images distinguish cotton convolutions, flax nodes, wool scales and smooth silk filaments. Blends, finishes and degradation complicate identification; compare known samples or use laboratory analysis. Test properties under specified humidity, gauge length and method; measured strength values remain missing."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d1"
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
                  "棉/麻",
                  "Cotton/flax"
                ],
                [
                  "纤维素；吸湿、纺纱准备不同",
                  "Cellulose; moisture and preparation differ"
                ]
              ],
              [
                [
                  "羊毛/丝",
                  "Wool/silk"
                ],
                [
                  "蛋白质；热湿与化学敏感性不同",
                  "Protein; differing thermal/chemical sensitivity"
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
    "id": "K12-02",
    "title": [
      "植物纤维制备",
      "Preparing plant fibres"
    ],
    "tech": [
      "textiles",
      "tools",
      "biomass"
    ],
    "supply": [
      "biomass",
      "agriculture",
      "machinery"
    ],
    "keywords": "轧棉 沤麻 苎麻 脱胶 打麻 cotton retting flax",
    "related": [
      "K05-03",
      "K07-06",
      "K12-01"
    ],
    "flow": [
      [
        "选择纤维部位",
        "Select tissue"
      ],
      [
        "分离清洗",
        "Separate and clean"
      ],
      [
        "梳理分级",
        "Align and grade"
      ]
    ],
    "sections": [
      {
        "title": [
          "棉纤维",
          "Cotton"
        ],
        "text": [
          "成熟棉铃收集后干燥去杂，用适配轧花装置分离种子，开松梳理使纤维分散并成条；手工小批可用洁净已轧棉，机械路线需防卷入和粉尘。",
          "Harvest mature bolls, dry/clean, gin to remove seeds, open/card into sliver; hand practice can start with clean ginned cotton. Machinery needs guarding/dust control."
        ],
        "refs": [
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "麻与叶纤维",
          "Bast and leaf fibres"
        ],
        "text": [
          "亚麻等沤制使连接组织降解，随后破茎、打麻、梳麻；苎麻脱胶和叶纤维刮取需物种专用工艺。受控沤制收集废水，过沤会损伤纤维；不用未知强碱。",
          "Flax retting breaks down binding tissues, followed by breaking, scutching and hackling. Ramie degumming and leaf scraping need species-specific methods. Contain retting water; overretting damages fibre. No unknown caustics."
        ],
        "refs": [
          "k12_fibre",
          "k12_pulp"
        ],
        "type": "route"
      },
      {
        "title": [
          "回收率",
          "Recovery"
        ],
        "text": [
          "假设10 kg干植物材料回收2 kg净干纤维，干基得率20%；不是某物种实测得率。",
          "Hypothetical 10 kg dry plants yields 2 kg dry clean fibre, 20%; not a species yield."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "轧花与韧皮分离",
          "Ginning and bast separation"
        ],
        "text": [
          "棉轧花分离种子与纤维，后续开松清洁去除残杂；麻类沤麻帮助韧皮束从茎秆分离，再破茎、打麻与梳理。沤制效果随品种与条件变化，过度处理损伤纤维。假设100 kg原料得30 kg合格纤维，得率30%，不是实际棉麻标准。",
          "Ginning separates seed and lint; opening and cleaning remove remaining trash. Retting bast crops releases fibre bundles from stems before breaking, scutching and hackling. Overprocessing can damage fibres. Illustrative 30 kg acceptable fibre from 100 kg feed is 30%, not an actual crop standard."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d2",
          "k12_d3"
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
                  "棉",
                  "Cotton"
                ],
                [
                  "轧花、开松、除杂",
                  "Gin, open, clean"
                ]
              ],
              [
                [
                  "麻",
                  "Bast"
                ],
                [
                  "沤制、破茎、梳理",
                  "Ret, break, hackle"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-02-process.svg",
            "alt": [
              "轧花与韧皮分离",
              "Ginning and bast separation"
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
    "id": "K12-03",
    "title": [
      "动物纤维制备",
      "Preparing animal fibres"
    ],
    "tech": [
      "textiles",
      "biomass",
      "tools"
    ],
    "supply": [
      "biomass",
      "agriculture",
      "machinery"
    ],
    "keywords": "羊毛 剪毛 洗毛 梳毛 缫丝 silk reeling wool",
    "related": [
      "K11-02",
      "K05-06",
      "K12-01"
    ],
    "flow": [
      [
        "分级原料",
        "Grade feed"
      ],
      [
        "清洗或缫丝",
        "Scour or reel"
      ],
      [
        "整理纤维",
        "Prepare fibres"
      ]
    ],
    "sections": [
      {
        "title": [
          "羊毛",
          "Wool"
        ],
        "text": [
          "合规剪毛后按长度、细度和污损分拣，适配温和清洗去汗脂、泥土，避免过度搅动和温差造成非计划毡化；干燥、开松梳理或精梳，分别准备粗纺或精纺。",
          "Grade responsibly shorn fleece for length/fineness/soil; appropriate scouring removes grease/dirt without unintended felting from agitation/temperature shifts. Dry/open/card or comb for woollen/worsted routes."
        ],
        "refs": [
          "k12_andean",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "蚕丝",
          "Silk"
        ],
        "text": [
          "蚕茧丝为长丝，缫丝通过适配软化丝胶、找绪和合并多根丝形成生丝；断丝与废茧可纺短纤维。养蚕、热水、缫丝设备、质量分级是前置，使用专业工艺并防烫。",
          "Cocoon silk is filament; reeling softens sericin, locates ends and combines filaments into raw silk. Broken/waste cocoons can be spun as staple. Sericulture, hot-water/reeling equipment and grading are prerequisites."
        ],
        "refs": [
          "k12_silk"
        ],
        "type": "route"
      },
      {
        "title": [
          "净毛率",
          "Clean yield"
        ],
        "text": [
          "假设原毛5 kg、洗净干毛3 kg，净得率60%；含水、油脂和泥土须统一口径。",
          "Hypothetical 5 kg fleece to 3 kg dry clean wool gives 60%; normalize moisture, grease and dirt."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "毛纤维与丝长丝",
          "Wool and silk filaments"
        ],
        "text": [
          "IWTO将原毛去脂、去杂和梳理分成工序，纤维直径、长度及洁净得率影响后续毛纺路线。FAO丝缫手册第6章说明多根茧丝并合成单根生丝，检查断头、均匀性及生丝回收。两路线不能采用相同的纺前处理。",
          "IWTO separates scouring, cleaning and carding; diameter, staple length and clean yield affect wool spinning. FAO silk manual chapter 6 describes combining cocoon filaments into one raw-silk thread; check breaks, uniformity and recovery. The routes require different preparation."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d4",
          "k12_d5"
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
                  "羊毛",
                  "Wool"
                ],
                [
                  "分级、洗毛、梳理",
                  "Grade, scour, card"
                ]
              ],
              [
                [
                  "蚕丝",
                  "Silk"
                ],
                [
                  "茧丝解舒、并合、卷绕",
                  "Unreel, combine, wind"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-03-process.svg",
            "alt": [
              "毛纤维与丝长丝",
              "Wool and silk filaments"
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
    "id": "K12-04",
    "title": [
      "纺纱路线",
      "Spinning routes"
    ],
    "tech": [
      "textiles",
      "tools",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "machinery"
    ],
    "keywords": "手纺 纺锤 纺车 捻度 tex spinning spindle",
    "related": [
      "K07-06",
      "K12-02",
      "K12-03"
    ],
    "flow": [
      [
        "梳成条",
        "Prepare sliver"
      ],
      [
        "牵伸加捻",
        "Draft and twist"
      ],
      [
        "卷绕检验",
        "Wind and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "手纺与纺锤",
          "Hand and spindle spinning"
        ],
        "text": [
          "将梳理纤维松散成条，抽出少量纤维保持搭接，以手搓或纺锤旋转加入捻度，逐段牵伸并卷绕。过度牵伸会断、过捻会硬，捻向及粗细需保持均匀。可反向合股提高稳定性。",
          "Draft overlapping fibres from prepared sliver, twist by hand or spindle, repeat and wind. Excess draft breaks, excess twist stiffens; keep direction and thickness consistent. Opposite plying can balance torque."
        ],
        "refs": [
          "k12_andean"
        ],
        "type": "route"
      },
      {
        "title": [
          "纺车与工业纺纱",
          "Wheel and industrial spinning"
        ],
        "text": [
          "纺车使旋转较连续，机械环锭或转杯等依纤维长度、条子准备、牵伸/集聚和卷绕控制。设备提升产量需动力、维护和防卷入；长丝缫丝不等于短纤纺纱。",
          "Wheels sustain rotation; ring/rotor spinning depend on staple length, preparation, drafting/collection and winding. Powered machines require energy, maintenance and guarding; reeling is not staple spinning."
        ],
        "refs": [
          "k12_andean",
          "k12_silk"
        ],
        "type": "route"
      },
      {
        "title": [
          "线密度",
          "Linear density"
        ],
        "text": [
          "假设100 m纱重5 g，线密度50 tex；如10分钟纺20 m，长度效率2 m/min，需同时核实断头和均匀度。",
          "100 m at hypothetical 5 g is 50 tex; 20 m in ten minutes gives 2 m/min, with breakage/evenness checked."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "纺纱计量与传动关系",
          "Spinning measurement and drive"
        ],
        "text": [
          "纺锤旋转给纤维束加捻，牵伸控制单位长度质量；纺车用轮与带传递旋转，机械纺纱另需稳定牵伸、加捻及卷绕。tex为1000 m纱线的克数，假设100 m重2 g即20 tex；实测捻度应注明捻向与每米转数。产能用合格纱质量/有效工时，而非空载转速。",
          "A spindle twists fibres while drafting sets mass per length; a wheel transfers rotation through a drive, while industrial spinning coordinates drafting, twisting and winding. Tex is grams per 1,000 m: an illustrative 100 m weighing 2 g gives 20 tex. Record twist direction and turns per metre; measure accepted yarn per working hour, not unloaded speed."
        ],
        "type": "knowledge",
        "refs": [
          "k12_fibre",
          "k12_d6"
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
                  "手纺",
                  "Hand spindle"
                ],
                [
                  "牵伸、捻度靠操作者",
                  "Manual drafting/twist"
                ]
              ],
              [
                [
                  "纺车",
                  "Spinning wheel"
                ],
                [
                  "轮、带、纺锤",
                  "Wheel, belt, spindle"
                ]
              ],
              [
                [
                  "机械纺",
                  "Machine spinning"
                ],
                [
                  "牵伸、加捻、卷绕协调",
                  "Coordinated draft, twist, winding"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-04-process.svg",
            "alt": [
              "纺纱计量与传动关系",
              "Spinning measurement and drive"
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
    "id": "K12-05",
    "title": [
      "织造与非织造",
      "Weaving and nonwovens"
    ],
    "tech": [
      "textiles",
      "wood",
      "mechanics",
      "tools"
    ],
    "supply": [
      "biomass",
      "machinery"
    ],
    "keywords": "织机 经纬 梭 平纹 斜纹 针织 毡 weaving felt",
    "related": [
      "K12-04",
      "K08-04"
    ],
    "flow": [
      [
        "设计经纬",
        "Plan warp and weft"
      ],
      [
        "形成织物",
        "Form fabric"
      ],
      [
        "整理检查",
        "Finish and inspect"
      ]
    ],
    "sections": [
      {
        "title": [
          "简易织机与平纹",
          "Simple loom and plain weave"
        ],
        "text": [
          "框架张紧平行经线，用分经杆或综交替提起奇偶经线形成梭口，纬线穿过后用打纬工具推紧，再交换梭口。非承重样品用稳定小木框和已知纱线；张力不均会歪斜，边缘不可过紧。",
          "Tension parallel warp on a frame; use heddles/shed rod to alternate odd/even threads, pass weft, beat and reverse shed. A small stable frame and known yarn suffice for samples. Uneven tension skews fabric; avoid tight selvages."
        ],
        "refs": [
          "k12_loom",
          "k12_andean"
        ],
        "type": "route"
      },
      {
        "title": [
          "斜纹、针织和毡制",
          "Twill, knitting and felting"
        ],
        "text": [
          "斜纹让组织点逐行偏移形成斜线；针织靠线圈连接而非正交经纬，通常伸展较大；羊毛毡利用合适毛纤维湿热与摩擦交缠，不需先纺纱。根据透气、弹性、厚度及耐用选路线。",
          "Twill shifts interlacings across rows; knitting interloops yarn rather than orthogonal warp/weft, often more extensible; wool felt entangles suitable fibres by controlled moisture/heat/agitation without yarn. Select by air flow, stretch, thickness and durability."
        ],
        "refs": [
          "k12_loom",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "经线数量",
          "Warp count"
        ],
        "text": [
          "假设有效宽20 cm、经密4根/cm，约80根经线，另计边线、织缩和上机余量。",
          "Hypothetical 20 cm width at four ends/cm requires about 80 ends plus selvage and loom take-up allowance."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "织机机构与织物组织",
          "Loom mechanisms and fabric structures"
        ],
        "text": [
          "经纱由经轴供给，综框形成梭口，纬纱横向插入，筘打纬后卷布。平纹经纬交替，斜纹交织点逐行移位；针织以线圈连接，毡制以纤维纠缠形成片材。比较伸长、孔隙、面密度和用途，不按组织名称直接推断强度。",
          "A warp beam supplies warp; heddles form sheds, weft is inserted, a reed beats it into place, and cloth is taken up. Plain weave alternates crossings; twill shifts them row to row. Knits interconnect loops and felt entangles fibres. Compare extension, porosity, mass per area and use, not presumed strength."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d6",
          "k12_d7"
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
                  "机织",
                  "Woven"
                ],
                [
                  "经纬交错",
                  "Warp/weft interlacing"
                ]
              ],
              [
                [
                  "针织",
                  "Knit"
                ],
                [
                  "线圈连接",
                  "Interlooping"
                ]
              ],
              [
                [
                  "毡",
                  "Felt"
                ],
                [
                  "纤维纠缠",
                  "Fibre entanglement"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-05-process.svg",
            "alt": [
              "织机机构与织物组织",
              "Loom mechanisms and fabric structures"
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
    "id": "K12-06",
    "title": [
      "染色与印花",
      "Dyeing and printing"
    ],
    "tech": [
      "textiles",
      "chemistry",
      "biomass"
    ],
    "supply": [
      "chemicals",
      "biomass",
      "water"
    ],
    "keywords": "染色 靛蓝 茜草 媒染 色牢度 印花 dye mordant",
    "related": [
      "K05-05",
      "K12-05"
    ],
    "flow": [
      [
        "辨认纤维染料",
        "Identify fibre and dye"
      ],
      [
        "制作小样",
        "Make swatches"
      ],
      [
        "测试牢度",
        "Test fastness"
      ]
    ],
    "sections": [
      {
        "title": [
          "天然染料与媒染",
          "Natural dyes and mordants"
        ],
        "text": [
          "茜草、靛蓝等不同色素需不同染色机制；蛋白纤维与纤维素亲和性不同，媒染可改变结合和色泽，但金属盐及废水需控制。使用已表征商业染料及适配说明作小样，不以未知植物或有毒金属盐调色。",
          "Madder, indigo and other colorants have distinct mechanisms; protein/cellulose affinity differs. Mordants alter bonding/color but require chemical/wastewater control. Use characterized dyes and instructions for swatches, not unknown plants/toxic salts."
        ],
        "refs": [
          "k12_andean",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "印花与工业染整",
          "Printing and industrial dyeing"
        ],
        "text": [
          "印花局部施色，染色通常整批处理；活性、酸性、分散等染料按纤维选型。工业固色、洗涤、整理与废水处理需受控温度、pH和设备；不以色深判断牢度。",
          "Printing localizes color; dyeing treats bulk. Reactive, acid and disperse dyes match fibres. Industrial fixation, washing/finishing need controlled pH, heat and effluent treatment; shade depth is not fastness."
        ],
        "refs": [
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "同批小样记录染料、纤维、工艺条件，按用途检测洗涤、摩擦、光照色牢度及残留。",
          "Log dye, fibre and conditions; test wash, rub, light fastness and residues for duty."
        ],
        "refs": [
          "k12_andean"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "染整质量与废物流",
          "Dyeing quality and effluent"
        ],
        "text": [
          "按纤维与染料体系选择前处理、染色、洗除浮色和干燥；植物染料需确认物种与有效色素，媒染剂并非都安全。CottonWorks将耐洗、摩擦、光照等色牢度与批间色差作为不同检验；工业废水需要分流与处理。",
          "Match preparation, dyeing, removal of unfixed color and drying to fibre and dye. Identify botanical dyes and active pigments; mordants are not universally safe. CottonWorks distinguishes wash, rub and light fastness and shade consistency. Industrial effluent requires segregation and treatment."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d8",
          "k12_d9",
          "k12_d11"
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
                  "染色",
                  "Dyeing"
                ],
                [
                  "整批颜色与均匀性",
                  "Shade and uniformity"
                ]
              ],
              [
                [
                  "印花",
                  "Printing"
                ],
                [
                  "定位、图案与固色",
                  "Registration and fixation"
                ]
              ],
              [
                [
                  "验收",
                  "Release"
                ],
                [
                  "色牢度、废水与残留",
                  "Fastness, effluent, residues"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-06-process.svg",
            "alt": [
              "染整质量与废物流",
              "Dyeing quality and effluent"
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
    "id": "K12-07",
    "title": [
      "缝制与服装",
      "Sewing and garments"
    ],
    "tech": [
      "textiles",
      "tools",
      "measurement"
    ],
    "supply": [
      "biomass",
      "machinery"
    ],
    "keywords": "裁剪 缝制 纸样 缝份 针线 sewing pattern",
    "related": [
      "K07-04",
      "K12-05",
      "K18-02"
    ],
    "flow": [
      [
        "量体制样",
        "Measure and pattern"
      ],
      [
        "裁剪缝合",
        "Cut and sew"
      ],
      [
        "试穿维修",
        "Fit and repair"
      ]
    ],
    "sections": [
      {
        "title": [
          "纸样与裁剪",
          "Patterns and cutting"
        ],
        "text": [
          "按实际尺寸和活动量制作纸样，标布纹方向、折线和缝份；先用廉价布试样，检查活动与贴合，再排样裁剪。针织与机织伸缩不同，不能沿用同一版型。",
          "Make patterns from measurements and ease, mark grain, fold and seam allowance; test muslin first, then lay out/cut. Knits and wovens need different stretch allowances."
        ],
        "refs": [
          "k12_loom"
        ],
        "type": "route"
      },
      {
        "title": [
          "手缝与机缝",
          "Hand and machine sewing"
        ],
        "text": [
          "轻型练习用适配针线，回针缝形成连续接缝，包边或折边减少脱散；机缝提高重复性，需匹配针号、线张力和布料。破损先补强周围完整区域，保护服装须独立认证。",
          "Use suitable needle/thread for light samples, backstitch for continuous seams, bound/turned edges against fraying. Machines improve repeatability with correct needle/tension. Repair into sound surrounding fabric; protective garments require certification."
        ],
        "refs": [
          "k12_loom",
          "k12_andean"
        ],
        "type": "route"
      },
      {
        "title": [
          "布料利用率",
          "Fabric utilization"
        ],
        "text": [
          "假设2 m²布裁出1.5 m²合格零件，面积利用率75%，余料可用于补片，不忽略缩水及布纹限制。",
          "Hypothetical 2 m² yielding 1.5 m² parts gives 75%; retain scraps for patches, account shrinkage/grain."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "裁剪排料与接缝",
          "Marker layout and seams"
        ],
        "text": [
          "纸样标注布纹方向、接缝余量与配对部件；工业排料把多个裁片布置于铺布幅面。假设用布2 m²，合格裁片1.6 m²，利用率80%。接缝类型、针距、线与面料须匹配，检查脱线、跳针、接缝滑移和耐洗尺寸变化。",
          "Mark grain direction, seam allowance and matched pieces. Industrial markers arrange pieces over fabric width. Illustrative 1.6 m² cut from 2 m² gives 80% utilization. Match seam, stitch, thread and fabric; inspect unraveling, skipped stitches, seam slippage and wash dimensional changes."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d10",
          "k12_d9"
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
                  "平接/缝合",
                  "Joined seam"
                ],
                [
                  "缝份、滑移及强度",
                  "Allowance, slippage, strength"
                ]
              ],
              [
                [
                  "包边",
                  "Edge finish"
                ],
                [
                  "防散边、弯折检查",
                  "Fray control and flex"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-07-process.svg",
            "alt": [
              "裁剪排料与接缝",
              "Marker layout and seams"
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
    "id": "K12-08",
    "title": [
      "绳网与功能纺织",
      "Cordage, nets and functional textiles"
    ],
    "tech": [
      "textiles",
      "tools",
      "mechanics"
    ],
    "supply": [
      "biomass",
      "transport",
      "machinery"
    ],
    "keywords": "绳网 网眼 帆 滤布 保温 functional textiles",
    "related": [
      "K07-06",
      "K12-05",
      "K12-06"
    ],
    "flow": [
      [
        "定义功能",
        "Define function"
      ],
      [
        "选择组织",
        "Choose structure"
      ],
      [
        "检验服役性能",
        "Qualify duty"
      ]
    ],
    "sections": [
      {
        "title": [
          "绳网及滤布",
          "Nets and filter fabrics"
        ],
        "text": [
          "按K07绳索路线制作轻负荷网样，用等间距交结或织造形成网眼；筛分按粒径与开孔，过滤还受孔道、堵塞和压差影响。普通布过滤不能保证饮水微生物安全。",
          "Use K07 cordage for light net samples with regular knots/interlacing. Screening depends on aperture; filtration also pores, clogging and pressure. Cloth alone does not ensure safe drinking water."
        ],
        "refs": [
          "k12_loom",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "帆、保温与防水",
          "Sails, insulation and water resistance"
        ],
        "text": [
          "帆需抗拉、撕裂和耐候，接缝与受力点专业设计；毡和蓬松纤维利用静止空气保温，受潮可能降低性能；防水涂层需验证耐折、渗透与透湿，不能把涂蜡布作为安全救生或耐压材料。",
          "Sails need tensile/tear/weather performance and engineered seams/load points. Loft traps still air, moisture can reduce insulation. Waterproof coatings need flex, permeation and breathability tests; waxed cloth is not certified life-safety/pressure material."
        ],
        "refs": [
          "k12_fibre",
          "k12_silk"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择依据",
          "Selection"
        ],
        "text": [
          "记录孔径、单位面积质量、湿干变形、强力及适用场景；安全网、吊带、船帆需额定产品。",
          "Record aperture, areal mass, wet/dry deformation, strength and duty; safety nets, slings and service sails require rated products."
        ],
        "refs": [
          "k12_fibre"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "功能织物的性能定义",
          "Functional textile metrics"
        ],
        "text": [
          "网具按网目尺寸、线径和结节/无结结构描述；过滤布须按孔径分布、压降和颗粒截留效率验证，帆布关注耐候与载荷。测孔径或拉断力不能替代实际过滤或承力认证；生命安全用途只用合格产品。具体网帆实测数据待补。",
          "Describe nets by mesh opening, twine and knot structure. Verify filter cloth through pore distribution, pressure drop and particle retention; sailcloth requires weather/load performance. Pore size or breaking force alone does not certify filtration or load-bearing. Use certified products for safety-critical applications. Measured net/sail data remain pending."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d6",
          "k12_d9"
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
                  "网",
                  "Net"
                ],
                [
                  "孔径、拉伸和结节",
                  "Opening, tensile and knots"
                ]
              ],
              [
                [
                  "过滤布",
                  "Filter"
                ],
                [
                  "压降、截留率",
                  "Pressure drop and retention"
                ]
              ],
              [
                [
                  "帆",
                  "Sail"
                ],
                [
                  "受力与耐候",
                  "Load and weathering"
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
    "id": "K12-09",
    "title": [
      "工业纺织与替代纤维",
      "Industrial textiles and alternative fibres"
    ],
    "tech": [
      "textiles",
      "chemistry",
      "industrychem",
      "machining"
    ],
    "supply": [
      "chemicals",
      "biomass",
      "machinery",
      "power"
    ],
    "keywords": "粘胶 再生纤维素 涤纶 尼龙 化纤 回收 textile industry",
    "related": [
      "K12-01",
      "K12-04",
      "K12-06"
    ],
    "flow": [
      [
        "选择原料体系",
        "Choose feed"
      ],
      [
        "专业纺丝纺织",
        "Spin and form"
      ],
      [
        "检测回收",
        "Test and recover"
      ]
    ],
    "sections": [
      {
        "title": [
          "再生与合成纤维",
          "Regenerated and synthetic fibres"
        ],
        "text": [
          "再生纤维素由适配浆料经溶解与再生形成纤维；聚酯、聚酰胺等由工业聚合物熔纺或其他适配路线形成长丝，依赖化工、过滤、纺丝、牵伸和热定形。危险化学制备仅专业设施。",
          "Regenerated cellulose dissolves/reforms qualified pulp; polyester/polyamide use engineered polymer spinning, filtering, drawing and heat-setting. Chemical processing requires qualified facilities."
        ],
        "refs": [
          "k12_pulp",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "工业生产与回收",
          "Industrial production and recycling"
        ],
        "text": [
          "按原料、纺纱或纺丝、织造、染整、检验及包装组织流水线；机械回收开松旧纤维可能缩短纤维，化学回收依纯度和工艺；混纺及涂层使分选困难。比较水、电、热、废水及产品寿命。",
          "Sequence feed, spinning, fabric forming, finishing, testing and packing. Mechanical recycling can shorten fibres; chemical recycling depends on purity/process; blends/coatings complicate sorting. Compare water, electricity, heat, effluent and lifespan."
        ],
        "refs": [
          "k12_pulp",
          "k12_fibre"
        ],
        "type": "route"
      },
      {
        "title": [
          "面密度",
          "Areal mass"
        ],
        "text": [
          "假设0.50 m²布重90 g，面密度180 g/m²；不等于强度或保温值。",
          "Hypothetical 90 g over 0.50 m² gives 180 g/m², not strength or insulation."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "工业链及环境核算",
          "Industrial chain and environmental accounting"
        ],
        "text": [
          "UNEP全链分析指出湿加工、合成纤维生产和使用期洗涤是重要气候影响环节，而棉种植与使用期对缺水影响重要。机械回收纤维常缩短，化学再生需分选及纯度。比较每kg合格织物的水、电、热、废水与使用寿命，具体工厂能水耗仍待统计。",
          "UNEP identifies wet processing, synthetic fibre production and laundering as important climate-impact stages, and cotton cultivation/use as water-scarcity hotspots. Mechanical recycling can shorten fibres; chemical recycling requires sorting and purity. Compare water, power, heat, effluent and lifetime per kg of accepted fabric. Plant-level measured intensities remain pending."
        ],
        "type": "knowledge",
        "refs": [
          "k12_d11"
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
                  "原生天然/合成",
                  "Virgin natural/synthetic"
                ],
                [
                  "土地水或石化原料、加工",
                  "Land/water or petrochemical inputs"
                ]
              ],
              [
                [
                  "机械/化学回收",
                  "Mechanical/chemical recycle"
                ],
                [
                  "纤维长度或纯度及能耗",
                  "Fibre length or purity and energy"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k12-09-process.svg",
            "alt": [
              "工业链及环境核算",
              "Industrial chain and environmental accounting"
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
  }
];
