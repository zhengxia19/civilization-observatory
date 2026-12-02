// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const societySources = {
  "k26_pop": [
    "UN World Population Prospects 2024",
    "https://population.un.org/wpp/"
  ],
  "k26_wdi": [
    "World Bank World Development Indicators",
    "https://wdi.worldbank.org/tables"
  ],
  "k26_labor": [
    "ILOSTAT Employment",
    "https://ilostat.ilo.org/topics/employment/"
  ],
  "k26_edu": [
    "UNESCO UIS Data",
    "https://www.uis.unesco.org/en/data"
  ],
  "k26_io": [
    "OECD ICIO",
    "https://www.oecd.org/en/data/datasets/inter-country-input-output-tables.html"
  ],
  "k26_fao": [
    "FAOSTAT",
    "https://www.fao.org/faostat/"
  ]
};
export const societyKnowledge = [
  {
    "id": "K26-01",
    "title": [
      "聚落与人口组织",
      "Settlements and population organization"
    ],
    "tech": [
      "farm",
      "water",
      "wood",
      "measurement"
    ],
    "supply": [
      "agriculture",
      "water",
      "construction",
      "services"
    ],
    "keywords": "聚落 城市 家庭 人口 Settlements and population organization",
    "related": [
      "K10-10",
      "K14-01",
      "K22-03"
    ],
    "flow": [
      [
        "聚落条件",
        "Settlement conditions"
      ],
      [
        "组织生产",
        "Organization"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "聚落条件",
          "Settlement conditions"
        ],
        "text": [
          "水、食物、适居地、卫生和交通决定可行性；季节营地、村落及城市具有不同常住、储备及设施要求，不设唯一演进路径。",
          "Water, food, habitable land, hygiene and access determine feasibility; camps, villages and cities differ in permanence, reserves and utilities."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "组织生产",
          "Organization"
        ],
        "text": [
          "家庭、邻里和专业机构分担生产、照护、储运和维护；扩大规模可能提高专业化，也增加供给、协调和卫生压力。",
          "Households, communities and institutions share production, care, logistics and maintenance; scale can increase specialization and coordination/supply burdens."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设100人居住2 ha，居住密度50人/ha，生产、道路与公共空间另计。",
          "100 people on 2 ha =50/ha residential density; production and infrastructure land separate."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-02",
    "title": [
      "劳动分工与技能",
      "Division of labor and skills"
    ],
    "tech": [
      "tools",
      "measurement",
      "mechanics"
    ],
    "supply": [
      "services",
      "machinery",
      "agriculture"
    ],
    "keywords": "劳动分工 学徒 工时 技能 Division of labor and skills",
    "related": [
      "K07-01",
      "K19-10",
      "K18-07"
    ],
    "flow": [
      [
        "任务分工",
        "Task division"
      ],
      [
        "技能传承",
        "Skill transfer"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "任务分工",
          "Task division"
        ],
        "text": [
          "采集、加工、运输、维修及照护按任务和有效工时记录；专业化可积累技能、提高效率，也增加交接与供应依赖。",
          "Record gathering, processing, transport, repair and care separately; specialization may improve skills/efficiency but adds interfaces/dependencies."
        ],
        "refs": [
          "k26_labor"
        ],
        "type": "route"
      },
      {
        "title": [
          "技能传承",
          "Skill transfer"
        ],
        "text": [
          "示范、学徒、文档及反馈考核结合，关键岗位安排备岗与多人掌握，专业资质工作须受训。",
          "Combine demonstration, apprenticeship, records and feedback; cross-train critical roles, certify regulated tasks."
        ],
        "refs": [
          "k26_labor"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "10人各6有效工时为60人时，若每件3人时理论20件，受材料和设备限制。",
          "10 ×6 productive hours =60 labor-hours, at 3 per item theoretical 20 subject to inputs/equipment."
        ],
        "refs": [
          "k26_labor"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-03",
    "title": [
      "交换、市场与货币",
      "Exchange, markets and money"
    ],
    "tech": [
      "measurement",
      "computing",
      "farm"
    ],
    "supply": [
      "services",
      "transport",
      "agriculture"
    ],
    "keywords": "交换 货币 市场 信贷 价格 Exchange, markets and money",
    "related": [
      "K18-01",
      "K21-10"
    ],
    "flow": [
      [
        "交换计价",
        "Exchange and pricing"
      ],
      [
        "贸易条件",
        "Trade conditions"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "交换计价",
          "Exchange and pricing"
        ],
        "text": [
          "直接交换需需求相配，货币可作为媒介、计价及储藏手段，信用延迟支付且有违约风险；礼物、配给、互助与市场可并存。",
          "Barter needs matching wants; money mediates, accounts and stores value, credit delays payment with default risk. Gifts, rationing, mutual aid and markets coexist."
        ],
        "refs": [
          "k26_io",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "贸易条件",
          "Trade conditions"
        ],
        "text": [
          "需计量标准、质量、交付、运输和争议处理；价格受供需及制度影响，名义与实际价格不同。",
          "Trade requires standards, quality, delivery, transport and dispute handling; prices depend on supply/demand and institutions; nominal differs from real."
        ],
        "refs": [
          "k26_io",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "货价100、运输20、其他交易成本5，取得成本125单位；注明未计税费及风险。",
          "Hypothetical 100 price+20 transport+5 other=125 acquisition cost; note excluded tax/risk."
        ],
        "refs": [
          "k26_io",
          "k26_wdi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-04",
    "title": [
      "财产、契约与组织",
      "Property, contracts and organizations"
    ],
    "tech": [
      "measurement",
      "computing",
      "tools"
    ],
    "supply": [
      "services",
      "construction",
      "machinery"
    ],
    "keywords": "财产 产权 契约 企业 合作 Property, contracts and organizations",
    "related": [
      "K26-02",
      "K26-03"
    ],
    "flow": [
      [
        "权责",
        "Rights and responsibilities"
      ],
      [
        "合作与契约",
        "Cooperation and contracts"
      ],
      [
        "评价",
        "Evaluation"
      ]
    ],
    "sections": [
      {
        "title": [
          "权责",
          "Rights and responsibilities"
        ],
        "text": [
          "资源可由个人、共同体、公共或混合管理；使用、收益、转让及维护责任不必归同一主体，具体制度依历史与法律环境。",
          "Individual, communal, public and mixed management; use, returns, transfer and maintenance may differ in ownership, depending on history/law."
        ],
        "refs": [
          "k26_wdi",
          "k26_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "合作与契约",
          "Cooperation and contracts"
        ],
        "text": [
          "定义贡献、交付、质量、分配、责任、期限及争议解决；企业、合作社和公共机构治理融资方式不同。正式安排依当地法律。",
          "Define contributions, delivery, quality, allocation, responsibility, term and disputes; firms/cooperatives/public bodies differ in governance/finance; local law applies."
        ],
        "refs": [
          "k26_wdi",
          "k26_io"
        ],
        "type": "route"
      },
      {
        "title": [
          "评价",
          "Evaluation"
        ],
        "text": [
          "记录产出、成本、履约、维护和参与者结果，不把产权形式直接等同技术水平或文明优劣。",
          "Track output, costs, performance, maintenance and outcomes; ownership form alone is not a civilization ranking."
        ],
        "refs": [
          "k26_wdi",
          "k26_io"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-05",
    "title": [
      "公共工程与治理",
      "Public works and governance"
    ],
    "tech": [
      "water",
      "mechanics",
      "measurement"
    ],
    "supply": [
      "construction",
      "water",
      "power",
      "services"
    ],
    "keywords": "公共工程 治理 协调 维修 Public works and governance",
    "related": [
      "K14-10",
      "K22-03",
      "K26-04"
    ],
    "flow": [
      [
        "设施规划",
        "Infrastructure planning"
      ],
      [
        "运行维护",
        "Operations and maintenance"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "设施规划",
          "Infrastructure planning"
        ],
        "text": [
          "供水、道路、排水及通信工程需明确对象、容量、场址、经费和专业责任；先工程评估再施工。",
          "Define users, capacity, site, funding and qualified responsibility for water, roads, drainage and communications; assess before construction."
        ],
        "refs": [
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "运行维护",
          "Operations and maintenance"
        ],
        "text": [
          "建立巡检、备件、维修资源、告警和应急分配，记录中断与恢复及关键用户；应急由适当机构组织。",
          "Plan inspections, spares, maintenance, alerts/emergency allocation; log outage/recovery and critical users, appropriate agencies respond."
        ],
        "refs": [
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "10个供水点8个可用，点位可用率80%，不代表供水量或人口覆盖。",
          "8 of 10 water points available =80% site availability, not water volume or population coverage."
        ],
        "refs": [
          "k26_wdi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-06",
    "title": [
      "教育、记录与知识传播",
      "Education and knowledge transmission"
    ],
    "tech": [
      "tools",
      "textiles",
      "computing",
      "measurement"
    ],
    "supply": [
      "services",
      "communications",
      "electronics"
    ],
    "keywords": "教育 口传 学校 图书 数字知识 Education and knowledge transmission",
    "related": [
      "K17-07",
      "K17-09",
      "K24-09"
    ],
    "flow": [
      [
        "媒介路线",
        "Media routes"
      ],
      [
        "学习过程",
        "Learning process"
      ],
      [
        "统计",
        "Statistics"
      ]
    ],
    "sections": [
      {
        "title": [
          "媒介路线",
          "Media routes"
        ],
        "text": [
          "口传示范传技艺，文字图示便于复核，印刷支持批量复制，数字支持搜索传播但依电力设备与维护；混合保存。",
          "Oral demonstration transfers craft, writing/figures support review, print duplication, digital search/distribution requires power/equipment/upkeep."
        ],
        "refs": [
          "k26_edu"
        ],
        "type": "route"
      },
      {
        "title": [
          "学习过程",
          "Learning process"
        ],
        "text": [
          "识字、计算、安全及实践基础上组织课程、导师、练习和考核；档案保留目录、版本、来源和访问条件。",
          "Literacy, numeracy, safety and practice underpin curriculum, mentors, exercises and assessment; archive catalog/version/provenance/access."
        ],
        "refs": [
          "k26_edu"
        ],
        "type": "route"
      },
      {
        "title": [
          "统计",
          "Statistics"
        ],
        "text": [
          "UNESCO UIS入学及完成等指标须注明年龄、地区年份；入学率不等于技能掌握。",
          "UNESCO UIS enrollment/completion needs age, region and year; enrollment isn't mastery."
        ],
        "refs": [
          "k26_edu"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-07",
    "title": [
      "人口、经济与历史统计",
      "Population, economy and historical statistics"
    ],
    "tech": [
      "measurement",
      "computing",
      "farm"
    ],
    "supply": [
      "services",
      "agriculture",
      "food"
    ],
    "keywords": "人口 GDP 物价 贸易 历史统计 Population, economy and historical statistics",
    "related": [
      "K18-07",
      "K26-03",
      "K25-13"
    ],
    "flow": [
      [
        "人口劳动",
        "Population and labor"
      ],
      [
        "经济历史",
        "Economy and history"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "人口劳动",
          "Population and labor"
        ],
        "text": [
          "区分人口时点、出生死亡迁移、就业及有效工时；UN WPP有估计与预测，ILOSTAT有劳动指标，预测标注情景。",
          "Separate population stock, births/deaths/migration, employment and hours; UN WPP estimates/projections and ILOSTAT labor indicators, label scenarios."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_labor"
        ],
        "type": "route"
      },
      {
        "title": [
          "经济历史",
          "Economy and history"
        ],
        "text": [
          "GDP为增加值等核算，不等于物料吨数；现价、不变价、PPP、汇率口径不同。历史估计附时间范围、地域、证据和误差。",
          "GDP accounts value added etc, not tonnes; current/constant price, PPP and exchange rates differ. Historical estimates need dates, regions, evidence and uncertainty."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_labor"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设期初1000人，出生30、死亡10、净迁入5，期末1025，增长2.5%，非真实统计。",
          "Hypothetical 1000 +30 births −10 deaths +5 net migration=1025, 2.5% growth, not observed data."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_labor"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-08",
    "title": [
      "文明演化与技术传播",
      "Civilization change and technology diffusion"
    ],
    "tech": [
      "measurement",
      "tools",
      "computing"
    ],
    "supply": [
      "services",
      "transport",
      "communications"
    ],
    "keywords": "文明演化 技术传播 独立发明 历史证据 Civilization change and technology diffusion",
    "related": [
      "K17-09",
      "K21-10",
      "K26-06"
    ],
    "flow": [
      [
        "技术出现",
        "Emergence"
      ],
      [
        "采纳条件",
        "Adoption"
      ],
      [
        "验证",
        "Verification"
      ]
    ],
    "sections": [
      {
        "title": [
          "技术出现",
          "Emergence"
        ],
        "text": [
          "区分考古实物、文献、实验复原和解释；工艺可独立出现或通过贸易、迁移及学习传播，最早已发现证据不等于实际首次发明。",
          "Distinguish artifacts, records, reconstruction and interpretation; independent invention or diffusion via trade/migration/learning; earliest known evidence not exact invention date."
        ],
        "refs": [
          "k26_edu",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "采纳条件",
          "Adoption"
        ],
        "text": [
          "知识传播不等于已有原料、工具、技能、资本、需求或制度；比较当地前置能力、替代方法和障碍，不设所有文明统一路线。",
          "Knowledge diffusion doesn't guarantee inputs, tools, skills, capital, demand or institutions; compare local prerequisites, alternatives and obstacles."
        ],
        "refs": [
          "k26_edu",
          "k26_wdi"
        ],
        "type": "route"
      },
      {
        "title": [
          "验证",
          "Verification"
        ],
        "text": [
          "先定位史料年代范围，检验机制及反例；时间先后、地理邻近和模型关联均不能单独证明因果。",
          "Establish evidence dates, test mechanisms/counterexamples; chronology, proximity and model associations don't alone establish causation."
        ],
        "refs": [
          "k26_edu",
          "k26_wdi"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K26-09",
    "title": [
      "长期发展与资源约束",
      "Long-term development and resource constraints"
    ],
    "tech": [
      "measurement",
      "computing",
      "farm",
      "electricity"
    ],
    "supply": [
      "services",
      "agriculture",
      "power",
      "water",
      "minerals"
    ],
    "keywords": "发展 资本 资源 人口 环境 T06 Long-term development and resource constraints",
    "related": [
      "K20-11",
      "K25-14",
      "K26-07"
    ],
    "flow": [
      [
        "生产反馈",
        "Production feedback"
      ],
      [
        "情景边界",
        "Scenario boundaries"
      ],
      [
        "算例",
        "Example"
      ]
    ],
    "sections": [
      {
        "title": [
          "生产反馈",
          "Production feedback"
        ],
        "text": [
          "有效劳动、资本、知识、能源材料水和环境约束产出；投资、维修、教育、人口、生态反馈需证据，不假定永续增长或固定耗尽时间。",
          "Labor, capital, knowledge, energy/materials/water and environment constrain output; investment, repair, education, demography and ecology feed back, requiring evidence."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_fao"
        ],
        "type": "route"
      },
      {
        "title": [
          "情景边界",
          "Scenario boundaries"
        ],
        "text": [
          "比较效率、再生、回收、资源补给和技术路线；T06为教学假设而非校准预测，实际制度、贸易、气候等未充分建模。",
          "Compare efficiency, regeneration, recycling, replenishment and routes; T06 educational assumptions, not calibrated forecasts, with institutions/trade/climate incomplete."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_fao"
        ],
        "type": "route"
      },
      {
        "title": [
          "算例",
          "Example"
        ],
        "text": [
          "假设资本100、投资8、折旧5，期末103；实际能力另依设备构成、技术与其他投入。",
          "Hypothetical capital 100+8 investment−5 depreciation=103; capacity also depends on asset mix, technology and other inputs."
        ],
        "refs": [
          "k26_pop",
          "k26_wdi",
          "k26_fao"
        ],
        "type": "knowledge"
      }
    ]
  }
];
