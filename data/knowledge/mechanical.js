// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const mechanicalSources = {
  "k19_simple": [
    "OpenStax College Physics: Simple Machines",
    "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines"
  ],
  "k19_guard": [
    "OSHA Machine Guarding",
    "https://www.osha.gov/etools/machine-guarding/introduction/general-requirements"
  ],
  "k19_motion": [
    "OSHA Hazardous Motions",
    "https://www.osha.gov/etools/machine-guarding/introduction/hazardous-motions-actions"
  ],
  "k19_hydro": [
    "DOE Hydropower turbines",
    "https://www.energy.gov/cmei/water/types-hydropower-turbines"
  ],
  "k19_nist": [
    "NIST Engineering Statistics Handbook",
    "https://www.itl.nist.gov/div898/handbook/"
  ]
};
export const mechanicalKnowledge = [
  {
    "id": "K19-01",
    "title": [
      "简单机械",
      "Simple machines"
    ],
    "tech": [
      "mechanics",
      "tools",
      "measurement"
    ],
    "supply": [
      "machinery",
      "construction"
    ],
    "keywords": "杠杆 滑轮 楔 斜面 Simple machines",
    "related": [
      "K07-01",
      "K18-06"
    ],
    "flow": [
      [
        "杠杆与斜面",
        "Lever and ramp"
      ],
      [
        "滑轮与螺旋",
        "Pulley and screw"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "杠杆与斜面",
          "Lever and ramp"
        ],
        "text": [
          "杠杆绕支点以力臂交换力和位移；楔、斜面将长行程的小力变为短行程的大力。用小模型验证平衡，不以木杆模型作起重设备。",
          "Levers exchange force and travel about a pivot; wedges/ramps trade travel for force. Test low-load models, not improvised lifting."
        ],
        "refs": [
          "k19_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "滑轮与螺旋",
          "Pulley and screw"
        ],
        "text": [
          "定滑轮主要改变方向，理想动滑轮组按承载绳段分担载荷；螺旋将旋转变为轴向位移。摩擦、绳角及支点会降低理想优势。",
          "Fixed pulleys redirect, ideal movable systems share load across supporting strands; screws convert rotation to axial travel. Friction and geometry reduce ideal advantage."
        ],
        "refs": [
          "k19_simple"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "理想杠杆力臂0.6 m、载荷臂0.2 m，100 N载荷需约33.3 N，输入行程三倍；不产生额外能量。",
          "Ideal .6/.2 m lever needs 33.3 N for 100 N, with triple input travel, not extra energy."
        ],
        "refs": [
          "k19_simple"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-02",
    "title": [
      "轮、轴与轴承",
      "Wheels, shafts and bearings"
    ],
    "tech": [
      "mechanics",
      "wood",
      "machining"
    ],
    "supply": [
      "machinery",
      "transport",
      "steel"
    ],
    "keywords": "轮轴 轴承 滑动 滚动 Wheels, shafts and bearings",
    "related": [
      "K08-08",
      "K16-07"
    ],
    "flow": [
      [
        "轴与支承",
        "Shaft and support"
      ],
      [
        "滚动轴承",
        "Rolling bearings"
      ],
      [
        "验收",
        "Inspection"
      ]
    ],
    "sections": [
      {
        "title": [
          "轴与支承",
          "Shaft and support"
        ],
        "text": [
          "轴传递转矩或支承旋转件，轴颈与滑动轴承形成接触面；木轴、衬套、金属轴承按载荷、速度、磨损与加工能力选择。",
          "Shafts transmit torque/support rotation; journals contact plain bearings. Choose wooden, bushed or metal systems by load, speed, wear and capability."
        ],
        "refs": [
          "k19_motion",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "滚动轴承",
          "Rolling bearings"
        ],
        "text": [
          "滚珠/滚子、内外圈和保持架降低部分摩擦，依精密材料和润滑密封；不能承受任意轴向径向组合。用厂商额定数据选型。",
          "Balls/rollers, races and cages reduce friction and need precision/lubrication. Select for radial/axial duties using rated data."
        ],
        "refs": [
          "k19_motion",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Inspection"
        ],
        "text": [
          "检查同轴、游隙、润滑、噪声和温升；异响、卡滞或异常温升停机，防卷入。",
          "Inspect alignment, clearance, lubrication, noise and heat; stop on faults, guard rotation."
        ],
        "refs": [
          "k19_motion",
          "k19_guard"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-03",
    "title": [
      "齿轮与传动",
      "Gears and transmission"
    ],
    "tech": [
      "mechanics",
      "wood",
      "machining"
    ],
    "supply": [
      "machinery",
      "steel",
      "transport"
    ],
    "keywords": "齿轮 皮带 链条 摩擦传动 速比 Gears and transmission",
    "related": [
      "K08-08",
      "K18-06"
    ],
    "flow": [
      [
        "齿轮",
        "Gears"
      ],
      [
        "带链比较",
        "Belt and chain"
      ],
      [
        "速比",
        "Ratio"
      ]
    ],
    "sections": [
      {
        "title": [
          "齿轮",
          "Gears"
        ],
        "text": [
          "外啮合齿轮反向，齿数决定理想速比；锥齿轮可改变轴方向，蜗杆有特定减速用途但效率和自锁不能一概而论。",
          "External gears reverse direction; tooth counts set ratio. Bevel gears redirect shafts; worm drives reduce speed but efficiency/self-locking vary."
        ],
        "refs": [
          "k19_simple",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "带链比较",
          "Belt and chain"
        ],
        "text": [
          "带传动可缓冲且可能打滑，链传动啮合较稳定但需润滑张紧；摩擦轮适合特定低载用途。按功率、环境、速比、维护选用额定件及护罩。",
          "Belts cushion but may slip; chains engage but need tension/lubrication; friction wheels suit selected light duties. Choose rated parts and guards."
        ],
        "refs": [
          "k19_simple",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "速比",
          "Ratio"
        ],
        "text": [
          "20齿主动轮带60齿从动轮，理想转速为1/3、转矩3倍（忽略损失），输入功率不变。",
          "20-tooth driver to 60-tooth gear gives one-third speed and triple ideal torque, no power gain."
        ],
        "refs": [
          "k19_simple",
          "k19_motion"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-04",
    "title": [
      "曲柄、连杆与往复机构",
      "Cranks, linkages and reciprocating mechanisms"
    ],
    "tech": [
      "mechanics",
      "wood",
      "machining"
    ],
    "supply": [
      "machinery",
      "transport"
    ],
    "keywords": "曲柄 连杆 凸轮 飞轮 Cranks, linkages and reciprocating mechanisms",
    "related": [
      "K08-08",
      "K19-02"
    ],
    "flow": [
      [
        "运动转换",
        "Motion conversion"
      ],
      [
        "凸轮与飞轮",
        "Cam and flywheel"
      ],
      [
        "失效检查",
        "Failure checks"
      ]
    ],
    "sections": [
      {
        "title": [
          "运动转换",
          "Motion conversion"
        ],
        "text": [
          "曲柄连杆将旋转与往复互换，导轨约束运动方向；典型同轴滑块曲柄行程为曲柄半径两倍。纸板模型可演示死点及相位。",
          "Crank-slider converts rotary/reciprocating motion with guide constraints; typical inline stroke is twice crank radius. Card models show dead centers and phase."
        ],
        "refs": [
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "凸轮与飞轮",
          "Cam and flywheel"
        ],
        "text": [
          "凸轮轮廓控制从动件位移，飞轮储存转动能减小转速波动而非产生能量。工业机构需强度、平衡、润滑及防护。",
          "Cam profile determines follower motion; flywheel stores rotational energy to smooth speed, not create energy. Engineer strength, balance, lubrication and guards."
        ],
        "refs": [
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "失效检查",
          "Failure checks"
        ],
        "text": [
          "手动无动力模型先检查干涉；设备运行不得触及夹点、连杆和飞轮，维护隔离能量。",
          "Check interference on unpowered models; keep away from nip points/linkages/flywheels and isolate energy for service."
        ],
        "refs": [
          "k19_motion"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-05",
    "title": [
      "泵、风箱与鼓风机",
      "Pumps, bellows and blowers"
    ],
    "tech": [
      "mechanics",
      "water",
      "tools",
      "waterpower"
    ],
    "supply": [
      "machinery",
      "water",
      "power"
    ],
    "keywords": "泵 风箱 鼓风机 容积式 离心 Pumps, bellows and blowers",
    "related": [
      "K02-07",
      "K06-09",
      "K19-04"
    ],
    "flow": [
      [
        "容积式路线",
        "Positive displacement"
      ],
      [
        "离心路线",
        "Centrifugal route"
      ],
      [
        "扬程算例",
        "Head example"
      ]
    ],
    "sections": [
      {
        "title": [
          "容积式路线",
          "Positive displacement"
        ],
        "text": [
          "活塞泵或风箱通过变容积腔及阀控制吸排，密封与阀漏影响输出；流量与排量及频率相关。堵塞出口可超压，实际设备需额定限压保护。",
          "Piston pumps/bellows use changing chambers and valves; leakage affects output. Flow depends on displacement/rate. Blocked outlets can overpressurize; use rated protection."
        ],
        "refs": [
          "k19_hydro",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "离心路线",
          "Centrifugal route"
        ],
        "text": [
          "旋转叶轮向流体传能，蜗壳或导叶转换速度与压力；流量取决于泵曲线和系统阻力，需考虑汽蚀、灌泵和密封，不同于正排量泵。",
          "Impellers transfer energy; casing/vanes convert velocity and pressure. Flow depends on pump/system curves, cavitation, priming and seals, unlike displacement pumps."
        ],
        "refs": [
          "k19_hydro",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "扬程算例",
          "Head example"
        ],
        "text": [
          "假设清水1 L/s、扬程10 m，水力功率ρgQH约98 W，若总效率50%需约196 W。风机另用压差×体积流量估算。",
          "Water 1 L/s at 10 m head needs ~98 W hydraulic, ~196 W at assumed 50%; for fans use pressure rise × volume flow."
        ],
        "refs": [
          "k19_hydro",
          "k19_guard"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-06",
    "title": [
      "夹具、工装与量具",
      "Fixtures, jigs and gauges"
    ],
    "tech": [
      "mechanics",
      "measurement",
      "tools"
    ],
    "supply": [
      "machinery",
      "steel"
    ],
    "keywords": "夹具 工装 基准 公差 重复定位 Fixtures, jigs and gauges",
    "related": [
      "K18-02",
      "K18-09",
      "K07-09"
    ],
    "flow": [
      [
        "定位夹持",
        "Locate and clamp"
      ],
      [
        "工装与量具",
        "Jigs and gauges"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "定位夹持",
          "Locate and clamp"
        ],
        "text": [
          "先用稳定基准面、边、定位点约束工件自由度，再以适配夹紧力保持定位；夹紧不能使薄件变形。模板和挡块可重复加工。",
          "Establish stable datum faces/edges/points, constrain freedom, clamp without distortion. Templates/stops repeat operations."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "工装与量具",
          "Jigs and gauges"
        ],
        "text": [
          "钻模引导刀具，夹具定位工件，通止规检验限定尺寸；按产品公差选择校准量具，不能用工装尺寸代替成品测量。",
          "Jigs guide tools, fixtures locate work, go/no-go gauges check limits. Select calibrated gauges by tolerance; measure finished parts."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "非动力样品重复装夹后测位置散差；实际机床须防松脱、防飞出并由专业人员确认夹具强度。",
          "Check repeated positioning on unpowered samples; qualified fixtures must resist loosening/ejection."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-07",
    "title": [
      "车床及旋转加工",
      "Lathes and turning"
    ],
    "tech": [
      "mechanics",
      "machining",
      "steel"
    ],
    "supply": [
      "machinery",
      "steel"
    ],
    "keywords": "车床 主轴 卡盘 进给 车削 Lathes and turning",
    "related": [
      "K19-02",
      "K19-06",
      "K16-09"
    ],
    "flow": [
      [
        "工作原理",
        "Principle"
      ],
      [
        "工序选择",
        "Process"
      ],
      [
        "质量",
        "Quality"
      ]
    ],
    "sections": [
      {
        "title": [
          "工作原理",
          "Principle"
        ],
        "text": [
          "车床主轴旋转工件，刀具相对进给形成圆柱、端面或特定曲面；早期手动木车床适合低负荷木件，金属车床需刚性床身、精密主轴和进给。",
          "Lathe rotates stock against fed tooling; early manual wood lathes serve light wood, metal lathes require rigid beds, precise spindles and feeds."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "工序选择",
          "Process"
        ],
        "text": [
          "按材料、几何及精度选择额定机床、夹具、刀具和专业切削参数；先粗后精，留测量余量。实际车削须培训、护罩、防卷入及切屑控制。",
          "Choose rated machine, chuck, tool and qualified cutting data by material/geometry; rough then finish with allowances. Require training, guards and chip control."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量",
          "Quality"
        ],
        "text": [
          "测圆度、直径、同轴和粗糙度；振纹、偏心查装夹、刀具及刚性。停机测量和清屑，禁止手触旋转件。",
          "Check roundness, diameter, coaxiality and finish; diagnose chatter/eccentricity. Stop for measurement/cleaning."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-08",
    "title": [
      "钻、铣、刨、磨及其他加工",
      "Drilling, milling, planing and grinding"
    ],
    "tech": [
      "machining",
      "tools",
      "steel",
      "measurement"
    ],
    "supply": [
      "machinery",
      "steel"
    ],
    "keywords": "钻 铣 刨 磨 砂轮 Drilling, milling, planing and grinding",
    "related": [
      "K19-06",
      "K16-09"
    ],
    "flow": [
      [
        "切削路线",
        "Cutting routes"
      ],
      [
        "磨削及精整",
        "Grinding and finishing"
      ],
      [
        "验收",
        "Acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "切削路线",
          "Cutting routes"
        ],
        "text": [
          "钻削成孔，铣削以旋转多刃刀具与进给形成平面槽形，刨削通过往复相对运动去料；按孔、平面、轮廓及批量选择。",
          "Drilling forms holes, milling uses rotary multiedge cutters and feed, planing uses reciprocating relative motion. Choose by geometry and volume."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "磨削及精整",
          "Grinding and finishing"
        ],
        "text": [
          "磨料多点去除微量材料，适合精整及特定硬材料；砂轮必须适配材料、额定速度和专业防护，热损伤及粉尘需控制。",
          "Abrasives remove small amounts for finishing/hard stock. Match rated wheel, speed and protection; control heat/dust."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "验收",
          "Acceptance"
        ],
        "text": [
          "比较尺寸、孔位、平面度、毛刺、裂纹和表面；锁定能源后更换工具，非专业不操作高速加工。",
          "Compare dimensions, hole position, flatness, burrs, cracks and finish; isolate power for tool changes."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-09",
    "title": [
      "机械润滑与密封",
      "Mechanical lubrication and sealing"
    ],
    "tech": [
      "mechanics",
      "chemistry",
      "machining"
    ],
    "supply": [
      "machinery",
      "chemicals",
      "oil"
    ],
    "keywords": "润滑 油脂 密封 磨损 Mechanical lubrication and sealing",
    "related": [
      "K05-04",
      "K15-10",
      "K19-02"
    ],
    "flow": [
      [
        "润滑路线",
        "Lubrication"
      ],
      [
        "密封",
        "Sealing"
      ],
      [
        "维护",
        "Maintenance"
      ]
    ],
    "sections": [
      {
        "title": [
          "润滑路线",
          "Lubrication"
        ],
        "text": [
          "滑动接触依边界、混合或流体膜润滑条件；油、脂和固体润滑剂按速度、温度、载荷、材料及食品接触选合格产品，不以任意植物油替代。",
          "Sliding contacts may be boundary, mixed or fluid-film lubricated; choose rated oils/greases/solids by duty and compatibility, not arbitrary vegetable oil."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "密封",
          "Sealing"
        ],
        "text": [
          "静密封垫片、动密封轴封和迷宫结构用途不同；压力、介质和运动决定材料及配合。泄漏可能为磨损、偏心或压力异常，不能只加紧。",
          "Static gaskets, dynamic shaft seals and labyrinths differ; select by pressure, fluid and motion. Leaks may indicate wear, misalignment or pressure faults."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "route"
      },
      {
        "title": [
          "维护",
          "Maintenance"
        ],
        "text": [
          "记录润滑剂牌号、补充周期、污染、漏损及温升；设备停机隔离后维护，废油专业回收。",
          "Log grade, intervals, contamination, leaks and heat; isolate before service and recycle used oil."
        ],
        "refs": [
          "k19_guard",
          "k19_motion"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K19-10",
    "title": [
      "自动化与制造升级",
      "Automation and manufacturing upgrades"
    ],
    "tech": [
      "mechanics",
      "machining",
      "computing",
      "ai"
    ],
    "supply": [
      "machinery",
      "electronics",
      "services"
    ],
    "keywords": "自动化 数控 传感器 机器人 Automation and manufacturing upgrades",
    "related": [
      "K19-06",
      "K18-09",
      "K24-11"
    ],
    "flow": [
      [
        "机械至自动化",
        "Mechanical to automation"
      ],
      [
        "数控与产线",
        "CNC and lines"
      ],
      [
        "数据验收",
        "Data acceptance"
      ]
    ],
    "sections": [
      {
        "title": [
          "机械至自动化",
          "Mechanical to automation"
        ],
        "text": [
          "挡块、凸轮和机械联锁可重复工序；传感器获取状态，控制器依据逻辑驱动执行器，反馈用于校正。先稳定工艺再自动化。",
          "Stops, cams and interlocks repeat steps; sensors measure, controllers command actuators and feedback corrects. Stabilize process first."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "数控与产线",
          "CNC and lines"
        ],
        "text": [
          "数控由程序定义运动，仍需机床、夹具、刀具和测量；机器人适合重复搬运但需风险评估、安全围栏/联锁和维护。按瓶颈选择单机或产线。",
          "CNC programs motion but needs machines, fixtures, tooling and metrology. Robots need risk assessment, guarding/interlocks and maintenance. Automate the bottleneck."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "route"
      },
      {
        "title": [
          "数据验收",
          "Data acceptance"
        ],
        "text": [
          "记录节拍、良率、停机、换型和安全；假设每件60 s、有效运行6 h，理论360件，实际扣停机废品。",
          "Log cycle, yield, downtime, changeover and safety. At 60 s and 6 productive hours, theoretical 360 units before rejects."
        ],
        "refs": [
          "k19_nist",
          "k19_guard"
        ],
        "type": "knowledge"
      }
    ]
  }
];
