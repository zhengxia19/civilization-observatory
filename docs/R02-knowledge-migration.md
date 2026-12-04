# R02 知识与检索迁移

状态：源码已实施，未构建验收。26 个领域继续直接导入原 data/knowledge/*.js，不复制或改写正文；原 SVG 保留，Vite 通过 import.meta.glob 构建本地图片。原有条目、类型、工艺流程、结构化表格（含嵌套单元格）、公式、图示、引用、路线条件、关联和反向引用由 Vue 组件渲染，不使用 v-html。引用优先解析所在领域，兼容原共享来源。未记录复核日期的条目不人为补日期。

统一 catalog 提供知识、领域、技术、产业、地点、历史记录的搜索；技术英文使用现有翻译字典（暂时抽取为数据，不执行旧 DOM 翻译）。后续 R03/R04 接入 place/event/node 参数定位，当前搜索结果的研究页面明确标注迁移中。支持类型过滤、结果分页、站内 RouterLink、章节查询参数、双语切换。检索正文包括表格及条件；结果摘要为已有首节正文，不生成未经核实的描述。

新增 tests/catalog.mjs 用于检查领域、ID、双语、来源、图示、模型关联及检索；尚未实际运行。旧知识与计算源码不删除，R06 清理。R01 的 Actions run 47248372259 在 checkout 时失败，错误为 couldn't find remote ref 74c0130...，未执行 npm。调整 checkout 为分支 ref，增加 SHA 一致性检查；若仍失败需解决 GitHub 检出问题，不得跳过校验。依赖锁及浏览器验证仍未完成。

## 远程核查

按 3 批逐个读取、解析全部 26 个原始领域文件，实际词条数为 90 + 95 + 86 = 271。各批次 ID 无重复；章节标题和正文均有两种语言字段；所有章节引用在本领域来源字典中均存在；未发现 table、formula、diagram、figure 以外的块类型。迁移前后 Git tree（均未截断）对照：data/、assets/、js/ 共 149 个 blob 路径和 SHA 完全一致，包括 26 个领域文件和 108 个图示文件。此为远程静态核查，不代表 Vue 渲染或全部关系测试通过。

Actions run 47249071587 再次在 checkout 阶段失败，实际错误为 mismatched algorithms: client sha1; server sha256。调整为显式 git init --object-format（按事件 SHA 长度判断）、抓取事件分支并核对实际 HEAD 等于事件 SHA，避免默认 checkout 初始化 SHA-1 仓库。该修正尚需真实 CI 验证，R01/R02 仍不得标记通过构建。
