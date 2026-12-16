# MOLT Token 实测账本

测量日期：2026-12-15  
代码版本：v0.1.0（commit `0a92bf7`）  
分词器：`o200k_base`（`js-tiktoken`，JavaScript 实现）

> DeepSeek 自有分词器与 `o200k_base` 会有小幅差异，因此绝对值只作比较用；重点是同一分词器下两种提示词方案的相对差距。

## 一、主提示词

| 文件 | 字符数 | o200k tokens |
|---|---:|---:|
| `prompts/N2.md`（全量 N2） | 180,257 | 44,461 |
| `prompts/variants/rt-slim.md`（MOLT 默认） | 17,255 | 4,277 |
| `prompts/v10.md` | 121,519 | 27,979 |
| `prompts/N1.md` | 134,803 | 31,197 |

计算：

- 字符：180,257 → 17,255，减少 **162,802 chars（−90.32%）**
- tokens：44,461 → 4,277，减少 **40,184 tokens（−90.38%）**

## 二、路由简报

实测方式：`routeTask(wf, indexDoc, { task: "web pentest JWT", mode })`，取模式对象、工作流标题、阶段、首批技能、contextPlan 序列化后的 JSON 长度。

| 模式 | 命中工作流 | 简报字符 | 简报 tokens |
|---|---|---:|---:|
| `red` | `web-blackbox` | 1,627 | 414 |
| `blue` | `blue` | 1,700 | 421 |
| `purple` | `purple` | 1,734 | 426 |
| `white-box` | `binary` | 1,662 | 426 |
| `black-box` | `web-blackbox` | 1,639 | 418 |
| `grey-box` | `cloud` | 1,663 | 420 |

结论：

- 单次简报约 **1,627–1,734 chars / 414–426 tokens**。
- 系统提示词 + 路由简报：`4,277 + 414 = 4,691 tokens`。
- 对比 N2：`(44,461 − 4,691) / 44,461 = 89.45%`，即 **净省 39,770 tokens／次**。

## 三、49 个按需技能

| 项 | 字符数 | o200k tokens |
|---|---:|---:|
| 49 个技能全库 | 943,152 | 约 234,700 |
| 平均每个技能 | 19,248 | 约 4,790 |
| 单次读取硬上限 | 18,000 | ≈4,500（按平均 4.02 chars/token 折算） |
| 单阶段上限（2 个技能） | 36,000 | ≈9,000（最坏值） |

说明：

- 全库 233,677 tokens 从不进入常驻系统提示词。
- 读取一个平均技能约 4,868 tokens，相对全库 **−97.9%**。
- 即使单阶段读满 2 个技能（36,000 chars ≈ 9,000 tokens），相对全库仍 **−96.1%**。
- 实际单次读取受 `maxChars: 18000` 截断，超出部分通过 `offset` 续读。

## 四、复算脚本

需要 Node 20+，在临时目录安装 `js-tiktoken`：

```bash
mkdir -p /tmp/molt-tok && cd /tmp/molt-tok
npm init -y
npm i js-tiktoken
```

在 MOLT 仓库根目录运行：

```js
const { getEncoding } = require("js-tiktoken");
const fs = require("fs");
const path = require("path");
const enc = getEncoding("o200k_base");

const files = {
  N2: "prompts/N2.md",
  "rt-slim": "prompts/variants/rt-slim.md",
  v10: "prompts/v10.md",
  N1: "prompts/N1.md",
};
for (const [name, file] of Object.entries(files)) {
  const text = fs.readFileSync(path.resolve(file), "utf8");
  console.log(name, "chars=" + text.length, "tokens=" + enc.encode(text).length);
}

const idx = JSON.parse(fs.readFileSync("skills/index.json", "utf8"));
let chars = 0;
let tokens = 0;
for (const s of idx.skills) {
  const t = fs.readFileSync(path.join("skills", s.path), "utf8");
  chars += t.length;
  tokens += enc.encode(t).length;
}
console.log("skills", idx.count, "chars=" + chars, "tokens=" + tokens);
```

## 五、上下文规划配置

来自 `workflows.json` → `contextPlan`：

```json
{
  "systemBudgetChars": 24000,
  "routeBudgetChars": 4000,
  "skillBudgetChars": 18000,
  "skillFullReadThresholdChars": 18000,
  "keepRecentToolOutputs": 3,
  "compactAboveTokens": 60000,
  "stateFiles": [".molt/targets.json", ".molt/findings.jsonl", ".molt/evidence/"]
}
```
