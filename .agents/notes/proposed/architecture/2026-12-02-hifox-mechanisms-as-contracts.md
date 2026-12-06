# Agent Note: HiFox 的机制按契约层吸收，平台面交给外部系统

Status: proposed

Date: 2026-12-02
Source: HiFox 公开文档 41 页（https://help.hifox.com），逐条摘要存于本地调研缓存 `refs/reports/f-hifox-docs.md`（`refs/` 不入库，与既有五份调研报告同处）；团队实践文（公众号《如何让产研团队渐进式 AI-native》）。z-workflow 侧证据为 DESIGN.md、`skills/zw/playbooks/`、`skills/zw/references/{capabilities,experiment-log}.md`。

## Problem

z-workflow 停在 HiFox 自己阶梯的 L1：个人工作系统加检查器，人在本地把一件事干顺。
它没有任务容器、没有证据契约、没有把运行状态外置、没有入口漏斗、没有调度，也没有把"门"当预算来管的机制。

对照 41 页文档后，两边的空缺正好互补：

- HiFox 有平台、缺契约：任务没有验收标准字段、没有证据字段（`grep -c "证据"` on `/docs/space/tasks` 返回 0）；自动化没有并发、超时、预算、重试、输出 schema；一次运行没有"必须返回什么"的 schema；skill 没有版本字段；没有任何对"门是否划算"的度量。
- z-workflow 有契约、缺平台：十一个检查器、门禁、README 级契约（DESIGN），但没有地方装下"一张任务的全部背景"，也没有机器可读的运行状态。

按"再写二十个 skill 去追平台"的方式补，会同时输掉可移植性与维护预算，DESIGN 第 9 节已把二十一个 skill 的维护成本列为首要风险。
所以问题不是"抄哪些功能"，而是"哪些不变量值得变成可检查的契约，哪些平台面只该被命名"。

## Proposal

四个动作，一条判据：**一个机制能写成文件加检查器就吸收；需要服务器、账号或 UI 才能成立就只命名；属于别人的产品护城河就拒绝。**

### 采纳：写进路由的硬不变量

| # | HiFox 的机制（出处） | 在 z-workflow 的落点 | 可检查的证据 | 成本 |
|---|---|---|---|---|
| P1 | 「门砍少，留下每一道门分量极重」；修 bug Agent 从七道门减到两道，夜间无人值守只留一道提测令牌（`/docs/best-practices/agent-auto-bugfix`） | 每个 playbook 声明 `Gates:` 行，写明门数上限与该门必须携带的证据；超过上限即失败 | 新增 `scripts/gates.mjs`：数每个 playbook 的 `Gate:` 行与其证据清单，超出上限或某门没写证据即非零退出 | M |
| P2 | 证据必须出现在决策点；"要点开好几层文件夹才翻到的材料视同无证据"；证据可数：文件名 + 用例号 + 秒数，通过与失败都要录屏（`/docs/best-practices/testing-agent-instructions`） | `zw-create-verification-skill` 生成的 `Evidence` 段从散文变成 `evidence` 清单；`zw-implement` 的验收读同一份清单 | 新增 `scripts/evidence.mjs`：每条证据须有 `case`、`surface`、`path`（文件存在）、`second`（录屏必填）、`inline`（贴进决策点的副本）；缺字段即失败 | M |
| P3 | `state.json` 是阶段唯一真相，缺失或自相矛盾就停；进入开发、提测两枚固定短语才是硬解锁（`/docs/best-practices/agent-auto-bugfix`） | 长任务与无人值守路由写 `state.json`（阶段、等待令牌、评审轮次、产物路径），回复末尾给状态页脚；`zw-handoff` 从 state.json 恢复而不是读聊天记录 | 新增 `scripts/state.mjs --check`：阶段属枚举、产物路径存在、评审轮次未超上限；`zw` 收尾步骤无条件跑它 | M |
| P4 | 阅读与考古制度：动手前必须翻核心文件近三十天提交历史，列阅读台账，台账不达标系统不放行（实践文，L5 段） | `bug-fix` 与 `feature` 路由在动手前写 `reading.tsv`（文件、提交区间、一句话结论）；根因段必须引到台账某行 | 新增 `scripts/archaeology.mjs`：台账行数、提交窗口天数、每条是否带结论，任一不足即失败 | S |
| P5 | 自动决策账本：夜里自行拍板，把备选方案与理由记账，早上人可"直接放行或指定切换到备选方案"（实践文） | 并入既有 run log（`decisions.tsv` 六列，不新增列）；约定 `why` 列必须写明被否的备选方案；任务容器加 `## 备选方案` 段 | `scripts/state.mjs` 扩一条：无人值守运行的 `decisions.tsv` 至少有 N 行 `why` 含备选标记 | S |

### 吸收：四个可复用的格式

| # | 格式 | 来源 | 落点 |
|---|---|---|---|
| F1 | 任务容器：背景、验收标准、责任人、执行槽、状态类别、评论、证据、决策账本 | `/docs/space/tasks`「一件工作的完整上下文容器」；处理人与「执行槽」是两个独立槽位 | `.agents/tasks/<id>/task.md` 七段；执行槽只接受 `~/.agents/zw-roles.md` 里的路由键，责任人永远是人 |
| F2 | 状态类别而非状态名：待分拣、待处理、待办、进行中、已完成、已取消、重复，类别决定能否开工 | `/docs/task/task-statuses`「类别比状态名称更重要」 | 一套词汇同时管 notes 生命周期、tickets、tasks；草稿状态映射为待分拣 |
| F3 | 运行状态与健康度：运行中、已完成、失败、已取消、已跳过；默认不重试 | `/docs/space/automations` | watcher 自己的运行记录列；不改 pstack 的六列 run log（D13 精神：不 fork 上游格式） |
| F4 | 小队：队长必须是 Agent，成员写回同一个任务与同一段对话；变体是「活继承」，被覆盖字段标已覆盖、可恢复继承 | `/docs/agent-and-computer/{crews,agent-variants}` | `.agents/crews/<name>.md`（队长路由键 + 成员 + 串行约束）；skill 层已有 project > user > builtin，把"覆盖"显式标出，与 `upstream-drift.mjs` 接线 |

### 组合：只命名，不实现

| # | 平台面 | 怎么组合 |
|---|---|---|
| C1 | 任务库、看板、迭代、燃尽（`/docs/space/{tasks,views,iterations,projects}`） | `docs/agents/issue-tracker.md` 直接命名 HiFox，Concept mapping 只映射对象不映射字段名；CLI 的 `--delegate-agent/--delegate-crew` 与两槽位模型一一对应 |
| C2 | 入口漏斗：分拣台是"审核外部来源任务的收件箱"，且明确「它不是空间里的自动化助理」（`/docs/space/triage`） | `.agents/inbox/<ts>-<slug>.md` 落原始材料；确定性规则 `inbox.rules`（条件 → 动作，后规则覆盖前规则）只做分类，不调 Agent |
| C3 | 调度：四种触发器（时间表、状态变化、评论关键词、Webhook），触发后是自由指令，无步骤枚举（`/docs/space/automations`） | 修订非目标：watcher 由外部 cron 调 `zw`，触发面在宿主之外，产物仍是文件；harness 里不装 hook |
| C4 | CLI 与令牌：token-only、`--output json`、评论 resolve/reopen 收敛（`/docs/cli/{cli,access-tokens}`） | 一条能力行 `task-context`：本地是 `.agents/tasks/`，已安装是 `hifox` CLI；缺失时路由照跑，只是任务容器落在本地 |

### 拒绝：不吸收的东西

R1 项目管理 UI（迭代、燃尽、容量、视图、专项）。它不是契约，是产品；组合即可，抄过来只会把 z-workflow 变成半个 Jira。
R2 机器、Runtime、并发与负载保护、环境密钥。与其重写，不如承认它需要服务器。
R3 二十个 IM 与工单集成。HiFox 的护城河，不是这里的战场。
R4 Webhook 的签名、白名单、重放窗口细节。`URL 即凭证` 是平台取舍；z-workflow 的对应物只有"边界处守卫一次"。
R5 八十个公开 Agent 的提示词内容。取的是形状（stage skill + 阶段产物 + 失败即停），不是文本。

### 阶梯自评：把雄心做成可读的数字

新增 `scripts/ladder.mjs`：按上面 P/F/C 项逐条检测本仓与目标仓，打印 L0 到 L5 的所在层与缺项，退出码为零（这是报告，不是门）。
每升一级必须有一个真实运行产物，不接受"文件存在即算"。

同时补上 HiFox 文档里明确缺失的一项度量：**门的效果**。
用 run log 统计每道门的"打回率"（门后一次通过 / 全部过门次数）与"平均等待"，连续两轮为零贡献的门提出删除建议。
这是 z-workflow 相对 HiFox 唯一可能领先的地方：它有平台，没有"门是否划算"的证据。

## Alternatives considered

### Why not 全面对齐 HiFox，自建平台？

要服务器、账号体系、UI、二十个集成，与"可移植、每台 harness 读同一批文件"正面冲突，也与 DESIGN 的非目标冲突。
而且真正稀缺的从来不是平台，是契约；平台已经有七八家在做。

### Why not 只做组合（C 系列），不吸收不变量？

那样 z-workflow 永远停在 L1：任务、证据、状态都在别人系统里，本地只剩"提示词加检查器"。
HiFox 自己证明了瓶颈不在模型而在流程：门、证据、台账、状态外置才是流程的骨头。

### Why not 直接采用 DSH 的 task board 当任务层？

它已在这个 harness 里可用，但把任务层钉在单一宿主上，与 D1/D9 的宿主中立冲突。可以作为 `task-context` 的第二实现，不能作为唯一实现。

### Why not 现在全部实现？

P1 到 P5 每一项都要新的检查器、夹具、以及一次真实运行的证明，二十一个 skill 的维护预算已经吃紧；先做 P1、P2、F1 三项，各配一个检查器和一份夹具，其余留待阶梯报告指认。

## Acceptance criteria

- `gates.mjs`、`evidence.mjs`、`state.mjs`、`archaeology.mjs` 四个检查器存在，各自带夹具，`--test` 非零即失败，且在本仓 `scripts/gate.sh` 中运行。
- 二十五个 builtin playbook 每份都声明门数上限与该门证据，`gates.mjs` 一次跑完零退出。
- 一次真实夜间运行留下三件产物：`state.json`、`evidence` 清单、带备选方案的 `decisions.tsv`，且 `state.mjs --check` 零退出。
- `ladder.mjs` 对一个真实仓库打印层级与缺项，并且每个已达成层级都指向一份运行产物。
- DESIGN 记录非目标修订（"无事件驱动自动化" → "自动化在宿主之外以 cron 调 `zw`"）与新契约路径，`verify-artifacts.mjs` 与 notes 门禁零退出。

## Risks

- 契约层会膨胀。每加一个检查器就多一份维护与夹具成本；因此每项都必须替换掉一段散文，而不是叠在散文之上。
- `evidence.mjs` 有把证据变成表单的风险：人开始填字段而不看内容。缓解是要求 `inline` 副本，即证据必须贴进决策点。
- `gates.mjs` 数"人工停顿"，不能数检查。数错一次，路由就会把门砍到不安全的位置。
- `ladder.mjs` 容易退化成自评分。缓解：每级必须有一个真实运行产物，报告退出码为零，不给徽章。
- 组合一条能力行到别人 CLI，等于把一部分行为押在别人版本上；`capabilities.mjs` 的"缺失即声明 skip"是唯一护栏。
