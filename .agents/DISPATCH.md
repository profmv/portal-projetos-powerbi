# DISPATCH - Kit simplification (Espelho da Cidade, Sala de Situacao Fiscal)

Manager: session_01M5omcfe3FtKcLVnfAu4u8J | Base branch: claude/hopeful-curie-wj034c | Protocol: .agents/PROTOCOL.md v1.0
Source plan: docs/handoffs/HANDOFF_001.md (decisions section)

## Waves
| Wave | Id | Scope | Model/effort | Work branch | Depends on |
|---|---|---|---|---|---|
| 1 | C1 | Espelho dataset + answer key | opus/high | claude/hopeful-curie-wj034c-c1-espelho-data | - |
| 1 | C2 | Fiscal dataset + answer key | opus/high | claude/hopeful-curie-wj034c-c2-fiscal-data | - |
| 1 | C3 | Final-project slide (component + PNGs) | sonnet/high | claude/hopeful-curie-wj034c-c3-slide | - |
| 2 | C4 | Espelho 3h roteiro + kit page data | opus/medium | claude/hopeful-curie-wj034c-c4-espelho-content | C1 (soft), C3 |
| 2 | C5 | Fiscal 3h roteiro + kit page data | opus/medium | claude/hopeful-curie-wj034c-c5-sala-content | C2 (soft), C3 |
| 3 | mgr | Merge, build docs/, screenshots, push | manager | claude/hopeful-curie-wj034c | C1-C5 |

Live status: `node scripts/harness/orchestrate.mjs status`

## Session registry
| Id | Session | Launched | State |
|---|---|---|---|
| C1 | session_01M5omcgNtTecbfDdzREhjNk | 2026-12-12 11:25 UTC | done, merged, archived |
| C2 | session_01M5omcgRE71vmgzs3MrdWc8 | 2026-12-12 11:25 UTC | done, merged; generator transfer pending |
| C3 | session_01M5omcg6v2fq5AQme1gR7w2 | 2026-12-12 11:25 UTC | done, merged 816ff21, archived |
| C4 | session_01M5omceLr7vrywruHwEYfKN | 2026-12-12 11:37 UTC | done, merged, archived |
| C5 | session_01M5omcfV4FsvsmHUd4nMqAY | 2026-12-12 11:37 UTC | done, merged, archived |

Deadline change 11:36 UTC (user): class starts ~12:15 UTC. Data push 11:58, content push 12:03, integration 12:04-12:12. Templates regeneration deferred.

Integration: docs/ rebuilt and pushed at ~11:55 UTC. Instructor files saved locally (gitignored): both guia-docente.md, gerar_espelho_v2.py (verified byte-identical regeneration).
