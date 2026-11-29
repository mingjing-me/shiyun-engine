# 判定键清单（keys）

引擎只输出键，不输出文案。集成方按本表把键映射为自身体系的语言。

> 说明：以下为 README 可提取的全部键，**需与 src/index.js 实际输出逐一核对补全**。
> 每个键必须同时具备三样：稳定字符串、一句定义、以及「什么情况下会出现」。
> 键名一旦发布即不可改，只能新增或标记 deprecated，否则下游映射层会静默错位。

## 时代层

| 键 | 含义 | 出现条件 |
|---|---|---|
| `era.needs-earth` | 盘需土为用 | 八运判定的前提项 |
| `era.dry-overload` | 火炎土燥，燥气过载 | 寒暖为燥且火土占比高 |
| `era.stagnant` | 卡住第三态 | 能量不流通或喜忌不明 |

## 八运层

| 键 | 含义 | 出现条件 |
|---|---|---|
| `bayun.favored` | 得世 | 以土为主要喜用 |
| `bayun.fire-assisted` | 间接受惠 | 火为辅用，生土而不主事 |
| `bayun.buried` | 反埋 | 需土但火炎土燥，燥上加燥 |
| `bayun.propped` | 得世·扶立 | 需土而底下渗漏，好而不彻底 |
| `bayun.off` | 不济 | 身旺火土已壅，或不用土 |

## 九运层

| 键 | 含义 | 出现条件 |
|---|---|---|
| `jiuyun.fire-aux` | 火为辅用 | 寒局、需调候、身弱土主吃火——断小吉非大发 |
| `jiuyun.metal-water-main` | 金水得主场 | 金水为喜用 |
| `jiuyun.earth-bears-metal` | 土生金而非埋金 | 个人能拿得出的真东西出土 |
| `jiuyun.rescue` | 解燥得救 | 八运被埋者，九运金水解燥 |
| `jiuyun.supply-cut` | 供应断档 | 八运靠时代补缺者，九运土退 |
| `jiuyun.blocked` | 接不上 | 所供之神在盘而通路被烧断 |

## 意义观照轴

| 键 | 含义 | 出现条件 |
|---|---|---|
| `jiuyun.meaning-native` | 精神有根 | 印气足 / 食伤有气 / 空亡华盖重 / 卡住之盘 |
| `jiuyun.meaning-learning` | 需学下场 | 财官结构为主的八运舞台盘 |

## 集成方需自行提供的信号

以下不属引擎判定，由排盘层计算后作为入参传入：

- `flow.shuMu` 木疏 · `flow.xieJin` 金泄 · `flow.runShui` 水润
- `flow.blocked` 通路阻断 · `flow.metalWaterLinked` 金水是否连通
- `congGe.isCong` / `wangElement` / `joint`
- `hanNuan` 燥湿 · `isStrong`（土日主判淤塞时传 null）
