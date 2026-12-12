# HANDOFF 001 - Simplify Espelho da Cidade and Sala de Situacao Fiscal kits

Criado: 2026-12-12 11:11
Atualizado: 2026-12-12 11:12
Branch: claude/hopeful-curie-wj034c | HEAD: 5fe9923 | Status: in-progress | Previous: none

## Objective and definition of done
User request (pt-BR): the two newest kits (espelho-da-cidade, sala-situacao-fiscal) are far more
complex than the other 8. Make them doable by students in 3 hours: fewer tables, keep data essence
and the same skills (normalization, sanitization, DAX). They are the class FINAL PROJECT: add a
slide giving students context (what is expected; chance to practice everything from the course).
Done = new simplified base ZIPs + new roteiro-aluno.md + updated kit pages (src/kits/main.jsx)
+ context slide + rebuilt docs/ + commit/push to claude/hopeful-curie-wj034c.

## PROVEN (ran and saw)
- Reference kit profmv/kit-moinhos-de-ouro (read-only clone /home/user/profmv/kit-moinhos-de-ouro):
  1 wide CSV (40,055 rows, 70 cols, entity prefixes PED-, CLI-...), normalized by students into a
  10-table star schema, 18 DAX measures with answer key, dirty-data list (spaces/case/accents,
  5 date formats, "R$ 1.234,56", mixed booleans Sim/Nao/S/N/1/0, synonyms, ~55 duplicate rows,
  ~0.3% inverted dates, units "1 kg"/"1000 g", "%" in some values). Keys never corrupted.
- Old Espelho ZIP: 13 files + 132 monthly payroll CSVs (2015-2025). cadastro_servidores.xlsx sheets
  Pessoas(14500: id_servidor, ano_nascimento, genero, deficiencia_declarada), Vinculos(14822:
  matricula, id_servidor, tipo_vinculo, data_ingresso, data_fim, "C001 / S05 / U0503", nivel,
  codigo_distrito_residencia), Declaracoes(16130, raca_cor by vigencia). folha_AAAA_MM.csv ~10k
  rows/month, 3 header families (vencimento_base, gratificacao, horas_extras, parcela_comissionada).
  estrutura_organizacional.xlsx Unidades(69), tabela_carreiras.xlsx Grade (2-row header),
  afastamentos.xlsx(4309), movimentacoes.csv, concursos.csv(115), censo_distritos.csv
  (ano, distrito, sexo, raca_cor, faixa_etaria, faixa_renda, habitantes).
- Old Fiscal ZIP: ~200 files. cadastro_municipios.xlsx: Municipios(96 rows, pop_2013..pop_2025,
  regiao, capital, inicio_consorcio), Entes(102). contas_municipais/contas_AAAA.csv: 96 municipios
  x 11 accounts (R, R.1 propria, R.1.1 impostos locais, R.1.2 outras, R.2 transferencias,
  R.2.1 de Serra Dourada, R.2.2 demais, R.3 demais receitas, D, D.1 servicos, D.2 investimento),
  annual, all "Entregue" 2023-2025. despesa/execucao_AAAA.csv (state, by dotacao, monthly
  autorizado/empenhado/liquidado/pago movements). transferencias.xlsx wide monthly. deflator.csv.
- Old generators are gitignored (instructor-only), not in repo. Repo is PUBLIC.
- vite build: outDir docs/, emptyOutDir true -> build WIPES docs/ incl. docs/handoffs. Back up
  handoffs before `npm run build` and restore after.

## Decisions (mine, not yet confirmed by user)
- Follow Moinhos pattern: ZIP = `1_tabela_unica/<file>.csv` (wide, prefixed, dirty) + small aux file
  + LEIA-ME.md. Answer keys -> gitignored artifacts/fase-3/<kit>/guia-docente.md; generator scripts
  -> gitignored artifacts/fase-2/*.py (warn user they are not committed).
- Espelho: grain vinculo x year (Dec snapshot 2023-2025, ~30k rows), prefixes SRV-, CAR-, UNI-, DIS-,
  QDR-; aux censo_distritos.csv wide by raca_cor (forces unpivot). Model 8 tables: fato_quadro,
  dim_servidor, dim_cargo, dim_unidade, dim_distrito, dim_raca_cor (shared w/ censo), fato_censo,
  dim_calendario. ~15 measures: active people (distinct), % women, % black, total/median pay,
  gender pay gap, leadership %, admissions/exits/turnover, absenteeism, population, representation
  index, YoY, n<10 suppression.
- Fiscal: grain municipio x month (2023-2025) x funcao (~6) ~20.7k rows; prefixes MUN-, FUN-, EXE-,
  REC-. Municipal revenue (propria, transferencias) repeated per funcao row = grain trap -> must
  be split into fato_receita (MUN x month). Population annual -> own table. dim_funcao carries
  constitutional minimum % (Saude 15, Educacao 25) for gauges. Model 6 tables. Values derived from
  contas_municipais annual totals, spread monthly with seasonality. Procurement/works dropped.
- Slide: in-page 16:9 "Projeto final" slide component on each kit page (fullscreen button) + PNG
  1920x1080 rendered with Playwright, offered as download.

## Next steps (interrupted while profiling Fiscal; profiling is essentially done)
1. Write generators (python, pandas available 3.0.5, openpyxl 3.1.5) reading extracted raw data at
   /tmp/claude-0/s/587925826461/scratchpad/raw/{ec,sf} (re-extract from artifacts/fase-2/saidas/*.zip
   if scratchpad was cleared). Seeded, reproducible. Output ZIPs to artifacts/fase-2/saidas/.
2. Verify: row counts, keys intact after cleaning, compute answer-key measure values with pandas.
3. Rewrite artifacts/fase-3/<kit>/roteiro-aluno.md as a 3-hour plan; update src/kits/main.jsx
   project data (stats '3 horas', sources, model, transformations, chapters -> 3-4 pages, rubric);
   add Slide component + CSS in src/kits/styles.css.
4. Update README.md and src/main.jsx desc if needed; npm run build; restore docs/handoffs;
   Playwright screenshot check; commit; git push -u origin claude/hopeful-curie-wj034c.

## Resume prompt
Continue simplifying the two public-sector Power BI kits in /home/user/portal-projetos-powerbi per
docs/handoffs/HANDOFF_001.md (decisions section is the plan): one wide dirty CSV per kit (Moinhos
pattern), 3-hour student guide, final-project context slide on kit pages, rebuild docs/ (backup
docs/handoffs first), commit and push to claude/hopeful-curie-wj034c. Reply to user in English.
