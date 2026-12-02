// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const electricitySources = {
  "k23_ohm": [
    "OpenStax Ohm's Law",
    "https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"
  ],
  "k23_power": [
    "OpenStax Electric Power and Energy",
    "https://openstax.org/books/college-physics/pages/20-4-electric-power-and-energy"
  ],
  "k23_grid": [
    "EIA Delivery to consumers",
    "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php"
  ],
  "k23_gen": [
    "EIA How electricity is generated",
    "https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php"
  ],
  "k23_safe": [
    "OSHA Electrical general requirements",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.416"
  ],
  "k23_ground": [
    "OSHA Grounding",
    "https://www.osha.gov/etools/construction/electrical-incidents/grounding"
  ]
};
export const electricityKnowledge = [
  {
    "id": "K23-01",
    "title": [
      "电学基础",
      "Electrical fundamentals"
    ],
    "tech": [
      "electricity",
      "conductors",
      "measurement"
    ],
    "supply": [
      "power",
      "electronics"
    ],
    "keywords": "电压 电流 电阻 功率 欧姆定律 Electrical fundamentals",
    "related": [
      "K18-06",
      "K20-01"
    ],
    "flow": [
      [
        "基本量",
        "Quantities"
      ],
      [
        "电路验证",
        "Circuit demonstration"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "基本量",
          "Quantities"
        ],
        "text": [
          "电压是单位电荷能量差，电流为电荷流率，电阻表征特定条件阻碍；欧姆元件V=IR，直流功率P=VI。交流须考虑有效值及功率因数。",
          "Voltage is energy per charge, current charge flow, resistance opposition; ohmic V=IR, DC P=VI. AC needs RMS/power factor."
        ],
        "refs": [
          "k23_ohm",
          "k23_power"
        ],
        "type": "route"
      },
      {
        "title": [
          "电路验证",
          "Circuit demonstration"
        ],
        "text": [
          "仅用隔离限流低压教学套件、额定电阻与仪表，比较串联分压、并联分流，断电变更接线；不触及市电。",
          "Use isolated current-limited low-voltage teaching kits and rated meters/resistors; compare series voltage and parallel current, deenergize for changes."
        ],
        "refs": [
          "k23_ohm",
          "k23_power"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设理想5 V施于100 Ω电阻，I=0.05 A、P=0.25 W；实际选额定元件并留热裕量。",
          "Ideal 5 V across 100 Ω gives .05 A and .25 W; use rated components with thermal margin."
        ],
        "refs": [
          "k23_ohm",
          "k23_power"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-02",
    "title": [
      "导体与绝缘",
      "Conductors and insulation"
    ],
    "tech": [
      "conductors",
      "metallurgy",
      "ceramic",
      "textiles"
    ],
    "supply": [
      "power",
      "electronics",
      "steel",
      "minerals"
    ],
    "keywords": "铜 铝 导体 绝缘 电阻率 Conductors and insulation",
    "related": [
      "K16-10",
      "K09-09"
    ],
    "flow": [
      [
        "导体",
        "Conductors"
      ],
      [
        "绝缘",
        "Insulation"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "导体",
          "Conductors"
        ],
        "text": [
          "铜、铝等导体电阻随电阻率、长度、截面和温度变化；铝接头与铜的机械/电化学相容性需专用件。导体纯度与机械性能均须检验。",
          "Copper/aluminum resistance depends on resistivity, length, area, temperature; Al/Cu joints need compatible hardware. Test purity/mechanics."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "绝缘",
          "Insulation"
        ],
        "text": [
          "陶瓷、玻璃、聚合物和空气间隙分别适配温度、湿度、电压及机械工况；绝缘老化、污染或破损可失效，不能用普通纸布替代额定绝缘。",
          "Ceramics, glass, polymers and air gaps suit different conditions; aging, contamination and damage cause failure. No ordinary paper/cloth substitution."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "同材料同温度、截面积不变时长度加倍电阻加倍；电流固定时I²R损耗加倍。导线载流量由规范与热工决定。",
          "Double length at same area/material/temp doubles resistance and I²R loss at fixed current; ampacity needs code/thermal design."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-03",
    "title": [
      "电化学电源",
      "Electrochemical power sources"
    ],
    "tech": [
      "battery",
      "chemistry",
      "electricity"
    ],
    "supply": [
      "power",
      "chemicals",
      "electronics",
      "minerals"
    ],
    "keywords": "电池 原电池 二次电池 电解质 Electrochemical power sources",
    "related": [
      "K15-01",
      "K18-06"
    ],
    "flow": [
      [
        "原理与选择",
        "Principle and choice"
      ],
      [
        "产品及管理",
        "Product and management"
      ],
      [
        "容量",
        "Capacity"
      ]
    ],
    "sections": [
      {
        "title": [
          "原理与选择",
          "Principle and choice"
        ],
        "text": [
          "电池由电极、电解质及外电路构成，氧化还原将化学能转为电能；一次电池不可任意充电，二次电池按特定体系可逆运行。",
          "Electrodes, electrolyte and external circuit convert chemical to electrical energy via redox. Primary cells not arbitrarily rechargeable; secondary cells use controlled reversible chemistry."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "产品及管理",
          "Product and management"
        ],
        "text": [
          "铅酸、锂离子等体系在能量密度、功率、寿命和风险上不同；使用认证电池、匹配充电器及保护系统，不自制危险电解质或拆解电芯。",
          "Lead-acid, lithium-ion etc differ in energy density, power, life and risk; certified cells, matched chargers/protection, no hazardous electrolytes or teardown."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "容量",
          "Capacity"
        ],
        "text": [
          "假设额定12 V、10 Ah，名义能量120 Wh；实际受电压曲线、放电率、温度和保护限制，不等于保证输出。",
          "12 V ×10 Ah gives nominal 120 Wh; actual depends on voltage, rate, temperature and protection."
        ],
        "refs": [
          "k23_ohm",
          "k23_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-04",
    "title": [
      "电磁发电",
      "Electromagnetic generation"
    ],
    "tech": [
      "generator",
      "electricity",
      "mechanics",
      "conductors"
    ],
    "supply": [
      "power",
      "machinery",
      "electronics"
    ],
    "keywords": "发电机 电磁感应 线圈 转子 Electromagnetic generation",
    "related": [
      "K19-02",
      "K23-02"
    ],
    "flow": [
      [
        "发电原理",
        "Generation"
      ],
      [
        "结构及选择",
        "Structure"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "发电原理",
          "Generation"
        ],
        "text": [
          "穿过线圈的磁通变化产生感应电势；旋转磁场或线圈构成发电机，机械输入来自水轮、风轮或热机。负载下产生反转矩。",
          "Changing magnetic flux induces EMF; rotating field/coil forms generator, mechanically driven by hydro/wind/heat engines. Load creates reaction torque."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "结构及选择",
          "Structure"
        ],
        "text": [
          "定子、转子、磁场系统、轴承、绝缘、冷却和调压构成设备；交流或直流输出依结构及整流。教学仅用低压成品手摇发电机，不接电网。",
          "Stator, rotor, field, bearings, insulation, cooling and regulation form equipment; AC/DC depends on design/rectification. Use low-voltage hand generators only, no grid connection."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设轴输入100 W、净电输出80 W，发电效率80%；剩余20 W主要损耗，不是能源增益。",
          "Hypothetical 100 W shaft and 80 W net electric gives 80% efficiency; remaining 20 W loss."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-05",
    "title": [
      "不同发电路线",
      "Power generation routes"
    ],
    "tech": [
      "electricity",
      "generator",
      "photovoltaic",
      "waterpower",
      "steam"
    ],
    "supply": [
      "power",
      "renewables",
      "coal",
      "gas"
    ],
    "keywords": "水电 风电 光伏 火电 核电 Power generation routes",
    "related": [
      "K20-03",
      "K20-07",
      "K20-08",
      "K20-09"
    ],
    "flow": [
      [
        "机械转电",
        "Mechanical generation"
      ],
      [
        "直接转电",
        "Direct conversion"
      ],
      [
        "比较",
        "Comparison"
      ]
    ],
    "sections": [
      {
        "title": [
          "机械转电",
          "Mechanical generation"
        ],
        "text": [
          "水轮、风轮、蒸汽及燃气轮机经发电机转电；燃料型需燃料运输、冷却、排放和专业热工，水风需场址及资源时序。",
          "Hydro/wind/steam/gas turbines drive generators; fuel routes need supply, cooling/emissions/thermal engineering, hydro/wind resource series/site."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "直接转电",
          "Direct conversion"
        ],
        "text": [
          "光伏以半导体结产生电能，经逆变或直流系统交付；不同路线受温度、阴影、风、水和负荷影响。核电仅由受监管专业设施提供。",
          "PV converts light at semiconductor junctions, delivered through inverter or DC system; resource, temperature and load vary. Nuclear only regulated facilities."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "比较",
          "Comparison"
        ],
        "text": [
          "按净电量、峰时出力、可用率、燃料、水、维护和电网条件比较；不能以装机容量直接代替年电量。",
          "Compare net energy, peak availability, fuel, water, service and grid, not installed MW as annual MWh."
        ],
        "refs": [
          "k23_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-06",
    "title": [
      "变压、整流与电力电子",
      "Transformers, rectification and power electronics"
    ],
    "tech": [
      "electricity",
      "conductors",
      "electronics"
    ],
    "supply": [
      "power",
      "electronics",
      "semiconductor"
    ],
    "keywords": "变压器 整流 逆变 转换 Transformers, rectification and power electronics",
    "related": [
      "K23-01",
      "K23-04",
      "K24-02"
    ],
    "flow": [
      [
        "变压",
        "Transformation"
      ],
      [
        "电力电子",
        "Power electronics"
      ],
      [
        "损耗",
        "Loss"
      ]
    ],
    "sections": [
      {
        "title": [
          "变压",
          "Transformation"
        ],
        "text": [
          "变压器利用交流磁通耦合，理想电压比等于匝数比；不能用普通变压器直接变换稳态直流。绝缘、磁芯、频率和温升需额定设计。",
          "Transformer couples AC magnetic flux; ideal voltage ratio equals turns ratio, not steady DC. Rated insulation/core/frequency/heat design."
        ],
        "refs": [
          "k23_grid",
          "k23_ohm"
        ],
        "type": "route"
      },
      {
        "title": [
          "电力电子",
          "Power electronics"
        ],
        "text": [
          "整流将交流转直流，逆变将直流转交流，DC-DC改变直流电压；依半导体开关、滤波、控制、散热和保护。选认证成品，不搭建市电逆变器。",
          "Rectification AC→DC, inversion DC→AC, DC-DC changes voltage; switches, filters, controls, cooling and protection. Use certified products."
        ],
        "refs": [
          "k23_grid",
          "k23_ohm"
        ],
        "type": "route"
      },
      {
        "title": [
          "损耗",
          "Loss"
        ],
        "text": [
          "假设输入100 W、输出90 W，效率90%，损耗10 W；需按真实负载曲线比较。",
          "100 W in/90 W out hypothetically 90% efficiency, 10 W loss; compare actual load curves."
        ],
        "refs": [
          "k23_grid",
          "k23_ohm"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-07",
    "title": [
      "电机与执行设备",
      "Motors and actuators"
    ],
    "tech": [
      "electricity",
      "mechanics",
      "generator"
    ],
    "supply": [
      "power",
      "machinery",
      "electronics"
    ],
    "keywords": "电机 直流 电机 感应 同步 执行器 Motors and actuators",
    "related": [
      "K19-03",
      "K23-04"
    ],
    "flow": [
      [
        "电动机",
        "Motor"
      ],
      [
        "执行机构",
        "Actuation"
      ],
      [
        "轴功",
        "Shaft power"
      ]
    ],
    "sections": [
      {
        "title": [
          "电动机",
          "Motor"
        ],
        "text": [
          "电磁作用将电能变为转矩，直流、感应和同步电机依不同供电及控制；按负载转矩、速度、启动和工作制选择。",
          "Electromagnetism converts electricity to torque; DC, induction and synchronous motors differ in supply/control. Select by torque, speed, start and duty."
        ],
        "refs": [
          "k23_gen",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "执行机构",
          "Actuation"
        ],
        "text": [
          "电机经齿轮、丝杆或泵驱动机械；调速器及反馈适配负载，必须考虑堵转、过载、制动和护罩。仅低压成品演示。",
          "Motors drive gears, screws or pumps; drives/feedback fit load, with stall, overload, braking and guarding. Low-voltage rated demos only."
        ],
        "refs": [
          "k23_gen",
          "k23_safe"
        ],
        "type": "route"
      },
      {
        "title": [
          "轴功",
          "Shaft power"
        ],
        "text": [
          "假设转矩2 N·m、转速300 rpm，轴功约62.8 W；输入功率需另计损耗。",
          "2 N·m at 300 rpm gives ~62.8 W shaft, electrical input includes losses."
        ],
        "refs": [
          "k23_gen",
          "k23_safe"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-08",
    "title": [
      "输电、配电与电网",
      "Transmission, distribution and grids"
    ],
    "tech": [
      "electricity",
      "conductors",
      "generator"
    ],
    "supply": [
      "power",
      "construction",
      "electronics"
    ],
    "keywords": "输电 配电 电网 频率 电压 Transmission, distribution and grids",
    "related": [
      "K23-05",
      "K23-06"
    ],
    "flow": [
      [
        "电网层级",
        "Grid layers"
      ],
      [
        "系统运行",
        "System operation"
      ],
      [
        "口径",
        "Metrics"
      ]
    ],
    "sections": [
      {
        "title": [
          "电网层级",
          "Grid layers"
        ],
        "text": [
          "发电经升压输电、变电站降压、配电线路和终端交付；高压在同功率下减小电流与线路损耗，但增加绝缘、保护和施工要求。",
          "Generation, step-up transmission, substations, distribution and end use. Higher voltage reduces current/loss for same power but increases insulation/protection requirements."
        ],
        "refs": [
          "k23_grid"
        ],
        "type": "route"
      },
      {
        "title": [
          "系统运行",
          "System operation"
        ],
        "text": [
          "发用电平衡、频率/电压、保护、备用和检修是动态系统，跨区互济依线路容量和调度；只有合格机构操作。",
          "Supply-demand balance, frequency/voltage, protection, reserves and maintenance are dynamic; interconnections limited by capacity/dispatch. Qualified operators only."
        ],
        "refs": [
          "k23_grid"
        ],
        "type": "route"
      },
      {
        "title": [
          "口径",
          "Metrics"
        ],
        "text": [
          "区分装机、峰荷、净发电、购售电、线损和停电指标；不把全国总量当单一地区可供电能力。",
          "Separate capacity, peak load, net generation, purchases/sales, losses and outages; national totals not local availability."
        ],
        "refs": [
          "k23_grid"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-09",
    "title": [
      "电能储存及微网",
      "Storage and microgrids"
    ],
    "tech": [
      "battery",
      "electricity",
      "photovoltaic",
      "generator"
    ],
    "supply": [
      "power",
      "renewables",
      "electronics"
    ],
    "keywords": "微网 孤岛 储能 调度 Storage and microgrids",
    "related": [
      "K20-10",
      "K23-03",
      "K23-08"
    ],
    "flow": [
      [
        "组成",
        "Components"
      ],
      [
        "选择与安全",
        "Choice and safety"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "组成",
          "Components"
        ],
        "text": [
          "微网组合本地电源、负荷、储能、保护和能源管理，可并网或在合规条件下孤岛运行；关键负荷需定义功率与持续时间。",
          "Microgrids combine local generation, loads, storage, protection and management, grid-connected or qualified islanding. Define critical load power/duration."
        ],
        "refs": [
          "k23_grid",
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择与安全",
          "Choice and safety"
        ],
        "text": [
          "电池、抽蓄或其他储能依场址、时长和寿命；并离网切换必须防反送电、满足保护与电能质量，不私接公共电网。",
          "Storage choices depend on site, duration and life; grid/island transfer must prevent unintended backfeed and meet protection/power quality. No DIY grid ties."
        ],
        "refs": [
          "k23_grid",
          "k23_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设关键负荷500 W、连续4 h需2 kWh交付；实际储能容量另计转换损耗、允许放电及备用。",
          "500 W ×4 h =2 kWh delivered; actual storage includes losses, allowable discharge and reserve."
        ],
        "refs": [
          "k23_grid",
          "k23_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K23-10",
    "title": [
      "用电防护与检测",
      "Electrical protection and testing"
    ],
    "tech": [
      "electricity",
      "measurement",
      "conductors"
    ],
    "supply": [
      "power",
      "machinery",
      "electronics"
    ],
    "keywords": "接地 漏电 过流 隔离 电气安全 Electrical protection and testing",
    "related": [
      "K18-06",
      "K23-02",
      "K23-08"
    ],
    "flow": [
      [
        "防护层",
        "Protection layers"
      ],
      [
        "检测与施工边界",
        "Testing and boundary"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "防护层",
          "Protection layers"
        ],
        "text": [
          "绝缘和隔离减少接触，接地与等电位、过流保护、适用漏电保护配合降低风险；单一措施不能替代整体规范。",
          "Insulation/isolation limit contact; grounding/bonding, overcurrent and applicable residual-current protection work together, not interchangeable."
        ],
        "refs": [
          "k23_safe",
          "k23_ground"
        ],
        "type": "route"
      },
      {
        "title": [
          "检测与施工边界",
          "Testing and boundary"
        ],
        "text": [
          "由合格电工断电、隔离、防误送电并验电，按适用规范检测绝缘、连续性和保护动作；不带电试错，不擅自加大保护器额定值。",
          "Qualified electricians deenergize, isolate, prevent reenergizing and verify; test insulation, continuity and protection by code. No live trial/error or oversized breakers."
        ],
        "refs": [
          "k23_safe",
          "k23_ground"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "保存设备额定值、回路图、检验及故障记录；烧焦、异常温升、漏电或重复跳闸停用专业排查。",
          "Retain ratings, diagrams, inspection/fault logs; stop for burning, overheating, leakage or repeated trips."
        ],
        "refs": [
          "k23_safe",
          "k23_ground"
        ],
        "type": "knowledge"
      }
    ]
  }
];
