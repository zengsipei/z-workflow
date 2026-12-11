# Agent Note: agyt 远程形态单独建适配,独立性腿改为新开会话

Status: implemented

## Problem

z-workflow 的适配层按"一个 harness 一个文件"组织(D10),但 AGY 有两种运行形态:本机原生 AGY 有
`invoke_subagent` / `define_subagent` / `swarm`;经 `codex-tunnel` 唤起的远程 AGY(下称 agyt)由隧道宿主禁用
subagent 与桌面交互,工作区在 SSH 另一侧。把两者写进同一个文件,等于把"无委派 + 远端无头"写成 AGY 的形态
事实,原生形态的并行能力会被同一段规则误伤。

`references/harness/index.md` 的 Degradation 原文只有一条:无 subagent 时"主线程顺序跑并报告降级"。对
`zw-code-review` 这类需要"没写过这段代码的上下文"的腿,顺序执行等于取消:同一上下文自审报的是作者已经相信
的东西。一次实际运行的结果是 12 个工单里 12 次名义挂载、0 次真正执行,且没有任何一处把它标成未验证。DESIGN
第 7 节末段写着同一句,只收紧一处会让契约与 skills 立刻分叉。

`playbooks/bug-fix.md` 第 1 步是 Mandatory 的"在真实表面复现",而 agyt 会话拿不到桌面窗口,规则在此变成死门。

归档路径另有一个确定性失败:vendor 的 `archive-agent-note.ts` 用 `l === "Status: implemented"` 精确匹配,
格式检查器却先归一行尾再读(`verify-agent-note-format.ts`),于是 CRLF 笔记过得了门禁、归档必失败。vendor 规则
是"文件永不被编辑",修不落在那个文件里。

## Decision

五处落地,彼此配套:

1. 新增 `skills/zw/references/harness/agyt.md`,在 `index.md` 的 Adapters 表登记一行并标注 `none: the tunnel
   disables delegation`。文件开头写明它是 profile 而不是 harness:原生 AGY 保留自己的 subagent 工具,不受该
   文件约束。`roles.md` 不加 agyt 段,因为该形态永不 spawn child,`role-route.mjs` 没有 route 可解析。
2. `index.md` Degradation 拆成两条:顺序执行只覆盖本上下文产得出来的腿;独立性腿没有顺序替代,要么由新上下文
   执行,要么在 reply 里报 `INCONCLUSIVE`,改动保持未验证。DESIGN 第 7 节改成同一口径,DESIGN 第 7 节同时
   记录 agyt 这一行只是 profile。
3. `playbooks/bug-fix.md` 第 1 步加远端无桌面分支:最深无头入口走到同一条失败路径即为真实表面,修复后补恰好
   一次真机确认,并分别点名复现面与确认面。Mandatory 的"复现优先"没有放松,放松的只是"哪个表面算真实表面"。
4. `zw-write-notes-like-deepseek` 新增 `scripts/normalize-note-eol.mjs`(零依赖、幂等、`--test` 覆盖 CRLF
   改写、LF 不动、二次运行不再变),归档前先归一化。Harness 的三条检查命令改成 `npx --yes tsx`,消掉无终端
   shell 里的安装提示这一轮重试。
5. 本笔记记录取舍。

## Alternatives considered

- **单一 `agy.md` 写两种形态**:最强论据是一个 harness 一个文件、文件数最少。否掉的理由:隧道形态的"无委派"由
  宿主配置产生,不是 AGY 的能力边界;写进通用文件以后,本机形态的并行会被同一段降级文字覆盖。
- **直接改 vendor 的 `archive-agent-note.ts` 并更新 `VENDOR.md` 的 sha256**:最强论据是一次改完、不必多一个
  脚本。否掉的理由:vendor 规则 1 要求字节一致,规则 3 存在的意义就是"改过的副本不能冒充原件",手改清单等于
  让该规则自证;一旦后人对上游重同步,本地改动静默消失。
- **只在写作规范里要求 LF 行尾**:最强论据是不加任何代码。否掉的理由:门禁本身接受 CRLF,人照着规范写仍会踩,
  错在归档脚本的精确匹配,不在作者。
- **把审查降级成主线程顺序自审并标注**:最强论据是零成本。否掉的理由:输出与作者共享同一信念集,名为审查实为
  无独立信息,标注也救不回判断质量。
- **新写一条 ADR**:最强论据是"第四个适配器 + profile 概念"算架构决定。否掉的理由:D10 已经是"一个 harness 一个
  适配器",本次只是在它内部区分 profile,改 DESIGN 第 7 节即可,再加一份 ADR 是同一决定的第二个副本。

## Consequences

- 收益:远端形态第一次有名字可查的降级路径;审查腿的失败从静默消失变成 reply 上的一行 `INCONCLUSIVE`;
  CRLF 笔记的归档失败消失;无终端环境里的 npx 提示消失。
- 代价:独立审查依赖人手动开第二个会话,忘记时只剩一行提示,门禁不会替人开;agyt 与原生 AGY 的边界靠文件开头
  的文字维持,没有检查器能判断"当前会话是否 agyt";`normalize-note-eol.mjs` 是对上游缺陷的长期本地兜底,
  上游修好之前不能删。
- 回滚:删 `agyt.md` 与 `index.md` 的登记行,还原 Degradation 两条与 bug-fix 第 1 步、DESIGN 两处段落的措辞;
  归一化脚本无依赖,可独立保留。
