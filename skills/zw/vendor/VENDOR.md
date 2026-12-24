# Third-party vendor

Paths below are relative to this directory. A vendored file is byte-identical to its source; an omitted file is named so the tree can be re-synced, and starts with why it is absent.

## matt skills

- Upstream: `mattpocock/skills` at commit `688f28b1fffc493a91d0d92f4a41ec1a8a853194`, path `skills/engineering/setup-matt-pocock-skills`.

| file | sha256 | state |
| --- | --- | --- |
| matt/setup-matt-pocock-skills/agents/openai.yaml | 9527de0110541c45712319025155aeab8dc7d77c6ed6e5e83271bab1851ab939 | vendored |
| matt/setup-matt-pocock-skills/domain.md | 593a7042218689f1d24df89df14eaf0a20e19e0d0a7d479a01947ac78f0784b9 | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-github.md | ba87daa828db9353ba130f75a5d116a4cac77cffd0b349bf9ab10db72a9e3eb3 | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-gitlab.md | f18c649797b91d0d4e6848de74087c51c7cc332747ab1e4307ac4dcec26deedd | vendored |
| matt/setup-matt-pocock-skills/issue-tracker-local.md | 53615e49ad8a9d0bcfc2435274bff8c8e9802b769f2565f729324390b3d67f8d | vendored |
| matt/setup-matt-pocock-skills/triage-labels.md | ae512af838c78b8750471c42cd2b20fa32319553e61d84c9a23d171b40ce14aa | vendored |
| matt/setup-matt-pocock-skills/SKILL.md | f127d9014f637ee69c6544477c81835fa675da82490e06aff6d3e6028092cacd | omitted: an installer rewrites a nested SKILL.md |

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
