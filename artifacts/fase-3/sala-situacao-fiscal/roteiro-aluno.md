Resumo. Projeto final do curso, em 3 horas: transforme uma tabela única e suja de execução fiscal municipal em um modelo estrela, crie 20 medidas em DAX e monte um painel que responda à pergunta do caso. Cenário e dados fictícios.

# Sala de Situação Fiscal - roteiro do aluno (projeto final, 3 horas)

## 1. Contexto e pergunta

A Secretaria da Fazenda e Planejamento do Estado fictício de Serra Dourada precisa acompanhar as finanças dos seus 96 municípios entre 2023 e 2025. A equipe recebeu uma extração única, larga e sem tratamento, mais um arquivo auxiliar de população. Seu papel é o de analista: limpar, modelar, medir e comunicar.

**Pergunta do caso:** em quais etapas da receita e da despesa dos 96 municípios a execução perde ritmo antes de virar serviço?

Para responder, o painel deve mostrar:

- quanto foi autorizado, empenhado, liquidado e pago, por município, função de governo e mês;
- de onde vem a receita de cada município (própria ou transferida) e o grau de autonomia;
- se Saúde e Educação atingem os mínimos de aplicação (15% e 25% da base de cálculo);
- como esses indicadores evoluem de um ano para o outro.

## 2. Arquivos

Baixe o ZIP do kit e leia o `LEIA-ME.md` antes de abrir o Power BI.

| Arquivo | Conteúdo | Formato |
|---|---|---|
| `1_tabela_unica/execucao_municipal_2023_2025.csv` | Uma linha por município x mês de competência x função de governo. | CSV, UTF-8, separador `;` |
| `2_auxiliar/populacao_municipios.csv` | População por município, uma coluna por ano (`pop_2023`, `pop_2024`, `pop_2025`). | CSV, UTF-8 |
| `LEIA-ME.md` | Contexto e dicionário de colunas. | Markdown |

As colunas da tabela única têm prefixos que indicam a que entidade pertencem:

| Prefixo | Entidade | Colunas |
|---|---|---|
| `MUN-` | Município | `MUN-CODIGO`, `MUN-NOME`, `MUN-COD_REGIAO`, `MUN-REGIAO`, `MUN-CAPITAL`, `MUN-INICIO_CONSORCIO` |
| `FUN-` | Função de governo | `FUN-CODIGO`, `FUN-NOME`, `FUN-MINIMO_CONSTITUCIONAL` |
| `EXE-` | Execução da despesa no mês | `EXE-COMPETENCIA`, `EXE-DOTACAO_ATUALIZADA`, `EXE-EMPENHADO`, `EXE-LIQUIDADO`, `EXE-PAGO` |
| `REC-` | Receita do município no mês | `REC-IMPOSTOS_LOCAIS`, `REC-OUTRAS_RECEITAS_PROPRIAS`, `REC-RECEITA_PROPRIA`, `REC-TRANSF_SERRA_DOURADA`, `REC-DEMAIS_TRANSFERENCIAS`, `REC-TRANSFERENCIAS`, `REC-DEMAIS_RECEITAS`, `REC-RECEITA_TOTAL` |

**Atenção ao grão.** Todas as linhas têm o mesmo formato, mas nem todas as colunas descrevem a mesma coisa. Antes de somar qualquer coluna, pergunte: "este valor é da função, do município ou do mês?". Se a resposta não for "da linha inteira", a coluna precisa ir para outra tabela.

## 3. Cronograma de 3 horas

| Horário | Bloco | Duração | Resultado esperado |
|---|---|---:|---|
| 0:00-0:20 | Entender o caso e os dados | 20 min | Pergunta anotada; colunas classificadas por prefixo; grão de cada grupo de colunas identificado. |
| 0:20-1:15 | Power Query | 55 min | Consultas limpas e normalizadas em 6 tabelas, com totais conferidos. |
| 1:15-1:45 | Modelagem | 30 min | Modelo estrela com relacionamentos 1:N, filtro em uma direção e calendário marcado. |
| 1:45-2:30 | DAX | 45 min | 20 medidas organizadas em uma tabela de medidas. |
| 2:30-3:00 | Painel e conclusões | 30 min | 4 páginas de relatório, síntese escrita e checklist de entrega. |
| **Total** | | **180 min** | |

Dica: salve o `.pbix` ao final de cada bloco com um nome versionado (`v1`, `v2`...).

## 4. Passo a passo no Power Query (0:20-1:15)

Trabalhe sempre a partir de uma consulta base e crie as demais por **Referência**, nunca por cópia.

### 4.1 Consulta base `stg_execucao`

1. Importe o CSV com separador `;` e codificação UTF-8 (65001). Desative a detecção automática de tipos e mantenha tudo como texto no início.
2. **Texto.** Em todas as colunas de texto: Aparar, Limpar e padronizar maiúsculas/minúsculas (por exemplo, Colocar Cada Palavra em Maiúscula em nomes). Atenção a espaços duplicados no meio do texto e a nomes escritos com e sem acento: crie uma regra de substituição ou use o nome a partir do código.
3. **Função de governo.** O nome da função aparece com sinônimos e abreviações. Não tente corrigir nome por nome: o `FUN-CODIGO` é confiável e é ele que define a função. O nome oficial virá da dimensão.
4. **Competência.** A coluna `EXE-COMPETENCIA` mistura formatos de mês. Crie uma coluna `data_competencia` com o **primeiro dia do mês**, tratando cada formato encontrado (use colunas condicionais, `Text.Contains`, `Date.FromText` com cultura `pt-BR` ou uma função personalizada). Confira que todas as linhas ficaram com data válida e que o período vai de jan/2023 a dez/2025.
5. **Moeda.** Os valores `EXE-` e `REC-` aparecem como `R$ 1.234,56`, com vírgula ou com ponto decimal. Remova `R$` e espaços, padronize o separador decimal e só então altere o tipo para Número Decimal Fixo (moeda) usando a localidade correta. Nunca converta antes de padronizar.
6. **Percentual.** `FUN-MINIMO_CONSTITUCIONAL` aparece como `15%` ou como fração. Converta tudo para fração decimal (0,15). Em branco significa "sem mínimo", não zero.
7. **Booleanos.** `MUN-CAPITAL` usa grafias diferentes para sim e não. Padronize para `Sim`/`Não` (ou verdadeiro/falso).
8. **Datas.** `MUN-INICIO_CONSORCIO` mistura formatos de data e pode estar em branco (município fora do consórcio). Converta e mantenha os nulos.
9. **Duplicatas.** Existem linhas repetidas por inteiro. Remova duplicatas considerando todas as colunas e compare a contagem de linhas antes e depois.
10. **Estornos.** Alguns valores negativos são estornos legítimos. **Não filtre valores negativos.**
11. Conferência: anote a contagem de linhas e a soma de `EXE-LIQUIDADO` logo depois da etapa 5 e de novo depois da etapa 9. A diferença deve ser explicada apenas pelas duplicatas removidas.

Desative o carregamento de `stg_execucao` (ela é só um ponto de partida).

### 4.2 Normalizar a tabela larga por prefixo

Crie as tabelas abaixo como referências de `stg_execucao`:

| Tabela | Como montar |
|---|---|
| `dim_municipio` | Escolha as colunas `MUN-`, remova duplicatas pelo código e renomeie (`codigo_municipio`, `nome`, `cod_regiao`, `regiao`, `capital`, `inicio_consorcio`). Confira que cada código aparece uma única vez. |
| `dim_funcao` | Escolha `FUN-CODIGO` e `FUN-MINIMO_CONSTITUCIONAL`, remova duplicatas e adicione um nome oficial por código (tabela digitada ou mesclagem). Colunas: `codigo_funcao`, `nome_funcao`, `minimo_constitucional_pct`. |
| `fato_execucao` | Mantenha apenas `codigo_municipio`, `data_competencia`, `codigo_funcao` e as quatro colunas `EXE-` de valor (`dotacao_atualizada`, `empenhado`, `liquidado`, `pago`). |
| `fato_receita` | Mantenha `codigo_municipio`, `data_competencia` e as colunas `REC-`. Remova duplicatas por município e mês: a receita é um fato do município no mês, repetido em todas as linhas de função. |

Pergunta de controle: quantas linhas `fato_receita` deveria ter? Calcule a partir do número de municípios e de meses e compare com o resultado.

### 4.3 Despivotar a tabela auxiliar

1. Importe `populacao_municipios.csv`.
2. Selecione `cod_municipio` e use **Transformar > Despivotar outras colunas**.
3. Extraia o ano do nome da coluna (`pop_2024` vira `2024`) e converta para número inteiro.
4. **Chave.** O código do município está em formato diferente de `MUN-CODIGO`. Normalize (tipo texto, mesmo número de caracteres, sem zeros ou espaços extras) até que todos os códigos encontrem correspondência em `dim_municipio`. Verifique com uma mesclagem do tipo Anti Esquerda: o resultado deve ser vazio.
5. Renomeie para `fato_populacao` com colunas `codigo_municipio`, `ano`, `populacao`.

### 4.4 Calendário

Crie `dim_calendario` (Power Query ou DAX com `CALENDAR`) cobrindo de 01/01/2023 a 31/12/2025, com colunas `data`, `ano`, `mes_num`, `mes_nome`, `ano_mes`. Ordene `mes_nome` por `mes_num`.

## 5. Modelo alvo (1:15-1:45)

```text
                    dim_calendario
                      [data]
                     /       \
                   1:N       1:N
                   /           \
dim_funcao --1:N-- fato_execucao   fato_receita
[codigo_funcao]     \                /
                    N:1            N:1
                      \            /
                      dim_municipio --1:N-- fato_populacao
                      [codigo_municipio]     [codigo_municipio, ano]
```

Regras:

- Seis tabelas: `fato_execucao`, `fato_receita`, `fato_populacao`, `dim_municipio`, `dim_funcao`, `dim_calendario`.
- Todos os relacionamentos são 1:N, com filtro em **uma direção** (da dimensão para o fato).
- `dim_calendario[data]` se relaciona com `data_competencia` de `fato_execucao` e de `fato_receita`. Marque `dim_calendario` como tabela de datas.
- `fato_populacao` **não** se relaciona com o calendário; a medida de população lê o último ano do contexto.
- Oculte as colunas-chave dos fatos e use nos visuais apenas campos das dimensões.
- Crie uma tabela vazia `_Medidas` para guardar todas as medidas.

## 6. Medidas DAX (1:45-2:30)

Implemente as medidas 1 a 19 (a 17 tem duas versões, Saúde e Educação: 20 medidas no total). A medida 20 é opcional. Use sempre `DIVIDE` em razões. Formate valores como moeda e razões como percentual.

| # | Medida | Definição |
|---:|---|---|
| 1 | `Dotação` | Soma de `fato_execucao[dotacao_atualizada]`. |
| 2 | `Empenhado` | Soma de `fato_execucao[empenhado]`. |
| 3 | `Liquidado` | Soma de `fato_execucao[liquidado]` (estornos incluídos). |
| 4 | `Pago` | Soma de `fato_execucao[pago]`. |
| 5 | `% Execução` | `Liquidado` / `Dotação`. |
| 6 | `Restos a pagar do período (proxy)` | `Empenhado` - `Pago`. |
| 7 | `Receita Total` | Soma de `fato_receita[receita_total]`. |
| 8 | `Receita Própria` | Soma de `fato_receita[receita_propria]`. |
| 9 | `% Autonomia` | `Receita Própria` / `Receita Total`. |
| 10 | `Dependência de Transferências` | Soma das transferências / `Receita Total`. |
| 11 | `População` | Soma da população do último ano presente no contexto de filtro (use `MAX(dim_calendario[ano])` e `CALCULATE`). |
| 12 | `Despesa per capita` | `Liquidado` / `População`. |
| 13 | `Receita per capita` | `Receita Total` / `População`. |
| 14 | `Base Mínimos` | Impostos locais + transferências (estaduais e demais). |
| 15 | `% Aplicado Saúde` | `Liquidado` da função Saúde (código 10) / `Base Mínimos`. Compare com 15%. |
| 16 | `% Aplicado Educação` | `Liquidado` da função Educação (código 12) / `Base Mínimos`. Compare com 25%. |
| 17 | `Municípios abaixo do mínimo` | Contagem de municípios cujo percentual anual está abaixo do mínimo (uma medida para Saúde e outra para Educação; use `COUNTROWS` + `FILTER` sobre `VALUES(dim_municipio[codigo_municipio])`). |
| 18 | `Liquidado YTD` | `TOTALYTD` de `Liquidado`. |
| 19 | `Liquidado YoY %` | `Liquidado` / `Liquidado` do mesmo período do ano anterior (`SAMEPERIODLASTYEAR`) - 1. |
| 20 | `Resultado orçamentário` (opcional) | `Receita Total` - `Empenhado` (sem o filtro de função: `REMOVEFILTERS(dim_funcao)`). |

Observações:

- Em `% Aplicado Saúde` e `% Aplicado Educação`, a função filtra o numerador, mas **não** o denominador. Use `CALCULATE` com `REMOVEFILTERS(dim_funcao)` na base ou filtre a função apenas no numerador.
- Teste cada medida em uma matriz simples (ano x função ou ano x região) antes de levá-la ao painel. Se a receita mudar ao filtrar por função, o grão está errado: volte ao item 4.2.

## 7. Páginas do relatório (2:30-3:00)

| Página | Pergunta | Visuais sugeridos |
|---|---|---|
| 1. Visão geral | Quanto entrou e quanto foi executado no período? | Cartões (Receita Total, Liquidado, % Execução, % Autonomia); linha mensal de receita e liquidado; segmentação por ano e região. |
| 2. Do orçamento ao pagamento | Em que etapa a despesa perde ritmo? | Funil ou barras Dotação > Empenhado > Liquidado > Pago; matriz função x ano com % Execução; Restos a pagar (proxy) por mês. |
| 3. Receita e autonomia | Quem depende mais de transferências? | Barras empilhadas de receita própria e transferências por região; dispersão % Autonomia x Receita per capita por município. |
| 4. Mínimos de Saúde e Educação | Quem não atinge os mínimos e como isso evolui? | Tabela por município com % Aplicado e formatação condicional; cartões com Municípios abaixo do mínimo; linha YoY. |

Em todas as páginas: título que responda à pergunta, unidade e período visíveis, rótulos diretos e cor como apoio (não como única forma de informação). Cenário e dados fictícios.

## 8. Checklist de entrega

- [ ] `.pbix` abre sem erros e todas as consultas atualizam.
- [ ] Consultas nomeadas, etapas renomeadas e `stg_execucao` sem carregamento.
- [ ] Seis tabelas no modelo, relacionamentos 1:N com filtro em uma direção, calendário marcado.
- [ ] Receita não muda ao filtrar por função (grão verificado).
- [ ] Estornos preservados; duplicatas removidas; chave da população normalizada sem órfãos.
- [ ] Medidas 1 a 19 na tabela `_Medidas`, formatadas.
- [ ] Quatro páginas de relatório que respondem à pergunta do caso.
- [ ] Síntese curta (5 a 10 linhas) com três conclusões e uma recomendação, escrita na última página ou em um arquivo à parte.

## 9. Rubrica - 100 pontos

| Critério | Pontos | Evidência esperada |
|---|---:|---|
| Power Query: limpeza | 20 | Texto, datas, moeda, percentuais e booleanos padronizados; duplicatas removidas; estornos mantidos; totais conferidos. |
| Power Query: normalização | 15 | Tabela larga separada por prefixo em fatos e dimensões; auxiliar despivotada com chave normalizada. |
| Modelagem | 20 | Grãos corretos (receita fora da execução), relacionamentos 1:N, direção única, calendário marcado. |
| DAX | 25 | Medidas corretas com `DIVIDE`, `CALCULATE`, inteligência de tempo e mínimos com a base certa. |
| Painel e narrativa | 15 | Quatro páginas legíveis, títulos que respondem perguntas, acessibilidade básica. |
| Síntese | 5 | Conclusões coerentes com os números do painel e uma recomendação. |
| **Total** | **100** | |
