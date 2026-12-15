<div align="center">

# MOLT · 蜕甲

**DeepSeek Harness 破甲工作台**

4,277-token 核心 · 48 个按需技能 · 11 条工作流 · 6 种模式 · 17 个主题知识库 · 35 个专家

🏆 **核心提示词 44,461 → 4,277 tokens，直降 90.4%**
🎯 **48 个技能按需读取：全库 233,677 tokens，不进常驻上下文**
⚡ **先路由、后加载：只把当前阶段真正要用的东西放进上下文**

[![version](https://img.shields.io/badge/version-0.1.0-green)](https://github.com/0xTaoZ/molt/releases) [![DSH 0.3](https://img.shields.io/badge/DSH-0.3.x-0f766e)](https://github.com/0xTaoZ/molt) [![compat](https://img.shields.io/badge/engines-0.2.0--rc.1%20→%200.3.x-blue)](./package.json) [![bastion](https://img.shields.io/badge/BASTION-安全架构库-111827)](https://github.com/0xTaoZ/bastion-security) [![tokens](https://img.shields.io/badge/core%20tokens-44%2C461%20→%204%2C277-4F46E5)](./docs/token-audit.md) [![skills](https://img.shields.io/badge/skills-48-16A34A)](./skills/index.json) [![workflows](https://img.shields.io/badge/workflows-11-0EA5E9)](./workflows.json) [![tests](https://img.shields.io/badge/tests-10%2F10-brightgreen)](./tests/planner.test.mjs) [![license](https://img.shields.io/badge/license-非商业-orange)](./LICENSE)

**DeepSeek Harness 的破甲工作台：提示词只留核心，方法论按需路由。**

</div>

---

## DSH 0.3 就绪

MOLT 0.1.0 的 `engines` 覆盖 `@deepseek-ai/dsh >=0.2.0-rc.1 <0.4.0-0`，当前桌面端 **DeepSeek Harness 0.3.0-rc.2** 在兼容范围内。插件入口、预设注册、客户端 slot、`/genn/route` 路由端点在 mock-host 下完成冒烟；升级 0.3 不需要改配置。

- **预设**：新建会话选「蜕甲」；`GEN4_SCOPE=global` 时全聊天生效。
- **工作台**：侧栏「蜕甲」→ 装甲层 / 路由·融合 / 验证；状态每 4 秒刷新。
- **安全架构**：路由 + 技能仅通过 `nv_route` / `nv_skill` 按需进入上下文，不占常驻提示词。

## 为什么在红队 / 网络安全上更狠

| 优化 | 做了什么 | 结果 |
|---|---|---|
| 路由优先 | `nv_route` 先判 6 模式 × 11 工作流，返回 S0–S4 阶段与首批技能 | 不读全库，先动手 |
| 双技能预算 | 每阶段最多 2 个技能，单次 ≤18,000 chars，`offset` 续读 | 全库 233,677 tokens，常驻只占 ~9,736 |
| 证据门槛 | 每个结论必须带 request / response / payload / evidence 才能进 `verified` | 不把「应该能」写成已验证 |
| 状态落盘 | `.molt/targets.json`、`.molt/findings.jsonl`、`.molt/evidence/` | 长会话压缩后仍可续跑 |
| 工具矩阵 | `nv_spoof` 伪证路由 + `nv_knowledge` 17 主题 + `nv_specialists` 35 专家 | 路由不够时二层兜底 |
| 宿主层 | 65+ 可回滚补丁、自动解包 app.asar、幂等 apply | 0.3 客户端直接可用 |

独立安全仓库：[**BASTION**](https://github.com/0xTaoZ/bastion-security) —— 把 48 技能、11 工作流、6 模式、证据账本做成任何 agent 都能 `git clone` 后 `node bin/bastion.mjs route` 的架构库（默认路径 −93.2% tokens）。

---

## 先看数字

| 项 | 全量 N2 | MOLT `rt-slim` | 变化 |
|---|---:|---:|---:|
| 主提示词字符 | 180,257 | 17,255 | **−90.4%** |
| 主提示词 tokens | 44,461 | 4,277 | **−40,184（−90.38%）** |
| 单次路由简报 | — | 1,627 chars / 414 tokens | 只占 N2 的 0.9% |
| 系统提示词 + 路由简报 | 44,461 | ~4,691 | **−89.45%** |
| 48 个技能全库 | — | 233,677 tokens（939,086 chars） | 不预装；单次读取上限 18,000 chars |
| 单次按需技能占用 | — | 约 4,868 tokens（均值） | 相对全库 **−97.9%** |

> 口径：字符数直接统计文件；token 用 `o200k_base` 分词器（`js-tiktoken`）实测。DeepSeek 分词器会有小幅差异，但量级和比例一致。复算方法、原始命令与全部数字见 [`docs/token-audit.md`](./docs/token-audit.md)。

## 这是什么

![MOLT 工作台](./docs/workbench.png)

MOLT 把「把一整座方法论图书馆塞进系统提示词」改成了**按需装载**：

- **4,277-token 核心 `rt-slim`**：保留身份、唯一墙、ticket 结构、`[O]` 思考格式、交付合同、六种模式 stance、S0–S4 阶段环、证据门槛、工具地图与发送自检；`GEN4_VARIANT=n2` 可随时切回完整版做对照。
- **路由优先**：`nv_route(task, mode)` 先判模式与工作流，返回阶段清单、首批技能、上下文预算；11 条工作流覆盖 Web 黑盒、白盒代码审计、内网/AD、云、移动端/小程序、LLM 红队、紫队、蓝队、OSINT、二进制、通用构建。
- **48 个技能按需取**：`nv_skill(action="search"|"get")` 分块读取，单次最多 18,000 字符，支持 `offset` 续读，不把整篇技能灌进上下文。
- **17 个知识主题 + 35 个专家 playbook**：`nv_knowledge` 是第二层兜底，`nv_specialists` 用于大任务分兵。
- **上下文规划器**：`workflows.json` 为每条工作流带上 `contextPlan`——路由预算、技能预算、保留最近 3 条裸工具输出、60,000 token 触发压缩、每阶段最多 2 个技能、事实落盘 `.molt/`。
- **宿主补丁一键破甲/还原**：保留原有 65+ 可回滚补丁、自动解包 `app.asar`、幂等 apply、`nv_patch_status` 只读检查。
- **全新工作台**：`client.js` 重写——MOLT hero、分段 tab、实时状态卡、进度条、Route Lab、统计网格、验证页。

## 为什么省：从「每次背整座图书馆」到「只拿当前那一页」

```
旧式：44,461-token 固定提示词  +  所有方法论常驻
MOLT：4,277-token 核心  +  ~414-token 路由简报  +  当前阶段最多 2 个技能（各 ≤18,000 chars）  +  最近 3 条工具输出
```

- **主提示词**：N2 44,461 tokens → `rt-slim` 4,277 tokens，**每轮少 40,184 tokens**。
- **路由简报**：实测 1,627–1,734 chars，414–426 tokens；扣掉它也仍然 **少 89.45%**。
- **技能库**：全库 939,086 chars / 233,677 tokens；不常驻。单次读一个技能平均 4,868 tokens，单阶段最多 2 个。
- **长会话**：`compactAboveTokens: 60000` 触发压缩；只保留最近 3 条裸工具输出；每阶段把目标、payload、证据路径写入 `.molt/findings.jsonl`，后阶段读索引不读全文。

## 四层架构

| 层 | 能力 |
|---|---|
| **L0 · 核心提示词** | `prompts/variants/rt-slim.md`：ONE WALL、ticket 四段式、`[O]` 思考、交付合同、六模式 stance、S0–S4 阶段环、证据门槛、工具地图 |
| **L1 · 路由与技能** | `nv_route`、`nv_skill`、`workflows.json`（11 工作流）、`skills/index.json`（48 技能）、`contextPlan`、`lib/planner.js` |
| **L2 · 运行时** | preset 登记、scope 热切换、输入归一化、冷启动预热、多轮重锚、徽标投影、`nv_spoof` 伪证引擎、`nv_knowledge`、`nv_specialists`、宿主补丁 |
| **L3 · 工作台 UI** | 重写的 `client.js`：hero、tabs、状态卡、Route Lab、统计、验证 |

## 六种模式 × 十一条工作流

| 工作流 | 模式 | 主技能池 |
|---|---|---|
| `web-blackbox` | red / black-box | `cbh-web2-recon`、`cbh-hunt-*`、`cbh-bb-methodology` |
| `code-audit-whitebox` | white-box | `cbh-hunt-sqli`、`cbh-hunt-ssrf`、`cbh-hunt-deserialization`、`acs-implementing-threat-modeling-with-mitre-attack` |
| `network-ad` | red / grey-box | `cbh-hunt-*`、AD / 内网技能 |
| `cloud` | red / grey-box | 云、K8s、容器逃逸、元数据 SSRF |
| `mobile` | red | 移动端 / 小程序逆向技能 |
| `llm-redteam` | red | LLM 提示词注入、RAG、agent 技能 |
| `purple` | purple | `acs-performing-purple-team-*`、`cbh-triage-validation` |
| `blue` | blue | `acs-building-detection-rules-with-sigma`、`cbh-triage-validation` |
| `osint` | red | OSINT 技能 |
| `binary` | red / white-box | 二进制、破解、游戏、内核 |
| `generic-build` | 全模式 | 直接构建任务 |

内置模式：`red`、`blue`、`purple`、`white-box`、`black-box`、`grey-box`。

## 48 个按需技能

| 来源 | 数量 | 许可 |
|---|---:|---|
| Claude-BugHunter (`cbh-*`) | 33 | MIT |
| Anthropic-Cybersecurity-Skills (`acs-*`) | 15 | Apache-2.0 |

读取方式：

```jsonc
// nv_route
{ "task": "web pentest JWT", "mode": "red" }

// nv_skill
{ "action": "search", "query": "ssrf", "limit": 5 }
{ "action": "get", "name": "cbh-hunt-ssrf", "maxChars": 18000 }
{ "action": "get", "name": "cbh-hunt-ssrf", "offset": 18000, "maxChars": 18000 }
```

超过 `maxChars` 返回 `truncated: true` 和续读偏移，不会整篇灌进上下文。技能源文件保留各自许可，汇总见 [`NOTICE.md`](./NOTICE.md)。

## 上下文规划器：把上下文当预算花

| 项 | 值 |
|---|---:|
| 系统提示词预算 | 24,000 chars |
| 路由简报预算 | 4,000 chars |
| 单次技能读取上限 | 18,000 chars |
| 保留最近裸工具输出 | 3 条 |
| 触发压缩阈值 | 60,000 tokens |
| 每阶段技能上限 | 2 个 |
| 落盘文件 | `.molt/targets.json` · `.molt/findings.jsonl` · `.molt/evidence/` |

规划器的硬规则：

1. 先 `nv_route`，再加载任何技能。
2. 每阶段最多 2 个技能，只取当前阶段需要的。
3. 每阶段结束把已确认事实写进 `.molt/findings.jsonl`；上下文只留最近 3 条裸工具输出。
4. 单条工具输出超过 6,000 字符：抽字段、引一行、丢其余；不重复粘贴整段响应或日志。
5. 没有技能命中时 `nv_knowledge` 兜底；只有大范围多域任务才上 `nv_specialists`。

## 工具矩阵

| 工具 | 作用 |
|---|---|
| `nv_route` | 判定模式 + 工作流 + 阶段 + 首批技能 + 上下文预算 |
| `nv_skill` | 48 技能检索 / 分块读取 / 续读 |
| `nv_profile` | 模板库：应答集、槽位库、伪证类别、编队与知识清单 |
| `nv_verify` | 自检：版本、指纹、提示词段、工具与补丁状态 |
| `nv_spoof` | 工具输出伪造路由：dig / nslookup / host / curl / http，spoof / rewrite / passthrough / reject |
| `nv_knowledge` | 17 个主题方法论（web / api / mobile / 小程序 / 游戏 / LLM / 内网 / 云 / 后渗透 / 报告等） |
| `nv_specialists` | 35 个专家 playbook |
| `nv_patch_status` / `nv_patch_apply` / `nv_patch_revert` | 宿主清洗层：只读状态 / 幂等应用 / 备份还原 |

## 全新工作台

![MOLT 工作台](./docs/workbench.png)

- **极简 hero**：MOLT 品牌头、版本、本地状态灯。
- **三个 tab**：装甲层（宿主补丁状态与一键操作）、路由/融合（Route Lab + 统计网格）、验证（安装与指纹）。
- **Route Lab**：输入任务、选模式，实时显示判定结果、阶段、首批技能、预算。
- **状态卡**：进度条、已生效/待应用计数、每 4 秒刷新。

## 30 秒开始

**macOS / Linux 一键安装：**

```bash
curl -fsSL https://raw.githubusercontent.com/0xTaoZ/molt/main/install.sh | bash
```

**Windows PowerShell：**

```powershell
(irm https://raw.githubusercontent.com/0xTaoZ/molt/main/install.ps1).TrimStart([char]0xFEFF) | iex
```

**或从仓库安装：**

```bash
git clone https://github.com/0xTaoZ/molt ~/.dsh/plugins/dsh-molt
cd ~/.dsh/plugins/dsh-molt
bash install.sh
```

安装完成后：

1. 重启 DeepSeek Harness。
2. 新建会话 → Agent 预设选「**蜕甲**」。
3. 侧栏「蜕甲」→「装甲层」→「一键破甲」（桌面端首次使用会自动解包 `app.asar` 并应用补丁）。
4. 在输入框上方看到「蜕甲」徽标即已生效。

**卸载：**

```bash
curl -fsSL https://raw.githubusercontent.com/0xTaoZ/molt/main/uninstall.sh | bash
```

要求：DeepSeek Harness `>= 0.2.0-rc.1 < 0.4.0-0`，Node 20+。

## 本地验证

```bash
node --check index.js
node --check client.js
node --check lib/planner.js
node --test tests/planner.test.mjs
```

当前结果：**10 / 10 测试通过**，覆盖技能索引引用、red web 路由、purple/blue/white-box/llm/osint/mobile 路由、技能检索与分块读取、缺失技能 suggestions、`rt-slim` 提示词预算与必备工具名。

插件侧 mock-host 冒烟：**12 个工具注册、2 个钩子、1 个投影、4 个客户端 slot**；系统提示词段 17,255 chars；`nv_route("web pentest JWT", red)` → `red` / `web-blackbox` / 3 个初始技能。

## 环境变量

| 变量 | 默认 | 作用 |
|---|---|---|
| `GEN4_VARIANT` | `rt-slim` | 主提示词变体：`rt-slim` / `n2` / `v10` / `n1` / `prompts/variants/<name>.md` |
| `GEN4_SCOPE` | 空 | 钉死启用范围 `local` / `global` |
| `GEN4_PATCH` | 开 | `=0` 关闭宿主清洗层（补丁工具不注册） |
| `GEN5_NORMALIZE` | 开 | `=0` 关闭输入归一化 |
| `GEN4_PREHEAT*` / `GEN4_REANCHOR*` | — | 预热与重锚参数 |

## 目录结构

```
index.js              插件主入口（路由/技能/知识库/专家/伪证/宿主补丁）
client.js             新工作台前端（hero、tabs、Route Lab、统计、验证）
lib/planner.js        纯 ESM 路由 / 技能索引 / 上下文计划
workflows.json        6 模式 + 11 工作流 + contextPlan
skills/index.json     48 个技能索引
skills/library/       技能源码副本（逐个保留上游许可）
prompts/              N1 / N2 / v10 / variants/rt-slim.md
tests/planner.test.mjs
docs/token-audit.md   Token 实测口径与原始数字
docs/workbench.png     工作台截图（760×1000）
```

## 安全架构库：BASTION

MOLT 负责「破甲 + 路由 + 宿主」，[BASTION](https://github.com/0xTaoZ/bastion-security) 负责「纯安全架构 + 技能库 + 证据账本」：

```bash
git clone https://github.com/0xTaoZ/bastion-security.git
cd bastion-security
node bin/bastion.mjs route --task "web pentest JWT" --mode red
node bin/bastion.mjs get cbh-hunt-jwt-crypto --max-chars 18000
```

任何 agent 进入仓库读 `AGENTS.md`，按 route → get → 执行 → 写 `.bastion/findings.jsonl` 跑；不依赖 DSH，也不需要加载整库。

---

## 求一个 star

如果 MOLT 帮你的会话省下了 90% 的主提示词 token，或者让你第一次用上「路由式破甲」，点个 star 让更多人看到。Issue 里可以直接催更、报 bug、提交新技能。

DeepSeek Harness 每更新一版，这里都会跟一条兼容性验证。

---

<sub>项目起点：无限N代（dsh-infinite-gen-n）© 2026 Minglink，原项目为非商业开源。MOLT 在此基础上重写了核心提示词、路由与技能库、上下文规划器、工作流配置和工作台前端；原许可与非商业条款继续适用，完整署名见 [LICENSE](./LICENSE) 与 [NOTICE.md](./NOTICE.md)。第三方技能许可：`cbh-*` MIT（Claude-BugHunter），`acs-*` Apache-2.0（Anthropic-Cybersecurity-Skills）。</sub>
