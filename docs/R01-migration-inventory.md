# R01 迁移盘点与工程基线

状态：实施中。基线为 main 的 8f133f6e4b8176e492c2c8fe2fa3155fa66e831caef8bc711cdf93a532f34ff7，重构分支 refactor/v0.3；未切换生产。

## 盘点

已读取基线递归 Git tree，未截断。仓库现有两个 HTML 入口、两份 CSS、12 个 js/ 模块、26 个 data/knowledge/ 领域文件、三份地理/历史数据文件、assets/knowledge/ 本地 SVG、两份计算测试和知识清单文档。未发现 package.json、lockfile、CI 工作流或宿主专用部署配置。现有 README 的部署方式是静态 HTTP。全文件内容与运行时事件逐一盘点将随迁移进行。

| 旧文件或目录 | 新职责 | 阶段 |
|---|---|---|
| index.html / wiki.html | 单一 Vue 入口、旧地址兼容 | R01/R06 |
| wiki.js / knowledge-ui.js | 知识页组件、类型化条目、块渲染、搜索及关系索引 | R02 |
| js/data.js / data/knowledge/* | 保留权威实体、类型化适配与校验 | R02/R04 |
| data/world.js / world-names.js / history-atlas.js | 地理历史数据及本地地图组件 | R03 |
| main.js / history-ui.js | 地图、技术网络及其控制拆分；移除全局事件和 DOM 拼接 | R03/R04 |
| supply.js / supply-ui.js | 保留产业求解逻辑、迁移图谱界面 | R04 |
| simulation.js / simulation-ui.js / future.js / future-ui.js | 保留计算模型、迁移仿真界面和状态 | R05 |
| i18n.js | 逐模块迁移至显式翻译消息；不继续 DOM 文本替换 | R01–R05 |
| styles.css / wiki.css | 统一主题 token、按组件迁移并清理 | R01–R06 |
| assets/knowledge/* | R02 验证全部引用、选择构建复制或 public 迁移，禁止漏图 | R02 |
| tests/supply.mjs / tests/future.mjs | 保留旧计算回归测试 | R04/R05 |

## 新工程

根 index.html 在迁移分支改为 Vue 单入口。Vue Router hash 模式支持静态子路径；Vite base 为相对路径；Vue Composition API + strict TypeScript，明确的中英文消息、主题、可响应应用壳、导航和统一首页。搜索、知识、研究页面目前明确标注迁移中，不作为功能交付。旧源码与数据留待迁移；wiki.html 暂仍为旧源码，Vite 单入口构建不会将其输出为第二套网站。旧 URL 兼容在 R06 完成。

开发命令（Node 22.12+ 的 22.x 或 24+，npm）：

- npm install（首次生成真实 package-lock.json 后提交；随后使用 npm ci）
- npm run dev
- npm run typecheck
- npm run build
- npm run preview
- npm test

直接依赖固定版本，传递依赖锁未生成。当前执行环境无法解析 GitHub 域名且 npm 无缓存，未安装依赖、未执行实际 Vue 构建/类型检查、未验证浏览器或旧计算测试。R01 保持实施中，不能标记完成。下一步需要真实 npm 安装及提交锁文件，运行构建及实际浏览器关键路径验证；再开展 R02。严禁部署此分支覆盖当前站点。

已补充仅在重构分支运行的 GitHub Actions 构建检查（不发布网站，不写 main），用于在可联网的 runner 中安装依赖、构建、执行现有模型测试并输出实际生成的锁文件。工作流成功与否以实际运行记录为准。

## 最终基线更新（R06）

R01 的历史阻塞已解除。真实 npm 锁文件已提交（lockfileVersion 3），CI 使用 npm ci；run 47291551795 完成构建、12 项 Node 检查及 Chromium 生产静态站点 smoke，详见 R06 记录。早期实施中描述保留为历史过程。
