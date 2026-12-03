// Bilingual static knowledge. Sources and illustrative calculations are separated.
export const measurementSources = {
  "me_si": [
    "BIPM · SI Brochure, 9th edition (2019, updated 2026)",
    "https://www.bipm.org/en/publications/si-brochure"
  ],
  "me_base": [
    "BIPM · SI base units",
    "https://www.bipm.org/en/measurement-units/si-base-units"
  ],
  "me_conv": [
    "NIST · Unit Conversion",
    "https://www.nist.gov/pml/owm/metric-si/unit-conversion"
  ],
  "me_vim": [
    "JCGM · International Vocabulary of Metrology, VIM3 (2012), annotated",
    "https://jcgm.bipm.org/vim/en/"
  ],
  "me_unc": [
    "JCGM · Measurement uncertainty",
    "https://jcgm.bipm.org/vim/en/2.26.html"
  ],
  "me_error": [
    "JCGM · Measurement error",
    "https://jcgm.bipm.org/vim/en/2.16.html"
  ],
  "me_cal": [
    "JCGM · Calibration",
    "https://jcgm.bipm.org/vim/en/2.39.html"
  ],
  "me_guide": [
    "BIPM · Guides in Metrology, including GUM",
    "https://www.bipm.org/en/web/guest/publications/guides"
  ],
  "me_survey": [
    "FAO · Appendix: Simple surveying techniques",
    "https://www.fao.org/4/U3160E/u3160e0a.htm"
  ],
  "me_level": [
    "FAO · Horizontal lines, slopes, contour lines and differences in elevation",
    "https://www.fao.org/4/r7021e/r7021e07.htm"
  ],
  "me_dist": [
    "FAO · Measuring horizontal distances",
    "https://www.fao.org/fishery/docs/CDrom/FAO_Training/FAO_Training/General/x6707e/x6707e02.htm"
  ],
  "me_mass": [
    "NIST · Selected Laboratory and Measurement Practices and Procedures to Support Basic Mass Calibrations (2019), publication DOI",
    "https://doi.org/10.6028/NIST.IR.6969-2019"
  ],
  "me_density": [
    "OpenStax · University Physics Volume 1, Archimedes' Principle and Buoyancy",
    "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy"
  ],
  "me_sundial": [
    "Royal Museums Greenwich · Sundials",
    "https://www.rmg.co.uk/stories/time/sundials"
  ],
  "me_eqtime": [
    "US Naval Observatory · The Equation of Time",
    "https://aa.usno.navy.mil/faq/eqtime"
  ],
  "me_seasons": [
    "US Naval Observatory · The Seasons and the Earth's Orbit",
    "https://aa.usno.navy.mil/faq/seasons_orbit"
  ],
  "me_leap": [
    "US Naval Observatory · Leap Years",
    "https://aa.usno.navy.mil/faq/leap_years"
  ],
  "me_second": [
    "NIST · SI Units – Time",
    "https://www.nist.gov/pml/owm/si-units-time"
  ],
  "me_utc": [
    "NIST · How is UTC(NIST) related to other time scales?",
    "https://www.nist.gov/pml/time-and-frequency-division/how-utcnist-related-coordinated-universal-time-utc-international"
  ],
  "me_temp": [
    "NIST · Industrial Thermometer Calibrations",
    "https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/industrial-thermometer-calibrations"
  ],
  "me_ice": [
    "NIST · Mercury Thermometer Alternatives: Verification Methods",
    "https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-7"
  ],
  "me_ir": [
    "NIST · Radiation Thermometry",
    "https://www.nist.gov/programs-projects/radiation-thermometry"
  ],
  "me_flow": [
    "USGS · How Streamflow is Measured",
    "https://www.usgs.gov/water-science-school/science/how-streamflow-measured"
  ],
  "me_mid": [
    "USGS · Mid-section Measurements",
    "https://www.usgs.gov/hydroacoustics/mid-section-measurements"
  ],
  "me_stats": [
    "NIST/SEMATECH · Engineering Statistics Handbook: Measurement Process Characterization",
    "https://www.nist.gov/publications/nistsematech-engineering-statistics-handbook-chapter-2-measurement-process"
  ],
  "me_doe": [
    "NIST/SEMATECH · How do you execute the design?",
    "https://www.itl.nist.gov/div898/handbook/pri/section3/pri34.htm"
  ],
  "me_rand": [
    "NIST/SEMATECH · Glossary of DOE Terminology",
    "https://itl.nist.gov/div898/handbook/pri/section7/pri7.htm"
  ],
  "k18_force": [
    "NIST Force calibration",
    "https://www.nist.gov/programs-projects/calibration-force-transducers"
  ],
  "k18_cal": [
    "NIST Measurements and Calibrations",
    "https://www.nist.gov/pml/productsservices/measurements-calibrations"
  ],
  "k18_hard": [
    "NIST Hardness SRM",
    "https://www.nist.gov/mml/materials-science-and-engineering-division/mechanical-performance-group/hardness-standard"
  ],
  "k18_stat": [
    "NIST statistical control of measurement",
    "https://itl.nist.gov/div898/handbook/mpc/section2/mpc21.htm"
  ],
  "me_d18_const": [
    "BIPM · SI defining constants",
    "https://www.bipm.org/en/measurement-units/si-defining-constants"
  ],
  "me_d18_chart": [
    "NIST · Shewhart control chart for a measurement process",
    "https://itl.nist.gov/div898/handbook/mpc/section2/mpc221.htm"
  ],
  "me_d18_srm": [
    "NIST · Certification report for Rockwell C SRMs 2810a, 2811a and 2812a (2026)",
    "https://www.nist.gov/publications/certification-report-srm-2810a-2811a-and-2812a-rockwell-c-scale-hardness-low-medium-and"
  ]
};
export const measurementKnowledge = [
  {
    "id": "K18-01",
    "title": [
      "数量、单位与标准",
      "Quantities, units and standards"
    ],
    "tech": [
      "measurement",
      "tools",
      "mechanics"
    ],
    "supply": [
      "machinery",
      "construction",
      "services"
    ],
    "keywords": "计量 单位 标准 参考量 尺度 米 千克 秒 开尔文 焦耳 功率 SI unit standard metre kilogram second kelvin joule",
    "flow": [
      [
        "确定被测量",
        "Define measurand"
      ],
      [
        "选择参考单位",
        "Choose unit"
      ],
      [
        "制作或取得标准",
        "Establish reference"
      ],
      [
        "比较校验",
        "Compare and verify"
      ],
      [
        "记录量值及不确定度",
        "Record value and uncertainty"
      ]
    ],
    "related": [
      "K18-02",
      "K18-03",
      "K18-04",
      "K18-05",
      "K18-07",
      "K07-01"
    ],
    "sections": [
      {
        "title": [
          "数量、单位与被测量",
          "Quantity, unit and measurand"
        ],
        "text": [
          "先定义测什么，例如干木质量、两点水平距离或某炉内指定位置的温度，而非只记一个数字。测量结果必须有单位、对象、测量条件；计数也需定义对象及时间范围。质量与重量力、能量与功率、面积与体积是不同量。不同材料可用同一单位，但不同基准的数值不得直接相加。",
          "Define what is measured, e.g. dry wood mass, horizontal distance or temperature at a stated furnace location, not just a number. Record unit, object and conditions; even counting needs defined objects/time. Mass differs from weight force, energy from power, area from volume. Different reporting bases cannot be combined blindly."
        ],
        "refs": [
          "me_si",
          "me_vim"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "无现代标准时建立本地参考量",
          "Local references without modern standards"
        ],
        "text": [
          "取尺寸稳定、直且无明显缺陷的材料作为长度母尺，另存工作尺；选择稳定容器和砝码作为体积与质量参考。以同一参考量制作可重复的副本，命名本地单位（如1本地尺、1本地衡），记录日期、保存条件和相互比例；人体尺寸只能提供初始近似，不作为可复现标准。用相同参考量实现交换与加工一致性，但不能宣称其等于某SI量，除非通过可靠比较建立换算。",
          "Choose stable straight stock as a master length, keep separate working rulers, and use stable vessels/weights for volume and mass. Copy from the same reference, name local units, record dates, storage and ratios. Body dimensions are only initial approximations. Local consistency supports exchange and fabrication but does not establish SI equivalence without reliable comparison."
        ],
        "refs": [
          "me_vim",
          "me_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "复制、比对与传递标准",
          "Copying and transferring standards"
        ],
        "text": [
          "用母尺直接比对工作尺的零端、中间点和末端，避开累计复制误差。砝码用等臂天平比对，容积可通过相同液体在规定条件下比较。定期回查母标准并保存独立备用件，记录磨损、变形、污染和温度。校准建立读数与参考值之间的关系；调零或调整仪器本身不等于完整校准。",
          "Compare zero, intermediate and end points against the master rather than accumulating copying errors. Compare weights on a balance and volumes using the same liquid under stated conditions. Retain independent checks and record wear, deformation, contamination and temperature. Calibration establishes reference-to-indication relations; zeroing/adjustment alone is not full calibration."
        ],
        "refs": [
          "me_cal",
          "me_vim"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代国际单位制",
          "Modern SI"
        ],
        "text": [
          "SI七个基本单位为米m、千克kg、秒s、安培A、开尔文K、摩尔mol、坎德拉cd。现代SI以固定自然常数的数值定义单位；米与真空光速299792458 m/s关联，秒与铯133跃迁频率9192631770 Hz关联，千克与普朗克常数关联。焦耳J=kg·m²/s²，瓦W=J/s，帕Pa=N/m²。基本单位定义与普通工坊实现标准的能力不同。",
          "The seven SI base units are metre m, kilogram kg, second s, ampere A, kelvin K, mole mol and candela cd. Modern SI fixes natural constants: light speed 299792458 m/s, caesium-133 transition frequency 9192631770 Hz, and Planck's constant for mass. J=kg·m²/s², W=J/s and Pa=N/m². Formal definitions differ from a workshop's realization capability."
        ],
        "refs": [
          "me_si",
          "me_base",
          "me_second"
        ],
        "type": "route"
      },
      {
        "title": [
          "常用精确换算及口径",
          "Common exact conversions and bases"
        ],
        "text": [
          "1 cm=10 mm，1 m=100 cm，1 m²=10000 cm²，1 L=1 dm³=1000 mL=0.001 m³，1 mL=1 cm³，1 t=1000 kg，1 h=3600 s，1 kWh=3.6 MJ，1国际英寸=25.4 mm。摄氏温度数值等于开尔文数值减273.15；摄氏温差与开尔文温差数值相同。百分数、ppm以及干基湿基要附分母定义；当地历史尺、斗、斤不可无时代地域证据直接换算。",
          "1 cm=10 mm; 1 m=100 cm; 1 m²=10000 cm²; 1 L=1 dm³=1000 mL=0.001 m³; 1 mL=1 cm³; 1 t=1000 kg; 1 h=3600 s; 1 kWh=3.6 MJ; international inch=25.4 mm. Celsius numerical temperature equals kelvin minus 273.15; temperature differences have equal numerical values. Specify percentage/ppm and wet/dry denominators. Historical local measures require era/place evidence."
        ],
        "refs": [
          "me_si",
          "me_conv"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "单位和量纲检查",
          "Dimensional checks"
        ],
        "text": [
          "假设木料体积0.020 m³，密度600 kg/m³，质量12 kg。假设功率200 W持续15 min=900 s，能量180000 J=180 kJ=0.05 kWh。面积与体积换算不能只乘一次长度倍数；计算前统一单位并检查结果量纲。上述密度与功率为假设。",
          "Hypothetical wood volume 0.020 m³ at 600 kg/m³ gives 12 kg. A 200 W source for 15 min=900 s supplies 180 kJ=0.05 kWh. Area/volume conversions require squared/cubed length factors. Normalize units and check dimensions; inputs are illustrative."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "记录质量及限制",
          "Records and limitations"
        ],
        "text": [
          "记录原始量值、原单位、换算因子、参考物、仪器编号、校准日期、环境、操作者、不确定度或尚未知的范围。不得把显示位数当准确度，也不为本地单位赋予虚构SI精度。文明仿真使用的假设值应保持明确标识，不作为实测数据。",
          "Record original value/unit, conversion factor, reference, instrument ID, calibration date, environment, operator and uncertainty or unknown range. Display digits are not accuracy. Do not assign invented SI precision to local units. Simulation assumptions remain labeled, not measured data."
        ],
        "refs": [
          "me_unc",
          "me_stats"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "SI 基准及跨时代换算",
          "SI references and historical conversion"
        ],
        "text": [
          "自2019年5月20日起 SI 以七个固定常数定义。BIPM 定义光速 c=299792458 m/s、铯133跃迁频率 ΔνCs=9192631770 Hz、普朗克常数 h=6.62607015×10⁻³⁴ J·s，均为精确定义值而非现场测量值。历史地方尺、斗、斤需查时代地域与制度，不能套用现代同名单位。",
          "Since 20 May 2019 the SI is defined by seven fixed constants. BIPM specifies c=299792458 m/s, ΔνCs=9192631770 Hz and h=6.62607015×10⁻³⁴ J·s exactly; these are definitions, not field measurements. Historical local units require period, region and system-specific references."
        ],
        "refs": [
          "me_d18_const",
          "me_si",
          "me_conv"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "量",
                "Quantity"
              ],
              [
                "SI单位",
                "SI unit"
              ],
              [
                "换算实例",
                "Conversion example"
              ]
            ],
            "rows": [
              [
                [
                  "长度",
                  "Length"
                ],
                "m",
                "1 mm=0.001 m"
              ],
              [
                [
                  "面积",
                  "Area"
                ],
                "m²",
                "1 ha=10000 m²"
              ],
              [
                [
                  "体积",
                  "Volume"
                ],
                "m³",
                "1 L=0.001 m³"
              ],
              [
                [
                  "功率/能量",
                  "Power/energy"
                ],
                "W / J",
                "1 kWh=3.6 MJ"
              ],
              [
                [
                  "温度",
                  "Temperature"
                ],
                "K",
                "T(K)=t(°C)+273.15"
              ]
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-02",
    "title": [
      "长度、角度与几何测量",
      "Length, angles and geometric surveying"
    ],
    "tech": [
      "measurement",
      "tools",
      "wood",
      "mechanics",
      "machining",
      "irrigation"
    ],
    "supply": [
      "construction",
      "machinery",
      "agriculture",
      "transport"
    ],
    "keywords": "尺 规 直尺 垂线 水平仪 水准 A字架 水管水平 直角 3-4-5 测绘 ruler plumb bob A-frame level survey slope",
    "flow": [
      [
        "定义水平或实际距离",
        "Define distance"
      ],
      [
        "建立参考线及点",
        "Establish reference"
      ],
      [
        "选尺规或水准",
        "Select gauge or level"
      ],
      [
        "测量与反向核验",
        "Measure and reverse-check"
      ],
      [
        "记录误差",
        "Record uncertainty"
      ]
    ],
    "related": [
      "K18-01",
      "K18-03",
      "K18-07",
      "K07-05",
      "K07-08",
      "K02-07"
    ],
    "sections": [
      {
        "title": [
          "直尺、分规与直线基准",
          "Ruler, dividers and straight reference"
        ],
        "text": [
          "取干燥稳定的直木条或适配硬质条材，用拉紧的细绳或经验证直边作为直线参照，检查多个位置。选定本地母尺长度，用分规在全长划分等份；如果末端未吻合，应重新分配而非把误差留在最后一格。两工作尺并排比较零点、中段和终点；翻转直尺比较划线可发现部分边缘弯曲。线宽、视差、木材变形和磨损限制精度。",
          "Use stable dry straight stock with a taut line or verified straightedge as reference and check multiple locations. Divide a chosen master length with dividers; redistribute error rather than leaving it in the last interval. Compare working rulers at zero, middle and end; reversing a straightedge against a drawn line reveals some curvature. Line width, parallax, deformation and wear limit precision."
        ],
        "refs": [
          "me_dist",
          "me_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "直角与矩形检验",
          "Right angles and rectangular checks"
        ],
        "text": [
          "在平坦试验面上用等单位标出3、4、5的三角形，长度准确时3与4所夹角为直角。可用绳或分规建立样板，再用翻转划线复核木工角尺。矩形布置要检查边长、对边、直角和对角线；仅两对角线相等不足以证明任意四边形为矩形。",
          "On a flat test surface mark a 3-4-5 triangle in consistent units; accurate sides make the angle between 3 and 4 a right angle. Transfer with cord/dividers, then reverse-check the square. Check sides, opposing sides, angles and diagonals; equal diagonals alone do not prove an arbitrary quadrilateral is rectangular."
        ],
        "refs": [
          "me_dist"
        ],
        "type": "route"
      },
      {
        "title": [
          "垂线及A字架水平仪",
          "Plumb line and A-frame level"
        ],
        "text": [
          "垂线由细绳和稳定重物组成，静止且不受风时给出当地重力方向。简易A字架由两条等长支腿、固定横杆及顶部垂线组成。将两脚放在稳定地面，记录垂线交横杆位置；交换两脚位置再记录，两标记中点为零位（架体与落脚点需保持稳定）。以后当垂线通过零位，两脚近似等高。可用于低精度等高线与排水方向调查，不能替代工程测量。",
          "A plumb line is a cord with stable weight; when still it follows local gravity. An A-frame uses two equal legs, rigid crossbar and suspended line. On stable ground mark the crossing, reverse the feet and mark again; midpoint is level indication if geometry and contact positions are stable. When the line crosses zero, feet are approximately level. Useful for low-precision contours/drainage, not engineering survey certification."
        ],
        "refs": [
          "me_survey",
          "me_level"
        ],
        "type": "route"
      },
      {
        "title": [
          "连通水管水平与测量高差",
          "Water-tube level and elevation difference"
        ],
        "text": [
          "透明软管装入洁净水，排出气泡，两端开口、保持竖直，静止且同压时两端自由液面近似同高。先并置两端核验读数，再分置两点，以共同液面为基准读取到地面的竖直高度；两处读数差反映高差，地面越高其距共同液面的高度越小。避免折管、漏液、温度差、毛细作用及跨水流/道路等危险操作。",
          "Fill a transparent flexible tube with clean water, remove bubbles, hold both ends open and vertical. Under static equal pressure surfaces are approximately level. First compare adjacent ends, then read vertical heights above each point against the common water surface; higher ground has smaller height reading. Avoid kinks, leaks, temperature gradients, capillary effects and unsafe crossings."
        ],
        "refs": [
          "me_survey",
          "me_level"
        ],
        "type": "route"
      },
      {
        "title": [
          "距离与坡度测绘",
          "Distances and slopes"
        ],
        "text": [
          "测绘应区分沿坡斜距和水平距离，低设备路线用短段尺或绳配水平参照分段量取。步测仅作经校准的近似；绳伸长、悬垂、温度及起止位置会累积误差。现代可用水准仪、全站仪及合适GNSS，精度取决于校准、遮挡、测量方法和控制点。",
          "Distinguish slope distance from horizontal distance. Low-equipment methods use short horizontal ruler/cord segments with level reference; pacing is approximate even when calibrated. Stretch, sag, temperature and endpoints accumulate error. Modern levels, total stations and suitable GNSS depend on calibration, obstructions, method and controls."
        ],
        "refs": [
          "me_dist",
          "me_level"
        ],
        "type": "route"
      },
      {
        "title": [
          "直角、坡度和高差算例",
          "Geometry and gradient examples"
        ],
        "text": [
          "假设水平矩形长4 m、宽3 m，理想对角线5 m；两条对角线偏离需再检查边长和角度。另一算例水平距离20 m、高差0.40 m，坡度=0.40/20×100%=2%，角度arctan(0.02)≈1.146°；不是2°。若高差沿20 m斜距而非水平距测得，须先换算。",
          "A hypothetical 4×3 m horizontal rectangle has 5 m diagonals; discrepancies require side/angle checks. Another example: rise 0.40 m over 20 m horizontal run gives 2% slope, angle arctan(0.02)≈1.146°, not 2°. Convert slope distance before computing gradient."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "复测和交付",
          "Repeat checks and handoff"
        ],
        "text": [
          "保存基准点、测线、读数方向、单位、仪器、天气和日期；通过反向测量、重复测量、闭合回到基准点检查偏差。记录实际差异，不把闭合误差强行平均消去后宣称精确。高程、地籍、建筑承重等工程任务须用相应专业标准。FAO资料含A架和水管水准原理图，可主动查阅；本条无尺寸化工程图。",
          "Record datum, line, reading direction, units, instruments, weather/date. Use reversal, repetition and closure to check discrepancy. Report actual closure error instead of hiding it by averaging. Structural, cadastral and engineering elevations need qualified standards. FAO pages contain A-frame and tube-level diagrams; no dimensioned construction drawing is supplied here."
        ],
        "refs": [
          "me_survey",
          "me_level",
          "me_stats"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "低设备测绘与误差传播",
          "Low-infrastructure surveying and error propagation"
        ],
        "text": [
          "FAO 简易测量资料列出绳水平仪、A字架与水管水平仪。对两点高差采用同一液面基准，避免气泡、管端错读和不稳定支撑；往返复测检查闭合。假设水平距离20.0±0.1 m、高差0.80±0.02 m（独立标准不确定度），坡度4.0%，线性近似标准不确定度约0.102个百分点。输入假设不代表器具精度。",
          "FAO describes line levels, A-frames and water-tube levels. Use a common liquid-level datum, avoid bubbles, reading errors and unstable supports, and check by return measurements. Illustrative independent standard uncertainties of 20.0±0.1 m horizontal distance and 0.80±0.02 m rise give 4.0% slope with about 0.102 percentage-point standard uncertainty. Assumed inputs are not instrument specifications."
        ],
        "refs": [
          "me_survey",
          "me_level",
          "me_unc",
          "me_guide"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "formula",
            "value": "S = 100h/L\nu(S) ≈ S × √[(u(h)/h)² + (u(L)/L)²]",
            "caption": [
              "独立、小不确定度、h非零时适用；百分比的误差用百分点。",
              "Independent small uncertainties and nonzero rise; slope uncertainty in percentage points."
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k18-02-survey-level.svg",
            "alt": [
              "测量原理示意",
              "Measurement principle schematic"
            ],
            "caption": [
              "原创概念图；不代表器具精度、尺寸或认证。",
              "Original concept diagram; not instrument accuracy, dimensions or certification."
            ],
            "credit": [
              "文明观测站",
              "Civilization Observatory"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-03",
    "title": [
      "质量、体积与密度",
      "Mass, volume and density"
    ],
    "tech": [
      "measurement",
      "tools",
      "stone",
      "mining",
      "farm",
      "chemistry"
    ],
    "supply": [
      "minerals",
      "ore",
      "water",
      "agriculture",
      "food",
      "machinery"
    ],
    "keywords": "质量 重量 天平 砝码 等臂 杠杆 量杯 容积 排水 比重 密度 balance weights volume density displacement tare",
    "flow": [
      [
        "选量程及参考物",
        "Choose range and reference"
      ],
      [
        "调零与比对",
        "Zero and compare"
      ],
      [
        "测质量及体积",
        "Measure mass and volume"
      ],
      [
        "计算密度",
        "Calculate density"
      ],
      [
        "重复核验",
        "Repeat and verify"
      ]
    ],
    "related": [
      "K18-01",
      "K18-02",
      "K18-07",
      "K03-09",
      "K04-02",
      "K05-08"
    ],
    "sections": [
      {
        "title": [
          "质量、重力与称量",
          "Mass, gravity and weighing"
        ],
        "text": [
          "质量用kg表达，重力为力，用N表达，近地表重力约mg。等臂天平在同地点比较两侧重力矩，理想同力臂、相同重力加速度下比较质量。弹簧秤和电子测力式秤依赖力与校准，不能把力的读数直接当跨地点不变质量。",
          "Mass is in kg; gravitational weight is a force in N, approximately mg near Earth. An equal-arm balance compares gravitational torques at the same location; equal arms and gravity enable mass comparison. Spring and force-sensing electronic scales depend on force/calibration; indication is not automatically location-independent mass."
        ],
        "refs": [
          "me_si",
          "me_mass"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "简易等臂天平及本地砝码",
          "Simple equal-arm balance and local weights"
        ],
        "text": [
          "以稳定支架、直梁、低摩擦支点、等距挂点和两个轻质托盘制作小负荷演示天平。空盘检查零位、两臂距离与活动自由度；以同一稳定参考物制作砝码组，先比对相等质量，再用组合比较二倍、三倍等。将同一对物体交换两盘检查偏向，若结果不一致，检查盘重、力臂、摩擦和支点。用工作砝码而非磨损母标准作日常称量；本地质量单位无可靠SI比较时不得标注kg。",
          "Use a stable stand, straight beam, low-friction pivot, equidistant suspension points and light pans for a small demonstration balance. Check unloaded zero, arm lengths and free movement. Build local weights by comparison to one stable reference, then check multiples by combining pieces. Exchange objects between pans to detect bias; inspect pan mass, arms and pivot. Use working weights rather than wearing the master; no kg labels without reliable SI comparison."
        ],
        "refs": [
          "me_mass",
          "me_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "称量、去皮及量程检查",
          "Weighing, tare and range checks"
        ],
        "text": [
          "把秤置于稳定水平面，检查零点、量程及代表性参考砝码；避免气流、震动、受热及偏心负荷。称容器质量后称总质量，差值为净物料质量，或使用经过验证的去皮功能。重复加载与卸载检查回零和读数差异；精密称量还需考虑空气浮力、参考物溯源与环境。",
          "Use a stable level surface, check zero/range and representative weights. Avoid drafts, vibration, heating and eccentric loads. Weigh container and gross mass, subtract for net mass, or use verified tare. Repeat loading/unloading to check return and spread; precision work also needs buoyancy, traceability and environment controls."
        ],
        "refs": [
          "me_mass",
          "me_stats"
        ],
        "type": "route"
      },
      {
        "title": [
          "量器与几何容积",
          "Vessels and geometric volume"
        ],
        "text": [
          "规则长方体内部容积为长×宽×高，圆柱为πr²h，必须用内尺寸且考虑实际形状。可选稳定容器作为本地容积母量，用同温洁净液体反复转移比较量器刻线；待排液方式和容器状态一致。现代量筒、容量瓶和移液量器有不同容纳/排出标定及适用温度；凹液面通常按适用说明在视线平齐处读最低点。",
          "Internal rectangular volume is l×w×h; cylindrical volume is πr²h, using internal dimensions and actual shape. A stable vessel may serve as a local reference, transferring same-temperature clean liquid repeatedly to compare marks under consistent draining. Modern graduated cylinders, volumetric flasks and pipettes differ in contain/deliver calibration and temperature. Read concave menisci at eye level per instructions."
        ],
        "refs": [
          "me_density",
          "me_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "排水法与密度",
          "Displacement and density"
        ],
        "text": [
          "对安全、致密、不溶且不与水反应的物体，在足够量程的量器中读初始与完全浸没后的液面差，得到外部排液体积，再以质量除体积。消除附着气泡；多孔材料吸水会改变体积定义，漂浮物需要校正辅助沉没物的体积。未知矿物、有毒物质及水敏感样品不得自行浸水。气体、粉体、堆积材料的密度另有定义及仪器。",
          "For safe dense water-compatible objects, read liquid level before and after full immersion and divide mass by displaced volume. Remove bubbles. Pore infiltration changes volume interpretation; floating samples require correction for the sinker. Do not immerse unknown toxic/water-sensitive samples. Gases, powders and bulk materials require different density definitions/instruments."
        ],
        "refs": [
          "me_density"
        ],
        "type": "route"
      },
      {
        "title": [
          "净质量、密度及量器算例",
          "Net mass, density and volume examples"
        ],
        "text": [
          "假设容器0.250 kg、总重0.850 kg，则净质量0.600 kg。安全试样质量135 g、量筒从100 mL升至150 mL，排液50 cm³，密度2.70 g/cm³=2700 kg/m³。另假设内径10 cm、内高20 cm的理想圆柱容器，容积约1571 cm³=1.571 L。三例均为独立假设，不能据单一密度识别矿物。",
          "Hypothetical tare 0.250 kg and gross 0.850 kg give net 0.600 kg. A safe 135 g specimen raising a cylinder from 100 to 150 mL displaces 50 cm³ and has density 2.70 g/cm³=2700 kg/m³. An ideal vessel of 10 cm internal diameter and 20 cm height contains about 1.571 L. Independent examples; density alone cannot identify minerals."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "水的参考条件与记录",
          "Water references and records"
        ],
        "text": [
          "液态纯水在接近4°C时密度约1 kg/L，常温下略低；1 L水不精确等于1 kg，温度、溶质、容器及校准均会影响结果。若用水称重建立容积，需采用适用温度密度及测量不确定度；没有可靠质量标准时只能建立本地相对容积。记录质量基准、液体温度、排液方式、分度、重复差异及材料吸水情况。",
          "Pure liquid water near 4°C has density approximately 1 kg/L and slightly lower near room temperature. A litre is not exactly a kilogram of water. Temperature, solutes, vessels and calibration affect results. Gravimetric volume needs appropriate density and uncertainty; without reliable mass references only local relative volume is established. Record basis, liquid temperature, displacement, divisions, repeat spread and absorption."
        ],
        "refs": [
          "me_density",
          "me_mass",
          "me_unc"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "天平去皮、容积与密度交叉核验",
          "Tare, volume and density cross-check"
        ],
        "text": [
          "等臂天平比较重力矩，需检查空载平衡、支点摩擦与臂长一致性。以已知质量参考物比对而非用未校准容器代替砝码。量器读数须说明温度与弯月面；排水法要求试件适合浸水且无明显吸水、溶解、气泡或溢失。假设净重0.240 kg，排水0.100 L，则密度2400 kg/m³；若净重或排水有偏差，结果也随之变化。",
          "An equal-arm balance compares moments; check zero, pivot friction and arm equality. Use documented mass references rather than uncalibrated containers as weights. Volume readings require temperature and meniscus conventions; displacement requires a compatible specimen without significant absorption, dissolution, bubbles or spillage. Assumed net mass 0.240 kg and displaced volume 0.100 L imply 2400 kg/m³."
        ],
        "refs": [
          "me_mass",
          "me_density",
          "me_cal"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "formula",
            "value": "mnet = mgross − mtare\nρ = mnet / V",
            "caption": [
              "V采用m³时密度为kg/m³。",
              "Density is kg/m³ when V is in m³."
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k18-03-balance.svg",
            "alt": [
              "测量原理示意",
              "Measurement principle schematic"
            ],
            "caption": [
              "原创概念图；不代表器具精度、尺寸或认证。",
              "Original concept diagram; not instrument accuracy, dimensions or certification."
            ],
            "credit": [
              "文明观测站",
              "Civilization Observatory"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-04",
    "title": [
      "时间与天文测量",
      "Timekeeping and astronomical measurement"
    ],
    "tech": [
      "measurement",
      "tools",
      "mechanics"
    ],
    "supply": [
      "agriculture",
      "transport",
      "services"
    ],
    "keywords": "日影 日晷 圭表 水钟 沙漏 摆钟 历法 回归年 闰年 UTC time sundial gnomon water clock pendulum calendar",
    "flow": [
      [
        "确定时间尺度",
        "Define time scale"
      ],
      [
        "选择周期参照",
        "Select periodic reference"
      ],
      [
        "校验位置或速率",
        "Verify position or rate"
      ],
      [
        "重复观测",
        "Observe repeatedly"
      ],
      [
        "记录日期与修正",
        "Record dates and corrections"
      ]
    ],
    "related": [
      "K18-01",
      "K18-02",
      "K18-07",
      "K06-01"
    ],
    "sections": [
      {
        "title": [
          "日影与本地太阳时",
          "Shadows and local solar time"
        ],
        "text": [
          "在稳定水平面固定竖直杆，以垂线复核，在晴天连续记录影端与时间标签。当地真太阳正午附近影长通常达到当日最小，太阳位于当地子午圈；不可把任意最短影直接认作全球12:00。用不同日期重复观察，记录地点、杆高、影长及天气。普通竖杆的影长不是均匀时间刻度；日晷表盘与指针角度需按纬度、朝向和类型设计。",
          "Fix a vertical rod on a level surface and verify with a plumb line; mark shadow tips and observations on clear days. Around local apparent solar noon the daily shadow is generally shortest and the Sun is on the local meridian; not worldwide 12:00. Repeat on different dates, recording site, rod height, shadows and weather. A vertical stick's shadow length is not a uniform time scale; dial geometry depends on latitude/orientation/type."
        ],
        "refs": [
          "me_sundial",
          "me_eqtime"
        ],
        "type": "route"
      },
      {
        "title": [
          "水钟与沙漏",
          "Water clocks and sandglasses"
        ],
        "text": [
          "水钟利用流入或流出液量指示经过时间，简单出流容器随水位下降、压头改变而流速变化，不能假定液面等距刻线对应等时间。以已知相同时间段校验刻度，或使用保持近似恒定压头的专业原理。沙漏受颗粒粒度、湿度、孔口和摆放状态影响，需多次翻转比对。两者适于本地相对计时，精度由试验决定。",
          "Water clocks indicate elapsed time via inflow/outflow. Simple draining vessels change head and rate; equal height marks need not mean equal time. Calibrate against known equal intervals or use engineered near-constant head. Sandglasses depend on grain size, humidity, orifice and orientation; compare repeated turns. Both give local interval timing with experimentally established precision."
        ],
        "refs": [
          "me_stats",
          "me_level"
        ],
        "type": "route"
      },
      {
        "title": [
          "机械钟、摆与现代原子时",
          "Mechanical clocks, pendulums and atomic time"
        ],
        "text": [
          "机械钟通过调速机构与计数传动维持时间间隔；小振幅理想单摆周期近似T=2π√(L/g)，受有效摆长、当地重力、振幅、温度和摩擦影响。石英钟利用振荡器，现代SI秒以铯133频率定义。UTC为协调的时间尺度，不等于某地日晷显示；跨地区记录明确时区或UTC及日期。",
          "Mechanical clocks regulate and count cycles. Ideal small-angle pendulum period T≈2π√(L/g) depends on effective length, local gravity, amplitude, temperature and friction. Quartz clocks use oscillators; the SI second uses caesium-133 frequency. UTC is a coordinated time scale, not local sundial time; record zone or UTC and date."
        ],
        "refs": [
          "me_second",
          "me_utc"
        ],
        "type": "route"
      },
      {
        "title": [
          "单摆及累计计时偏差",
          "Pendulum and accumulated timing error"
        ],
        "text": [
          "若假设g=9.81 m/s²、理想小振幅单摆有效长1.0 m，完整往返周期约2.006 s（单程半周期约1.003 s）。另一假设时钟每天快20 s，连续30天且速率不变会快600 s=10 min。真实机械装置需实测稳定性，不能仅按摆长宣称精密秒标准。",
          "Assume g=9.81 m/s² and ideal small-angle effective length 1.0 m: full cycle≈2.006 s, half-cycle≈1.003 s. A clock gaining 20 s/day gains 600 s=10 min over 30 days if rate is constant. Real mechanisms require stability tests, not precise second claims from length alone."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "历法、季节与闰年",
          "Calendars, seasons and leap years"
        ],
        "text": [
          "太阳年与月相周期是不同自然周期，历法需要规则协调。回归年约365.2422日（近似且随定义和时代变化）；公历通常每4年闰、整百年不闰但能被400整除者闰，400年97个闰日，平均365.2425日。实际分点至分点间隔有变化，不以固定日期或纬度无关的昼长判断所有地区的农业季节。历史日期要明确使用的历法和纪年。",
          "Solar year and lunar phases are distinct cycles. Tropical year is roughly 365.2422 days (approximate, definition/epoch dependent). Gregorian years divisible by 4 leap except centuries not divisible by 400: 97 leap days in 400 years, mean 365.2425 days. Actual equinox intervals vary; agricultural seasons depend on location. Historical dates need calendar and era identification."
        ],
        "refs": [
          "me_seasons",
          "me_leap"
        ],
        "type": "route"
      },
      {
        "title": [
          "太阳时与钟表时的换算条件",
          "Solar versus clock time"
        ],
        "text": [
          "真太阳时与平太阳时之差即均时差，随一年中地球运动变化；经度也使地方平太阳时与时区基准不同。假设地点在时区基准经线以东3°，单独经度效应使地方平太阳时早于基准时刻到达正午，表盘时值相对同一时刻约快12 min（15°/h）；实际还要考虑均时差、法定时区及夏令时。",
          "The equation of time is apparent minus mean solar time, varying annually. Longitude also shifts local mean solar time from a zone meridian. Hypothetical 3° east of a zone reference gives local mean solar readings about 12 minutes ahead at the same instant (15°/h), with noon reached earlier. Equation of time, legal zone and daylight saving also matter."
        ],
        "refs": [
          "me_sundial",
          "me_eqtime"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "记录与观察安全",
          "Records and observational safety"
        ],
        "text": [
          "记录日期、地点、时区、仪器、观测周期、参考时间及偏差；定期用独立参照校验速率和累计误差。用影子或适配投影观察太阳，不直接凝视太阳或用未认证光学器件观察。天文测时不等于地理坐标定位，精密导航另需历书、位置和仪器。",
          "Record date, site, zone, instrument, cycle, reference and deviation; periodically check rate and accumulated error independently. Observe shadows or suitable projection, never directly stare at the Sun or use unqualified optics. Astronomical time does not itself establish coordinates; navigation needs ephemerides, position and instruments."
        ],
        "refs": [
          "me_sundial",
          "me_stats"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "太阳时、钟表与历法基准",
          "Solar time, clocks and calendar references"
        ],
        "text": [
          "USNO 将均时差定义为视太阳时减平太阳时；日晷读数还受经度、时区及当地制度影响。机械钟通过周期运动累计计时，误差需用参考钟比较；现代秒基于铯133定义频率。假设某钟24 h快18 s，日相对误差为18/86400≈0.0208%，该结果仅描述测试期间，不保证长期漂移恒定。",
          "USNO defines equation of time as apparent minus mean solar time; sundial readings also depend on longitude, time zone and local rules. Mechanical clocks accumulate periodic motion and require comparison against a reference. The modern second is defined by caesium-133. A hypothetical clock gaining 18 s in 24 h has relative daily error 18/86400≈0.0208%, not a guarantee of constant long-term drift."
        ],
        "refs": [
          "me_eqtime",
          "me_sundial",
          "me_second",
          "me_d18_const"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "工具",
                "Instrument"
              ],
              [
                "基准",
                "Reference"
              ],
              [
                "误差来源",
                "Error source"
              ]
            ],
            "rows": [
              [
                [
                  "日晷",
                  "Sundial"
                ],
                [
                  "太阳方向",
                  "Solar direction"
                ],
                [
                  "经度、均时差",
                  "Longitude, equation of time"
                ]
              ],
              [
                [
                  "水钟/机械钟",
                  "Water/mechanical clock"
                ],
                [
                  "流动或周期运动",
                  "Flow or periodic motion"
                ],
                [
                  "环境、摩擦、累计漂移",
                  "Environment, friction, accumulated drift"
                ]
              ],
              [
                [
                  "现代参考时钟",
                  "Modern reference clock"
                ],
                [
                  "可溯源时间频率",
                  "Traceable time/frequency"
                ],
                [
                  "同步、频率偏差",
                  "Synchronization, frequency offset"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k18-04-time-reference.svg",
            "alt": [
              "测量原理示意",
              "Measurement principle schematic"
            ],
            "caption": [
              "原创概念图；不代表器具精度、尺寸或认证。",
              "Original concept diagram; not instrument accuracy, dimensions or certification."
            ],
            "credit": [
              "文明观测站",
              "Civilization Observatory"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-05",
    "title": [
      "温度、热量及流量",
      "Temperature, heat and flow"
    ],
    "tech": [
      "measurement",
      "fire",
      "mechanics",
      "water",
      "waterpower",
      "steam"
    ],
    "supply": [
      "water",
      "power",
      "machinery",
      "food",
      "construction"
    ],
    "keywords": "温度 热量 热电偶 冰点 沸点 流量 压力 量水 比热 热值 temperature calorimetry thermometer flow discharge pressure manometer",
    "flow": [
      [
        "确定量及范围",
        "Define quantity and range"
      ],
      [
        "选择参考及仪器",
        "Select reference and instrument"
      ],
      [
        "校验并测量",
        "Verify and measure"
      ],
      [
        "计算及记录条件",
        "Calculate and record conditions"
      ],
      [
        "复测及限制",
        "Repeat and state limits"
      ]
    ],
    "related": [
      "K18-01",
      "K18-03",
      "K18-07",
      "K02-07",
      "K06-05",
      "K06-08",
      "K06-09"
    ],
    "sections": [
      {
        "title": [
          "温度、热量、热值与压力的区别",
          "Temperature, heat, heating value and pressure"
        ],
        "text": [
          "温度描述热状态，热量是因温差传递的能量，单位J；燃料热值为指定基准下每单位质量或体积可释放的能量，功率为单位时间能量。流量是单位时间通过的体积或质量，压力为单位面积法向力。高温不必然具有高有效热量，静水压力也不等于流量。",
          "Temperature describes thermal state; heat is energy transferred owing to temperature difference (J); heating value is energy per mass/volume on a defined basis; power is energy per time. Flow is volume/mass per time; pressure is normal force per area. High temperature does not imply high useful heat; static pressure is not flow."
        ],
        "refs": [
          "me_si"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "低设备温度参照与温度计",
          "Low-equipment temperature references and thermometers"
        ],
        "text": [
          "冰水混合物在普通条件下可近似提供0°C参照；水的沸点依气压变化，约100°C仅适用于标准大气压101325 Pa附近的纯水。简易温度比较可观察相变或经校验的液柱膨胀；可靠液体温度计需适配液体、稳定毛细管、刻度和校验，不建议自行制作密封玻璃温度计或使用汞。用商业合适量程温度计在冰水中做检查，保持探头不碰容器壁并等待读数稳定。单点检查不能证明全量程精度。",
          "An ice-water mixture provides an approximate 0°C reference under ordinary conditions. Boiling varies with pressure; around 100°C applies to pure water near standard atmosphere 101325 Pa. Phase changes and calibrated liquid expansion allow comparisons; reliable thermometers require suitable liquid, capillary and calibration. Do not improvise sealed glass/mercury thermometers. Check a suitable commercial probe in ice water away from walls until stable. One point does not establish full-range accuracy."
        ],
        "refs": [
          "me_temp",
          "me_ice"
        ],
        "type": "route"
      },
      {
        "title": [
          "现代测温与热量估算",
          "Modern thermometry and heat estimation"
        ],
        "text": [
          "接触式热电偶、铂电阻等需按材料/量程、安装与校准选择；红外温度计受发射率、视野、烟气、反射影响。工件温度和炉膛温度分开记录。无相变且比热近似恒定时，显热Q≈mcΔT；相变、化学反应、热损失及容器蓄热另计。燃料热值须用适用量热方法或有来源的燃料数据，不能仅依据烧水结果求真实热值。",
          "Select thermocouples/RTDs for range, installation and calibration. Infrared readings depend on emissivity, field of view, smoke and reflection. Distinguish workpiece and furnace temperature. For roughly constant heat capacity without phase change Q≈mcΔT; phase changes, reactions, vessel storage and losses are separate. Fuel heating value needs calorimetry or sourced data, not just a water-heating test."
        ],
        "refs": [
          "me_temp",
          "me_ir"
        ],
        "type": "route"
      },
      {
        "title": [
          "容积法测小流量",
          "Volumetric small-flow measurement"
        ],
        "text": [
          "对可安全收集的低压清水出流，用校验量器收集规定时段并测体积，流量Q=V/t。选择足够容量以免溢流，计时与接水同步，重复几次并记录出流是否稳定；容器测量不适用大流量河道、高温、危险或承压流体。质量法可称收集物并以时间求质量流率，密度明确时再换算体积。",
          "For safely collectable low-pressure clean water, collect in a verified vessel for a timed interval and compute Q=V/t. Avoid overflow, synchronize timing, repeat and record stability. Collection is unsuitable for large streams, hot/hazardous or pressurized fluids. Mass collection gives mass flow; convert to volume only with known density."
        ],
        "refs": [
          "me_flow",
          "me_stats"
        ],
        "type": "route"
      },
      {
        "title": [
          "面积—流速法与专业流量仪",
          "Velocity-area method and professional flowmeters"
        ],
        "text": [
          "河流流量可将断面分段，分别用子断面面积乘代表性平均流速再求和，USGS使用流速仪及声学设备。漂浮物表面速度不等于平均流速，无法用统一系数保证准确；洪水、深水和急流不自行下水测量。封闭管路流量可选适配电磁、超声等仪表，需流体性质、安装和校准条件。",
          "For stream discharge, divide the section and sum each subsection area times representative mean velocity; USGS uses current meters and acoustic devices. Surface float velocity is not mean velocity and no universal correction guarantees accuracy. Avoid wading in dangerous water. Closed pipes may use suitable electromagnetic/ultrasonic meters with fluid, installation and calibration requirements."
        ],
        "refs": [
          "me_flow",
          "me_mid"
        ],
        "type": "route"
      },
      {
        "title": [
          "静水压与低压液柱",
          "Hydrostatic pressure and low-pressure columns"
        ],
        "text": [
          "静止均匀密度液体中，两点压差Δp=ρgΔh。开口连通水管可用于同压基准的高差测量；专业U形液柱压力计比较两端压力，需考虑液体密度、气体密度、温度和读数基准。不能将开口软管直接接入高压、燃气、蒸汽或未知化学系统；该类系统需经认证的压力表与安全设施。",
          "In a static uniform-density liquid Δp=ρgΔh. Open water tubes compare elevations under equal pressure; engineered U-tube manometers compare pressures with density, temperature and reference corrections. Never connect improvised tubing to high pressure, fuel gas, steam or unknown chemicals; use certified gauges and protections."
        ],
        "refs": [
          "me_level",
          "me_density"
        ],
        "type": "route"
      },
      {
        "title": [
          "热量、流量与水头算例",
          "Heat, flow and head examples"
        ],
        "text": [
          "假设5 kg水从20°C升至60°C，无蒸发且比热4.18 kJ/(kg·K)，水吸热836 kJ；若耗电0.30 kWh=1080 kJ，则该简化试验有效热比例约77.4%，未计容器及储热。另一例15 L/30 s=0.5 L/s=1.8 m³/h。假设ρ=1000 kg/m³、g=9.81 m/s²、静水高差2 m，压差19.62 kPa；均为独立算例。",
          "Hypothetical 5 kg water heated 20→60°C without evaporation, c=4.18 kJ/(kg·K), absorbs 836 kJ. With 0.30 kWh=1080 kJ input, simplified useful fraction≈77.4%, excluding vessel/storage. Another example: 15 L/30 s=0.5 L/s=1.8 m³/h. At assumed density 1000 kg/m³, g=9.81 m/s², 2 m static head gives 19.62 kPa. Independent illustrations."
        ],
        "refs": [],
        "type": "calculation"
      },
      {
        "title": [
          "质量与数据接口",
          "Quality and data interface"
        ],
        "text": [
          "温度记录探头、位置、量程、响应时间、校验条件；热量记录输入和输出的边界、时间、物料和损失；流量记录断面、时长、液体及压力条件。低设备比较只能给出适用范围内的估计，不直接作为冶金炉、压力容器或工程水文的设计数据。温度和供风相关工艺见K06，提水见K02。",
          "Log probe, location, range, response and calibration; for heat, boundaries, duration, material and losses; for flow, section, duration, liquid and pressure. Low-equipment comparisons are estimates within their conditions, not design data for furnaces, pressure vessels or hydrology. See K06 for heat/air and K02 for lifting water."
        ],
        "refs": [
          "me_stats",
          "me_flow",
          "me_temp"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "测温、流量与压力的仪器匹配",
          "Temperature, flow and pressure instrument selection"
        ],
        "text": [
          "热电偶/电阻温度计与被测对象接触，辐射测温依赖发射率、校准和视场；流量可在安全小出水口以容积计时，河道采用断面面积与平均流速积分。USGS 指出水位—流量关系需在不同水位实测建立。压力液柱近似仅适用于静态且密度已知条件，高温高压专业仪器按量程、材料和认证选用。",
          "Contact thermometry requires thermal contact; radiation measurement needs emissivity, calibration and field of view. Safe small outlets can use timed volume, while stream discharge integrates cross-sectional area and mean velocity. USGS stage-discharge relations require measurements over varying stages. Static liquid-column pressure assumes known density; high-temperature/pressure instruments require professional range and material selection."
        ],
        "refs": [
          "me_temp",
          "me_ir",
          "me_flow",
          "me_mid"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "量",
                "Quantity"
              ],
              [
                "仪器",
                "Instrument"
              ],
              [
                "关键条件",
                "Key condition"
              ]
            ],
            "rows": [
              [
                [
                  "温度",
                  "Temperature"
                ],
                [
                  "接触/辐射温度计",
                  "Contact/radiation thermometer"
                ],
                [
                  "热平衡或发射率",
                  "Equilibrium or emissivity"
                ]
              ],
              [
                [
                  "小流量",
                  "Small flow"
                ],
                [
                  "量器、计时",
                  "Volume and timer"
                ],
                [
                  "重复、稳定出流",
                  "Repeat, stable flow"
                ]
              ],
              [
                [
                  "河流量",
                  "Stream discharge"
                ],
                [
                  "断面、流速仪",
                  "Cross-section, current meter"
                ],
                [
                  "专业测量和关系曲线",
                  "Professional survey and rating"
                ]
              ],
              [
                [
                  "压力",
                  "Pressure"
                ],
                [
                  "液柱/压力仪表",
                  "Manometer/pressure gauge"
                ],
                [
                  "静态、量程及校准",
                  "Static state, range, calibration"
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
    "id": "K18-07",
    "title": [
      "取样、实验与记录",
      "Sampling, experimentation and records"
    ],
    "tech": [
      "measurement",
      "tools",
      "chemistry",
      "farm",
      "mining"
    ],
    "supply": [
      "services",
      "agriculture",
      "ore",
      "machinery",
      "food"
    ],
    "keywords": "取样 样本 对照 重复 随机 误差 不确定度 标准差 实验记录 取样偏差 sampling experiment repeatability uncertainty randomization",
    "flow": [
      [
        "定义问题和范围",
        "Define question and population"
      ],
      [
        "制定采样与对照",
        "Plan sampling and controls"
      ],
      [
        "校验并重复测量",
        "Verify and replicate"
      ],
      [
        "计算与复核",
        "Calculate and review"
      ],
      [
        "保存原始证据",
        "Preserve evidence"
      ]
    ],
    "related": [
      "K18-01",
      "K18-02",
      "K18-03",
      "K18-04",
      "K18-05",
      "K04-09",
      "K07-09"
    ],
    "sections": [
      {
        "title": [
          "先定义问题、范围和合格条件",
          "Define question, scope and acceptance"
        ],
        "text": [
          "先写要回答的问题、被测量、适用对象、预期误差与合格条件，再选工具、样本与方法。例如比较两种磨石需相同工件、规定去除量和质量要求，不只比较最快一次。探索试验可用于筛选路线，但不能自动升级为工程验收；结果不支持假设也需保留。",
          "Define question, measurand, scope, uncertainty target and acceptance before tools/samples/method. Comparing grinding stones needs matched stock, specified removal and quality, not fastest trial. Exploratory tests screen routes but do not automatically certify engineering performance. Retain unfavorable findings."
        ],
        "refs": [
          "me_vim",
          "me_doe"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "代表性取样与分层",
          "Representative and stratified sampling"
        ],
        "text": [
          "先定义总体或批次，区分有意挑选、随机、系统与分层取样。可按不同料堆、粒度、田块或时间段分层，再从各层按设计取得样品；仅挑漂亮石块、最大植株或方便位置会引入偏差。混合样可估计对应总体平均，但会掩盖局部差异；金矿等高异质物料需专业采样方案。记录样本量、质量、位置和取样规则。",
          "Define population/lot; distinguish purposive, random, systematic and stratified sampling. Stratify by stockpile, size, plot or time and sample each according to design. Selecting attractive rocks, largest plants or convenient locations biases results. Composites may estimate means but hide local variation; heterogeneous ores need qualified sampling plans. Record sample count, mass, location and rules."
        ],
        "refs": [
          "me_doe",
          "me_rand"
        ],
        "type": "route"
      },
      {
        "title": [
          "对照、重复与随机顺序",
          "Controls, replication and random order"
        ],
        "text": [
          "对照组或基准工艺提供比较；一次先做A再做B可能混入操作者熟练度、气温或设备升温。小规模材料比较可在安全非关键试件中随机交替顺序，保持工件、工具状态与检验一致；必要时按日期或操作者分组。重复读取同一件检验测量重复性，不等于独立加工多个试件；独立重复才能观察过程变异。",
          "Controls or baseline processes enable comparison. A always before B may confound skill, weather or warm-up. Randomize order on safe noncritical material tests, keeping stock, tool condition and inspection consistent; block by day/operator if useful. Repeated readings of one item assess measurement repeatability, not independent manufacturing replication."
        ],
        "refs": [
          "me_doe",
          "me_rand"
        ],
        "type": "route"
      },
      {
        "title": [
          "误差、不确定度、偏差及分辨率",
          "Error, uncertainty, bias and resolution"
        ],
        "text": [
          "测量误差是测得值减参考值（参考值也可能有不确定度）；偏差可表现为系统性偏离。重复结果集中并不说明接近参考值，分辨率也不等于准确度。测量不确定度描述根据现有信息可合理归于被测量的量值分散性；A类评定依据统计分析，B类依据其他可用信息，如校准、分辨率、环境及经验，不等同随机/系统误差简单分类。",
          "Measurement error is measured minus reference value (which may itself be uncertain); bias is systematic departure. Tight repeated readings need not be close to the reference, and resolution is not accuracy. Uncertainty characterizes dispersion of values reasonably attributable to the measurand. Type A uses statistical analysis, Type B other information such as calibration, resolution/environment; not simply random/systematic error categories."
        ],
        "refs": [
          "me_error",
          "me_unc",
          "me_guide"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "重复读数与样本标准差",
          "Repeated readings and sample standard deviation"
        ],
        "text": [
          "假设同一量的独立重复读数98、100、102、100、100 mm，平均100 mm，极差4 mm，样本标准差s=√(8/4)=√2≈1.414 mm。若独立且条件满足，均值的A类标准不确定度估计s/√5≈0.632 mm；尚未计量具校准、分辨率、系统偏差等，不能写成总不确定度0.632 mm。样本统计不证明总体分布。",
          "Five illustrative independent readings 98,100,102,100,100 mm give mean 100 mm, range 4 mm, sample SD √(8/4)≈1.414 mm. If independence and conditions hold, Type A standard uncertainty of the mean is s/√5≈0.632 mm. Calibration, resolution and other effects are excluded; not total uncertainty or proof of population distribution."
        ],
        "refs": [
          "me_stats",
          "me_guide"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "简单不确定度合成算例",
          "Simple uncertainty combination example"
        ],
        "text": [
          "假设长度结果经适用校正后为100.0 mm，独立的重复性标准不确定度0.30 mm、校准标准不确定度0.40 mm，其他贡献假设可忽略。合成标准不确定度√(0.3²+0.4²)=0.50 mm；若明确选择覆盖因子k=2，扩展不确定度1.0 mm。相关项、非线性模型或覆盖概率不满足简化假设时需专门计算；k=2不能无条件保证95%。",
          "Assume corrected length 100.0 mm with independent standard uncertainty components 0.30 mm repeatability and 0.40 mm calibration and negligible others. Combined standard uncertainty=√(0.3²+0.4²)=0.50 mm. With stated k=2, expanded uncertainty=1.0 mm. Correlations/nonlinearity/coverage assumptions require appropriate analysis; k=2 is not universally a 95% guarantee."
        ],
        "refs": [
          "me_guide"
        ],
        "type": "calculation"
      },
      {
        "title": [
          "原始记录模板及失败保留",
          "Raw record template and failures"
        ],
        "text": [
          "每行记录试验ID、日期/时区、地点、操作者、对象及批次、方法版本、输入、仪器及校验、环境、原始读数、单位、处理公式、结果、异常、来源。原始数据不被修正结果覆盖；更正保留理由和版本。失败、中止、缺失、超量程和未测要用不同状态，不写为0。保留样品照片/来源与代表性证据（适用时），以便其他人复算。",
          "Record trial ID, date/zone, location, operator, object/lot, method version, inputs, instrument/check, conditions, raw reading/unit, formula, result, anomalies and provenance. Preserve raw data alongside corrections/reasons/versions. Distinguish failure, abort, missing, out-of-range and not measured rather than zero. Keep sample images/provenance when relevant for reproducibility."
        ],
        "refs": [
          "me_doe",
          "me_stats"
        ],
        "type": "route"
      },
      {
        "title": [
          "证据与模型的边界",
          "Evidence and model boundary"
        ],
        "text": [
          "文献数据注明来源、对象、年代、测试条件与单位；现场实测、计算推导、教学假设、历史推断和未知值分别标注。只有可复算且适配工艺的实测或可信统计可考虑进入仿真参数，不能以一次成功试验或算例改变模型。标准化、公差与工业质量控制留K18-08/09深化，本阶段提供基础记录能力。",
          "Document source, object, date, conditions and units for literature values. Distinguish measured, derived, illustrative, historical inference and unknown. Only reproducible and applicable measurements or credible statistics can inform simulation; not a single success or worked example. Detailed material trials and industrial control remain K18-08/09; this stage supplies basic recording."
        ],
        "refs": [
          "me_stats",
          "me_guide"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "对照、抽样及可复核统计",
          "Controls, sampling and reproducible statistics"
        ],
        "text": [
          "NIST/SEMATECH 统计手册强调测量过程表征。假设重复独立测得10.1、9.9、10.0、10.2、9.8 mm，均值10.0 mm，样本标准差0.158 mm，均值的A类标准不确定度0.071 mm；另有独立校准标准不确定度0.05 mm，则合成约0.087 mm。随机重复不能消除共同偏差。抽样应记录总体、随机或分层方法、缺失及排除依据。",
          "NIST/SEMATECH emphasizes characterization of measurement processes. Five hypothetical independent readings 10.1, 9.9, 10.0, 10.2, 9.8 mm give mean 10.0 mm, sample SD 0.158 mm and type-A standard uncertainty of mean 0.071 mm; with independent calibration standard uncertainty 0.05 mm, combined uncertainty is about 0.087 mm. Repetition cannot remove common bias. Document population, random/stratified selection, missing observations and exclusions."
        ],
        "refs": [
          "me_stats",
          "me_doe",
          "me_unc",
          "me_guide"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "formula",
            "value": "s = √[Σ(xi − x̄)²/(n−1)]\nuA = s/√n\nuc = √(uA² + ucal²)",
            "caption": [
              "示例假设独立，不含其余不确定度来源；不等于完整不确定度预算。",
              "Illustrative independence assumption; other sources excluded, not a full uncertainty budget."
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-06",
    "title": [
      "力学、电学与光学测量",
      "Mechanical, electrical and optical measurement"
    ],
    "tech": [
      "measurement",
      "mechanics",
      "optics",
      "electricity"
    ],
    "supply": [
      "machinery",
      "electronics",
      "power"
    ],
    "keywords": "力 转矩 电压 电流 电阻 光学 Mechanical, electrical and optical measurement",
    "related": [
      "K18-01",
      "K18-05"
    ],
    "flow": [
      [
        "力和转矩",
        "Force and torque"
      ],
      [
        "电与光",
        "Electrical and optical"
      ],
      [
        "溯源",
        "Traceability"
      ]
    ],
    "sections": [
      {
        "title": [
          "力和转矩",
          "Force and torque"
        ],
        "text": [
          "力可用校准力传感器，转矩为力对轴的力矩；假设垂直力10 N、力臂0.2 m得2 N·m，不是扳手或结构额定值。",
          "Calibrated force transducers measure force; torque is moment. Hypothetical perpendicular 10 N at .2 m gives 2 N·m, not a rating."
        ],
        "refs": [
          "k18_force",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "电与光",
          "Electrical and optical"
        ],
        "text": [
          "电压表并联、电流测量依仪器适配接法，电阻通常在断电元件上测；仅用隔离低压教学设备，不测带电市电。光学量测按波长、几何、光源与校准选择。",
          "Voltage meter parallels, current measurement uses instrument-specific connection, resistance on deenergized components; isolated low-voltage teaching only. Optical measurement depends on wavelength, geometry, source and calibration."
        ],
        "refs": [
          "k18_force",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "溯源",
          "Traceability"
        ],
        "text": [
          "记录传感器量程、校准曲线、温漂、对准及不确定度，专业高压、激光及力学试验采用合格设施。",
          "Record range, calibration curve, drift, alignment and uncertainty; use qualified facilities for high voltage, lasers and force tests."
        ],
        "refs": [
          "k18_force",
          "k18_cal"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "力、转矩、电学及光学测量链",
          "Force, torque, electrical and optical measurement chain"
        ],
        "text": [
          "力传感器需已知加载方向和溯源力标准；转矩取垂直力臂分量。低压教学电路中电压表并联、电流表按仪器说明串联，电阻测量须在安全断电状态；不得把低压演示扩展到市电。光学测量需分辨照度、光通量及光谱，校准器件响应与几何条件。每种仪器记录量程、分辨率、校准日期、环境、零点和测量不确定度。",
          "Force transducers need defined load direction and traceable reference; torque uses the perpendicular lever arm. In safe low-voltage teaching circuits, voltmeters are parallel and ammeters series per instrument instructions; resistance is measured de-energized. Do not extend demonstrations to mains. Distinguish illuminance, luminous flux and spectra with calibrated response and geometry. Record range, resolution, calibration, conditions, zero and uncertainty."
        ],
        "refs": [
          "k18_force",
          "k18_cal",
          "me_vim",
          "me_ir"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "formula",
            "value": "τ = F × r⊥\nP = U × I",
            "caption": [
              "τ为N·m；P=UI适用于直流稳态或相应瞬时量，交流平均功率另需功率因数等。",
              "Torque in N·m; P=UI for steady DC or instantaneous quantities; AC average power requires appropriate factors."
            ]
          },
          {
            "type": "table",
            "headers": [
              [
                "被测量",
                "Measurand"
              ],
              [
                "工具",
                "Instrument"
              ],
              [
                "验证",
                "Verification"
              ]
            ],
            "rows": [
              [
                [
                  "力/转矩",
                  "Force/torque"
                ],
                [
                  "测力计、转矩仪",
                  "Force gauge, torque instrument"
                ],
                [
                  "方向、载荷、校准",
                  "Direction, load, calibration"
                ]
              ],
              [
                [
                  "电压/电流/电阻",
                  "Voltage/current/resistance"
                ],
                [
                  "适用万用表",
                  "Suitable multimeter"
                ],
                [
                  "接法、量程、隔离",
                  "Connection, range, isolation"
                ]
              ],
              [
                [
                  "照度/光谱",
                  "Illuminance/spectrum"
                ],
                [
                  "照度计/光谱仪",
                  "Lux meter/spectrometer"
                ],
                [
                  "响应、几何、校准",
                  "Response, geometry, calibration"
                ]
              ]
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k18-06-measurement-chain.svg",
            "alt": [
              "测量原理示意",
              "Measurement principle schematic"
            ],
            "caption": [
              "原创概念图；不代表器具精度、尺寸或认证。",
              "Original concept diagram; not instrument accuracy, dimensions or certification."
            ],
            "credit": [
              "文明观测站",
              "Civilization Observatory"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "K18-08",
    "title": [
      "材料和产品试验",
      "Materials and product testing"
    ],
    "tech": [
      "measurement",
      "tools",
      "metallurgy"
    ],
    "supply": [
      "machinery",
      "steel",
      "construction",
      "minerals"
    ],
    "keywords": "拉伸 硬度 纯度 含水 强度 Materials and product testing",
    "related": [
      "K18-03",
      "K18-07",
      "K16-07"
    ],
    "flow": [
      [
        "力学及尺寸",
        "Mechanical and dimensional"
      ],
      [
        "材料与质量",
        "Materials and QA"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "力学及尺寸",
          "Mechanical and dimensional"
        ],
        "text": [
          "拉伸、压缩、弯曲、冲击及硬度针对不同性质，试样形状、加载、环境和取向需符合标准。洛氏/维氏不可随意换算；校准量具测尺寸。",
          "Tension/compression/bend/impact/hardness assess different properties under standardized geometry, loading, environment and direction. Rockwell/Vickers not freely interchangeable; calibrated gauges for size."
        ],
        "refs": [
          "k18_hard",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "材料与质量",
          "Materials and QA"
        ],
        "text": [
          "含水率注明干湿基、化学纯度注明分析方法，抽样须代表批次。无损检查不能自动代替破坏性能试验；高负荷破坏用防护专业设备。",
          "State wet/dry moisture basis and assay method; representative lot samples. NDT does not automatically replace destructive tests; guarded qualified equipment for high loads."
        ],
        "refs": [
          "k18_hard",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设100 mm²截面试件力500 N，名义应力5 MPa，未测失效和变形，不能推断强度。",
          "500 N on hypothetical 100 mm² gives 5 MPa nominal stress, not failure strength."
        ],
        "refs": [
          "k18_hard",
          "k18_cal"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "试验方法、参考物与判读",
          "Test methods, references and interpretation"
        ],
        "text": [
          "材料检验应明确材料状态、试件几何、温湿度、加载或检测方法与标准版本。NIST 2026 Rockwell C 标准参考物报告列出低、中、高名义硬度约25、45、63 HRC 的三个参考物，用于校准/验证测试仪，名义值不等于每块证书值。莫氏划痕等级、Rockwell、Vickers 等不可随意互换；强度也不能由硬度单独推出。木材含水、矿石品位和纸张定量采用各自规定方法。",
          "Specify material state, geometry, conditioning, loading/detection and standard version. NIST's 2026 Rockwell C reference-material report describes nominal low, medium and high ranges 25, 45 and 63 HRC for instrument calibration/verification; nominal values are not individual certificate values. Mohs, Rockwell and Vickers are not freely interchangeable; hardness alone does not determine strength. Wood moisture, ore grade and paper grammage require their own methods."
        ],
        "refs": [
          "k18_hard",
          "me_d18_srm",
          "me_vim"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "检验",
                "Test"
              ],
              [
                "结果口径",
                "Result basis"
              ],
              [
                "不可替代",
                "Not interchangeable with"
              ]
            ],
            "rows": [
              [
                [
                  "硬度",
                  "Hardness"
                ],
                [
                  "注明标尺及载荷",
                  "Scale and load"
                ],
                [
                  "韧性/强度",
                  "Toughness/strength"
                ]
              ],
              [
                [
                  "拉压强度",
                  "Tensile/compressive strength"
                ],
                [
                  "应力、试件及加载",
                  "Stress, specimen, loading"
                ],
                [
                  "硬度读数",
                  "Hardness alone"
                ]
              ],
              [
                [
                  "含水率",
                  "Moisture"
                ],
                [
                  "湿基/干基、方法",
                  "Wet/dry basis and method"
                ],
                [
                  "外观",
                  "Appearance"
                ]
              ],
              [
                [
                  "纯度/品位",
                  "Purity/grade"
                ],
                [
                  "组分、质量基准及方法",
                  "Analyte, mass basis and method"
                ],
                [
                  "颜色或单项筛查",
                  "Colour or single screen"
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
    "id": "K18-09",
    "title": [
      "标准化与工艺控制",
      "Standardization and process control"
    ],
    "tech": [
      "measurement",
      "mechanics",
      "machining"
    ],
    "supply": [
      "machinery",
      "services",
      "electronics"
    ],
    "keywords": "公差 溯源 控制图 重复性 统计质量 Standardization and process control",
    "related": [
      "K18-06",
      "K18-07",
      "K18-08"
    ],
    "flow": [
      [
        "公差与校准",
        "Tolerance and calibration"
      ],
      [
        "统计过程控制",
        "SPC"
      ],
      [
        "质量决策",
        "Quality decisions"
      ]
    ],
    "sections": [
      {
        "title": [
          "公差与校准",
          "Tolerance and calibration"
        ],
        "text": [
          "设计公差是允许产品范围，不等于量具误差；参考标准、校准链和不确定度需可溯源。比较不同操作者和仪器对同件重复读数，识别测量系统变异。",
          "Tolerance is permitted product variation, not gauge error. Trace reference/calibration/uncertainty. Repeat same items across operators/instruments to assess measurement variation."
        ],
        "refs": [
          "k18_stat",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "统计过程控制",
          "SPC"
        ],
        "text": [
          "稳定过程的控制图用数据估计中心和控制限，规格限来自设计；两者不相同。异常点查材料、设备、方法、环境和人员，不任意删除数据。",
          "Stable-process control charts estimate center/control limits from data; specification limits come from design. Investigate material, machine, method, environment and operator, not delete points."
        ],
        "refs": [
          "k18_stat",
          "k18_cal"
        ],
        "type": "route"
      },
      {
        "title": [
          "质量决策",
          "Quality decisions"
        ],
        "text": [
          "记录量值、规则、抽样、纠偏和变更；假设20±0.2 mm规格即19.8–20.2 mm，边界判定仍需考虑测量不确定度。",
          "Record values, rules, sampling, corrections and changes. Hypothetical 20±.2 mm spec is 19.8–20.2 mm; boundary decisions include uncertainty."
        ],
        "refs": [
          "k18_stat",
          "k18_cal"
        ],
        "type": "knowledge"
      },
      {
        "title": [
          "公差、控制限与测量决策",
          "Tolerance, control limits and measurement decisions"
        ],
        "text": [
          "产品公差来自设计及功能要求，过程控制限来自稳定历史过程统计，两者不是同一边界。NIST Shewhart 检查标准控制图用历史平均及变化监视测量系统。假设稳定历史检查标准均值20.00 mm、标准差0.02 mm，示意3σ上下界19.94/20.06 mm；单点超限需调查，不能据此宣告产品一定不合格。若产品规格20.00±0.10 mm、测得20.09 mm且扩展不确定度0.03 mm，区间跨越上限，应依据预先约定的判定规则处理，不自动判合格。",
          "Product tolerances follow design/function, while control limits derive from stable historical statistics. NIST's Shewhart check-standard chart monitors measurement-process change. Illustrative mean 20.00 mm and SD 0.02 mm give three-sigma limits 19.94/20.06 mm; investigate excursions, not automatic product failure. A product specification 20.00±0.10 mm with reading 20.09 mm and expanded uncertainty 0.03 mm crosses the upper limit; apply an agreed decision rule, not automatic acceptance."
        ],
        "refs": [
          "me_d18_chart",
          "k18_stat",
          "me_cal",
          "me_unc"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "formula",
            "value": "LCL = μ − 3σ\nUCL = μ + 3σ",
            "caption": [
              "示意个体测量控制限，需适用统计假设和独立稳定历史数据；不是产品公差。",
              "Illustrative individual-measurement limits, requiring appropriate assumptions and stable independent historical data; not product tolerances."
            ]
          },
          {
            "type": "diagram",
            "src": "assets/knowledge/k18-09-control-chart.svg",
            "alt": [
              "测量原理示意",
              "Measurement principle schematic"
            ],
            "caption": [
              "原创概念图；不代表器具精度、尺寸或认证。",
              "Original concept diagram; not instrument accuracy, dimensions or certification."
            ],
            "credit": [
              "文明观测站",
              "Civilization Observatory"
            ]
          }
        ]
      }
    ],
    "reviewed": "2026-12-03"
  }
];
