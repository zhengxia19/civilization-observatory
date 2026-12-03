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
  ],
  "k01d_topo": [
    "USGS · Topographic Mapping",
    "https://www.usgs.gov/educational-resources/topographic-mapping"
  ],
  "k01d_norm": [
    "NOAA NCEI · U.S. Climate Normals",
    "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"
  ],
  "k01d_phx": [
    "Climate Norms · Phoenix Airport, NOAA ACIS 1991–2020 station normals",
    "https://climatenorms.com/phoenix-climate/"
  ],
  "k01d_basin": [
    "USGS · Watersheds and Drainage Basins",
    "https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins"
  ],
  "k01d_flow": [
    "USGS · How Streamflow is Measured",
    "https://www.usgs.gov/water-science-school/science/how-streamflow-measured"
  ],
  "k01d_conditions": [
    "USGS · Historical Maps of Monthly and Annual Streamflow Conditions",
    "https://water.usgs.gov/nwc/"
  ],
  "k01d_profile": [
    "USDA NRCS · A Soil Profile",
    "https://www.nrcs.usda.gov/resources/education-and-teaching-materials/a-soil-profile"
  ],
  "k01d_texture": [
    "USDA NRCS · Soil Texture Calculator",
    "https://www.nrcs.usda.gov/resources/education-and-teaching-materials/soil-texture-calculator"
  ],
  "k01d_survey": [
    "USDA NRCS · Getting Started With Web Soil Survey",
    "https://www.nrcs.usda.gov/conservation-basics/soil/getting-started-with-web-soil-survey"
  ],
  "k01d_geol": [
    "USGS · 3D geologic map of the San Andreas Fault Zone",
    "https://www.usgs.gov/data/digital-data-a-three-dimensional-geologic-map-san-andreas-fault-zone-between-gold-hill-and-0"
  ],
  "k01d_ecoreg": [
    "EPA · Level III and IV Ecoregions of the Continental United States",
    "https://www.epa.gov/eco-research/level-iii-and-iv-ecoregions-continental-united-states"
  ],
  "k01d_cover": [
    "ESA · 2021 WorldCover product",
    "https://eo4society.esa.int/2022/11/11/2021-worldcover-product/"
  ],
  "k01d_srtm": [
    "USGS · SRTM 1 Arc-Second Global",
    "https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1"
  ],
  "k01d_hydro": [
    "HydroSHEDS · HydroBASINS",
    "https://www.hydrosheds.org/products/hydrobasins"
  ],
  "k01d_flood": [
    "FEMA · Annual chance flood terminology",
    "https://emilms.fema.gov/is_0273/groups/16.html"
  ],
  "k01d_slide": [
    "USGS · U.S. Landslide Inventory and Susceptibility Map",
    "https://www.usgs.gov/tools/us-landslide-inventory-and-susceptibility-map"
  ],
  "k01d_fra": [
    "FAO · Global Forest Resources Assessment 2025",
    "https://www.fao.org/interactive/2025/forest-resources-assessment/en/"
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
      },
      {
        "title": [
          "地形剖面与选址比较",
          "Terrain profiles and site comparison"
        ],
        "text": [
          "在等高线图先确认等高距、比例尺和高程基准，再沿候选道路或河谷画高程剖面。假设1:25,000图上相距4 mm、相邻等高线高差10 m，水平距离100 m、平均坡度10%；局部坡度可能更陡。河阶地须独立核对洪水范围、边坡稳定与地下水，不因高于河面就认定安全。",
          "Check contour interval, scale and vertical datum before constructing a road or valley profile. On a hypothetical 1:25,000 map, 4 mm equals 100 m; a 10 m rise gives a mean 10% gradient, while local slopes may be steeper. Check inundation, slope stability and groundwater independently; a terrace above the river is not necessarily safe."
        ],
        "refs": [
          "k01d_topo",
          "k01d_flood"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "diagram",
            "src": "assets/knowledge/geography/valley-profile.svg",
            "alt": [
              "河谷阶地与洪泛区",
              "Terraces and floodplain"
            ],
            "caption": [
              "河谷阶地与洪泛区（示意）",
              "Terraces and floodplain (schematic)"
            ],
            "credit": [
              "项目原创",
              "Original project illustration"
            ]
          },
          {
            "type": "formula",
            "value": "s = 10/(0.004 × 25,000) × 100% = 10%",
            "caption": [
              "假设地图读数",
              "Illustrative map readings"
            ]
          },
          {
            "type": "table",
            "headers": [
              [
                "地貌",
                "Landform"
              ],
              [
                "潜在优势",
                "Potential advantage"
              ],
              [
                "否决条件待查",
                "Screen-out checks"
              ]
            ],
            "rows": [
              [
                [
                  "洪泛平原",
                  "Floodplain"
                ],
                [
                  "平坦、取水近",
                  "Flat, near water"
                ],
                [
                  "洪水、地下水位",
                  "Flooding, water table"
                ]
              ],
              [
                [
                  "阶地",
                  "Terrace"
                ],
                [
                  "较平、可能较高",
                  "Flat and potentially elevated"
                ],
                [
                  "古洪水痕迹、边缘稳定",
                  "Flood evidence, edge stability"
                ]
              ],
              [
                [
                  "坡地",
                  "Slope"
                ],
                [
                  "排水可能较好",
                  "Potentially good drainage"
                ],
                [
                  "滑坡、道路坡度、土层",
                  "Landslide, road gradient, soil"
                ]
              ]
            ]
          }
        ]
      }
    ],
    "aliases": [
      "等高距",
      "floodplain"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "实际逐月水热数据示例",
          "Observed monthly climate-normal example"
        ],
        "text": [
          "以Phoenix Airport站（23183）NOAA ACIS 1991–2020常年值的第三方转录为例。列出月均最高气温与降水量，单位转换后四舍五入；不能当成逐日预报或整个城市的平均值。六月降水约0.5 mm，而七八月降水回升且热量负荷仍高。灌溉设计还需有效降雨和作物蒸散。",
          "Example: Phoenix Airport station 23183, NOAA ACIS 1991–2020 normals as transcribed by Climate Norms. Monthly normal daily highs and precipitation are converted and rounded; they are neither forecasts nor metropolitan averages. June precipitation is about 0.5 mm, with increased summer rain in July–August while heat remains high. Irrigation requires effective rain and crop evapotranspiration."
        ],
        "refs": [
          "k01d_norm",
          "k01d_phx"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "月份",
                "Month"
              ],
              [
                "月均最高气温 °C",
                "Mean daily high °C"
              ],
              [
                "降水 mm",
                "Precipitation mm"
              ]
            ],
            "rows": [
              [
                "1",
                "19.8",
                "22.1"
              ],
              [
                "2",
                "21.6",
                "22.1"
              ],
              [
                "3",
                "25.6",
                "21.1"
              ],
              [
                "4",
                "29.7",
                "5.6"
              ],
              [
                "5",
                "34.7",
                "3.3"
              ],
              [
                "6",
                "40.1",
                "0.5"
              ],
              [
                "7",
                "41.4",
                "23.1"
              ],
              [
                "8",
                "40.6",
                "23.6"
              ],
              [
                "9",
                "38.0",
                "14.5"
              ],
              [
                "10",
                "31.8",
                "14.2"
              ],
              [
                "11",
                "24.7",
                "14.5"
              ],
              [
                "12",
                "19.0",
                "18.8"
              ]
            ]
          }
        ]
      }
    ],
    "aliases": [
      "气候常年值",
      "climate normals"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "测流、洪枯期和补给判读",
          "Discharge, seasonal flows and recharge"
        ],
        "text": [
          "USGS测流采用横断面积与平均流速；真实河道通常分多个子断面分别计算。假设两个子断面各0.8、1.2 m²，均速0.3、0.5 m/s，合计0.84 m³/s。洪峰、基流与补给量不同；USGS历史水情图提供月度和年度流量条件，地下水补给仍须独立观测或水量平衡。避免进入洪水或不安全河道测量。",
          "USGS discharge measurement uses cross-sectional area and mean velocity, often summed over subsections. Hypothetical subsections 0.8 and 1.2 m² at 0.3 and 0.5 m/s yield 0.84 m³/s. Peak flow, baseflow and recharge are distinct. USGS historical maps provide monthly and annual streamflow conditions; recharge requires independent evidence or water accounting. Do not enter hazardous channels."
        ],
        "refs": [
          "k01d_basin",
          "k01d_flow",
          "k01d_conditions"
        ],
        "type": "calculation",
        "blocks": [
          {
            "type": "diagram",
            "src": "assets/knowledge/geography/watershed.svg",
            "alt": [
              "地表分水岭与汇流",
              "Watershed divide and drainage"
            ],
            "caption": [
              "地表分水岭与汇流（示意）",
              "Watershed divide and drainage (schematic)"
            ],
            "credit": [
              "项目原创",
              "Original project illustration"
            ]
          },
          {
            "type": "formula",
            "value": "Q = Σ Aᵢvᵢ = 0.8×0.3 + 1.2×0.5 = 0.84 m³/s",
            "caption": [
              "分段断面假设算例",
              "Illustrative subsection calculation"
            ]
          }
        ]
      }
    ],
    "aliases": [
      "流量测定",
      "catchment"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "土壤剖面、质地及用途",
          "Soil profile, texture and land use"
        ],
        "text": [
          "USDA NRCS按层记录颜色、结构、质地和厚度；典型图不代表每个土壤都有相同层次。按砂、粉砂和黏粒比例使用NRCS质地计算器。例如假设40%砂、40%粉砂、20%黏粒，属于壤土；排水、肥力与工程承载仍需独立测定。Web Soil Survey可用于美国地区土壤图及用途初筛。",
          "USDA NRCS records horizon color, structure, texture and thickness. The illustration does not imply identical horizons in every soil. Use sand/silt/clay proportions with the NRCS texture calculator: hypothetical 40/40/20% is loam, but drainage, fertility and engineering bearing capacity require independent tests. Web Soil Survey supports US soil mapping and preliminary land-use screening."
        ],
        "refs": [
          "k01d_profile",
          "k01d_texture",
          "k01d_survey"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "diagram",
            "src": "assets/knowledge/geography/soil-profile.svg",
            "alt": [
              "典型土壤剖面",
              "Illustrative soil profile"
            ],
            "caption": [
              "典型土壤剖面（示意）",
              "Illustrative soil profile (schematic)"
            ],
            "credit": [
              "项目原创",
              "Original project illustration"
            ]
          },
          {
            "type": "table",
            "headers": [
              [
                "用途",
                "Use"
              ],
              [
                "必要数据",
                "Required evidence"
              ]
            ],
            "rows": [
              [
                [
                  "耕作",
                  "Cultivation"
                ],
                [
                  "质地、有机质、pH、盐分、根层排水",
                  "Texture, organics, pH, salinity, root-zone drainage"
                ]
              ],
              [
                [
                  "建筑",
                  "Building"
                ],
                [
                  "专业岩土勘察、地下水、沉降",
                  "Geotechnical survey, groundwater, settlement"
                ]
              ],
              [
                [
                  "保育",
                  "Conservation"
                ],
                [
                  "湿地、水蚀、覆盖、生态功能",
                  "Wetlands, erosion, cover, ecology"
                ]
              ]
            ]
          }
        ]
      }
    ],
    "aliases": [
      "土壤质地",
      "soil horizons"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "从地质图到剖面及反例",
          "Geologic map to section and counterexample"
        ],
        "text": [
          "USGS圣安德烈亚斯断层带三维地质图实例由地质填图、物探和井资料构成八条剖面，说明地表接触线不足以确定深部构造。断层可使岩层错移，也可能充填、阻水或导水；存在断层不证明矿化。示意图不对应实际矿床，疑似矿化须结合岩相与代表性化验。",
          "The USGS San Andreas fault-zone 3D map uses eight sections based on mapping, geophysics and borehole logs, illustrating why surface contacts alone cannot establish deep structure. Faults offset strata and may be barriers or conduits; their existence is not proof of mineralization. The schematic is not a real deposit; verify candidates through mineralogy and representative assays."
        ],
        "refs": [
          "k01d_geol"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "diagram",
            "src": "assets/knowledge/geography/geologic-section.svg",
            "alt": [
              "岩层与断层概念剖面",
              "Strata and fault concept"
            ],
            "caption": [
              "岩层与断层概念剖面（示意）",
              "Strata and fault concept (schematic)"
            ],
            "credit": [
              "项目原创",
              "Original project illustration"
            ]
          }
        ]
      }
    ],
    "aliases": [
      "地质剖面",
      "fault"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "生态分区与土地覆盖不能互换",
          "Ecoregions versus land cover"
        ],
        "text": [
          "EPA发布美国大陆Level III/IV生态区图，ESA WorldCover 2021提供10 m土地覆盖、11类。生态区表达综合环境相似性，土地覆盖表示特定时期的地表类别，均不能确定可食种类或可持续采收量。林地应查实际树种及更新，草地查季节地上生物量，湿地查水位与保护要求，荒漠查资源季节性；边界与混合像元须地面核对。",
          "EPA publishes Level III/IV ecoregions for the conterminous US; ESA WorldCover 2021 maps 11 land-cover classes at 10 m. Ecoregions represent combined environmental similarity, land cover represents surface classes for a period. Neither establishes edible species or sustainable harvest. Check tree species/regeneration, seasonal grass biomass, wetland water levels/protection and desert resource seasonality in the field, especially boundaries and mixed pixels."
        ],
        "refs": [
          "k01d_ecoreg",
          "k01d_cover"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "生态/覆盖",
                "Environment/cover"
              ],
              [
                "代表资源",
                "Typical resources"
              ],
              [
                "季节与验证",
                "Season and verification"
              ]
            ],
            "rows": [
              [
                [
                  "林地",
                  "Woodland"
                ],
                [
                  "木材、种子、非木产品",
                  "Timber, seeds, nonwood products"
                ],
                [
                  "树种、更新、采收许可",
                  "Species, regeneration, permission"
                ]
              ],
              [
                [
                  "草地",
                  "Grassland"
                ],
                [
                  "草本、纤维、牧草",
                  "Herbs, fiber, forage"
                ],
                [
                  "生长季与地面生物量",
                  "Season and ground biomass"
                ]
              ],
              [
                [
                  "湿地",
                  "Wetland"
                ],
                [
                  "水生植被、水文功能",
                  "Aquatic vegetation, hydrologic function"
                ],
                [
                  "水位、生态保护",
                  "Water level, protection"
                ]
              ],
              [
                [
                  "荒漠",
                  "Desert"
                ],
                [
                  "稀疏植被",
                  "Sparse vegetation"
                ],
                [
                  "降水脉冲与恢复",
                  "Rain pulses and recovery"
                ]
              ]
            ]
          }
        ]
      }
    ],
    "aliases": [
      "生态区",
      "WorldCover"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "公开地图数据的尺度与叠加",
          "Public mapping datasets and overlay"
        ],
        "text": [
          "先统一坐标参考、垂直基准、时间口径和空间范围，再叠加高程、流域、气候、覆盖和矿点。分辨率不等于定位精度；30 m栅格不能用于厘米级地界判断。SRTM覆盖约60°N至56°S；15角秒的HydroBASINS源网格也不保证每个小沟谷存在独立多边形。WorldClim数据基准期和WorldCover影像年份不同。未将这些外部数据下载进仓库。",
          "Align CRS, vertical datum, dates and spatial extent before overlaying elevation, drainage, climate, cover and mineral occurrences. Resolution is not positional accuracy; a 30 m raster cannot define centimeter-scale parcel boundaries. SRTM covers roughly 60°N to 56°S; HydroBASINS source grids at 15 arc seconds do not delineate every small gully. WorldClim baseline and WorldCover imagery dates differ. External datasets are linked, not imported."
        ],
        "refs": [
          "k01d_srtm",
          "k01d_hydro",
          "k01d_cover"
        ],
        "type": "knowledge",
        "blocks": [
          {
            "type": "table",
            "headers": [
              [
                "数据",
                "Dataset"
              ],
              [
                "时间/分辨率",
                "Time/resolution"
              ],
              [
                "用途",
                "Use"
              ]
            ],
            "rows": [
              [
                "SRTM 1 arc-second",
                [
                  "2000任务，约30 m",
                  "2000 mission, ~30 m"
                ],
                [
                  "区域地形",
                  "Regional terrain"
                ]
              ],
              [
                "HydroBASINS",
                [
                  "15角秒源网格",
                  "15 arc-sec source grid"
                ],
                [
                  "流域层级",
                  "Basin hierarchy"
                ]
              ],
              [
                "WorldClim 2.1",
                "1970–2000",
                [
                  "气候常年值",
                  "Climate normals"
                ]
              ],
              [
                "ESA WorldCover 2021 v200",
                "2021; 10 m",
                [
                  "土地覆盖",
                  "Land cover"
                ]
              ]
            ]
          }
        ]
      }
    ],
    "aliases": [
      "地图分辨率",
      "GIS"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "灾害概率、地图及选址",
          "Hazard probability, maps and siting"
        ],
        "text": [
          "FEMA基准洪水定义为任一年达到或超过的概率1%，不是每100年仅发生一次。假设每年风险独立且不变，30年内至少一次概率约26.0%。USGS美国滑坡易发性图分辨率90 m，是区域筛查而非房屋风险评估。候选地点需排除已识别危险范围并核实撤离路线、预警渠道、地基和供水冗余；洪水、干旱及地震分别采用主管机构的当期地图及预警，不设通用阈值。",
          "FEMA's base flood has 1% annual exceedance probability, not exactly one event per century. Assuming independent and constant annual risk, the 30-year probability of at least one event is about 26.0%. USGS's US landslide susceptibility map at 90 m is a regional screen, not a property risk assessment. Exclude identified hazards and check evacuation, warnings, foundation and water redundancy; consult competent authorities' current maps and alerts for flood, drought and earthquake rather than universal thresholds."
        ],
        "refs": [
          "k01d_flood",
          "k01d_slide"
        ],
        "type": "calculation",
        "blocks": [
          {
            "type": "formula",
            "value": "P = 1 − (1 − 0.01)³⁰ ≈ 26.0%",
            "caption": [
              "独立、稳定概率假设",
              "Independent stationary annual probability assumption"
            ]
          }
        ]
      }
    ],
    "aliases": [
      "洪水概率",
      "landslide susceptibility"
    ],
    "reviewed": "2026-12-03"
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
      },
      {
        "title": [
          "资源更新、消耗与可持续性",
          "Renewal, consumption and sustainability"
        ],
        "text": [
          "FAO FRA 2025报告全球森林净面积损失由1990–2000年年均1070万ha下降至2015–2025年年均412万ha。净面积变化不是木材生长量，也不能由此推断局部可采量。假设某地每年木材净增100 m³，须保留40 m³用于生态与不确定性缓冲，需求80 m³，则可供60 m³、缺20 m³。监测同位置森林覆盖、更新、采收与火灾等损失，重新评估而非固定承载人口。",
          "FAO FRA 2025 reports global net forest-area loss fell from 10.7 million ha/year in 1990–2000 to 4.12 million ha/year in 2015–2025. Net area change is not timber increment and does not establish local harvest. Hypothetically, 100 m³ annual net increment with 40 m³ reserved for ecology/uncertainty leaves 60 m³ against 80 m³ demand, a deficit of 20. Monitor cover, regeneration, harvest and disturbances at consistent sites rather than fixing a population limit."
        ],
        "refs": [
          "k01d_fra"
        ],
        "type": "calculation",
        "blocks": [
          {
            "type": "formula",
            "value": "Q_available = 100 − 40 = 60 m³/y; deficit = 80 − 60 = 20 m³/y",
            "caption": [
              "假设木材收支，不代表FAO实测",
              "Hypothetical timber balance, not FAO measurements"
            ]
          }
        ]
      }
    ],
    "aliases": [
      "承载力",
      "forest renewal"
    ],
    "reviewed": "2026-12-03"
  }
];
