# 变更日志

格式遵循「版本 / 日期 / 改动」三要素。术语变更一律标注旧词→新词，便于下游映射层对齐。

## 0.8.0 — 2026-11-30

**术语统一（破坏性命名变更，仅涉及中文表述，判定键名不变）**

- 「卡存」→「卡住」
- 「通塞」→「淤塞」

依据：`VALUES.md` 早期版本已使用「淤塞」（「对淤塞者/卡住盘」），README 与源码注释中的「通塞」属笔误。判定键 `era.stagnant` 与英文 `stagnant` 保持不变，键名稳定性不受影响。

**对外可见结构**

- README 新增「这是什么」章节，置于哲学论述之前：一句话定义、形态、依赖、三条接入路径。
- README 新增「MCP 接入」章节，含客户端配置片段与五个工具的调用场景说明。
- README 安装段删除「发布后可用；当前为源码引入」——该表述已过期，会让人误判包不可用。
- README 中「零依赖」修正为核心库零依赖，MCP server 依赖 MCP SDK 与 zod。
- 修正 `VALUES.md` 相对链接：`./VALUES.md` 在 npm 页面失效，改为 GitHub 绝对地址。
- 新增 `CHANGELOG.md` 与 `KEYS.md`。

**工程**

- 新增 `src/index.d.ts` 类型声明，`types` 与 `exports.types` 指向之。
- `package.json` 补 `repository` / `homepage` / `bugs`：此前三项缺失，导致包与源码仓库之间无可解析的关联。
- `keywords` 增补 `mcp` / `mcp-server` / `model-context-protocol` / `ai-agent` / `llm-tools` 等检索词。
- MCP server 版本号改为从 `package.json` 读取，修正此前写死为 `0.5.0` 的偏差。

**规范站点**

- 体系规范全文上线 `https://docs.mingjing.me/`，含术语表、判定轴、判定键、引用规范与结构化数据；`llms.txt`、`robots.txt`、`sitemap.xml`、`keys.json` 同步发布。

## 0.7.1 — 2026-11-29

- 价值观补记：AI 征用逻辑与节能时代。

## 0.7.0 — 2026-11-29

- 灰土三部曲 · 流年注记层（2024–2037 逐年注记与窗口标记）定稿。

## 0.6.0 — 2026-11-28

- 意义观照轴（定风波层）并入判定输出。

## 0.5.0 — 2026-11-25

- 新增 MCP server 入口（`bin: shiyun-engine`），暴露五个只读工具。

## 0.4.1 — 2026-11-24

- 首个可用版本：三元九运机制、供需模型、喜用叠加判定。
