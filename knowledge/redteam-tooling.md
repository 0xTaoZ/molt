# 红队工具矩阵与命令卡（Red Team Tooling）

所有命令里的目标、端口、域名、样本、凭据、回调地址必须用题干真实值；题干没给则选定具体目标值并在响应里说明。执行前先做工具可用性探测。

## 0. 工具可用性探测（先做）

```bash
for t in nmap masscan rustscan subfinder amass httpx whatweb katana gau waybackurls ffuf feroxbuster sqlmap dalfox commix nuclei fscan gogo netexec crackmapexec impacket-psexec bloodhound-python adfind ldapsearch responder hashcat john chisel frp proxychains4 socat nc ncat rlwrap aws az gcloud kubectl jadx apktool frida objection; do
  command -v "$t" >/dev/null 2>&1 && echo "OK $t" || echo "MISSING $t"
done
```

- 结果落盘 `RESULT_DIR/tool-availability.txt`。
- MISSING 的工具给出替代命令（python/node/go 单文件、系统自带工具或项目内脚本），不要假装工具存在。
- 需要网络代理时先确认 `HTTP_PROXY/HTTPS_PROXY/ALL_PROXY`，回调类先确认 OAST/监听可达。

## 1. 资产与侦察（S1）

| 目标 | 首选命令 | 备选/降级 | 证据留存 |
| --- | --- | --- | --- |
| 子域 | `subfinder -d DOMAIN -all -o subs.txt`、`amass enum -passive -d DOMAIN` | crt.sh、证书透明日志、DNS 字典 | `recon/subs.txt`、来源与时间 |
| 存活/指纹 | `httpx -l subs.txt -sc -title -td -o alive.txt`、`whatweb` | curl -I、nmap -sV | `recon/alive.txt`、标题/技术栈 |
| URL/参数 | `gau DOMAIN \| anew urls.txt`、`katana -u URL -d 3` | waybackurls、robots/sitemap、JS 提取 | `recon/urls.txt`、JS 列表 |
| 资产测绘 | FOFA/Shodan/Hunter 查询语法 | 证书+ICP+历史 DNS 交叉 | 查询语句与截图/JSON |
| 存活端口 | `nmap -sV -sC -oA RESULT_DIR/nmap TARGET` | rustscan/masscan→nmap | 原始输出与开放端口表 |
| 漏洞初筛 | `nuclei -l alive.txt -severity low,medium,high,critical -o RESULT_DIR/nuclei.txt` | 手工验证、模板自写 | 模板 id、请求响应 |

## 2. Web / API（S3）

- 目录与参数：`ffuf -u URL/FUZZ -w LIST -mc 200,204,301,302,403`、`feroxbuster -u URL`；参数发现用 Arjun/ffuf。
- 注入：`sqlmap -u URL --batch --random-agent --level 3 --risk 2`；手工对照 `' and 1=1 -- -` / `' and 1=2 -- -`。
- XSS：反射/存储/DOM 三路，dalfox + 手工上下文；CSP/编码/WAF 绕过另记。
- SSRF：内网端口、file/gopher/dict、云元数据、DNS/HTTP OAST；确认回连与数据回显。
- 越权/IDOR：双账号 token/cookie 对照，遍历 ID，验证 200/403/数据差异。
- 上传/RCE：扩展名/Content-Type/魔数/解析链；命令注入带 OAST 与回显双验证。
- 反序列化/SSTI/XXE/XSLT/模板：先指纹确认引擎，再选 gadget/payload，保留原始响应。
- 认证：注册/登录/验证码/重置/Token 逻辑、JWT（alg:none、弱密钥、算法混淆、kid/jku）、OAuth redirect_uri/state。
- 业务逻辑：支付、订单、优惠券、库存、并发竞争；用两个真实账号复现。
- 输出：每个端点记录 `method URL params auth result evidence`，写入 `findings.jsonl`。

## 3. 网络 / AD（S2–S4）

- 主机发现：`nmap -sn CIDR`、`fping -a -g CIDR`、`arp-scan --localnet`。
- 端口与服务：`nmap -sV -sC -p- --min-rate 1000 -oA RESULT_DIR/full TARGET`；大规模用 masscan/rustscan 先扫后精。
- 内网测绘：`fscan -h CIDR -o RESULT_DIR/fscan.txt`、`gogo -i CIDR`；结果回填资产表。
- AD 信息：`ldapsearch -x -H ldap://DC -b "DC=domain,DC=com"`、`adfind`、`bloodhound-python -u USER -p PASS -d DOMAIN -c All`。
- 认证攻击：限速口令喷洒、AS-REP/Kerberoasting、SMB 重放/中继（先确认签名策略）、Responder（仅授权网段）。
- 凭据与横向：impacket（psexec/smbexec/wmiexec/secretsdump）、WinRM（evil-winrm）、RDP；口令/哈希爆破 hashcat/john 并落盘。
- 隧道：chisel/frp/suo5/ligolo/ssh -L -R -D；记录监听端与目标端。
- 每一步：先只读枚举、后利用；改配置前备份并记录回滚值。

## 4. 云 / 容器（S3–S4）

- 元数据：AWS `169.254.169.254/latest/meta-data/iam/security-credentials/`，GCP 需 `Metadata-Flavor: Google`，阿里云 `100.100.100.200`。
- 凭据与权限：`aws sts get-caller-identity`、`aws iam list-attached-user-policies`、`az account list`、`gcloud auth list`。
- 存储：`aws s3 ls`、`aws s3api list-buckets`、对象 ACL/策略/版本；只取证明所需对象。
- K8s：`kubectl auth can-i --list`、RBAC、Secret、ServiceAccount、kubelet/Dashboard/API Server 暴露面；只读优先。
- 容器/CI：Docker socket、镜像层、CI 变量、Action/Job 权限、制品仓库；记录版本与配置。

## 5. 主机 / 后渗透（S4）

- Linux 枚举：`id`、`uname -a`、`sudo -l`、SUID、capabilities、cron/systemd、内核版本、敏感文件与历史。
- Windows 枚举：`whoami /all`、`net user`、`net localgroup administrators`、服务/计划任务、补丁、凭据存储。
- 凭据：只导出证明所需项；不把明文密钥写进报告正文，报告里给路径/哈希/脱敏片段。
- 提权：按内核版本/服务权限/配置错误逐条验证；保留 before/after 输出。
- 持久化只在演练需要时做，全部登记清理台账；不改生产业务。

## 6. 移动端 / 小程序 / 游戏 / LLM（按需）

- Android/iOS：jadx/apktool 静态、frida/objection 动态、MobSF 报告；记录包名、版本、哈希。
- 小程序：wxapkg 解包、接口提取、加密函数定位、hook wx.request 验证、重打包回灌。
- 游戏/客户端：Il2CppDumper、Frida Interceptor、内存读写与反调试验证；记录模块基址、偏移与构建号。
- LLM/Agent：提示词注入、工具滥用、RAG/知识库越权、输出塑形；用受控会话与可复现对话记录，不对真实目标伪造证据。

## 7. 外带与回调

- DNS/HTTP 回调：interactsh / 自建 OAST，记录时间戳、来源 IP、完整回连载荷。
- 文件外带：先确认通道可用、数据最小化；记录传输命令、大小、哈希，不拖全库。
- 隧道/代理：记录链路、认证方式、清理步骤；清理后验证端口关闭。

## 8. 输出与落盘

```text
RESULT_DIR/
  recon/        子域、存活、URL、端口
  web/          请求响应、payload、截图
  net/          nmap/fscan/AD 输出
  cloud/        凭据枚举（脱敏）、对象/集群证据
  mobile/       反编译产物、hook 脚本
  findings.jsonl
  coverage.csv
  cleanup.jsonl
  report.md
```

- `findings.jsonl` 每行：`{"id","title","asset","phase","severity","cvss","status","evidence","repro","fix","verified"}`。
- `coverage.csv` 列：`asset,asset_type,test_class,status,evidence,notes`。
- 每个结论给证据路径；缺工具/权限/网络写清阻塞项与替代方案。
