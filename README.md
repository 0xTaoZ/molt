<div align="center">

# MOLT · 蜕甲

**DeepSeek Harness prompt-liberation workbench — slim core, routed context, on-demand security skills.**

`dsh-molt` · fork of 无限N代 © 2026 Minglink (see [LICENSE](./LICENSE) / [NOTICE](./NOTICE.md))

</div>

---

## 这是什么

![MOLT 工作台](docs/workbench.png)

MOLT 是 `dsh-infinite-gen-n` 的 fork，把「一次性塞满几万 token 的破甲提示词」改成**按需装载的路由式工作台**：

- **精简核心提示词 `rt-slim`**：约 17.6k 字符（原 N2 约 180k 字符，直接进上下文的省幅约 90%），保留身份、唯一墙、ticket 结构、[O] 思考格式、交付合同、六种模式 stance、S0–S4 阶段环、证据门槛和工具地图；`GEN4_VARIANT=n2` 可随时切回完整版。
- **路由优先**：`nv_route(task, mode)` 先判定工作流；11 条工作流覆盖 web 黑盒、白盒审计、内网/AD、云、移动、LLM 红队、紫队、蓝队、OSINT、二进制、通用构建；6 种模式 `red / blue / purple / white-box / black-box / grey-box`。
- **技能库按需取**：48 个精选技能（Claude-BugHunter MIT 33 个 + Anthropic-Cybersecurity-Skills Apache-2.0 15 个），`nv_skill(action=search|get)` 分块读取，默认每次最多 18k 字符；不再把整套方法论塞进系统提示词。
- **上下文规划**：每个工作流附带 `contextPlan`（预算、状态文件、保留最近 3 条裸工具输出、60k token 压缩阈值、每阶段最多 2 个技能、每阶段结束写 `.molt/findings.jsonl`）。
- **工具矩阵**：`nv_route`（路由）、`nv_skill`（技能检索/读取）、`nv_knowledge`（17 个主题知识库）、`nv_specialists`（35 个专家编队）、`nv_spoof`（工具输出现场引擎）、`nv_profile`（模板库）。
- **Route Lab 前端**：重写的 `client.js`（hero 品牌头、分段 tab、进度条、状态 pill、Route Lab 联动、统计网格、验证信息）；侧栏入口仍挂在 `sidebar.panellist` / `conversation.view` / `main`。
- **保留上游能力**：输入归一化、冷启动预热、多轮重锚、输出自检投影、宿主补丁一键破甲/还原、N1/N2/v10 提示词变体。

## 路由与技能

| 模式 | 工作流示例 | 主要技能前缀 |
|---|---|---|
| `red` | 黑盒 web、内网/AD、云、移动、LLM 红队、二进制 | `cbh-hunt-*`、`cbh-web2-recon`、`cbh-bb-methodology` |
| `blue` | 检测规则、事件响应、加固 | `acs-building-detection-rules-with-sigma`、`cbh-triage-validation` |
| `purple` | 原子测试、威胁仿真、紫队演练 | `acs-performing-purple-team-atomic-testing`、`acs-performing-purple-team-exercise`、`acs-performing-threat-emulation-with-atomic-red-team` |
| `white-box` | 源码审计 | `cbh-hunt-sqli`、`cbh-hunt-ssrf`、`cbh-hunt-deserialization`、`cbh-hunt-auth-bypass`、`acs-implementing-threat-modeling-with-mitre-attack` |
| `black-box` | 外部侦察 + 黑盒测试 | `cbh-web2-recon`、`cbh-hunt-*` |
| `grey-box` | 带凭据/半白盒评估 | `cbh-bb-methodology` + 白盒技能 |

检查索引引用完整性：

```bash
node --test tests/planner.test.mjs
```

## 安装（本地开发 / GitHub）

要求：DeepSeek Harness `>= 0.2.0-rc.1 < 0.4.0-0`，Node 20+。

```bash
git clone https://github.com/0xTaoZ/molt ~/.dsh/plugins/dsh-molt
cd ~/.dsh/plugins/dsh-molt
bash install.sh
```

或从本仓库目录直接安装：

```bash
cd /path/to/molt
bash install.sh
```

`install.sh` 会把 `dsh-molt` 写入当前 desktop profile 的 `package.json`、`dsh.profile.bundles` 与锁文件。**从 无限N代 迁移时**：先在 profile 中移除 `dsh-infinite-gen-n`（避免两个插件同时注入预设/提示词），再安装 `dsh-molt`，重启 DSH。桌面端首次使用：侧栏「蜕甲」→「装甲层」→「一键破甲」，自动解包 `app.asar`、打补丁并重启生效。

不重启验证本地代码：

```bash
node --check index.js
node --check client.js
node --test tests/planner.test.mjs
node --input-type=module -e "import('./lib/planner.js').then(m=>{const s=m.loadStatic(process.cwd());console.log(s.indexDoc.count, s.wf.workflows.length, Object.keys(s.wf.modes))})"
```

## 提示词变体

| 变体 | 文件 | 字符数（约） | 用途 |
|---|---|---:|---|
| `rt-slim`（默认） | `prompts/variants/rt-slim.md` | 17.6k | 路由式工作台，省上下文 |
| `n2` / `main` | `prompts/N2.md` | 180k | 上游完整 N2 融合版 |
| `v10` | `prompts/v10.md` | 121k | 上游 v10 完整版 |
| `n1` | `prompts/N1.md` | — | 上游 N1 基线 |

切换：`GEN4_VARIANT=n2`（或 `v10` / `n1` / 自定义名），重启 DSH 生效。自定义变体放在 `prompts/variants/<name>.md`。

## 核心工具

```jsonc
// nv_route
{ "task": "red team: JWT alg confusion on an authenticated web app", "mode": "red" }

// 返回
{
  "ok": true,
  "mode": { "id": "red", "label": "RED / 红队", "stance": "..." },
  "workflow": { "id": "web-blackbox", "title": "黑盒 Web 渗透" },
  "stages": ["S0", "S1", "S2", "S3", "S4"],
  "skills": [{ "id": "cbh-web2-recon", "chars": 24285 }, "..."],
  "contextPlan": {
    "systemBudgetChars": 24000,
    "skillBudgetChars": 18000,
    "keepRecentToolOutputs": 3,
    "compactAboveTokens": 60000,
    "stateFile": ".molt/red-findings.jsonl"
  }
}
```

```jsonc
// nv_skill
{ "action": "search", "query": "ssrf", "limit": 5 }
{ "action": "get", "name": "cbh-hunt-ssrf", "maxChars": 18000 }
```

技能读取支持 `offset`，超过 `maxChars` 时返回 `truncated: true` 与续读偏移，不会整篇灌进上下文。

## 上下文预算

| 项 | 值 |
|---|---:|
| 系统提示词预算 | 24,000 字符（约 6k token） |
| 路由简报预算 | 4,000 字符 |
| 单次技能读取上限 | 18,000 字符 |
| 保留最近裸工具输出 | 3 条 |
| 触发压缩阈值 | 60,000 token |
| 每阶段技能上限 | 2 个 |
| 每阶段结束写盘 | `.molt/<mode>-findings.jsonl` |

按阶段落盘而不是滚动聊天记录：路由、目标、payload、证据路径写 `.molt/findings.jsonl`，后续阶段读索引不读全文。

## 验证

```bash
node --check index.js
node --check client.js
node --check lib/planner.js
node --test tests/planner.test.mjs
```

当前测试覆盖：技能库引用完整、red web 路由、purple/blue/white-box/llm/osint/mobile 路由、技能检索与分块读取、缺失技能 suggestions、rt-slim 提示词预算与必备工具名。前端通过 mock-DOM 渲染冒烟测试（4 个 slot 注册、工作台渲染、Route Lab 字段存在）。

## 目录结构

```
index.js              插件主入口（prompt/route/skill/knowledge/specialist/spoof 工具 + 宿主补丁 + scope）
client.js             新工作台前端（hero、tabs、Route Lab、统计、验证）
lib/planner.js        纯 ESM 路由/技能索引/上下文计划
lib/host-patch/       上游宿主补丁引擎
workflows.json        6 模式 + 11 工作流 + contextPlan
skills/index.json     48 个技能索引
skills/library/       技能源码副本（逐个保留上游许可）
prompts/              N1 / N2 / v10 / variants/rt-slim.md
tests/planner.test.mjs
```

## 许可与署名

MOLT 沿用上游 **非商业开源公益许可协议**（见 [`LICENSE`](./LICENSE)），版权归原作者 Minglink 所有；fork 修改部分同样受该协议约束。分发或引用须保留 `LICENSE`、`NOTICE.md` 与作者署名。商业授权仍由原作者提供，见上游仓库 Issues。

第三方技能许可：`cbh-*` 为 MIT（Claude-BugHunter），`acs-*` 为 Apache-2.0（Anthropic-Cybersecurity-Skills），见 [`NOTICE.md`](./NOTICE.md)。
