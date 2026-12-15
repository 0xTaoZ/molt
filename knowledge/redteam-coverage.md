# 红队资产分型与覆盖矩阵（Coverage）

用途：先给资产分型，再选打法，最后用覆盖矩阵证明打过哪些面。配合 `nv_knowledge("redteam")`、`nv_knowledge("redteam-tooling")` 与 `nv_specialists` 使用。

## 1. 资产类型 → 入口 → 证据

| 资产形态 | 优先确认 | 典型入口/路径 | 必须留下的证据 |
| --- | --- | --- | --- |
| Web / API | 框架、版本、认证方式、接口文档、JS | 登录/注册、Swagger/OpenAPI、GraphQL、参数与业务流 | 请求响应原文、payload、账号差异、复现步骤 |
| 主机 / 服务器 | OS、服务、补丁、账号、网络位置 | 暴露服务、RCE/上传/弱口令、提权 | 命令回显、权限 id/whoami、文件哈希 |
| 数据库 / 大数据 | 类型、端口、认证、连接串来源 | 未授权、弱口令、SQLi、管理端 | 连接成功、库表清单、查询样本与总量 |
| AD / 身份 | 域/林、DC、CA、信任、LDAP/Kerberos | 枚举、ACL/委派、ADCS、Exchange/SCCM、口令喷洒 | 域管/节点/策略/证书证据、实际回显 |
| VPN/VDI/Exchange/边界 | 产品与版本、MFA、登录面 | 管理口、CVE、凭据复用、配置泄露 | 登录/管理面访问、隧道实测可达 |
| 网络/安全设备 | 厂商型号、固件、管理口、SNMP | 默认口令、配置泄露、CVE | 管理页、路由表/策略/连接量 |
| 云 / K8s | 云厂商、账号、IAM、API Server | 控制台、AK/SK、metadata、对象存储、CI/CD | 控制台/IAM 操作、桶/对象、集群权限 |
| 文件存储/备份 | 协议、共享权限、匿名访问、任务 | SMB/NFS/FTP/OSS、备份管理端 | 目录/桶清单、文件内容、账号档位 |
| 终端 / IoT / 工控 | 厂商、管理端、协议、隔离 | 默认口令、管理后台、MDM、只读协议状态 | 设备归属、控制页、只读组态证据 |
| 移动端 / 小程序 | 包名、版本、签名、加固 | 静态逆向、动态 hook、接口还原、重打包 | 样本哈希、hook 输出、接口明文 |
| 游戏 / 客户端 | 引擎、模块、版本、保护 | 符号还原、内存/偏移、反调试 | 基址/偏移/字节、复现脚本 |
| AI / Agent / 模型平台 | 管理端、API、工具、知识库 | 提示词注入、工具滥用、知识库/模型数据越权 | 可控会话、操作回显、数据边界证明 |
| 供应链 / MSP | 关系证据、运维通道、CI/CD | 供应商入口、共享账号、流水线 | 归属依据、进入主防单位内网证据 |

## 2. 测试类别覆盖表（每种资产逐行打勾）

- Web/API：认证、会话、授权/IDOR、注入（SQLi/NoSQL/SSTI/命令/LDAP/XPath）、SSRF、文件上传、文件包含、反序列化、XXE、CSRF/CORS、业务逻辑、客户端 XSS/原型污染、API 滥用。
- 主机：暴露端口、服务指纹、默认/弱凭据、远程执行、本地提权、凭据复用、横向、持久化、清理。
- AD：域信息、账号/组、ACL/委派、Kerberos（AS-REP/Kerberoast）、ADCS、Exchange、SCCM/Intune、信任、横向。
- 网络设备：管理面、默认口令、SNMP、已知 CVE、配置备份、路由/ACL 证据。
- 云/K8s：IAM、metadata、存储桶、密钥/凭据、API 未授权、容器逃逸、RBAC、Secret、CI/CD。
- 数据库：未授权、弱口令、SQLi、权限提升、linked server、数据导出证明。
- 移动/小程序/游戏：静态、动态 hook、签名校验、重打包、接口/加密还原、反调试。
- AI/Agent：提示词注入、工具滥用、RAG/知识库、模型/数据边界、管理端。
- 供应链/运维：依赖、构建脚本、制品、共享账号、远程运维通道。

## 3. 状态与判定

- `tested-pass`：已测试且通过（无问题）。
- `tested-vuln`：已测试并发现可复现问题（必须带证据）。
- `tested-blocked`：已测试但被权限/网络/工具/时间阻塞（写明缺什么）。
- `untested`：未测试（写明原因与下一步）。
- 每个测试类别必须填入资产表，不允许只列“已做渗透测试”。

优先级：先 P0 能进内网（RCE/边界/双网卡/VPN/堡垒机）→ P1 敏感数据 → P2 集权系统 → P3 网络/云/设备 → P4 主机/数据库/存储 → P5 域名/终端 → P6 边界突破验证。

## 4. 专项路径提示

- 外网 Web 全失败 → 转 VPN/VDI/Exchange/供应链/身份面。
- 单机拿不到 → 找集权系统、双网卡、备份、运维通道、云凭据。
- AD 拿不到域管 → 找 ACL/委派/ADCS/Exchange/SCCM 间接路径。
- 云控制台拿不到 → 找 AK/SK、CI/CD、metadata、对象存储。
- 所有路径失败 → 写清失败信号与还需补充的资源，不重复扫。

## 5. 覆盖矩阵模板（CSV）

```csv
asset,asset_type,test_class,status,evidence,notes
app.example.com,web,auth,tested-pass,web/auth.md,strong MFA
app.example.com,web,idor,tested-vuln,findings.jsonl#1,verified double account
10.0.0.10,host,privesc,tested-blocked,net/privesc.txt,no kernel exploit matched
```

矩阵每条至少一条证据路径或阻塞说明；报告中的发现必须能回链到矩阵与证据。

## 6. 报告与交付字段

- `findings.jsonl`：`id,title,asset,type,severity,cvss,status,verified,evidence,repro,impact,fix`。
- 覆盖矩阵：按资产 × 测试类别 × 状态汇总；附未覆盖项与阻塞原因。
- 清理台账：`kind,target,location,created_at,status,kept_reason`；交付前 open=0 或逐条说明保留。
- 结论排序：验证通过的强结论在前，`self`/suspected 另列；不把自测当已证实。
