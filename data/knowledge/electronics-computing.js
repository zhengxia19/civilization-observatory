// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const electronicsSources = {
  "k24_asml": [
    "ASML How microchips are made",
    "https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made"
  ],
  "k24_steps": [
    "ASML semiconductor manufacturing steps",
    "https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps"
  ],
  "k24_ai": [
    "NIST AI RMF 1.0",
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "k24_physics": [
    "OpenStax University Physics Volume 3",
    "https://openstax.org/details/books/university-physics-volume-3"
  ],
  "k24_ietf": [
    "IETF standards",
    "https://www.ietf.org/standards/"
  ],
  "k24_nist": [
    "NIST Engineering Statistics Handbook",
    "https://www.itl.nist.gov/div898/handbook/"
  ],
  "k24_cs": [
    "OpenStax Introduction to Computer Science",
    "https://openstax.org/details/books/introduction-computer-science"
  ]
};
export const electronicsKnowledge = [
  {
    "id": "K24-01",
    "title": [
      "光学与精密光学",
      "Optics and precision optics"
    ],
    "tech": [
      "optics",
      "glass",
      "measurement",
      "machining"
    ],
    "supply": [
      "electronics",
      "machinery",
      "minerals"
    ],
    "keywords": "光学 透镜 反射 折射 成像 Optics and precision optics",
    "related": [
      "K09-09",
      "K18-06"
    ],
    "flow": [
      [
        "原理与器件",
        "Principles and components"
      ],
      [
        "制造与校准",
        "Manufacture and calibration"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "原理与器件",
          "Principles and components"
        ],
        "text": [
          "镜面反射依入射角，折射依介质折射率；凸透镜可会聚平行光，凹透镜发散。镜片、棱镜和反射镜按成像及光路需求选择。",
          "Reflection follows incidence angle, refraction depends on index; convex lenses can converge parallel light, concave diverge. Choose lenses, prisms and mirrors by optical duty."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "制造与校准",
          "Manufacture and calibration"
        ],
        "text": [
          "精密玻璃经选坯、受控研磨抛光、镀膜及检测形成元件，曲率、面形、均匀性和装调共同影响成像。用成品低亮度光源和透镜做屏幕成像，避免太阳聚焦或激光眼伤。",
          "Optical blanks undergo grinding/polishing, coating and inspection; curvature, figure, homogeneity and alignment affect images. Use low-brightness sources and rated lenses for demos; avoid focused sun/laser eye hazards."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "理想薄透镜焦距10 cm，物距30 cm，像距15 cm，放大率绝对值0.5；真实镜头还受像差及光阑限制。",
          "Ideal thin lens f=10 cm, object 30 cm gives image 15 cm, magnitude .5; real optics have aberrations/aperture limits."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-02",
    "title": [
      "基础电子元件",
      "Basic electronic components"
    ],
    "tech": [
      "electronics",
      "electricity",
      "conductors"
    ],
    "supply": [
      "electronics",
      "semiconductor",
      "minerals"
    ],
    "keywords": "电阻 电容 电感 二极管 晶体管 Basic electronic components",
    "related": [
      "K23-01",
      "K23-06"
    ],
    "flow": [
      [
        "无源器件",
        "Passive components"
      ],
      [
        "半导体器件",
        "Semiconductor devices"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "无源器件",
          "Passive components"
        ],
        "text": [
          "电阻限制电流和耗散能量，电容储存电场能，电感储存磁场能；按额定值、容差、频率及温度选择。电容充电后可能保留危险电压。",
          "Resistors limit current/dissipate, capacitors store electric field energy, inductors magnetic energy; select by ratings, tolerance, frequency and temperature. Capacitors may retain hazardous charge."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "半导体器件",
          "Semiconductor devices"
        ],
        "text": [
          "二极管具有方向相关导电特性，晶体管可利用控制端影响电流，用于放大或开关；实际需偏置、限流和散热。仅使用低压限流教学模块。",
          "Diodes conduct asymmetrically; transistor control terminal modulates current for gain/switching, requiring bias, current limits and heat control. Use low-voltage current-limited kits."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "理想100 Ω电阻与100 µF电容的RC时间常数为0.01 s；实际响应受源阻抗、容差和负载影响。",
          "Ideal 100 Ω and 100 µF gives RC time constant .01 s; source resistance, tolerance and load affect response."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-03",
    "title": [
      "真空电子技术",
      "Vacuum electronics"
    ],
    "tech": [
      "vacuumtube",
      "glass",
      "electricity",
      "electronics"
    ],
    "supply": [
      "electronics",
      "machinery",
      "power"
    ],
    "keywords": "电子管 真空 热电子 发射 整流 Vacuum electronics",
    "related": [
      "K09-08",
      "K23-02",
      "K24-02"
    ],
    "flow": [
      [
        "电子管原理",
        "Tube principle"
      ],
      [
        "技术选择",
        "Technology choice"
      ],
      [
        "验证",
        "Verification"
      ]
    ],
    "sections": [
      {
        "title": [
          "电子管原理",
          "Tube principle"
        ],
        "text": [
          "真空管通过阴极发射电子、阳极收集电流，控制栅调节电流，可形成整流、放大及开关功能。需真空封装、合格电极、绝缘及电源。",
          "Vacuum tubes emit electrons at cathode, collect at anode, grid controls current for rectification/gain/switching. Need vacuum envelope, electrodes, insulation and power."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "技术选择",
          "Technology choice"
        ],
        "text": [
          "电子管与晶体管在体积、耗电、热、寿命及特定工况上不同；真空工艺还用于某些显示、科研和制造设备。真空容器内爆、高压及高温由专业设施管理。",
          "Tubes and transistors differ in size, power, heat, life and niche duties. Vacuum processes also serve displays/research/manufacturing; implosion/high voltage/heat require qualified facilities."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "route"
      },
      {
        "title": [
          "验证",
          "Verification"
        ],
        "text": [
          "按型号测额定电压、电流、增益和失效；不拆装带电管机，不自制高压真空装置。",
          "Verify ratings, current, gain and failure by type; no energized service or improvised HV vacuum devices."
        ],
        "refs": [
          "k24_physics"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-04",
    "title": [
      "半导体材料及器件",
      "Semiconductor materials and devices"
    ],
    "tech": [
      "semiconductor",
      "electronics",
      "chemistry"
    ],
    "supply": [
      "semiconductor",
      "electronics",
      "minerals",
      "chemicals"
    ],
    "keywords": "硅 掺杂 PN结 MOSFET 晶体管 Semiconductor materials and devices",
    "related": [
      "K24-02",
      "K16-10",
      "K15-11"
    ],
    "flow": [
      [
        "材料与结",
        "Materials and junctions"
      ],
      [
        "器件路线",
        "Devices"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "材料与结",
          "Materials and junctions"
        ],
        "text": [
          "半导体载流子浓度可由温度、光及受控掺杂改变；P型和N型相接形成PN结及耗尽区。硅材料纯度、晶格缺陷与掺杂分布影响器件性能。",
          "Carrier density varies with temperature, light and controlled doping; p/n junctions form depletion regions. Silicon purity, defects and doping profiles affect behavior."
        ],
        "refs": [
          "k24_physics",
          "k24_asml"
        ],
        "type": "route"
      },
      {
        "title": [
          "器件路线",
          "Devices"
        ],
        "text": [
          "二极管、双极晶体管和场效应晶体管控制载流子方式不同；集成电路将许多器件与互连集成。材料制备和微加工需专业设备及化学安全。",
          "Diodes, bipolar transistors and FETs control carriers differently; ICs integrate devices/interconnects. Materials and microfabrication require qualified equipment and chemical controls."
        ],
        "refs": [
          "k24_physics",
          "k24_asml"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "记录材料、电学曲线、漏电、击穿额定值、温度及可靠性；器件工艺节点名称不等于所有结构实际尺寸。",
          "Record materials, curves, leakage, breakdown ratings, temperature and reliability; node names are not all physical dimensions."
        ],
        "refs": [
          "k24_physics",
          "k24_asml"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-05",
    "title": [
      "半导体制造链",
      "Semiconductor manufacturing chain"
    ],
    "tech": [
      "semiconductor",
      "optics",
      "machining",
      "industrychem"
    ],
    "supply": [
      "semiconductor",
      "electronics",
      "chemicals",
      "water",
      "power",
      "machinery"
    ],
    "keywords": "晶圆 光刻 沉积 刻蚀 封装 测试 Semiconductor manufacturing chain",
    "related": [
      "K24-01",
      "K24-04",
      "K15-11",
      "K18-09"
    ],
    "flow": [
      [
        "晶圆至器件",
        "Wafer to devices"
      ],
      [
        "封装与依赖",
        "Packaging and dependencies"
      ],
      [
        "良率",
        "Yield"
      ]
    ],
    "sections": [
      {
        "title": [
          "晶圆至器件",
          "Wafer to devices"
        ],
        "text": [
          "从高纯材料、晶体和晶圆开始，在洁净厂重复薄膜沉积、光刻图形转移、刻蚀、受控掺杂及其他处理；分层制造器件与互连，工艺顺序因产品不同。",
          "Start with high-purity feed, crystals and wafers; repeat film deposition, lithographic patterning, etching, controlled doping and other steps in clean fabs. Layer sequences differ by product."
        ],
        "refs": [
          "k24_asml",
          "k24_steps"
        ],
        "type": "route"
      },
      {
        "title": [
          "封装与依赖",
          "Packaging and dependencies"
        ],
        "text": [
          "晶圆检测、切割、封装、连接及成品测试后出货；依精密光学、设备、光刻胶、气体、超纯水、稳定电力、洁净设施与人才。危险化学、高压气体不提供操作配方。",
          "Wafer probe, dicing, package/interconnect and final test precede shipment. Requires precision optics, tools, resist, gases, ultrapure water, stable power, cleanrooms and staff. No hazardous process recipes."
        ],
        "refs": [
          "k24_asml",
          "k24_steps"
        ],
        "type": "route"
      },
      {
        "title": [
          "良率",
          "Yield"
        ],
        "text": [
          "假设1000颗待测裸片，800颗通过规定测试，测试良率80%；整条链成品率还计封装等损失，不等于晶圆利用率。",
          "Hypothetical 800 of 1000 dies pass: 80% test yield; final yield also includes packaging, distinct from wafer area utilization."
        ],
        "refs": [
          "k24_asml",
          "k24_steps"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-06",
    "title": [
      "电路与电子制造",
      "Circuits and electronics manufacturing"
    ],
    "tech": [
      "electronics",
      "conductors",
      "machining",
      "measurement"
    ],
    "supply": [
      "electronics",
      "semiconductor",
      "machinery"
    ],
    "keywords": "模拟 数字 PCB 焊接 装配 Circuits and electronics manufacturing",
    "related": [
      "K24-02",
      "K23-06",
      "K18-09"
    ],
    "flow": [
      [
        "电路设计",
        "Circuit design"
      ],
      [
        "板级制造",
        "Board manufacture"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "电路设计",
          "Circuit design"
        ],
        "text": [
          "模拟电路处理连续信号，数字电路表示离散状态；按电源、信号范围、接口、负载及热条件选器件，先仿真或用低压模块验证。",
          "Analog handles continuous signals, digital discrete states; choose parts by power, range, interface, load and heat. Simulate or use low-voltage modules first."
        ],
        "refs": [
          "k24_asml",
          "k24_nist"
        ],
        "type": "route"
      },
      {
        "title": [
          "板级制造",
          "Board manufacture"
        ],
        "text": [
          "电路板以绝缘基材和导体图形连接元件，经制板、贴装/插装、受控焊接、检查及测试。需料号、焊料、静电防护、排烟及过程质量，避免带电维修。",
          "Boards connect parts on insulated substrate with conductive patterns; fabricate, mount, solder, inspect and test. BOM, solder, ESD, fume control and process QA matter."
        ],
        "refs": [
          "k24_asml",
          "k24_nist"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "检查短路、断路、极性、供电及功能，记录批次和故障；假设100板中95板首测合格，首过率95%，返修后良率另计。",
          "Check opens/shorts, polarity, supply and function; log lot/failures. 95 of 100 pass first test =95% FPY, rework yield separate."
        ],
        "refs": [
          "k24_asml",
          "k24_nist"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-07",
    "title": [
      "计算理论与逻辑",
      "Computation theory and logic"
    ],
    "tech": [
      "computing",
      "measurement",
      "tools"
    ],
    "supply": [
      "electronics",
      "services"
    ],
    "keywords": "二进制 布尔逻辑 算法 计算模型 Computation theory and logic",
    "related": [
      "K18-01",
      "K24-02"
    ],
    "flow": [
      [
        "表示与逻辑",
        "Representation and logic"
      ],
      [
        "算法与模型",
        "Algorithms and models"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "表示与逻辑",
          "Representation and logic"
        ],
        "text": [
          "二进制以0/1表示状态，布尔与、或、非构成逻辑运算；真值表验证输入输出。机械齿轮、继电器或晶体管均可实现某些计算功能，但速度与规模不同。",
          "Binary represents states; AND/OR/NOT form Boolean operations, verified by truth tables. Mechanical gears, relays or transistors can implement some computations with different speed/scale."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "route"
      },
      {
        "title": [
          "算法与模型",
          "Algorithms and models"
        ],
        "text": [
          "算法是明确步骤及终止/输出条件；组合逻辑无状态，时序逻辑含存储状态，通用计算还需指令、存储与控制。区分可计算性、复杂度和实际资源。",
          "Algorithms specify steps and output/termination; combinational logic is stateless, sequential has memory. General computing needs instructions, storage and control. Distinguish computability, complexity and resources."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "二进制1011=十进制11；2位无符号数可表示0–3，n位可表示2ⁿ种状态，不等于所有实际可用信息。",
          "Binary 1011=11; two unsigned bits represent 0–3, n bits 2ⁿ states, not all usable information."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-08",
    "title": [
      "计算机硬件",
      "Computer hardware"
    ],
    "tech": [
      "computing",
      "electronics",
      "semiconductor"
    ],
    "supply": [
      "electronics",
      "semiconductor",
      "power",
      "machinery"
    ],
    "keywords": "CPU 存储 内存 电子管 集成电路 Computer hardware",
    "related": [
      "K24-03",
      "K24-04",
      "K24-07"
    ],
    "flow": [
      [
        "硬件演进",
        "Hardware evolution"
      ],
      [
        "系统选择",
        "System choice"
      ],
      [
        "验证",
        "Verification"
      ]
    ],
    "sections": [
      {
        "title": [
          "硬件演进",
          "Hardware evolution"
        ],
        "text": [
          "继电器及电子管逻辑到晶体管、集成电路，降低部分体积与功耗并提高密度；CPU执行指令，内存保留工作数据，持久存储和输入输出连接系统。",
          "Relays/tubes to transistors/ICs change size, power and density; CPU executes instructions, RAM holds work data, persistent storage and I/O connect systems."
        ],
        "refs": [
          "k24_cs",
          "k24_asml"
        ],
        "type": "route"
      },
      {
        "title": [
          "系统选择",
          "System choice"
        ],
        "text": [
          "按计算、内存带宽/容量、存储、互连、供电和散热匹配工作负载；单核、并行CPU和加速器并非所有任务等价，需软件支持。",
          "Match compute, memory capacity/bandwidth, storage, interconnect, power and cooling to workload; cores and accelerators need software support."
        ],
        "refs": [
          "k24_cs",
          "k24_asml"
        ],
        "type": "route"
      },
      {
        "title": [
          "验证",
          "Verification"
        ],
        "text": [
          "实测吞吐、延迟、功耗、温度、故障及数据正确性；不只用主频比较跨架构性能。",
          "Measure throughput, latency, power, heat, failures and correctness; clock alone is not cross-architecture performance."
        ],
        "refs": [
          "k24_cs",
          "k24_asml"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-09",
    "title": [
      "软件与数据",
      "Software and data"
    ],
    "tech": [
      "computing",
      "ai",
      "measurement"
    ],
    "supply": [
      "services",
      "electronics",
      "communications"
    ],
    "keywords": "操作系统 编程 数据结构 数据库 备份 Software and data",
    "related": [
      "K24-07",
      "K24-08"
    ],
    "flow": [
      [
        "软件层",
        "Software layers"
      ],
      [
        "数据与保存",
        "Data preservation"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "软件层",
          "Software layers"
        ],
        "text": [
          "操作系统管理处理器、内存、文件与设备，应用通过接口完成任务；程序以算法、数据结构和错误处理实现需求，编译/解释执行依语言与运行环境。",
          "OS manages CPU, memory, files and devices; apps use interfaces. Programs implement algorithms, structures and error handling; execution depends on language/runtime."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "route"
      },
      {
        "title": [
          "数据与保存",
          "Data preservation"
        ],
        "text": [
          "结构化记录可用静态文件、表格或数据库；按查询、规模、一致性和协作选择，而非所有网站必用数据库。版本控制、备份及恢复测试防损坏。",
          "Structured data may use static files, tables or databases; choose by queries, scale, consistency and collaboration, not mandatory databases. Versioning, backups and restore tests protect data."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "记录数据字典、单位、来源、版本、权限和缺失值；验证输入、输出与恢复。不把模型推测填成实测。",
          "Document schema, units, sources, version, access and missing values; validate inputs, outputs and restoration; do not label guesses as measurements."
        ],
        "refs": [
          "k24_cs"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-10",
    "title": [
      "通信网络",
      "Communication networks"
    ],
    "tech": [
      "telecom",
      "electronics",
      "optics",
      "computing"
    ],
    "supply": [
      "communications",
      "electronics",
      "power"
    ],
    "keywords": "通信 有线 无线 光纤 TCP IP 网络 Communication networks",
    "related": [
      "K24-01",
      "K24-06",
      "K24-08"
    ],
    "flow": [
      [
        "传输介质",
        "Media"
      ],
      [
        "网络层",
        "Network layers"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "传输介质",
          "Media"
        ],
        "text": [
          "导线传输电信号，光纤传输光信号，无线以电磁波传播；调制、编码和接收恢复信息，带宽、距离、干扰及误码决定选择。",
          "Wire carries electrical signals, fibre optical, wireless electromagnetic; modulation/coding/reception recover information. Bandwidth, distance, interference and errors matter."
        ],
        "refs": [
          "k24_ietf"
        ],
        "type": "route"
      },
      {
        "title": [
          "网络层",
          "Network layers"
        ],
        "text": [
          "交换和路由连接节点，IP寻址与转发，传输层提供相应通信服务，应用协议定义业务消息。需链路、电源、设备、协议配置及维护；协议版本以标准文档为准。",
          "Switching/routing connect nodes; IP addresses/forwards, transport provides services and application protocols define messages. Needs links, power, gear, configuration and maintenance; consult standards."
        ],
        "refs": [
          "k24_ietf"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "理想100 Mbit/s链路传1 GB十进制数据约80 s，未计协议、拥堵和丢包；实际用端到端测量。",
          "Ideal 100 Mbit/s transfers 1 decimal GB in ~80 s before overhead, congestion and loss; measure end-to-end."
        ],
        "refs": [
          "k24_ietf"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-11",
    "title": [
      "人工智能与自动化",
      "AI and automation"
    ],
    "tech": [
      "ai",
      "computing",
      "electronics",
      "measurement"
    ],
    "supply": [
      "services",
      "electronics",
      "semiconductor",
      "power"
    ],
    "keywords": "机器学习 训练 推理 人工智能 自动化 AI and automation",
    "related": [
      "K24-07",
      "K24-08",
      "K19-10"
    ],
    "flow": [
      [
        "训练与推理",
        "Training and inference"
      ],
      [
        "应用与验证",
        "Application and validation"
      ],
      [
        "限制",
        "Limits"
      ]
    ],
    "sections": [
      {
        "title": [
          "训练与推理",
          "Training and inference"
        ],
        "text": [
          "机器学习从数据调整模型参数，推理以已训练模型处理输入；规则、传统统计和学习模型各有适用条件。训练/推理依数据、算法、算力和能源。",
          "ML fits model parameters from data; inference uses trained models. Rules, statistics and learning suit different duties. Need data, algorithms, compute and energy."
        ],
        "refs": [
          "k24_ai"
        ],
        "type": "route"
      },
      {
        "title": [
          "应用与验证",
          "Application and validation"
        ],
        "text": [
          "先定义任务和可接受错误，准备独立测试集，评估准确性、稳定性、延迟、成本及数据风险；自动执行需权限、审核及异常回退。",
          "Define task/error tolerance, independent tests and evaluate accuracy, robustness, latency, cost and data risk. Automated actions need permissions, review and fallback."
        ],
        "refs": [
          "k24_ai"
        ],
        "type": "route"
      },
      {
        "title": [
          "限制",
          "Limits"
        ],
        "text": [
          "模型可能生成无依据结果，训练集表现不证明泛化；NIST AI RMF提供风险管理框架，不代表具体产品认证。",
          "Models can fabricate; training performance does not prove generalization. NIST AI RMF guides risk management, not product certification."
        ],
        "refs": [
          "k24_ai"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K24-12",
    "title": [
      "先进信息技术",
      "Advanced information technology"
    ],
    "tech": [
      "computing",
      "ai",
      "optics",
      "semiconductor",
      "measurement"
    ],
    "supply": [
      "electronics",
      "semiconductor",
      "services",
      "power"
    ],
    "keywords": "高性能计算 量子计算 传感 科研 Advanced information technology",
    "related": [
      "K24-01",
      "K24-04",
      "K24-08",
      "K24-11"
    ],
    "flow": [
      [
        "高性能计算与传感",
        "HPC and sensing"
      ],
      [
        "量子计算",
        "Quantum computing"
      ],
      [
        "评价",
        "Evaluation"
      ]
    ],
    "sections": [
      {
        "title": [
          "高性能计算与传感",
          "HPC and sensing"
        ],
        "text": [
          "并行计算通过多处理单元、互连与存储协同处理可分解问题；传感器将光、力、温度等转为信号，需校准和数据采集。性能受算法并行性和数据移动限制。",
          "Parallel systems coordinate processors/interconnect/storage for decomposable problems; sensors convert light, force or temperature to signals with calibration/acquisition. Algorithm parallelism and movement limit performance."
        ],
        "refs": [
          "k24_cs",
          "k24_physics",
          "k24_ai"
        ],
        "type": "route"
      },
      {
        "title": [
          "量子计算",
          "Quantum computing"
        ],
        "text": [
          "量子比特、门及测量以量子态处理特定计算；纠错、控制、读出和环境约束显著。实验演示、特定基准优势与广泛商业实用是不同证据层级。",
          "Qubits, gates and measurements process selected tasks; error correction, control, readout and environment are constraints. Demos, benchmark advantage and broad commercial usefulness differ."
        ],
        "refs": [
          "k24_cs",
          "k24_physics",
          "k24_ai"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Evaluation"
        ],
        "text": [
          "记录任务、设备、精度、误差、能耗、重复性和技术成熟度；未核实研究结果保持未知，不转为确定的文明发展时间预测。",
          "Log task, device, accuracy, errors, energy, reproducibility and maturity; unknown research remains unknown, not certain forecasts."
        ],
        "refs": [
          "k24_cs",
          "k24_physics",
          "k24_ai"
        ],
        "type": "knowledge"
      }
    ]
  }
];
