# 人类文明观测站 / Civilization Observatory

> **当前建设阶段：V0.3 整站重构。** 新版产品定位、统一信息架构、前端技术选型及执行任务以 [V0.3 整站重构设计与任务清单](docs/V0.3-refactor.md) 为准。V0.2 页面及原生 HTML/JS、不使用框架与构建工具的限制仅为现有实现记录，不再约束 V0.3。保留全部知识和六项已交付功能，继续坚持静态部署、无数据库、无后端和无数据采集。重构代码尚未完成，以下运行说明对应当前 V0.2。

一个以文明 Wiki 为主体、以地理、历史、技术、产业及动态仿真为研究工具的静态网站。知识条目独立浏览，现有六个交互模块继续保留。

## 运行与开发

在仓库根目录执行：

```bash
python -m http.server 8080
```

访问 http://localhost:8080 （默认进入文明 Wiki）。也可部署到任意静态 HTTP 服务器。Python 仅用于本地静态文件服务，不是网站后端。多文件 ES Modules 版本不以 file:// 运行。

技术约束：原生 HTML、CSS、JavaScript ES Modules，多层 Canvas 2D（背景、场景、交互）；无 React/Vue、打包构建、数据库、后端服务、数据采集、运行时外部数据 API 或定时更新。内容通过仓库内静态文件维护，运行状态在浏览器内存中。Git 管理源码和内容。

语言：仅简体中文和英文。浏览器首选语言为中文时使用简体中文，其他语言默认英文；顶部可即时切换，显式选择通过 URL 的 lang 参数保留。界面、内容、Canvas 文本及错误提示均须双语。

## Wiki 入口与内容维护

- `wiki.html`：知识首页、26 领域分类、全部词条检索与独立文章；示例 `wiki.html?lang=zh&article=K02-01`，分类 `wiki.html?lang=zh&domain=K02`，搜索 `wiki.html?lang=zh&q=淡水`。
- `js/wiki.js`、`wiki.css`：Wiki 页面及响应式样式；共用 `js/knowledge-ui.js` 与现有知识数据，无第二份正文。
- 词条关联、反向引用及已有科技树/产业节点跳转；旧交互模块链接 `index.html#tech` 等继续可用。词条之间使用真实 URL，浏览器前进、后退及刷新可用；语言参数随链接保留。
- 现有工艺流程和引用照常展示；支持可选正文编号链接、结构化表格、纯文本公式、本地图片及工程图、按路线标明必要/替代/促进条件。实际工程参数、图纸及细粒度技术依赖仍按知识建设清单深化。Wiki 不是开放多人在线编辑系统，仍通过 Git 维护。

## 功能与当前状态

| 模块 | 目标用途 | 当前实际实现 |
|---|---|---|
| 世界观测 | 交互观察全球地理 | T01 已完成：176 个底图要素，双语地名与搜索、平移缩放、定位、图层及地理详情；无统计指标。 |
| 人类科技树 | 查询技术知识与实现条件 | T02 已完成：35 节点、79 条候选关系、5 个领域，必要条件、替代路线、可选促进因素及引用；部分知识尚未逐项核查。 |
| 文明重建 | 从初始条件出发运行动态文明仿真，比较技术路线 | T03 已交付聚合仿真首版：可编辑初始条件、月度运行、人口年龄组、劳动力、农业与开采、能源、制造、建设、研究、候选技术路线、运输、物资交换及季节/灾害；生产配方和设施仅覆盖基础部门，参数均为假设。 |
| 文明演化 | 在历史时间与地理空间中理解文明演变 | T04 历史地图首版：35 条双语历史记录（17 条文明/遗址、9 条技术/传播、5 条贸易、4 条事件），含 6 条示意交流路径；连续年份、范围选择、播放、图层、检索定位、文明特征对照、科技树跳转及 11 个全球人口估计节点。未复原历史疆域、地区人口或精确迁徙路线。 |
| 世界依赖 | 分析产业、资源、能源之间的关系及传导 | T05 首版：24 个产业与资源节点、76 条主要/替代依赖，双语路径追踪、多供应冲击、替代可用度、瓶颈及情景对比；归一化产能约束为人工假设，非实测投入产出模型。 |
| 未来推演 | 比较宏观情景及假设对长期结果的影响 | T06 首版：2025–2325 年度模型，34 项参数、19 项指标、8 个预设，人口年龄组、能源、矿物与回收库存、技术、投资、粮食、环境及 T05 产业约束；可对比基准、当前和最多三个保存情景。初值与系数均为假设，非现实预测。 |

V0.2.0 研究原型：六项功能首版均已实现；计算测试及六模块模拟集成检查通过，实际 HTTP 浏览器部署、视觉及交互验收尚待完成。

V0.2 功能交付与遗留验收记录见 [V0.2 建设任务清单](docs/V0.2-roadmap.md)。

**当前建设重点：** [文明知识建设总清单](docs/knowledge/README.md)（各领域共 271 项知识已接入科技树和世界依赖），按技术依赖补充资源识别、实际工艺、替代路线、工程数据和产业链知识。各领域独立维护详细工作清单；不以新增功能或测试任务替代内容建设。

## 源码

| 文件 | 职责 |
|---|---|
| index.html | 页面骨架 |
| styles.css | 视觉及响应式布局 |
| js/main.js | 模块状态、Canvas 绘制与交互 |
| js/data.js | 技术、产业等静态知识及参考资料 |
| data/history-atlas.js | 双语历史记录、示意交流路径、人口估计与参考资料 |
| js/history-ui.js | 历史时间控制、图层、档案、地图及人口图表 |
| js/i18n.js | 界面及知识翻译 |
| data/world.js | 地图几何 |
| data/world-names.js | 双语地名 |

新增 `js/future.js`（年度动态模型）、`js/future-ui.js`（双语参数及曲线）、`tests/future.mjs`（Node 22+：`node tests/future.mjs`）。

新增 `js/supply.js`（产业依赖与固定点求解）、`js/supply-ui.js`（双语交互与 Canvas）及 `tests/supply.mjs`（Node 22+：`node tests/supply.mjs`）。

新增 `js/simulation.js`（月度仿真逻辑）和 `js/simulation-ui.js`（双语控制与 Canvas 图表）。仿真逻辑与渲染分离，直接共享现有技术模型。按实际功能需要拆分模块，不单独安排重构任务。

## 内容与模型边界

- 底图来自 Natural Earth（https://www.naturalearthdata.com/），为环境所附低分辨率历史副本，精确发行版本未核实；不含南极洲，不保留内洞。参考坐标不是官方坐标；原始 ISO 字段可能无有效值。
- 技术资料链接见 js/data.js 的 techReferences；技术依赖是建模关系，不是完整工程必要条件。技术变迁概览：https://ourworldindata.org/technology-long-run 。
- 历史事实、未核实内容、假设与仿真结果应明确区分。模型参数可以是可调整的假设，不得冒充历史实测数据或现实预测。
- 外部参考链接仅供用户主动访问，不构成运行时依赖。

知识内容：`data/knowledge/water.js`、`data/knowledge/stone.js`、`data/knowledge/minerals.js`、`data/knowledge/biological.js`、`data/knowledge/fire.js`、`data/knowledge/tools.js`、`data/knowledge/measurement.js`、`data/knowledge/woodworking.js`、`data/knowledge/ceramics.js`、`data/knowledge/geography.js`、`data/knowledge/agriculture.js`、`data/knowledge/animal-husbandry.js`、`data/knowledge/textiles.js`、`data/knowledge/food-processing.js`、`data/knowledge/health-sanitation.js`、`data/knowledge/construction.js`、`data/knowledge/chemistry.js`、`data/knowledge/metallurgy.js`、`data/knowledge/paper-printing.js`、`data/knowledge/mechanical.js`、`data/knowledge/energy-power.js`、`data/knowledge/transport-logistics.js`、`data/knowledge/electricity.js`、`data/knowledge/electronics-computing.js`、`data/knowledge/industrial-systems.js`、`data/knowledge/society-economy.js`：双语知识、流程、路线、演算例及来源；`js/knowledge-ui.js`（共用知识详情与检索）。在科技树选择淡水资源、石材与矿物、采矿与选矿、生物质资源、火与热控制、木炭制备、基础工具、木工、陶瓷、玻璃或计量测量关联节点，在世界依赖选择淡水、铁矿石、其他矿物、生物质或煤炭等关联节点，或搜索条目名称即可打开详情。知识数据不自动改变 T03/T05/T06 假设系数。
