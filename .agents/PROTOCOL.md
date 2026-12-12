# Child session protocol (v1.0)

Standing rule set by the user on 2026-12-12. Applies until the project ends or the user halts it.

## Roles
- Manager: session_01M5omcfe3FtKcLVnfAu4u8J, branch `claude/hopeful-curie-wj034c`. Writes task manifests,
  launches, monitors, archives and relaunches child sessions, merges child branches, builds `docs/`, pushes.
- Child session: executes exactly one manifest in `.agents/tasks/<id>-*.json`. Max 6 concurrent children.
- Subagent: spawned by a child through the Agent tool, max 6 concurrent per child, model chosen per the
  manifest RACI (haiku = mechanical, sonnet = interpretation, opus = decision).

## Files
| Path | Writer | Purpose |
|---|---|---|
| `.agents/tasks/<id>-<slug>.json` | manager | Contract (schema `scripts/harness/schemas/task.schema.json`) |
| `.agents/reports/<id>.json` | child | Status report (schema `scripts/harness/schemas/report.schema.json`) |
| `.agents/handoffs/<id>-HANDOFF_NNN.md` | child | Pause handoff when the token budget runs out |
| `.agents/DISPATCH.md` | manager | Human-readable wave plan and live status |

Harness CLI: `node scripts/harness/orchestrate.mjs {validate-task|validate-report|prompt|status|report-template}`.

## Child lifecycle
1. Read this file and the manifest. Run `node scripts/harness/orchestrate.mjs validate-task <manifest>`.
2. Create/checkout `branch.work` from `branch.base`. Commit often, small commits, English messages, no emojis.
3. Execute `workflow` in order. Delegate per `subagent_raci`; give subagents self-contained prompts with absolute
   paths and a JSON output format.
4. Verify every `acceptance_criteria` item by running its `verify` step. Never fake results; mark `not-run` with reason.
5. Budget: 250k context tokens. Near the limit: stop, write `.agents/handoffs/<id>-HANDOFF_NNN.md`
   (objective, proven facts, decisions, next steps, resume prompt), report `status: "paused"`.
6. Report: write `.agents/reports/<id>.json`, validate it, commit, `git push -u origin <branch.work>`,
   then `send_message` to the manager with `<child-report id="<id>">{json}</child-report>`.
7. If a decision belongs to the user, do not guess: report `status: "blocked"` with `needs_user` filled.

## Instructor-only material (repo is PUBLIC)
Generator scripts, answer keys and verification reports MUST NOT be committed (see `.gitignore`).
Deliver each one to the manager via `send_message`, one file per message (split >60 KB into numbered parts):
```xml
<instructor-file task="C1" target_path="artifacts/fase-2/gerar_espelho_v2.py" part="1" of="1"><![CDATA[ ...file text... ]]></instructor-file>
```
List each in the report's `instructor_files` with `delivered_via: "send_message"`.

## Global constraints
- Student-facing content (ZIP data, LEIA-ME, roteiro, kit page text) in Brazilian Portuguese; code, comments,
  commit messages, reports in English. No emojis anywhere. UTF-8 without BOM unless a runtime requires otherwise
  (document the exception inline).
- All data is fictional and seeded (reproducible). Never real personal data.
- Do NOT run `npm run build` (it wipes `docs/`, which only the manager rebuilds). Use `npx vite` dev server
  for visual checks.
- Do not edit files outside the manifest `outputs` without stating why in the report.
