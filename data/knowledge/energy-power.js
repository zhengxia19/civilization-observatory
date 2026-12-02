// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const energySources = {
  "k20_eia": [
    "EIA What is energy",
    "https://www.eia.gov/energyexplained/what-is-energy/"
  ],
  "k20_gen": [
    "EIA How electricity is generated",
    "https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php"
  ],
  "k20_hydro": [
    "DOE Types of hydropower turbines",
    "https://www.energy.gov/cmei/water/types-hydropower-turbines"
  ],
  "k20_wind": [
    "DOE How do wind turbines work",
    "https://www.energy.gov/cmei/systems/how-do-wind-turbines-work"
  ],
  "k20_nuclear": [
    "EIA Nuclear explained",
    "https://www.eia.gov/energyexplained/nuclear/"
  ],
  "k20_storage": [
    "DOE Types of hydropower plants",
    "https://www.energy.gov/cmei/water/types-hydropower-plants"
  ]
};
export const energyKnowledge = [
  {
    "id": "K20-01",
    "title": [
      "能源与功率基础",
      "Energy and power fundamentals"
    ],
    "tech": [
      "fire",
      "mechanics",
      "measurement"
    ],
    "supply": [
      "power",
      "oil",
      "gas",
      "coal"
    ],
    "keywords": "能量 功率 效率 热值 Energy and power fundamentals",
    "related": [
      "K18-01",
      "K18-05"
    ],
    "flow": [
      [
        "量纲",
        "Quantities"
      ],
      [
        "能量链",
        "Energy chain"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "量纲",
          "Quantities"
        ],
        "text": [
          "能量J或kWh，功率W为能量/时间；1 kWh=3.6 MJ。燃料热值注明高位低位及干湿基，电量与装机功率不能混用。",
          "Energy in J/kWh, power W is energy/time; 1 kWh=3.6 MJ. Specify HHV/LHV and moisture, distinguish generation and capacity."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "能量链",
          "Energy chain"
        ],
        "text": [
          "燃料、机械轴功、电能、终端热各有转换及损失；串联系统效率相乘，边界明确；余热利用需匹配温度和需求。",
          "Fuel, shaft work, electricity and heat involve conversion losses; multiply series efficiencies, define boundaries. Heat recovery needs matching temperatures/demand."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "1 kW设备运行3 h耗3 kWh；假设效率80%，有用输出2.4 kWh，损失0.6 kWh。",
          "1 kW for 3 h uses 3 kWh; at hypothetical 80% useful 2.4, loss .6."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-02",
    "title": [
      "人力与畜力",
      "Human and animal power"
    ],
    "tech": [
      "farm",
      "mechanics",
      "tools"
    ],
    "supply": [
      "agriculture",
      "machinery",
      "transport"
    ],
    "keywords": "人力 畜力 饲料 持续功率 Human and animal power",
    "related": [
      "K11-03",
      "K19-01"
    ],
    "flow": [
      [
        "人力机械",
        "Human power"
      ],
      [
        "畜力路线",
        "Animal power"
      ],
      [
        "比较",
        "Comparison"
      ]
    ],
    "sections": [
      {
        "title": [
          "人力机械",
          "Human power"
        ],
        "text": [
          "手柄、踏板、曲柄使肌肉输出适配磨粉、提升或纺织；持续输出因人、姿态、休息和环境变化，不能用瞬时极值规划全天产量。",
          "Handles, pedals and cranks adapt muscle to milling/lifting/spinning; sustained output varies with person, posture, breaks and environment."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "畜力路线",
          "Animal power"
        ],
        "text": [
          "依适合动物、健康饲料、训练、挽具及地形；轮轴、转盘或牵引传递机械功。动物福利及额定工具约束不能忽略。",
          "Needs suitable healthy animals, feed, training, harness and terrain; shafts, sweeps or traction transmit work. Welfare and equipment ratings matter."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "比较",
          "Comparison"
        ],
        "text": [
          "假设实测平均轴功50 W、有效4 h，轴能量0.2 kWh；另计劳动、饲料及休息，不是人体生理上限。",
          "Hypothetical measured 50 W for 4 productive hours yields .2 kWh; account labor/feed/rest, not physiological limit."
        ],
        "refs": [
          "k20_eia"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-03",
    "title": [
      "水力动力",
      "Hydraulic power"
    ],
    "tech": [
      "waterpower",
      "mechanics",
      "water",
      "electricity"
    ],
    "supply": [
      "water",
      "power",
      "machinery"
    ],
    "keywords": "水轮 水头 流量 水轮机 Hydraulic power",
    "related": [
      "K02-07",
      "K19-03",
      "K18-05"
    ],
    "flow": [
      [
        "水轮",
        "Water wheels"
      ],
      [
        "现代水轮机",
        "Turbines"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "水轮",
          "Water wheels"
        ],
        "text": [
          "下击式主要利用水流，上击式利用水位差，适配流量、水头、季节及木金属制造；可直接带磨坊或泵。",
          "Undershot wheels mainly use flow, overshot elevation; match flow/head/season and materials, directly drive mills/pumps."
        ],
        "refs": [
          "k20_hydro"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代水轮机",
          "Turbines"
        ],
        "text": [
          "冲击式及反击式按水头、流量和场址选型，需引水、泄洪、生态流量、地质、发电及安全工程。不得私建拦河坝。",
          "Impulse/reaction turbines depend on head/flow/site; require intake, flood, ecology, geology, generation and safety engineering."
        ],
        "refs": [
          "k20_hydro"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设净水头5 m、流量0.1 m³/s、总效率60%，功率约2.94 kW；枯水期流量变化，年发电需时序数据。",
          "Hypothetical 5 m, .1 m³/s and 60% gives ~2.94 kW; annual energy needs seasonal flows."
        ],
        "refs": [
          "k20_hydro"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-04",
    "title": [
      "风力动力",
      "Wind power"
    ],
    "tech": [
      "windpower",
      "mechanics",
      "electricity"
    ],
    "supply": [
      "renewables",
      "power",
      "machinery"
    ],
    "keywords": "风车 风速 转子 风力发电 Wind power",
    "related": [
      "K19-03",
      "K01-02"
    ],
    "flow": [
      [
        "传统与现代",
        "Traditional and modern"
      ],
      [
        "场址与控制",
        "Site/control"
      ],
      [
        "功率",
        "Power"
      ]
    ],
    "sections": [
      {
        "title": [
          "传统与现代",
          "Traditional and modern"
        ],
        "text": [
          "传统风车将风能经轴及传动用于磨粉/提水；现代风机以气动转子驱动发电机。水平轴与垂直轴有不同风况、控制和维护要求。",
          "Traditional windmills drive mills/pumps; modern rotors drive generators. Horizontal/vertical axes have distinct wind, control and service needs."
        ],
        "refs": [
          "k20_wind"
        ],
        "type": "route"
      },
      {
        "title": [
          "场址与控制",
          "Site/control"
        ],
        "text": [
          "测长期风速分布、湍流、地形与极端风，不能只测一天；变桨、制动、控制器和塔基需专业设计，高风速停机保护。",
          "Measure long-term wind, turbulence, terrain and extremes, not one day. Engineer pitch, braking, controller and foundation; high-wind shutdown protects."
        ],
        "refs": [
          "k20_wind"
        ],
        "type": "route"
      },
      {
        "title": [
          "功率",
          "Power"
        ],
        "text": [
          "可用风能P=½ρAv³；速度倍增时同密度面积理论风能8倍，但实际输出受效率、额定功率和停机限制。",
          "Available P=½ρAv³; double speed gives eightfold available power, but actual output limited by efficiency/rating/shutdown."
        ],
        "refs": [
          "k20_wind"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-05",
    "title": [
      "蒸汽动力",
      "Steam power"
    ],
    "tech": [
      "steam",
      "fire",
      "mechanics",
      "metallurgy"
    ],
    "supply": [
      "coal",
      "biomass",
      "power",
      "machinery"
    ],
    "keywords": "蒸汽 锅炉 活塞 冷凝 汽轮机 Steam power",
    "related": [
      "K06-08",
      "K16-05",
      "K19-04"
    ],
    "flow": [
      [
        "动力链",
        "Power chain"
      ],
      [
        "设备条件",
        "Equipment conditions"
      ],
      [
        "比较",
        "Comparison"
      ]
    ],
    "sections": [
      {
        "title": [
          "动力链",
          "Power chain"
        ],
        "text": [
          "锅炉将热传给水形成蒸汽，活塞机通过压差做往复功，汽轮机通过流动膨胀输出轴功；冷凝、给水及热回收影响循环效率。",
          "Boilers transfer heat to water; piston engines use pressure difference, turbines expansion flow. Condensation/feedwater/heat recovery affect efficiency."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "设备条件",
          "Equipment conditions"
        ],
        "text": [
          "需额定锅炉、压力监测、安全阀、水处理、材料和专业检验，冷态模型只演示运动；不自制承压蒸汽发生器。",
          "Require certified boiler, monitoring, relief, treated water, materials and inspection. Cold models only; no improvised pressure boilers."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "比较",
          "Comparison"
        ],
        "text": [
          "往复机适用特定规模与转速，汽轮机多用于连续工业动力；按燃料、冷却水、负荷及维护比较，不按最高蒸汽温度独立选型。",
          "Reciprocating and turbine duties differ by scale/speed; compare fuel, cooling, load and service, not temperature alone."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-06",
    "title": [
      "内燃机",
      "Internal combustion engines"
    ],
    "tech": [
      "mechanics",
      "fire",
      "metallurgy",
      "machining"
    ],
    "supply": [
      "oil",
      "gas",
      "refining",
      "transport",
      "machinery"
    ],
    "keywords": "内燃机 汽油 柴油 压缩 点火 Internal combustion engines",
    "related": [
      "K19-04",
      "K16-07",
      "K06-10"
    ],
    "flow": [
      [
        "循环",
        "Cycles"
      ],
      [
        "系统条件",
        "System conditions"
      ],
      [
        "维护",
        "Maintenance"
      ]
    ],
    "sections": [
      {
        "title": [
          "循环",
          "Cycles"
        ],
        "text": [
          "往复式内燃机在气缸内燃烧，典型四冲程为进气、压缩、做功、排气；点燃式与压燃式需不同燃料、控制和压缩设计。",
          "Reciprocating engines burn in cylinders; four strokes intake, compression, power, exhaust. Spark/compression ignition differ in fuel and design."
        ],
        "refs": [
          "k20_gen",
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "系统条件",
          "System conditions"
        ],
        "text": [
          "进排气、燃料供给、冷却、润滑、启动与调速缺一不可；依精密气缸、活塞、轴承、密封及冶金。仅使用合格成品，不改装燃烧压力系统。",
          "Needs intake/exhaust, fuel, cooling, lubrication, starting and controls, precision cylinders/pistons/bearings/seals. Use rated engines, no improvised pressure systems."
        ],
        "refs": [
          "k20_gen",
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "维护",
          "Maintenance"
        ],
        "text": [
          "按厂家额定燃料与周期维护，监测漏油、过热、振动和排气；一氧化碳危险，禁止室内无专业排烟运行。",
          "Follow rated fuel/service, monitor leaks, overheating, vibration and exhaust; CO hazard, no indoor operation without engineered exhaust."
        ],
        "refs": [
          "k20_gen",
          "k20_eia"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-07",
    "title": [
      "燃气轮机与热电系统",
      "Gas turbines and combined heat and power"
    ],
    "tech": [
      "steam",
      "mechanics",
      "electricity",
      "fire"
    ],
    "supply": [
      "gas",
      "power",
      "machinery"
    ],
    "keywords": "燃气轮机 联合循环 热电联产 Gas turbines and combined heat and power",
    "related": [
      "K20-05",
      "K20-06"
    ],
    "flow": [
      [
        "燃气轮机",
        "Gas turbine"
      ],
      [
        "余热利用",
        "Heat recovery"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "燃气轮机",
          "Gas turbine"
        ],
        "text": [
          "压气机提高空气压力、燃烧室供热、涡轮膨胀做功，部分功驱动压气机；依耐热材料、精密叶片和控制。",
          "Compressor raises pressure, combustor adds heat, turbine expands; some work drives compressor. Needs hot-section materials, blades and controls."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "余热利用",
          "Heat recovery"
        ],
        "text": [
          "联合循环用排气余热产生蒸汽再发电；热电联产以可用余热满足过程或供暖。两者边界不同，需专业燃气、压力和排放系统。",
          "Combined cycle uses exhaust heat for steam power; CHP supplies useful process/space heat. Different boundaries, engineered gas/pressure/emissions systems."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设燃料100 MJ，净电40 MJ、实际交付热30 MJ，总有用利用70%，电效率仍40%；热需匹配温度及用户。",
          "Hypothetical 100 MJ fuel, 40 electricity, 30 delivered heat gives 70% utilization, 40% electrical efficiency."
        ],
        "refs": [
          "k20_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-08",
    "title": [
      "可再生能源",
      "Renewable energy options"
    ],
    "tech": [
      "photovoltaic",
      "windpower",
      "waterpower",
      "biomass"
    ],
    "supply": [
      "renewables",
      "biomass",
      "power"
    ],
    "keywords": "太阳热 光伏 生物质 地热 Renewable energy options",
    "related": [
      "K20-03",
      "K20-04",
      "K06-05"
    ],
    "flow": [
      [
        "直接热和光伏",
        "Direct heat and PV"
      ],
      [
        "生物质与地热",
        "Biomass and geothermal"
      ],
      [
        "选择",
        "Selection"
      ]
    ],
    "sections": [
      {
        "title": [
          "直接热和光伏",
          "Direct heat and PV"
        ],
        "text": [
          "太阳热可提供适配热水或干燥，光伏直接转电，需辐照、组件、逆变及负载匹配。遮挡、温度及季节影响产量。",
          "Solar thermal supplies heat/drying; PV converts light directly, needs irradiance, modules/inverters/load fit. Shade, temperature and season matter."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "生物质与地热",
          "Biomass and geothermal"
        ],
        "text": [
          "生物质燃烧或专业转化依可持续原料、干燥与排放；地热依地质、井及流体处置，可供热或发电。与水风路线按地区资源比较。",
          "Biomass uses sustainable feed, drying and emission controls; geothermal needs geology, wells and fluid management for heat/power. Compare regional resources."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择",
          "Selection"
        ],
        "text": [
          "评价全年供给、维护、土地、水、储能、输配和生命周期影响；装机容量不是年产量。",
          "Evaluate annual supply, service, land, water, storage, delivery and lifecycle impacts; installed capacity is not annual output."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-09",
    "title": [
      "核能与先进能源",
      "Nuclear and advanced energy"
    ],
    "tech": [
      "electricity",
      "steam",
      "measurement"
    ],
    "supply": [
      "power",
      "machinery"
    ],
    "keywords": "核裂变 核电 聚变 Nuclear and advanced energy",
    "related": [
      "K20-05",
      "K23-05"
    ],
    "flow": [
      [
        "核电概念",
        "Nuclear power"
      ],
      [
        "燃料链与聚变",
        "Fuel chain and fusion"
      ],
      [
        "证据",
        "Evidence"
      ]
    ],
    "sections": [
      {
        "title": [
          "核电概念",
          "Nuclear power"
        ],
        "text": [
          "受控裂变释放热，经冷却剂、蒸汽或其他热机系统发电；反应堆、屏障、冷却、停堆、辐射监测及监管构成系统，不能以普通热机替代核安全条件。",
          "Controlled fission supplies heat to coolant and power cycles. Reactor, barriers, cooling, shutdown, monitoring and regulation are integral."
        ],
        "refs": [
          "k20_nuclear"
        ],
        "type": "route"
      },
      {
        "title": [
          "燃料链与聚变",
          "Fuel chain and fusion"
        ],
        "text": [
          "核电依合法受监管燃料供应、专业运行与废物管理。聚变研究验证等离子体约束等条件，实验能量增益不等于全厂净电或商业成熟。仅述原理和产业条件。",
          "Nuclear needs regulated fuel, professional operation/waste management. Fusion research tests confinement; experimental gain is not plant net electricity or commercial maturity. Concept only."
        ],
        "refs": [
          "k20_nuclear"
        ],
        "type": "route"
      },
      {
        "title": [
          "证据",
          "Evidence"
        ],
        "text": [
          "按实际并网、净电量、可用率、全周期成本、安全及废物数据评价；不提供核材料加工、反应堆建造或危险操作。",
          "Evaluate grid delivery, net output, availability, lifecycle cost, safety and waste; no nuclear material processing or reactor construction instructions."
        ],
        "refs": [
          "k20_nuclear"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-10",
    "title": [
      "储能与能源调度",
      "Energy storage and dispatch"
    ],
    "tech": [
      "battery",
      "mechanics",
      "electricity",
      "waterpower"
    ],
    "supply": [
      "power",
      "renewables",
      "machinery"
    ],
    "keywords": "储能 电池 抽水蓄能 热储能 Energy storage and dispatch",
    "related": [
      "K20-01",
      "K23-03"
    ],
    "flow": [
      [
        "储能路线",
        "Storage routes"
      ],
      [
        "容量和调度",
        "Capacity and dispatch"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "储能路线",
          "Storage routes"
        ],
        "text": [
          "抽水蓄能以高差储能，电池以电化学储能，热储能保存热量，飞轮保存旋转能；分别有场址、温度、寿命、安全及转换约束。",
          "Pumped hydro stores elevation, batteries electrochemical energy, thermal stores heat, flywheels rotation. Site, temperature, life, safety and conversions differ."
        ],
        "refs": [
          "k20_storage",
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "容量和调度",
          "Capacity and dispatch"
        ],
        "text": [
          "功率kW与能量kWh分开，按需求时序、充放电效率、可用容量、备用及维护选合格系统；储能不创造能量。",
          "Distinguish kW and kWh; select rated systems by time series, efficiency, usable capacity, reserves and maintenance; storage creates no energy."
        ],
        "refs": [
          "k20_storage",
          "k20_eia"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设储能充入100 kWh、往返效率80%，输出80 kWh；若10 kW放电约8 h，忽略额外限制。",
          "100 kWh charged at hypothetical 80% round-trip yields 80 kWh, ~8 h at 10 kW ignoring other limits."
        ],
        "refs": [
          "k20_storage",
          "k20_eia"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K20-11",
    "title": [
      "能源供需及路线选择",
      "Energy demand and route selection"
    ],
    "tech": [
      "measurement",
      "electricity",
      "mechanics"
    ],
    "supply": [
      "power",
      "renewables",
      "oil",
      "gas",
      "coal"
    ],
    "keywords": "供需 负荷 容量因子 能源统计 Energy demand and route selection",
    "related": [
      "K20-01",
      "K20-08",
      "K20-10"
    ],
    "flow": [
      [
        "负荷与产出",
        "Load and output"
      ],
      [
        "选择依据",
        "Selection"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "负荷与产出",
          "Load and output"
        ],
        "text": [
          "记录逐时及季节负荷、峰值、持续时间和关键用户；对照燃料、水、风、光、电网及维修条件，区分可调电源与随资源波动电源。",
          "Log hourly/seasonal load, peak, duration and critical users; compare fuel, water, wind, solar, grid and maintenance, dispatchable vs resource-variable supply."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择依据",
          "Selection"
        ],
        "text": [
          "比较一次能源、终端能、净电、运输库存、停机及排放；来源采用EIA等按年份地域及统计定义，不混用毛净发电或热电口径。",
          "Compare primary/final energy, net electricity, transport/stock, outages and emissions. Use dated regional statistics with consistent definitions."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "1 MW设备年发电2,628 MWh，非闰年容量因子30%；与转换效率不同，不代表每时刻出力。",
          "1 MW generating 2628 MWh in a non-leap year has 30% capacity factor, not conversion efficiency or hourly output."
        ],
        "refs": [
          "k20_eia",
          "k20_gen"
        ],
        "type": "knowledge"
      }
    ]
  }
];
