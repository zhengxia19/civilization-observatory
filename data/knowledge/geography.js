// Bilingual static knowledge; reference pages searched 2026-12-02. Examples are illustrative.
export const geoSources = {
  "k01_map": [
    "USGS Geospatial Data",
    "https://www.usgs.gov/geospatial-data"
  ],
  "k01_clim": [
    "WorldClim 2.1, 1970–2000",
    "https://worldclim.org/data/worldclim21.html"
  ],
  "k01_faoclim": [
    "FAO WorldClim data description",
    "https://www.fao.org/land-water/land/land-governance-and-planning/land-resources-planning-toolbox/detail/worldclim---global-climate-data-%28worldclim%29/en"
  ],
  "k01_water": [
    "FAO AQUASTAT irrigation water requirements",
    "https://www.fao.org/aquastat/en/data-analysis/irrig-water-use/irrig-water-requirement/"
  ],
  "k01_soil": [
    "USDA NRCS soil health on cropland",
    "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-on-cropland"
  ],
  "k01_geodata": [
    "USGS geospatial data sources",
    "https://www.usgs.gov/educational-resources/usgs-geospatial-data-sources"
  ]
};
export const geoKnowledge = [
  {
    "id": "K01-01",
    "title": [
      "地形与地貌",
      "Landforms and terrain"
    ],
    "tech": [
      "stone",
      "measurement",
      "farm"
    ],
    "supply": [
      "construction",
      "transport",
      "agriculture"
    ],
    "keywords": "地貌 等高线 河谷 坡度 terrain contour valley",
    "related": [
      "K18-02",
      "K02-01",
      "K08-07"
    ],
    "flow": [
      [
        "读等高线",
        "Read contours"
      ],
      [
        "现场复测",
        "Check on site"
      ],
      [
        "比较选址",
        "Compare sites"
      ]
    ],
    "sections": [
      {
        "title": [
          "识图与实测",
          "Map and field survey"
        ],
        "text": [
          "等高线密集表示同一比例尺下坡陡；山脊与沟谷可通过等高线弯向和高程判别。用K18垂线、水平仪分段复测坡度；数字高程模型只作区域初筛。",
          "Close contours indicate steep terrain at a given scale; distinguish ridges and valleys using contour bends and elevations. Verify with K18 level/plumb and segmented survey; DEMs screen regions."
        ],
        "refs": [
          "k01_map",
          "k01_geodata"
        ],
        "type": "route"
      },
      {
        "title": [
          "聚落位置选择",
          "Settlement sites"
        ],
        "text": [
          "平原耕作运输方便但需排查洪泛；河阶地可能兼顾取水与避洪，山坡需检查滑移和道路；海岸需考虑潮汐、风暴潮及盐蚀。比较水源距离、坡度、可耕面积及撤离通道，避开不稳定边坡。",
          "Plains simplify cultivation and transport but may flood; terraces may balance water access and flood avoidance, slopes require stability/road assessment, coasts tidal and storm-surge risks. Compare water, gradient, arable area and evacuation; avoid unstable slopes."
        ],
        "refs": [
          "k01_map"
        ],
        "type": "route"
      },
      {
        "title": [
          "坡度",
          "Slope"
        ],
        "text": [
          "水平100 m、高差8 m时坡度8%，倾角约4.57°，非8°。这是几何假设。",
          "A hypothetical 8 m rise over 100 m horizontal run gives 8% slope, about 4.57°, not 8°."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  },
  {
    "id": "K01-02",
    "title": [
      "气候与季节",
      "Climate and seasons"
    ],
    "tech": [
      "farm",
      "water",
      "biomass"
    ],
    "supply": [
      "agriculture",
      "water",
      "renewables"
    ],
    "keywords": "气候 季节 降雨 温度 霜冻 climate precipitation",
    "related": [
      "K10-01",
      "K18-04"
    ],
    "flow": [
      [
        "读取月气候",
        "Read monthly climate"
      ],
      [
        "记录极端天气",
        "Log extremes"
      ],
      [
        "选择作物季节",
        "Choose crop season"
      ]
    ],
    "sections": [
      {
        "title": [
          "气候数据与现场记录",
          "Climate and observations"
        ],
        "text": [
          "先取逐月温度、降水和风等资料，计算生长季水热分布，再用当地温度计、雨量计记录霜冻、高温、暴雨。WorldClim 2.1基准期1970–2000，不是实时天气或古气候。",
          "Start with monthly temperature, rain and wind; evaluate seasonal water/heat, then log frost, heat and storms locally. WorldClim 2.1 normals cover 1970–2000, not current weather or paleoclimate."
        ],
        "refs": [
          "k01_clim",
          "k01_faoclim"
        ],
        "type": "route"
      },
      {
        "title": [
          "农业及建筑选择",
          "Crop and shelter choices"
        ],
        "text": [
          "干热区优先耐旱作物和蓄水、遮阴，寒冷区选短生育期品种、保温和避霜；湿热区注意排水、通风和病害。比较月尺度而非单一年度均值，不将气候分类直接视为产量。",
          "Dry hot regions favor drought-tolerant crops, storage and shade; cold regions short-season varieties, insulation and frost avoidance; humid tropics drainage, ventilation and disease control. Compare monthly patterns, not annual averages; class does not determine yield."
        ],
        "refs": [
          "k01_clim",
          "k01_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "降水换算",
          "Rainfall conversion"
        ],
        "text": [
          "假设1 ha土地接收100 mm雨量，毛降水体积1000 m³；径流、蒸发和深渗后可用水量更小。",
          "A hypothetical 100 mm of rain on 1 ha is 1000 m³ gross; usable water is lower after runoff, evaporation and drainage."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  },
  {
    "id": "K01-03",
    "title": [
      "水文与流域",
      "Hydrology and catchments"
    ],
    "tech": [
      "water",
      "irrigation",
      "measurement"
    ],
    "supply": [
      "water",
      "agriculture",
      "construction"
    ],
    "keywords": "流域 分水岭 径流 地下水 洪峰 watershed recharge",
    "related": [
      "K02-03",
      "K02-07",
      "K18-05"
    ],
    "flow": [
      [
        "识别分水岭",
        "Delineate watershed"
      ],
      [
        "测降水与流量",
        "Measure rain and flow"
      ],
      [
        "评估水量",
        "Evaluate balance"
      ]
    ],
    "sections": [
      {
        "title": [
          "从地图到流域",
          "Catchment mapping"
        ],
        "text": [
          "由高程和水系识别分水岭、汇流方向、汇出口及上游污染源；地表分水岭不一定与地下水边界相同。雨后检查季节性溪流与洪痕，不能仅凭枯季观察估算供水。",
          "Use elevation and drainage to trace divides, outlets and upstream pollution; groundwater divides may differ. Inspect seasonal streams and flood evidence; dry-season observations alone cannot establish supply."
        ],
        "refs": [
          "k01_map",
          "k01_geodata"
        ],
        "type": "route"
      },
      {
        "title": [
          "水量与供水路线",
          "Water balance and supply"
        ],
        "text": [
          "雨水集蓄、河水取用、地下水井各有季节性、储量和水质约束；流域平衡包括降水、蒸散、径流、地下水交换与储量变化。用K02处理水质，用K18测流量，供水量还须扣生态及下游需求。",
          "Rain harvesting, surface intakes and wells face different seasonal, storage and quality constraints. Balance precipitation, ET, runoff, groundwater exchange and storage. Use K02 for quality and K18 for flow; allow ecological/downstream needs."
        ],
        "refs": [
          "k01_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "径流演算",
          "Runoff example"
        ],
        "text": [
          "假设1 km²流域降水50 mm、事件径流系数0.2，径流约10000 m³；系数为假设，不代表洪峰。",
          "At hypothetical 50 mm rain over 1 km² and runoff coefficient 0.2, volume is 10,000 m³, not a peak-flow estimate."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  },
  {
    "id": "K01-04",
    "title": [
      "土壤与土地",
      "Soils and land"
    ],
    "tech": [
      "farm",
      "measurement",
      "stone"
    ],
    "supply": [
      "agriculture",
      "construction"
    ],
    "keywords": "土壤 土层 土地利用 侵蚀 soil texture erosion",
    "related": [
      "K10-03",
      "K18-07"
    ],
    "flow": [
      [
        "调查土层",
        "Inspect profiles"
      ],
      [
        "比较土地用途",
        "Compare uses"
      ],
      [
        "维护覆盖",
        "Maintain cover"
      ]
    ],
    "sections": [
      {
        "title": [
          "土层识别",
          "Soil profile"
        ],
        "text": [
          "在安全露头观察表土、下层土、母质、根系、积水斑及石砾；湿搓判断砂黏程度仅为初筛。农地按质地、pH、盐分、有机质及排水检测；工程地基须独立岩土勘察。",
          "Inspect topsoil, subsoil, parent material, roots, mottling and gravel at safe exposures. Wet feel screens texture; farmland requires texture, pH, salinity, organics and drainage tests. Foundations need separate geotechnical assessment."
        ],
        "refs": [
          "k01_soil",
          "k01_map"
        ],
        "type": "route"
      },
      {
        "title": [
          "土地用途与侵蚀",
          "Land use and erosion"
        ],
        "text": [
          "坡耕地可比较等高种植、植被覆盖与适用梯田；保留湿地缓冲带，避免机械碾压过湿土。裸地径流沟、表土变薄及泥沙沉积是退化线索，监测同地点而非仅比较两张照片。",
          "Compare contour cultivation, cover and engineered terraces on slopes; retain wetland buffers and avoid compaction of wet soil. Rills, thinning topsoil and sediment are degradation indicators; monitor repeated locations."
        ],
        "refs": [
          "k01_soil"
        ],
        "type": "route"
      },
      {
        "title": [
          "面积",
          "Area"
        ],
        "text": [
          "假设总地10 ha，排除陡坡3 ha和保护区2 ha且两者不重叠，可供进一步调查5 ha，不等于可持续耕地。",
          "Of hypothetical 10 ha, excluding nonoverlapping 3 ha slopes and 2 ha protected land leaves 5 ha to investigate, not guaranteed sustainable farmland."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  },
  {
    "id": "K01-05",
    "title": [
      "地质与地层",
      "Geology and strata"
    ],
    "tech": [
      "stone",
      "mining",
      "measurement"
    ],
    "supply": [
      "minerals",
      "ore",
      "construction"
    ],
    "keywords": "地层 断层 地质图 矿化 geology strata faults",
    "related": [
      "K03-01",
      "K04-01",
      "K04-09"
    ],
    "flow": [
      [
        "读地质图",
        "Read geological map"
      ],
      [
        "观察露头",
        "Inspect outcrops"
      ],
      [
        "核对样品",
        "Verify samples"
      ]
    ],
    "sections": [
      {
        "title": [
          "岩层与构造",
          "Strata and structure"
        ],
        "text": [
          "区分地层时代、岩性和产状；沉积层可在褶皱断层处倾斜或重复，岩浆侵入及蚀变可能与矿化相关但不证明经济矿床。读取图例和比例尺，记录露头位置、走向倾向、层间关系；不进入废矿。",
          "Distinguish age, lithology and orientation. Folding/faults can repeat strata; intrusion/alteration may suggest mineralization but not an economic deposit. Read legend/scale; log exposure, strike/dip and contacts; avoid abandoned mines."
        ],
        "refs": [
          "k01_geodata",
          "k01_map"
        ],
        "type": "route"
      },
      {
        "title": [
          "石材与矿物调查",
          "Stone and ore survey"
        ],
        "text": [
          "建筑石材先查完整岩体、裂隙、风化及运输；矿石则需矿物鉴定、品位、矿体连续性及选冶条件。地质图仅定位候选，利用K03/K04分层取样和专业实验室验证。",
          "Building stone requires sound rock, jointing, weathering and transport checks; ores require mineralogy, grade, continuity and processing. Maps locate candidates; verify via K03/K04 sampling and laboratory analysis."
        ],
        "refs": [
          "k01_map",
          "k01_geodata"
        ],
        "type": "route"
      },
      {
        "title": [
          "证据界限",
          "Evidence limits"
        ],
        "text": [
          "地图年代、比例尺、覆盖层及地下推断均须标记；不以单个矿点图标宣称当地存在可采储量。",
          "Record date, scale, cover and subsurface inference; a mineral occurrence symbol is not a mineable reserve."
        ],
        "refs": [
          "k01_geodata"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K01-06",
    "title": [
      "植被与生态区",
      "Vegetation and ecoregions"
    ],
    "tech": [
      "biomass",
      "farm"
    ],
    "supply": [
      "biomass",
      "agriculture",
      "water"
    ],
    "keywords": "植被 生态区 森林 草原 湿地 荒漠 vegetation",
    "related": [
      "K05-01",
      "K05-09",
      "K10-01"
    ],
    "flow": [
      [
        "识别植被",
        "Identify vegetation"
      ],
      [
        "记录季节",
        "Log seasons"
      ],
      [
        "评估采收",
        "Assess harvest"
      ]
    ],
    "sections": [
      {
        "title": [
          "遥感与样方",
          "Remote sensing and plots"
        ],
        "text": [
          "土地覆盖图可区分林、草、耕地和水体等大类，但不能确定每株树种、药用安全或可采量。按地形和植被层分样方，记录种类、覆盖、更新幼苗、季节和干扰，用K05鉴定。",
          "Land cover maps distinguish broad forest, grass, cropland and water, not species, medicinal safety or harvestable mass. Stratify plots by terrain/vegetation; log species, cover, regeneration, season and disturbance using K05."
        ],
        "refs": [
          "k01_map"
        ],
        "type": "route"
      },
      {
        "title": [
          "利用与更新",
          "Use and regeneration"
        ],
        "text": [
          "森林提供木材、纤维等，草原可提供草料，湿地承担蓄水与生境，荒漠资源空间稀疏。采收计划按可验证年更新量、死亡和保留需求制定；不将站立生物量当年度产量。",
          "Forests supply wood/fibre, grassland forage, wetlands storage/habitat, deserts sparse resources. Base harvest on verified annual regeneration, mortality and retention, not standing biomass as annual yield."
        ],
        "refs": [
          "k01_soil"
        ],
        "type": "route"
      },
      {
        "title": [
          "样方估算",
          "Plot estimate"
        ],
        "text": [
          "假设5个同面积100 m²样方平均有4棵幼树，局部估算400棵/ha；空间异质性与样方代表性未计，不作全球统计。",
          "Five hypothetical 100 m² plots averaging four saplings imply 400/ha locally, excluding representativeness and heterogeneity."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  },
  {
    "id": "K01-07",
    "title": [
      "资源地理与地图资料",
      "Resource geography and map data"
    ],
    "tech": [
      "measurement",
      "mining",
      "water",
      "farm"
    ],
    "supply": [
      "water",
      "minerals",
      "agriculture",
      "transport"
    ],
    "keywords": "地图 GIS DEM 分辨率 数据年份 WorldClim GIS",
    "related": [
      "K01-01",
      "K01-02",
      "K04-09",
      "K18-07"
    ],
    "flow": [
      [
        "选择数据源",
        "Select datasets"
      ],
      [
        "核对元数据",
        "Check metadata"
      ],
      [
        "对齐尺度",
        "Align scales"
      ]
    ],
    "sections": [
      {
        "title": [
          "可核查数据入口",
          "Verifiable datasets"
        ],
        "text": [
          "USGS Geospatial Data提供高程、水系、土地覆盖、影像等入口；美国National Map主要覆盖美国，不能当全球统一数据。WorldClim 2.1提供1970–2000月平均气候，分辨率包括30角秒至10角分。资源图应附年份、覆盖、空间分辨率、坐标系和许可。",
          "USGS provides elevation, hydrography, cover and imagery entry points; National Map mainly covers the US. WorldClim 2.1 monthly normals 1970–2000 span 30 arcsec to 10 arcmin. Record year, coverage, resolution, CRS and license."
        ],
        "refs": [
          "k01_map",
          "k01_geodata",
          "k01_clim",
          "k01_faoclim"
        ],
        "type": "route"
      },
      {
        "title": [
          "数据对齐与解读",
          "Alignment and interpretation"
        ],
        "text": [
          "地图矢量适合边界和点线，栅格适合高程/气候；坐标变换、重采样和空间聚合需记录方法。30角秒在赤道近1 km，东西实际距离随纬度缩小。资源点不代表面积或储量，栅格值不代表每个地块实测。",
          "Vectors suit features/boundaries, rasters elevation/climate. Document projection, resampling and aggregation. 30 arcsec is near 1 km at equator; east-west span decreases with latitude. Occurrences are not reserve polygons; cells are not plot measurements."
        ],
        "refs": [
          "k01_map",
          "k01_faoclim"
        ],
        "type": "route"
      },
      {
        "title": [
          "网站实现边界",
          "Site implementation boundary"
        ],
        "text": [
          "只建立静态来源目录和用法，不声称已下载完整地形、气候或矿床数据，不加入运行时抓取或数据库。",
          "Static source catalog and usage only; no claim that complete terrain, climate or deposits were downloaded; no runtime scraping or database."
        ],
        "refs": [
          "k01_map",
          "k01_clim"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K01-08",
    "title": [
      "自然灾害与适应",
      "Natural hazards and adaptation"
    ],
    "tech": [
      "water",
      "farm",
      "measurement"
    ],
    "supply": [
      "construction",
      "transport",
      "agriculture",
      "health"
    ],
    "keywords": "洪水 干旱 滑坡 地震 风暴 hazard flood drought",
    "related": [
      "K01-01",
      "K01-02",
      "K02-07"
    ],
    "flow": [
      [
        "识别风险",
        "Identify hazards"
      ],
      [
        "比较暴露",
        "Compare exposure"
      ],
      [
        "准备替代路线",
        "Plan alternatives"
      ]
    ],
    "sections": [
      {
        "title": [
          "洪水干旱与冻害",
          "Flood, drought and frost"
        ],
        "text": [
          "叠加历史洪痕、河道地貌及官方危险图，避开洪泛区和低洼排水受阻地。干旱准备多水源、合理蓄水及节水作物；霜冻按当地最低温和作物阶段预警。不能把多年均值当极端事件上限。",
          "Combine flood evidence, geomorphology and official hazard maps; avoid floodplains and poor drainage. Drought needs diverse water sources/storage and suitable crops; frost warnings use local minima and crop stage. Normals are not extreme limits."
        ],
        "refs": [
          "k01_map",
          "k01_clim",
          "k01_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "地质及风暴风险",
          "Geological and storm risks"
        ],
        "text": [
          "地震、滑坡、风暴潮须结合当地官方危险区、结构及撤离条件。坡面裂缝、异常渗水或地面移动应撤离并专业评估；不在灾害中自行测洪水或边坡。准备替代道路、储水及通信。",
          "Use local official hazard mapping, structural and evacuation requirements for earthquakes, slides and storm surge. Leave and obtain expert assessment for cracks, seepage or movement; never survey dangerous floods/slopes. Plan alternate access, water and communication."
        ],
        "refs": [
          "k01_geodata",
          "k01_map"
        ],
        "type": "route"
      },
      {
        "title": [
          "风险记录",
          "Risk records"
        ],
        "text": [
          "风险由危险度、暴露和脆弱性共同决定；记录资料年份、事件范围、影响与恢复时间。未核实重现期和伤亡预测留空。",
          "Risk combines hazard, exposure and vulnerability. Record data dates, event extent, impact and recovery; leave unverified return periods and casualty forecasts unknown."
        ],
        "refs": [
          "k01_map"
        ],
        "type": "knowledge"
      }
    ]
  },
  {
    "id": "K01-09",
    "title": [
      "环境变化与承载力",
      "Environmental change and capacity"
    ],
    "tech": [
      "biomass",
      "farm",
      "water",
      "measurement"
    ],
    "supply": [
      "biomass",
      "agriculture",
      "water"
    ],
    "keywords": "承载力 土地退化 更新 污染 carrying capacity",
    "related": [
      "K05-09",
      "K10-10",
      "K18-07"
    ],
    "flow": [
      [
        "定义资源边界",
        "Define boundaries"
      ],
      [
        "监测年度收支",
        "Monitor annual balance"
      ],
      [
        "调整利用量",
        "Adjust use"
      ]
    ],
    "sections": [
      {
        "title": [
          "资源与环境监测",
          "Resource monitoring"
        ],
        "text": [
          "选固定样方、断面或观测井，重复记录植被更新、表土、有机质、地下水位和水质；区分季节波动、测量误差和长期趋势。污染须按介质及污染物检测，不能依据颜色或气味判安全。",
          "Repeat vegetation, topsoil, organic matter, groundwater and water-quality measurements at fixed plots/sections/wells. Separate seasonality, measurement error and trends; color/odor cannot establish pollution safety."
        ],
        "refs": [
          "k01_soil",
          "k01_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "承载能力与适应",
          "Capacity and adaptation"
        ],
        "text": [
          "土地、水、粮、能源和废物处理可能各自构成限制。以可更新供给、实际需求、生态保留及安全储备计算情景，并用恢复期和干旱年重新评价；人口承载力不是不变地理常数。",
          "Land, water, food, energy and waste treatment can each bind. Compare renewable supply, demand, ecological retention and reserve; stress-test recovery and drought years. Population capacity is not a fixed geographic constant."
        ],
        "refs": [
          "k01_soil",
          "k01_water"
        ],
        "type": "route"
      },
      {
        "title": [
          "可持续收支",
          "Sustainable balance"
        ],
        "text": [
          "假设每年木材净增100 t、保留生态和损失40 t，则情景可分配60 t；若干旱净增降到50 t、保留仍40 t，则仅10 t。数字均为假设。",
          "Hypothetical net growth 100 t/year less 40 t retention/loss gives 60 t; drought growth 50 t leaves 10 t. Illustrative only."
        ],
        "refs": [],
        "type": "calculation"
      }
    ]
  }
];
