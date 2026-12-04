# 文明观测站 / Civilization Observatory

一个统一的静态文明知识与交互研究平台。知识百科、地理与历史、技术与产业、仿真研究通过同一 Vue 应用、客户端路由、双语界面与实体索引连接。V0.3 研究原型；不建设数据库、后端、数据采集服务或运行时第三方 API。

## 运行、构建与部署

要求 Node.js 22.12+ 的 22.x 或 24+、npm。仓库根目录：

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

部署 **dist/** 全部内容至任意静态 HTTP 宿主（根路径或子路径）；不要直接部署源码根目录。无需服务端 URL 重写。GitHub Actions 验证构建及浏览器关键路径并生成 dist artifact；正式宿主的发布设置由部署方配置，仓库不自动申请或更改宿主服务。旧 `wiki.html` 只做地址转换，旧 `index.html#tech` 等入口兼容；新站内使用客户端路由。

## 功能

| 工作区 | 内容 |
|---|---|
| 知识 | 26 领域、271 词条、工艺、表格、公式、图示、来源及双向关联 |
| 地理与历史 | 176 地理要素；35 历史记录（含 6 示意路径）、11 人口估计节点；地图、时间轴、检索及对照 |
| 技术与产业 | 35 技术节点/79 关系；24 产业节点/76 依赖；AND/OR 条件、替代投入、瓶颈、供应冲击与情景对照 |
| 仿真研究 | 月度文明重建；2025–2325 年度推演、34 参数、8 预设、19 指标 |

例：`/#/knowledge/article/K02-01?lang=zh`、`/#/systems/technology?node=metallurgy`、`/#/lab/rebuild?target=computing`。站内切换不刷新整页。简体中文/英文按浏览器语言或显式设置选择，支持明暗主题。仿真情景在应用会话中保持，刷新后重置。

## 目录

- `src/app/`：应用入口、路由、偏好及统一外壳。
- `src/pages/`、`src/components/`、`src/features/`：页面、共享组件及专用交互。
- `src/core/`：实体目录、图谱、地图和模型适配；`src/locales/`、`src/styles/`：消息及主题。
- `js/data.js`、`js/supply.js`、`js/simulation.js`、`js/future.js`：原有权威技术数据和纯计算模型。
- `data/knowledge/`、`data/world*.js`、`data/history-atlas.js`、`assets/knowledge/`：原始知识、地图与历史数据及本地图示。
- `public/wiki.html`：旧 Wiki 地址兼容入口。
- `tests/`：Node 数据/模型检查，及 GitHub Actions 中的生产浏览器 smoke。

## 内容维护与边界

[文明知识建设总清单](docs/knowledge/README.md) 为后续知识深化主线。每个领域独立维护清单和双语数据；保留稳定 ID，来源与模型假设分开维护。原始数据不依赖外部实时接口。底图为 Natural Earth 低分辨率历史副本，发行版本未核实、无南极洲及内洞；边界、参考位置和历史路径仅作示意。技术图不代表完整工程必要条件；产业产能与仿真系数为假设，非实测数据或预测。外部引用仅供主动查阅。

[V0.3 重构清单](docs/V0.3-refactor.md) · [R06 迁移记录](docs/R06-release.md) · [V0.2 历史基线](docs/V0.2-roadmap.md)。
