# Third-party vendor

Paths below are relative to this directory. A vendored file is byte-identical to its source; an omitted file is named so the tree can be re-synced, and starts with why it is absent.

## matt skills

- Upstream: `mattpocock/skills` at commit `5863806dd4e15c63174bee4e7515a4256792ecfa`, path `skills/engineering/setup-matt-pocock-skills`.

| file | sha256 | state |
| --- | --- | --- |
| matt/setup-matt-pocock-skills/agents/openai.yaml | 9527de0110541c45712319025155aeab8dc7d77c6ed6e5e83271bab1851ab939 | vendored |
| matt/setup-matt-pocock-skills/domain.md | 593a7042218689f1d24df89df14eaf0a20e19e0d0a7d479a01947ac78f0784b9 | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-github.md | 6fdb3e9b00b7b0b115ecac3b1c00e3790f637f190abf598815368722c0a94692 | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-gitlab.md | 947602d33a80f98f939fb990995b8f95a3459b114b919c4221d08bd75d7cffe0 | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-local.md | 7dcda20a2eb4bdc89b95d1143423c0691309921cadae3132e6424f371030506e | vendored |
| matt/setup-matt-pocock-skills/triage-labels.md | ae512af838c78b8750471c42cd2b20fa32319553e61d84c9a23d171b40ce14aa | vendored |
| matt/setup-matt-pocock-skills/SKILL.md | b01e05bfe8c323171275c6ceec78b12f1bd4c62dfd26c2cfe8be806d3883f1ed | omitted: an installer rewrites a nested SKILL.md |

## cursor pstack

- Upstream: `cursor/plugins` at commit `ab87fbc2134ca71833bfb23e44ac4cb398960053`, path `pstack/skills/show-me-your-work`.
- Upstream: `cursor/plugins` at commit `ab87fbc2134ca71833bfb23e44ac4cb398960053`, path `pstack/agents`.

| file | sha256 | state |
| --- | --- | --- |
| pstack/show-me-your-work/references/decision-log-template.tsv | 6779378006a2f5225e8c06deb84f1d913fb532041ebbb6e50d94600bfe3f4b76 | vendored |
| pstack/show-me-your-work/scripts/log.sh | a65a4bc5fb7cdeadbdb7b7ff1ca4682f4d9c42420942b2977cd17b46c4ac338e | vendored |
| pstack/agents/poteto-agent.md | 369065b46c217a5898cb1a400652c3399449252f4d5dbf8937eb8d4922d3cf6b | vendored |
| pstack/agents/comment-sicko.md | 0fb37221ab2a9159714d38f1528898e82b9758b5750f244bbe2e575bb593a1de | vendored |
| pstack/show-me-your-work/SKILL.md | 920a8217cbb62f92a2222fb81fc9eab17ecd554a0277e444a95a927195139bd1 | omitted: an installer rewrites a nested SKILL.md |

Upstream's `poteto-agent.md` carries a `model: claude-opus-5-5-xhigh-fast` frontmatter line as of this commit.
It is vendored as upstream wrote it, and it sets no route in this repo: the routes come from the key table.
