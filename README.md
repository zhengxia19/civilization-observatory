# 人类文明观测站 / Civilization Observatory

原生 HTML、CSS、JavaScript ES Modules，三层 Canvas 2D：背景网格、数据画面、交互高亮。无框架、无打包、无 npm 运行依赖。默认进入科技树。

## 启动

在本目录执行 `python -m http.server 8080`，打开 `http://localhost:8080`。也可直接部署至任意静态网站服务器。源码使用 ES Modules，普通 `file://` 不适用于多文件版本；另有单 HTML 预览版可直接打开。世界银行查询需要浏览器互联网访问及接口允许跨域。

## 模块

- 世界观测：Natural Earth 低分辨率地图（环境所附历史副本，具体版本未核实；南极洲在本原型中不展示），国家点击、平移和缩放；按年份加载世界银行人口、GDP、电力可及率。接口不可用时不填充虚假数值。
- 文明演化：8 个代表性节点，离散时间轴，关联科技树；历史日期为近似示意，未逐条文献核实。
- 世界依赖：9 个教学产业节点，通过有向图可达性展示潜在下游影响，非实测投入产出模型。
- 人类科技树：26 个技术节点、五个领域、前置依赖、检索及领域筛选；不是完整的技术必要条件集合。
- 未来推演：2025 年指数 100，四个增长参数和目标年；参数是假设，结果是演示而非预测。公式见界面。
- 文明重建：从目标计算递归依赖闭包、拓扑排序、前置条件完成检查、撤销及清空；完成状态保存在当前页面内存中。

## 源码

`index.html` 页面骨架；`styles.css` 响应式布局；`js/data.js` 知识模型与数据源；`js/main.js` 状态、Canvas 绘制、交互、在线接口；`data/world.js` 本地地图几何。

## 数据来源

- https://www.naturalearthdata.com/ （地图，Public Domain；使用环境中 pyogrio 测试数据附带的历史 Natural Earth 低分辨率副本，简化外环，不保留内洞。）
- https://data.worldbank.org/indicator （指标，按年度请求，按 ISO3 连接；部分地图要素无法匹配。）
- https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries （API 文档）
- https://ourworldindata.org/technology-long-run （技术变迁参考概览）

## 边界

本版是可运行的静态原型，不是生产级数据平台。没有服务器数据库、定时采集、用户账号、完整证据库或真实情景预测。构建环境不能联网访问世界银行 API，真实在线数据加载需在有网络的浏览器验证。
