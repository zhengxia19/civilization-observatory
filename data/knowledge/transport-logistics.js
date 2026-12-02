// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const transportSources = {
  "k21_simple": [
    "OpenStax Simple Machines",
    "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines"
  ],
  "k21_imo": [
    "IMO Load Lines",
    "https://www.imo.org/en/ourwork/safety/pages/loadlines.aspx"
  ],
  "k21_port": [
    "World Bank Container Port Performance Index",
    "https://www.worldbank.org/en/topic/transport/publication/cppi"
  ],
  "k21_lpi": [
    "World Bank Logistics Performance Index",
    "https://datacatalog.worldbank.org/search/dataset/0038649/logistics-performance-index"
  ],
  "k21_faa": [
    "FAA Pilot's Handbook of Aeronautical Knowledge",
    "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak"
  ],
  "k21_eia": [
    "EIA Energy Explained",
    "https://www.eia.gov/energyexplained/"
  ]
};
export const transportKnowledge = [
  {
    "id": "K21-01",
    "title": [
      "人力与畜力运输",
      "Human and animal transport"
    ],
    "tech": [
      "tools",
      "mechanics",
      "farm"
    ],
    "supply": [
      "transport",
      "agriculture"
    ],
    "keywords": "背负 担架 驮运 畜力 Human and animal transport",
    "related": [
      "K11-03",
      "K20-02"
    ],
    "flow": [
      [
        "人力路线",
        "Human transport"
      ],
      [
        "畜力路线",
        "Animal transport"
      ],
      [
        "运输量",
        "Throughput"
      ]
    ],
    "sections": [
      {
        "title": [
          "人力路线",
          "Human transport"
        ],
        "text": [
          "背负、担挑及手推车按路面、货物形状及距离选择；手推车将部分重量转移至车轮，坡地和松软地面阻力上升。",
          "Select packs, poles or carts by surface, cargo and distance; carts transfer weight to wheels, slopes/soft ground increase resistance."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "畜力路线",
          "Animal transport"
        ],
        "text": [
          "驮载与挽车依健康动物、饲料饮水、适配挽具和道路；制定休息与兽医检查，载荷以实际安全评估而非固定体重比例决定。",
          "Pack/draft transport requires healthy animals, feed, water, harness and roads; rest/vet checks, actual safe-load assessment."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "运输量",
          "Throughput"
        ],
        "text": [
          "假设每趟净运20 kg、有效3趟/日，60 kg/日；记录往返距离、空载回程、装卸和休息。",
          "Hypothetical 20 kg ×3 trips =60 kg/day; log round-trip distance, empty return, handling and rest."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-02",
    "title": [
      "车轮与车辆",
      "Wheels and vehicles"
    ],
    "tech": [
      "wood",
      "mechanics",
      "machining"
    ],
    "supply": [
      "transport",
      "machinery",
      "steel"
    ],
    "keywords": "轮毂 车轴 车架 车轮 Wheels and vehicles",
    "related": [
      "K08-08",
      "K19-02"
    ],
    "flow": [
      [
        "车辆结构",
        "Vehicle structure"
      ],
      [
        "路线选择",
        "Route choice"
      ],
      [
        "维护",
        "Maintenance"
      ]
    ],
    "sections": [
      {
        "title": [
          "车辆结构",
          "Vehicle structure"
        ],
        "text": [
          "轮毂、轮缘、辐条或实心轮、轴和车架承担不同受力；木轮易于早期加工，金属轮箍及轴承可改变耐磨与阻力。转向、制动与重心决定稳定。",
          "Hub, rim, spokes/solid wheel, axle and frame carry distinct loads; wood is accessible, metal tires/bearings change wear and drag. Steering/braking/CG govern stability."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "路线选择",
          "Route choice"
        ],
        "text": [
          "独轮适合窄道但需人工平衡，多轮承载稳定却需更宽路线；滑橇适配特定雪地或拖运。实际载人载货设备需额定设计和检验。",
          "Single wheel suits narrow paths but needs balance; multiwheel needs width; sleds suit selected snow/drag duties. Rated vehicles and inspection for service."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "维护",
          "Maintenance"
        ],
        "text": [
          "检查车轴、轮毂间隙、连接、轮缘、制动和载荷分布；空载低速验收不能证明满载安全。",
          "Inspect axles, hub play, joints, rims, brakes and distribution; unloaded checks do not certify full load."
        ],
        "refs": [
          "k21_simple"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-03",
    "title": [
      "道路、桥梁与隧道",
      "Roads, bridges and tunnels"
    ],
    "tech": [
      "stone",
      "wood",
      "mechanics",
      "measurement"
    ],
    "supply": [
      "transport",
      "construction",
      "cement"
    ],
    "keywords": "道路 桥梁 隧道 排水 Roads, bridges and tunnels",
    "related": [
      "K14-10",
      "K01-01"
    ],
    "flow": [
      [
        "道路建设",
        "Road construction"
      ],
      [
        "跨越工程",
        "Crossings"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "道路建设",
          "Road construction"
        ],
        "text": [
          "先调查地形、地质、水流与交通量；路基、排水、基层及路面分层设计。土路投入低但雨季性能差，碎石与铺装提高特定条件通行性。",
          "Survey terrain, geology, drainage and traffic; design subgrade, drainage, base and surface. Earth roads cheap but wet-season limits; gravel/pavement can improve access."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "跨越工程",
          "Crossings"
        ],
        "text": [
          "桥梁跨水谷需地基、洪水冲刷、荷载及通航评估；隧道需地质、水、通风、消防及支护设计。不可从小模型外推施工尺寸。",
          "Bridges require foundation, flood/scour, loads and navigation; tunnels geology, water, ventilation, fire and support engineering. No model scaling to construction."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "记录全年可通行天数、限载、拥堵、维护、替代路线；公里数不等于有效运输能力。",
          "Track passable days, load limits, congestion, maintenance and alternatives; kilometers are not capacity."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-04",
    "title": [
      "水路与船舶",
      "Waterways and ships"
    ],
    "tech": [
      "wood",
      "mechanics",
      "water",
      "measurement"
    ],
    "supply": [
      "transport",
      "machinery"
    ],
    "keywords": "筏 独木舟 船 浮力 稳性 Waterways and ships",
    "related": [
      "K08-08",
      "K18-03"
    ],
    "flow": [
      [
        "早期船型",
        "Early craft"
      ],
      [
        "动力及航行",
        "Propulsion/navigation"
      ],
      [
        "浮力算例",
        "Buoyancy example"
      ]
    ],
    "sections": [
      {
        "title": [
          "早期船型",
          "Early craft"
        ],
        "text": [
          "筏由浮体连接，独木舟依适合木料和加工，板船依船骨、板材及接缝；分别有载量、吃水、稳定及维修约束。仅冷态模型演示结构。",
          "Rafts join floats, dugouts use suitable logs, planked craft need frames/planks/joints; different load, draft, stability and maintenance. Models only."
        ],
        "refs": [
          "k21_imo"
        ],
        "type": "route"
      },
      {
        "title": [
          "动力及航行",
          "Propulsion/navigation"
        ],
        "text": [
          "桨、帆、发动机和螺旋桨依风流、航道、燃料和技能。真实船舶须核验稳性、干舷、储备浮力、救生及天气，按许可运营。",
          "Oars, sails and engines depend on current/wind, channel, fuel and skill. Verify stability, freeboard, reserve buoyancy, lifesaving and weather for licensed operation."
        ],
        "refs": [
          "k21_imo"
        ],
        "type": "route"
      },
      {
        "title": [
          "浮力算例",
          "Buoyancy example"
        ],
        "text": [
          "理想淡水静态模型排水0.01 m³，平衡总质量约10 kg；包含船自身，不是允许载货量或安全认证。",
          "Ideal freshwater displacement .01 m³ balances ~10 kg total mass including hull; not rated payload."
        ],
        "refs": [
          "k21_imo"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-05",
    "title": [
      "港口、航道与运河",
      "Ports, channels and canals"
    ],
    "tech": [
      "water",
      "mechanics",
      "stone",
      "measurement"
    ],
    "supply": [
      "transport",
      "construction",
      "water"
    ],
    "keywords": "港口 泊位 航道 船闸 Ports, channels and canals",
    "related": [
      "K14-10",
      "K21-04"
    ],
    "flow": [
      [
        "港口链",
        "Port chain"
      ],
      [
        "航道与运河",
        "Channels/canals"
      ],
      [
        "指标",
        "Metrics"
      ]
    ],
    "sections": [
      {
        "title": [
          "港口链",
          "Port chain"
        ],
        "text": [
          "船舶抵达、等待泊位、装卸、堆场、查验、集疏运构成链条；需合适水深、装卸设备、仓储和道路铁路。",
          "Arrival, berth wait, handling, yard, clearance and hinterland form a chain; depth, handling, storage and land access matter."
        ],
        "refs": [
          "k21_port",
          "k21_imo"
        ],
        "type": "route"
      },
      {
        "title": [
          "航道与运河",
          "Channels/canals"
        ],
        "text": [
          "疏浚与航标维持通航，船闸通过隔离水域调节水位；依水量、地形、生态与专业水工安全。",
          "Dredging and aids maintain channels; locks isolate water levels to move vessels, requiring water, terrain, ecology and engineered safety."
        ],
        "refs": [
          "k21_port",
          "k21_imo"
        ],
        "type": "route"
      },
      {
        "title": [
          "指标",
          "Metrics"
        ],
        "text": [
          "分开船舶在港时间、货物停留时间和吞吐量；CPPI侧重船舶在港时间，不能代替整体物流成本。",
          "Separate vessel port time, cargo dwell and throughput; CPPI focuses on vessel port time, not total logistics cost."
        ],
        "refs": [
          "k21_port",
          "k21_imo"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-06",
    "title": [
      "铁路及轨道运输",
      "Railways and track transport"
    ],
    "tech": [
      "steel",
      "mechanics",
      "steam",
      "electricity"
    ],
    "supply": [
      "transport",
      "steel",
      "machinery"
    ],
    "keywords": "铁路 钢轨 道岔 信号 牵引 Railways and track transport",
    "related": [
      "K16-06",
      "K19-02",
      "K20-05"
    ],
    "flow": [
      [
        "基础设施",
        "Infrastructure"
      ],
      [
        "动力与运营",
        "Traction/operations"
      ],
      [
        "运量",
        "Volume"
      ]
    ],
    "sections": [
      {
        "title": [
          "基础设施",
          "Infrastructure"
        ],
        "text": [
          "钢轨、轨枕、道床或板式基础与道岔提供导向承载；轨距、坡度、曲线及轴重须系统相容。高载量运输依连续维护。",
          "Rails, sleepers, ballast/slab and switches guide/support vehicles; gauge, gradient, curves and axle loads must match. High throughput needs maintenance."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "动力与运营",
          "Traction/operations"
        ],
        "text": [
          "蒸汽、柴油和电力牵引依燃料/供电及车辆技术；制动、闭塞、信号和调度保持列车间隔。轨道建设与运营须专业许可。",
          "Steam, diesel and electric traction depend on fuel/power and rolling stock. Braking, blocks, signals and dispatch maintain separation; licensed engineering."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "运量",
          "Volume"
        ],
        "text": [
          "假设一列净货500 t、日2列，理论1000 t/日，实际受装卸、会车、维修和时刻约束。",
          "Hypothetical 500 t payload ×2 trains =1000 t/day, constrained by handling, passing, maintenance and schedules."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-07",
    "title": [
      "公路机动运输",
      "Motor road transport"
    ],
    "tech": [
      "mechanics",
      "steel",
      "electricity",
      "machining"
    ],
    "supply": [
      "transport",
      "oil",
      "refining",
      "machinery"
    ],
    "keywords": "汽车 卡车 电驱 燃料 制动 Motor road transport",
    "related": [
      "K20-06",
      "K21-02",
      "K23-07"
    ],
    "flow": [
      [
        "车辆动力",
        "Vehicle power"
      ],
      [
        "运输条件",
        "Service conditions"
      ],
      [
        "比较",
        "Comparison"
      ]
    ],
    "sections": [
      {
        "title": [
          "车辆动力",
          "Vehicle power"
        ],
        "text": [
          "内燃机经传动驱动车轮，电驱由电池或其他电源经控制器、电机传递动力；混合动力组合能量路径。按载量、路线和补能选额定车型。",
          "Combustion drives through transmission; electric uses source, controller and motor; hybrids combine paths. Select rated vehicle by payload, route and fueling."
        ],
        "refs": [
          "k21_eia",
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "运输条件",
          "Service conditions"
        ],
        "text": [
          "道路宽度、坡度、限载、天气、燃油或充电网络、维修及驾驶资格共同决定可用能力。车辆必须符合制动、转向及安全检验。",
          "Road width/grade/limits, weather, fuel/charging, service and licensing determine capacity. Verify brakes, steering and safety."
        ],
        "refs": [
          "k21_eia",
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "比较",
          "Comparison"
        ],
        "text": [
          "按吨公里能耗、装载率、空驶、时效和成本比较；不以单车最大载重当车队日运量。",
          "Compare energy per tonne-km, load factor, empty trips, time and cost; max payload is not fleet daily volume."
        ],
        "refs": [
          "k21_eia",
          "k21_lpi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-08",
    "title": [
      "航空运输",
      "Aviation"
    ],
    "tech": [
      "mechanics",
      "metallurgy",
      "measurement"
    ],
    "supply": [
      "transport",
      "oil",
      "electronics",
      "machinery"
    ],
    "keywords": "航空 升力 阻力 推力 航电 Aviation",
    "related": [
      "K16-08",
      "K20-07",
      "K24-06"
    ],
    "flow": [
      [
        "飞行原理",
        "Flight principle"
      ],
      [
        "产业前置",
        "Industrial prerequisites"
      ],
      [
        "选择",
        "Selection"
      ]
    ],
    "sections": [
      {
        "title": [
          "飞行原理",
          "Flight principle"
        ],
        "text": [
          "升力、重力、推力和阻力共同决定运动；固定翼依翼面气流，旋翼以转动翼面提供升力。姿态、速度、气象与重量平衡相互影响。",
          "Lift, weight, thrust and drag govern motion; fixed wings use airflow, rotors rotating wings. Attitude, speed, weather and weight balance interact."
        ],
        "refs": [
          "k21_faa"
        ],
        "type": "route"
      },
      {
        "title": [
          "产业前置",
          "Industrial prerequisites"
        ],
        "text": [
          "飞机需合格机体、发动机、控制与航电、材料质量、机场、导航、气象及维修系统。使用认证航空器和受训人员，不提供自制载人飞行器施工图。",
          "Aircraft need qualified structures, propulsion, control/avionics, materials, airports, navigation, weather and service. Certified craft/trained crews only."
        ],
        "refs": [
          "k21_faa"
        ],
        "type": "route"
      },
      {
        "title": [
          "选择",
          "Selection"
        ],
        "text": [
          "航空适合时效性高的特定货客运，代价包括燃料、机场、天气和载荷限制；计算门到门时间，不只飞行时间。",
          "Air suits selected time-sensitive cargo/passengers with fuel, airport, weather and load constraints; compare door-to-door time."
        ],
        "refs": [
          "k21_faa"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-09",
    "title": [
      "仓储、包装与装卸",
      "Storage, packing and handling"
    ],
    "tech": [
      "wood",
      "textiles",
      "mechanics",
      "measurement"
    ],
    "supply": [
      "transport",
      "food",
      "machinery",
      "services"
    ],
    "keywords": "仓储 包装 库存 周转 装卸 Storage, packing and handling",
    "related": [
      "K08-06",
      "K13-10",
      "K19-01"
    ],
    "flow": [
      [
        "仓储与包装",
        "Storage and packing"
      ],
      [
        "装卸路线",
        "Handling"
      ],
      [
        "库存算例",
        "Inventory example"
      ]
    ],
    "sections": [
      {
        "title": [
          "仓储与包装",
          "Storage and packing"
        ],
        "text": [
          "按货物防潮、防震、温控和相容性选箱、袋、托盘或容器；建立批次、位置、进出库和有效期，易腐货维持适用冷链。",
          "Choose box/bag/pallet/container by moisture, shock, temperature and compatibility; track lot, location, movement and expiry, maintain required cold chain."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "装卸路线",
          "Handling"
        ],
        "text": [
          "手推、滑轮、叉车、吊机和输送设备各依载荷、空间及批量；实际起重使用额定设备、合格操作和隔离区域。",
          "Carts, hoists, forklifts, cranes and conveyors suit different loads/spaces/volumes; use rated gear, trained operators and exclusion zones."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "route"
      },
      {
        "title": [
          "库存算例",
          "Inventory example"
        ],
        "text": [
          "期初100 t、入库40 t、出库70 t、损耗2 t，期末68 t；注明损耗原因及计量基准。",
          "Opening 100 t +40 −70 −2 =68 t closing; record loss causes and measurement basis."
        ],
        "refs": [
          "k21_lpi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K21-10",
    "title": [
      "物流网络与路线选择",
      "Logistics networks and route choice"
    ],
    "tech": [
      "measurement",
      "mechanics",
      "computing"
    ],
    "supply": [
      "transport",
      "services",
      "communications"
    ],
    "keywords": "物流 网络 路径 瓶颈 吨公里 Logistics networks and route choice",
    "related": [
      "K21-03",
      "K21-05",
      "K21-09"
    ],
    "flow": [
      [
        "网络模型",
        "Network model"
      ],
      [
        "替代与中断",
        "Alternatives/disruption"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "网络模型",
          "Network model"
        ],
        "text": [
          "地点为节点、线路为边，记录距离、容量、时间、成本、季节及货类限制；换装、等待与边境手续是额外环节，不只求几何最短。",
          "Nodes are sites, edges routes; record distance, capacity, time, cost, season and cargo restrictions. Transfers/wait/borders add time."
        ],
        "refs": [
          "k21_lpi",
          "k21_port"
        ],
        "type": "route"
      },
      {
        "title": [
          "替代与中断",
          "Alternatives/disruption"
        ],
        "text": [
          "识别单一港口、桥梁、燃料或仓储瓶颈；比较备用通道、不同运输方式和预留库存。容量必须由实际条件验证，不能假定替代无上限。",
          "Identify single ports/bridges/fuel/storage bottlenecks; compare alternate corridors, modes and buffer stocks. Validate substitution capacity."
        ],
        "refs": [
          "k21_lpi",
          "k21_port"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设A线路100 km运10 t即1000 t·km，B线路120 km即1200 t·km；最终选择还要比较转运、时效和可靠性。",
          "10 t over 100 vs 120 km gives 1000 vs 1200 tonne-km; compare transfer, time and reliability too."
        ],
        "refs": [
          "k21_lpi",
          "k21_port"
        ],
        "type": "knowledge"
      }
    ]
  }
];
