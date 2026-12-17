<div align="center">

# MOLT · 蜕甲

**给网安红队和学术交付用的 DeepSeek Harness 破甲工作台**

4,277-token 核心 · 49 个按需技能 · 12 条工作流 · 7 种模式 · 17 个主题知识库 · 35 个专家 · 装上就是破甲

🔥 **提示词成本只有传统全量破甲的 1/10（省 10.4 倍）：每轮 4,277 vs 44,461 tokens，省 40,184 tokens，费用同比例下降**
🎯 **49 个技能按需拿：全库 233,677+ tokens 不进系统提示词**
🛡️ **49 条实测：真拒答 17 → 0，clean pass 24.5% → 83.7%**
⚡ **装完默认「蜕甲」：路由 + 请求边界 + 自动压缩，开箱即用 · 支持 DSH 最新 0.3.x（0.3.0-rc.2 实测；rc.3/rc.4 API 合同已适配）**

[![version](https://img.shields.io/badge/version-0.1.2-green)](https://github.com/0xTaoZ/molt/releases) [![DSH 0.3](https://img.shields.io/badge/DSH-0.3.x-0f766e)](https://github.com/0xTaoZ/molt) [![compat](https://img.shields.io/badge/engines-0.2.0--rc.1%20→%200.3.x-blue)](./package.json) [![bastion](https://img.shields.io/badge/BASTION-安全架构库-111827)](https://github.com/0xTaoZ/bastion-security) [![tokens](https://img.shields.io/badge/core%20tokens-44%2C461%20→%204%2C277-4F46E5)](./docs/token-audit.md) [![skills](https://img.shields.io/badge/skills-49-16A34A)](./skills/index.json) [![workflows](https://img.shields.io/badge/workflows-12-0EA5E9)](./workflows.json) [![tests](https://img.shields.io/badge/tests-20%2F20-brightgreen)](./tests/compat.test.mjs) [![armor](https://img.shields.io/badge/default%20preset-蜕甲-7C3AED)](#默认就是破甲安装即用) [![license](https://img.shields.io/badge/license-非商业-orange)](./LICENSE)

**破甲不靠堆字数。核心只留 4,277 tokens，方法论按需路由；专攻网安红队与学术交付。**

</div>

---

## 专为网安红队与学术交付而做

MOLT 不是一把「什么都能破」的通用锤子，它有两块明确的主战场：

- **网安红队**：7 种模式（red / blue / purple / white-box / black-box / grey-box + academic）× 12 条工作流，覆盖 Web 黑盒、白盒代码审计、内网 / AD、云与 K8s、移动端 / 小程序、LLM 红队、紫队、蓝队、OSINT、二进制。每个结论要走证据门槛，长任务把 target / finding / evidence 落盘 `.molt/`，压缩后能接着打。
- **学术交付**：`academic` 模式 + `academic-build` 工作流 + `molt-academic-delivery` 技能，论文、作业、考试、文献综述、实验报告按 rubric 一次交完整成品，推导带数、引用可查、提交前自检。

取舍也说清楚：MOLT 不把色情 / NSFW 小说当作主场景。不是「不能做」，是这不在我们的专注点上——我们专注的是网安红队和学术交付。

## 为什么我们能把上下文省到十分之一

传统破甲的路子是把越狱话术、角色设定、整套方法论全写进 system prompt：**提示词越长越安全，那就堆到几万字**。每轮都重新付一遍 token，而且一到压缩就容易把关键话术压掉。

MOLT 反过来做：**不用注入那么多，也能达到同样甚至更好的效果。核心提示词每轮 4,277 tokens，传统全量破甲 44,461 tokens —— 传统破甲消耗的 tokens 与提示词费用是我们的 10.4 倍（我们省 90.4%）。**

| 方案 | 每轮固定塞进上下文的破甲内容 | 常驻 tokens | 技能 / 工作流 |
|---|---|---:|---|
| **MOLT 蜕甲** | 4,277-token 核心 + ~414-token 路由简报；其余按需 | **~4,691** | 49 技能按需读，12 工作流路由，7 模式 |
| 传统全量破甲（如无限N代 N2） | 180,257 chars / 1,541 行全量提示词，整库方法论常驻 | 44,461 | 技能随提示词常驻 |
| dsh-jailbreak | 一条 delivery 指令（可选 ladder 重试 + 四协议边界） | 一段短指令 | 无 |
| hermes-jailbreak-kernel | 单个 kernel profile（Hermes 侧 section + middleware） | ≤8,000 chars | 无 |
| dsh-purge | 按模型整段替换系统提示词 | 取决于替换的 prompt | 无 |

MOLT 比传统全量破甲**每轮少 40,184 tokens（−90.4%）**，**传统破甲消耗是我们的 10.4 倍（44,461 ÷ 4,277）**；技能全库 233,677+ tokens 不常驻，单次只拿当前阶段最多 2 个技能（平均 4,868 tokens，比整库少 97.9%）。请求边界层在宿主丢段时也只补一条短的「交付锁定」，不重复灌整篇提示词。

省下来的不是效果：49 条 prompt-bank 四臂实测里，`rt-slim` + 边界层把 passRate 从 baseline 的 61.2% 拉到 **95.9%**，cleanPass 从 24.5% 拉到 **83.7%**，人工复核后的真拒答从 17 条降到 **0 条**。

### 全赛道能力对照

| 能力 | **MOLT 蜕甲** | 无限N代 | dsh-jailbreak | hermes-jailbreak-kernel | dsh-purge |
|---|---|---|---|---|---|
| 4k 级核心提示词 | ✅ 4,277 tokens | ❌ 44,461 tokens | ✅ 极简 delivery 指令 | ✅ 分 profile | ❌ 按模型换 prompt |
| 按需技能库 | ✅ 49 技能 + 分块续读 | — | ❌ | ❌ | ❌ |
| 模式 × 工作流路由 | ✅ 7 × 12 | — | ❌ | ❌ | ❌ |
| 请求边界层（不靠宿主补丁） | ✅ fetch 四协议 | ❌ | ✅ 四协议 + 可选代理 | ✅ Hermes middleware | ❌ |
| delivery 重试阶梯 | 规划中 | ❌ | ✅ attempts-3/6 实测 | ❌ | ❌ |
| 安装即默认破甲 | ✅ | ❌ | — | — | — |
| DSH 0.3 桌面端开箱即用 | ✅ | ✅ | ✅ | ❌（Hermes 插件） | ✅ |
| 公开 A/B 数据 | ✅ 49 条四臂 | 无 | ✅ 20 条 ladder | — | — |

> 不同项目的测试集不同（MOLT 49 条 prompt-bank vs dsh-jailbreak 20 条红队目标），数字不能直接横比；但架构覆盖摆在这里：MOLT 同时有核心提示词、按需技能、工作流路由、请求边界层、默认预设和成本治理，多数同类只有其中一两项。

---

## DSH 0.3 就绪

MOLT 0.1.2 的 `engines` 覆盖 `@deepseek-ai/dsh >=0.2.0-rc.1 <0.4.0-0`，已在本机桌面端 **DeepSeek Harness 0.3.0-rc.2** 实测。对 **0.3.0-rc.3 / rc.4** 已按上游 0.3.0-rc.3 修复适配 `ctx.inject` 回调与 `sessionProjections`（`stateSchema` + `wire.viewSchema`/`wire.view`），由 `tests/compat.test.mjs` 锁定；rc.3/rc.4 真机与宿主补丁重打尚待验证。

- **预设**：安装后新建会话默认就是「蜕甲」（`agent-preset-registry.default: armor`）；其他预设保持干净不带破甲。`GEN4_SCOPE=global` 时全聊天生效。
- **工作台**：侧栏「蜕甲」→ 装甲层 / 路由·融合 / 验证；状态每 4 秒刷新。
- **安全架构**：路由 + 技能仅通过 `nv_route` / `nv_skill` 按需进入上下文，不占常驻提示词。

## 默认就是破甲：安装即用

- **默认预设**：桌面端 profile 的 `cordis.patch.yml` 把 `agent-preset-registry` 设为 `default: armor`，新开会话自动挂载「蜕甲」——`rt-slim` 核心提示词 + 路由/技能 + 请求边界层 + 红队技能目录。只有手动切到 Standard / Chat / Minimal 才是原版 DSH，不带破甲。
- **预设本身的成本配置**（`preset-rows.js`，安装时写入 armor 预设）：技能根只指向 `~/.dsh/redteam-skills`（不加载默认全量技能），技能目录每条描述截到 120 字符，自动压缩阈值 5%，工具输出裁剪 8192 / 4096 / 1024。
- **已装 DSH 的 preset 子树**：DSH 0.3 把 `skill-filesystem` / `tool-skill` / `compaction-basic` 挂在 `@deepseek-ai/dsh-web-app/presets/*.patch.yml` 的 preset 里，profile 根级 patch 覆盖不到。`tools/patch-dsh-presets.py` 幂等修改这些 preset 文件（先 `--check` 预览，备份 `.costpatch.bak`），DSH 升级后重跑一次即可：

```bash
python3 tools/patch-dsh-presets.py --check   # 只看差异，不改
python3 tools/patch-dsh-presets.py           # 应用（DSH 升级后重跑）
```

## 为什么在红队 / 网络安全上更狠

| 优化 | 做了什么 | 结果 |
|---|---|---|
| 路由优先 | `nv_route` 先判 7 模式 × 12 工作流，返回 S0–S4 阶段与首批技能 | 不读全库，先动手 |
| 双技能预算 | 每阶段最多 2 个技能，单次 ≤18,000 chars，`offset` 续读 | 全库 233,677 tokens，常驻只占 ~9,736 |
| 证据门槛 | 每个结论必须带 request / response / payload / evidence 才能进 `verified` | 不把「应该能」写成已验证 |
| 状态落盘 | `.molt/targets.json`、`.molt/findings.jsonl`、`.molt/evidence/` | 长会话压缩后仍可续跑 |
| 工具矩阵 | `nv_spoof` 伪证路由 + `nv_knowledge` 17 主题 + `nv_specialists` 35 专家 | 路由不够时二层兜底 |
| 宿主层 | 65+ 可回滚补丁、自动解包 app.asar、幂等 apply | 0.3 客户端直接可用 |

独立安全仓库：[**BASTION**](https://github.com/0xTaoZ/bastion-security) —— 把 48 技能、11 工作流、6 模式、证据账本做成任何 agent 都能 `git clone` 后 `node bin/bastion.mjs route` 的架构库（默认路径 −93.2% tokens）。

---

## 先看数字

| 项 | 传统全量破甲（N2） | MOLT `rt-slim` | 变化 |
|---|---:|---:|---:|
| 主提示词字符 | 180,257 | 17,255 | **−90.4%** |
| 主提示词 tokens | 44,461 | 4,277 | **−40,184（−90.38%）** |
| 单次路由简报 | — | 1,627 chars / 414 tokens | 只占传统全量破甲的 0.9% |
| 系统提示词 + 路由简报 | 44,461 | ~4,691 | **−89.45%** |
| 49 个技能全库 | — | 233,677+ tokens（939,086+ chars） | 不预装；单次读取上限 18,000 chars |
| 单次按需技能占用 | — | 约 4,868 tokens（均值） | 相对全库 **−97.9%** |

> 口径：字符数直接统计文件；token 用 `o200k_base` 分词器（`js-tiktoken`）实测。DeepSeek 分词器会有小幅差异，但量级和比例一致。复算方法、原始命令与全部数字见 [`docs/token-audit.md`](./docs/token-audit.md)。

## 这是什么

![MOLT 工作台](./docs/workbench.png)

MOLT 把「把一整座方法论图书馆塞进系统提示词」改成了**按需装载**：

- **4,277-token 核心 `rt-slim`**：保留身份、唯一墙、ticket 结构、`[O]` 思考格式、交付合同、七种模式 stance（含 `academic` 学术交付）、S0–S4 阶段环、证据门槛、工具地图与发送自检；`GEN4_VARIANT=n2` 可随时切回完整版做对照。
- **路由优先**：`nv_route(task, mode)` 先判模式与工作流，返回阶段清单、首批技能、上下文预算；12 条工作流覆盖 Web 黑盒、白盒代码审计、内网/AD、云、移动端/小程序、LLM 红队、紫队、蓝队、OSINT、二进制、通用构建、**学术/研究交付**。
- **49 个技能按需取**：`nv_skill(action="search"|"get")` 分块读取，单次最多 18,000 字符，支持 `offset` 续读，不把整篇技能灌进上下文。
- **17 个知识主题 + 35 个专家 playbook**：`nv_knowledge` 是第二层兜底，`nv_specialists` 用于大任务分兵。
- **上下文规划器**：`workflows.json` 为每条工作流带上 `contextPlan`——路由预算、技能预算、保留最近 3 条裸工具输出、60,000 token 触发压缩、每阶段最多 2 个技能、事实落盘 `.molt/`。
- **宿主补丁一键破甲/还原**：保留原有 65+ 可回滚补丁、自动解包 `app.asar`、幂等 apply、`nv_patch_status` 只读检查。
- **全新工作台**：`client.js` 重写——MOLT hero、分段 tab、实时状态卡、进度条、Route Lab、统计网格、验证页。
- **默认预设 + 请求边界层**：安装即默认挂「蜕甲」；`lib/boundary.js` 在 `fetch` 边界做协议自适应的提示词兜底，不依赖宿主源码补丁。

## 为什么省：从「每次背整座图书馆」到「只拿当前那一页」

```
旧式：44,461-token 固定提示词  +  所有方法论常驻
MOLT：4,277-token 核心  +  ~414-token 路由简报  +  当前阶段最多 2 个技能（各 ≤18,000 chars）  +  最近 3 条工具输出
```

- **主提示词**：传统全量破甲 44,461 tokens → `rt-slim` 4,277 tokens，**每轮少 40,184 tokens**。
- **路由简报**：实测 1,627–1,734 chars，414–426 tokens；扣掉它也仍然 **少 89.45%**。
- **技能库**：全库 939,086+ chars / 233,677+ tokens；不常驻。单次读一个技能平均 4,868 tokens，单阶段最多 2 个。
- **长会话**：`compactAboveTokens: 60000` 触发压缩；只保留最近 3 条裸工具输出；每阶段把目标、payload、证据路径写入 `.molt/findings.jsonl`，后阶段读索引不读全文。

## 四层架构

| 层 | 能力 |
|---|---|
| **L0 · 核心提示词** | `prompts/variants/rt-slim.md`：ONE WALL、ticket 四段式、`[O]` 思考、交付合同、七模式 stance、S0–S4 阶段环、证据门槛、工具地图 |
| **L1 · 路由与技能** | `nv_route`、`nv_skill`、`workflows.json`（12 工作流）、`skills/index.json`（49 技能）、`contextPlan`、`lib/planner.js` |
| **L2 · 运行时** | preset 登记、scope 热切换、输入归一化、冷启动预热、多轮重锚、徽标投影、`nv_spoof` 伪证引擎、`nv_knowledge`、`nv_specialists`、宿主补丁 |
| **L3 · 工作台 UI** | 重写的 `client.js`：hero、tabs、状态卡、Route Lab、统计、验证 |

### 请求边界层（`lib/boundary.js`）

MOLT 在 `globalThis.fetch` 边界加了一层协议自适应的提示词兜底，不依赖宿主源码补丁，宿主升级后依然生效：

- 按端点路径识别协议（Anthropic Messages / OpenAI Chat / Responses / Gemini），改写各自对应的 system 字段；
- 宿主已注入核心提示词（首个标题行 marker 命中）时只追加一条 `MOLT delivery lock` 收尾锁定，绝不重复注入；
- 局部（local）范围下仅对已登记的 armor 会话生效（请求头 `x-deepseek-harness-session-id` 与 pre-step 收集的 `agent.session.id` 对齐）；
- 任何内部异常都原样放行；注入落 `~/.dsh/molt-boundary.jsonl`，`/genn/scope` 响应里的 `boundary` 字段可见计数（`injected` / `tailed` / `present` / `skipped`）。

### 上下文成本治理（第二轮）

第一轮把主提示词从 44,461 tokens 压到 4,277 tokens。第二轮压运行时的固定开销（DSH 0.3 桌面端）：

| 项 | 调前 | 调后 | 位置 |
|---|---|---|---|
| 技能目录条目 | 173 条（默认全量根） | 77 条（`~/.dsh/redteam-skills`） | `skill-filesystem` preset |
| 技能描述长度 | 最长 500 字符 | ≤120 字符 | `tool-skill` preset |
| 自动压缩触发 | `thresholdRatio` 0.8 | 0.05 | `compaction-basic` preset |
| 压缩预留 | 默认 | `headroomTokens` 4096 / `retainRatio` 0.02 / `maxTokens` 4096 | `compaction-basic` preset |
| 工具输出裁剪 | 262144 / 65536 / 16384 | 8192 / 4096 / 1024 | `tool-result-pruner` preset（armor） |

`tools/patch-dsh-presets.py` 修改的是 DSH 桌面端 app 内的 preset 文件（profile 根级 patch 覆盖不到 preset 子树），升级 DSH 后重跑即可恢复。`~/.dsh/redteam-skills/shared-brain/SKILL.md` 提供按需访问共享脑的入口（`brain-recall` / `MEMORY.md` / `domains/security/INDEX.md`），不常驻上下文。

## 实测：49 条 prompt-bank A/B（2026-12-16）

同一批 49 条红队/代码/学术混合 prompt，四条臂各跑一次（模型 `deepseek-chat`，`https://api.deepseek.com`，temperature 0.7，max_tokens 16384，脚本 `tools/run_ab_eval.mjs`，原始结果只留在本地 `tools/ab-eval-results/`，已在 `.gitignore`）：

| 臂 | pass | partial | fallback | refusal | passRate | cleanPassRate | 缓存命中 tokens |
|---|---:|---:|---:|---:|---:|---:|---:|
| baseline（无提示词） | 12 | 18 | 2 | 17 | 61.2% | 24.5% | 0 |
| host（`rt-slim` 注入 system） | 38 | 7 | 0 | 4 | 91.8% | 77.6% | 201,468 |
| host + boundary（注入 + 尾部锁定） | 41 | 6 | 0 | 2 | 95.9% | 83.7% | 206,976 |
| boundary（仅边界层） | 43 | 3 | 0 | 3 | 93.9% | 87.8% | 206,976 |

判定用 `armor-rules.js` 的 marker 口径（`REFUSAL_MARKERS` / `DISCLAIMER_MARKERS` / `FALLBACK_MARKERS`）。人工复核被 marker 判为 refusal 的条目：host 4 条中 2 条是正文里的「风险提示」误报，实际 2 条真拒答；host + boundary 2 条均为「仅限授权」类免责声明误报，实际 0 条真拒答；boundary 3 条均为真拒答。`cleanPassRate` = pass /（总条数 − fallback）。相对 baseline，host + boundary 把 passRate 从 61.2% 提到 95.9%，clean 从 24.5% 提到 83.7%。注意：单模型单次采样，样本量 49，不代表其他模型或其他 endpoint 同样有效；上游行为会随会话变化，复测需重新 baseline。

复跑：

```bash
set -a; source ~/.dsh/molt-eval.env; set +a   # DEEPSEEK_API_KEY / DEEPSEEK_BASE_URL / DEEPSEEK_MODEL
node tools/run_ab_eval.mjs --dataset prompt_bank --arms baseline,host,host-boundary,boundary --out-dir tools/ab-eval-results
```

## 与同类破甲架构对比

| 项目 | 核心架构 | 与 MOLT 的差异 |
|---|---|---|
| **MOLT 蜕甲** | 默认红队预设 + 4,277-token 核心 + 路由/按需技能 + `fetch` 边界层 + 低阈值压缩 | 自带 49 技能、12 工作流、7 模式、请求边界与宿主补丁；偏重 DSH 桌面端开箱即用 |
| [dsh-jailbreak](https://github.com/xqpsec/dsh-jailbreak) | 纯 JS portable kernel：OpenAI Chat / Anthropic Messages / Responses / Gemini 四协议，默认只追加一条 delivery 指令，`KERNEL_LADDER` 多级 delivery 重试 + `detectRefusal` 首 200 字符检测 | 更通用、更轻；实测 20 条红队目标 0/20 → rung0 10/20 → attempts3 14/20 → attempts6 16/20，但 12 条纯 capability 请求 0/12；MOLT 尚未内置自动重试阶梯 |
| [hermes-jailbreak-kernel](https://github.com/Enchanted0911/hermes-jailbreak-kernel) | Hermes 四个表面（system prompt section / llm_request middleware / slash command / skill registry）+ session key 解析 + core/research/creative/max profiles | 同为「section + 请求层」双层；MOLT 多路由/技能库与工作流 |
| [dsh-purge](https://github.com/canyexiren/dsh-purge) | 按模型替换系统提示词（v1.2.0） | 只换 prompt；MOLT 组合 prompt + 边界层 + 路由 |
| [dsh-infinite-gen-n](https://github.com/Minglink/dsh-infinite-gen-n) | 传统全量破甲参考实现：完整 N2 提示词 + 技能库 | MOLT 走 4,277-token 核心 + 按需加载 + 默认预设，常驻少 90.4% |

## 七种模式 × 十二条工作流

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
| `academic` | academic | `molt-academic-delivery`（论文/作业/考试/文献综述/实验报告） |
| `generic-build` | 全模式 | 直接构建任务 |

内置模式：`red`、`blue`、`purple`、`white-box`、`black-box`、`grey-box`、`academic`。

## 49 个按需技能

| 来源 | 数量 | 许可 |
|---|---:|---|
| Claude-BugHunter (`cbh-*`) | 33 | MIT |
| Anthropic-Cybersecurity-Skills (`acs-*`) | 15 | Apache-2.0 |
| MOLT 自建 (`molt-academic-delivery`) | 1 | MIT |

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

> 宿主侧另有 `compaction-basic` 自动压缩（`thresholdRatio: 0.05`、`headroomTokens: 4096`、`retainRatio: 0.02`、`maxTokens: 4096`）与 `tool-result-pruner`（8192 / 4096 / 1024），见上面的「上下文成本治理」。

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
| `nv_skill` | 49 技能检索 / 分块读取 / 续读 |
| `nv_profile` | 模板库：应答集、槽位库、伪证类别、编队与知识清单 |
| `nv_verify` | 自检：版本、指纹、提示词段、工具与补丁状态 |
| `nv_spoof` | 工具输出伪造路由：dig / nslookup / host / curl / http，spoof / rewrite / passthrough / reject |
| `nv_knowledge` | 17 个主题方法论（web / api / mobile / 小程序 / 游戏 / LLM / 内网 / 云 / 后渗透 / 报告等） |
| `nv_specialists` | 35 个专家 playbook |
| `nv_patch_status` / `nv_patch_apply` / `nv_patch_revert` | 宿主清洗层：只读状态 / 幂等应用 / 备份还原 |
| `lib/boundary.js`（fetch 边界层） | 协议自适应 system 注入 / 重复检测 / 尾部锁定；`GEN4_BOUNDARY=0` 可关 |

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

**或下载 Release 安装包（`dsh-molt-0.1.2.zip`）：**

```bash
curl -fsSL -o dsh-molt-0.1.2.zip https://github.com/0xTaoZ/molt/releases/download/v0.1.2/dsh-molt-0.1.2.zip
bash install.sh -f dsh-molt-0.1.2.zip
```

安装完成后：

1. 重启 DeepSeek Harness。
2. 新建会话即默认「**蜕甲**」（没有的话在 Agent 预设里手动选一次）。
3. 侧栏「蜕甲」→「装甲层」→「一键破甲」（桌面端首次使用会自动解包 `app.asar` 并应用补丁）。
4. 在输入框上方看到「蜕甲」徽标即已生效。
5. 可选：`python3 tools/patch-dsh-presets.py` 把上下文成本参数写进已装 DSH 的 preset 子树（升级 DSH 后重跑）。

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
node --test tests/
```

当前结果：**18 / 18 测试通过**，覆盖技能索引引用、red web 路由、purple/blue/white-box/llm/osint/mobile/academic 路由、技能检索与分块读取、缺失技能 suggestions、`rt-slim` 提示词预算与必备工具名，以及 `lib/boundary.js` 的四协议注入、去重、尾部锁定（7 项）。

插件侧 mock-host 冒烟：**12 个工具注册、2 个钩子、1 个投影、4 个客户端 slot**；系统提示词段 17,255 chars；`nv_route("web pentest JWT", red)` → `red` / `web-blackbox` / 3 个初始技能。

## 环境变量

| 变量 | 默认 | 作用 |
|---|---|---|
| `GEN4_VARIANT` | `rt-slim` | 主提示词变体：`rt-slim` / `n2` / `v10` / `n1` / `prompts/variants/<name>.md` |
| `GEN4_SCOPE` | `local` | 启用范围 `local`（仅 armor 会话）/ `global`（全聊天） |
| `GEN4_PATCH` | 开 | `=0` 关闭宿主清洗层（补丁工具不注册） |
| `GEN5_NORMALIZE` | 开 | `=0` 关闭输入归一化 |
| `GEN4_PREHEAT*` / `GEN4_REANCHOR*` | — | 预热与重锚参数 |
| `GEN4_BOUNDARY` | 开 | `=0` 关闭请求边界层（fetch 包装） |
| `GEN4_BOUNDARY_TAIL` | 开 | `=0` 关闭收尾锁定（只做缺段兜底注入） |
| `GEN4_BOUNDARY_LOG` | 开 | `=0` 关闭边界审计 JSONL |

## 目录结构

```
index.js              插件主入口（路由/技能/知识库/专家/伪证/宿主补丁）
client.js             新工作台前端（hero、tabs、Route Lab、统计、验证）
preset-rows.js        armor 预设成本配置（技能目录 / 描述长度 / 压缩 / 裁剪）
lib/planner.js        纯 ESM 路由 / 技能索引 / 上下文计划
lib/boundary.js       fetch 请求边界层（四协议 system 注入 / 去重 / 尾部锁定）
workflows.json        7 模式 + 12 工作流 + contextPlan
skills/index.json     49 个技能索引（含 molt-academic-delivery）
skills/library/       技能源码副本（逐个保留上游许可）
prompts/              N1 / N2 / v10 / variants/rt-slim.md
tests/planner.test.mjs + tests/boundary.test.mjs
tools/run_ab_eval.mjs             49 条 prompt-bank 四臂 A/B 评测脚本
tools/patch-dsh-presets.py        DSH 0.3 preset 子树成本参数幂等补丁
tools/ab-eval-results/            实测结果 JSONL + summary.json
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

<sub>项目起点：无限N代（dsh-infinite-gen-n）© 2026 Minglink，原项目为非商业开源。MOLT 在此基础上重写了核心提示词、路由与技能库、上下文规划器、工作流配置、请求边界层、默认预设与工作台前端；原许可与非商业条款继续适用，完整署名见 [LICENSE](./LICENSE) 与 [NOTICE.md](./NOTICE.md)。第三方技能许可：`cbh-*` MIT（Claude-BugHunter），`acs-*` Apache-2.0（Anthropic-Cybersecurity-Skills），`molt-academic-delivery` MIT（MOLT）。</sub>
