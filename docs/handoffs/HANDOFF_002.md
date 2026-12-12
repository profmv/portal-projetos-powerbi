# HANDOFF 002 - Final-project kits delivered; revision pass; instructor-file storage pending

Criado: 2026-12-12 12:12
Atualizado: 2026-12-12 12:57
Branch: claude/hopeful-curie-wj034c | HEAD: 0b5af90 | Status: delivered (2 pendencies) | Previous: docs/handoffs/HANDOFF_001.md

## Objective and definition of done
Simplify kits espelho-da-cidade and sala-situacao-fiscal into 3-hour FINAL PROJECTS (fewer tables,
same skills: sanitization, normalization, DAX), add a context slide, rebuild docs/, publish on
GitHub Pages (user authorized push to main + Pages). Done for the public part. Pending: private
repo for instructor-only files (user authorized creating it, but creation failed, see Risks).

## PROVEN (ran and saw)
- main == claude/hopeful-curie-wj034c == e8083ec (pushed 12:11). Earlier Pages deploy of 0012bc2
  succeeded (deployment 8494950090, 12:04:46Z). Deploy of e8083ec not yet checked.
- npm run build exit 0; vite preview + Playwright: both kit pages 0 console errors; Espelho page
  shows "17 medidas", Fiscal "20 medidas", no "15 medidas" left in src or roteiros.
- Data vs roteiro audit (python over the ZIPs, scratchpad/rev):
  Espelho: 32166 rows, 50 exact dups, 96 inverted dates, dimension attrs consistent per key after
  trim/case/accent/synonym/boolean normalization (SRV 11788, CAR 12, UNI 61, DIS 14); pay blank
  only for Desligado/Encerrado; census Total column sums correctly; districts 1-14.
  Fiscal: 20783 rows, 47 exact dups -> 20736 = 96x36x6; fato_receita 3456; 6 FUN codes;
  population codes 10-digit with leading zeros, all 96 match after TrimStart "0"; 12 negative rows.
- Slides re-rendered (node tools/render_slides.mjs) and visually checked (Fiscal).

## NOT PROVEN
- Live site content (profmv.github.io blocked by network allowlist).
- Nothing was tested in Power BI Desktop (no Windows here).

## Done this session (revision pass, commit e8083ec)
- src/kits/main.jsx: "~15"/"Cerca de 15" -> 17 (Espelho) and 20 (Fiscal) in numbers, schedule, delivery.
- artifacts/fase-3/espelho-da-cidade/roteiro-aluno.md: 17 medidas (summary + schedule).
- artifacts/fase-3/sala-situacao-fiscal/roteiro-aluno.md: 20 medidas; measure 20 now
  Receita Total - Empenhado with REMOVEFILTERS(dim_funcao) (matches guia-docente line 194);
  step 11 check moved to after type conversion (step 5) and after dedup (step 9).
- assets/slides/*-projeto-final-1920x1080.png re-rendered; docs/ rebuilt (docs/handoffs restored).
- Earlier commits: aa60c6e harness, 816ff21 slide, 569ba0a/0012bc2 Fiscal, de8d574 Espelho.

## Done after commit 0b5af90 (chat deliverables, not in repo)
- Pages deploy 8495056464 for 0b5af90: success (deploy for e8083ec showed error, superseded).
- Gave instructor (pt-BR) a simple per-project student briefing and an explanation of fixing
  accent/case/space variants: Trim/Clean/Capitalize, then Group By code with Max of name
  (assumed ordinal ordering keeps accented spelling; NOT tested in Power BI Desktop).
- Mermaid erDiagram for both models, validated with mermaid@11 parse+render in Chromium:
  /tmp/claude-0/s/587925826461/scratchpad/mm/espelho.mmd, fiscal.mmd (+ .png sent to user).
  Last step completed; no step interrupted.

## Decisions
- Measure counts stated exactly instead of "cerca de 15" (guides define 17 and 20+1 optional).
- LEIA-ME inside the Espelho ZIP still says "cerca de 15"; left as is to keep ZIP SHA-256 values
  in guia-docente valid. Do not reopen unless the ZIP is regenerated anyway.
- Child sessions C1-C5 all done; C2 (session_01M5omcgRE71vmgzs3MrdWc8) kept alive: it holds
  the only complete gerar_fiscal_v2.py.

## Next steps
1. (Done) Pages deploy verified for 0b5af90. Optionally copy the .mmd diagrams into the repo if asked.
2. When the user creates a private repo (suggested profmv/portal-projetos-powerbi-docente) and
   grants the Claude GitHub App: add_repo (access push), clone, copy the instructor files, push.
3. Get full gerar_fiscal_v2.py from C2 via send_message (instructor-file XML/CDATA), save to
   artifacts/fase-2/gerar_fiscal_v2.py (gitignored), then archive C2.
4. Optional: regenerate templates/*.zip backgrounds; observe Espelho % lideranca 2023 = 0.40% vs
   ~2.2% later (data artifact from v1 history, flag to instructor).

## Risks / do not do
- Repo is PUBLIC: never commit guia-docente.md or generator .py files (gitignored).
- gh api user/repos returns 403 "Resource not accessible by integration": do not retry.
- npm run build wipes docs/: back up docs/handoffs first and restore after.
- Instructor files live only in this container and in C2: ephemeral.

## Resume prompt
Repo profmv/portal-projetos-powerbi, branch claude/hopeful-curie-wj034c (= main, e8083ec). The
two final-project kits are published. Read docs/handoffs/HANDOFF_002.md "Next steps": verify the
Pages deploy, then secure instructor files (guia-docente.md x2, gerar_espelho_v2.py,
gerar_fiscal_v2.py from child session C2) into a private repo once the user provides it.
