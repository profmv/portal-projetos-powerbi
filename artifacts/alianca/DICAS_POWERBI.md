# Aliança Gleba Palhano F.C. — Guia de estudo Power BI

## Ponto de partida obrigatório

Comece pela **V1 desnormalizada**, na pasta `1_tabela_unica`. Identificar o
grão, limpar os campos e separar cada entidade em sua própria tabela fazem
parte da atividade. Use a V2 somente como checkpoint depois de construir seu
modelo. A V3 é uma referência exclusiva do professor.

Dataset sintético de um clube de futebol: **14.000 sócios-torcedores**,
119.987 mensalidades, 120 partidas,
1.834 participações em campo, 1.652 linhas de
bilheteria e 36.908 itens vendidos na loja.
Período: **01/2024 a 06/2026** (temporadas 2024, 2025 e
2026 em andamento). `SEED = 2026` — reprodutível.

> O clube, os adversários, os estádios e os jogadores são fictícios. As
> cidades, os campeonatos e as regras (meia-entrada, cinco substituições)
> são reais.

## A história — leia antes de abrir o Power BI

Sem a história, os números não fazem sentido. Com ela, tudo se encaixa:

* **2024 — Série B.** Campanha ruim. O clube é **rebaixado em 24/11/2024**.
* **2025 — Série C.** Reconstrução, campanha forte, **acesso em 05/10/2025**.
* **2026 — Série B** de novo, temporada em andamento até 30/06/2026.

Todo o resto do dataset — quadro social, bilheteria, loja — responde a esses
dois eventos. É por isso que o tema funciona: a variável explicativa não é
preço nem sazonalidade, é **o resultado do último jogo**.

## As três versões

| Pasta | Conteúdo | Objetivo |
|---|---|---|
| `1_tabela_unica/` | 1 CSV, grão = **sócio × mês** (120.079 linhas × 32 colunas) | Limpar e **normalizar** no Power Query. O grão foi escolhido para que a análise de coorte caiba numa tabela só |
| `2_modelo_estrela_bruto/` | 12 CSVs sujos | Limpeza tabela a tabela + relacionamentos |
| `3_modelo_estrela_limpo/` | 12 CSVs limpos | Gabarito validado (11 titulares por jogo, gols que fecham com o placar) |

Separador `;`, decimal `,`, UTF-8 com BOM — importe com localidade
**Português (Brasil)**.

## O modelo

```
dim_calendario ──┐
dim_socios ──────┼─→ fato_socio_mensalidade ──N:1──→ dim_planos_socio
                 │
dim_jogadores ───┼─→ fato_escalacao ──N:1──→ fato_partidas ──N:1──→ dim_adversarios
                 │      (ponte N:N)                │
dim_produtos ────┼─→ fato_vendas_loja              └──N:1──→ dim_competicoes
                 └─→ fato_bilheteria ──N:1──────────┘
```

Cinco fatos com grãos diferentes — mensalidade, participação em partida,
partida, linha de bilheteria e item de venda.

Regra do Power BI: entre duas tabelas só pode haver **um** relacionamento
ativo, e de uma tabela para outra só pode existir **um** caminho de filtro
ativo. Um calendário ligado a vários fatos não fere a regra (cada ligação é
um par diferente). A única relação inativa do modelo é
`dim_calendario` → `dim_socios[SOC-Data_Cancelamento]` (veja o passo 7).

## A ponte N:N: `fato_escalacao`

Um jogador atua em **muitas** partidas; uma partida escala **muitos**
jogadores. Nenhuma das duas tabelas pode apontar para a outra — a relação só
se resolve com uma terceira tabela no meio, e é essa a definição de
muitos-para-muitos.

O detalhe que importa: **a ponte carrega medidas**. Minutos, gols,
assistências e cartões são atributos da PARTICIPAÇÃO, não do jogador nem da
partida. Por isso `fato_escalacao` é uma tabela fato associativa, e não um
mero de-para. Perguntas que só ela responde:

* Quantos gols o Erivaldo fez? (**25** no período — confira.)
* Qual a média de minutos por posição?
* O time pontua mais quando determinado jogador é titular?
* Quem lidera em cartões por minuto jogado?

Cuidado clássico: `COUNTROWS(fato_escalacao)` **não** conta partidas nem
jogadores — conta participações. Para contar partidas use
`DISTINCTCOUNT(fato_escalacao[ESC-Partida_ID])`.

## Os seis achados plantados (não conte para a turma antes da hora)

1. **O rebaixamento esvazia o clube.** O churn mensal médio do período é
   **7,4%**, mas nos três meses seguintes ao rebaixamento
   ele vai a **18,0%**. Coloque a série mensal de
   cancelamentos num gráfico de linha e marque 24/11/2024.
2. **O acesso traz todo mundo de volta.** Nos três meses em torno do acesso
   o churn cai para **3,1%** e as adesões explodem.
3. **A ARMADILHA — o torcedor de ocasião.** As coortes que entraram na
   euforia do acesso (out/2025 a jan/2026) trouxeram
   **1.533 sócios por mês** em média, contra
   **561** das coortes de jul–set/2025. Mas permanecem 5
   meses ou mais em apenas **78,0%** dos casos, contra
   **88,2%** de quem entrou nos meses anteriores. **A captação
   triplicou e a qualidade caiu.** É a lição mais valiosa do dataset:
   crescer rápido não é o mesmo que crescer bem.

   Duas advertências metodológicas que valem a aula inteira:
   *  **Compare coortes VIZINHAS, nunca com a média de todas.** As coortes
      de set–dez/2024 retêm só **31,0%** porque assinaram às
      vésperas do rebaixamento. Jogá-las na mesma média faz a coorte da
      euforia parecer ótima — e a conclusão sai invertida.
   *  **Compare coortes na MESMA IDADE.** Nos dois primeiros meses a coorte
      da euforia parece excelente; ela só desmonta a partir do terceiro,
      quando a novidade passa. Olhar o total de sócios, que só cresce,
      esconde tudo isso.
4. **O torcedor cancela quando o time perde.** Cruze o churn do mês com
   `CLUBE-Aproveitamento_Recente` (pontos nos últimos 5 jogos): a correlação
   é **-0,19** — negativa, como esperado, mas modesta.
   Tirando os quatro meses do choque de rebaixamento, que são um evento e
   não uma tendência, ela sobe para **-0,38**.
   Vale a discussão em sala: um choque isolado ATRAPALHA a leitura da
   relação contínua, e saber quando remover um período é parte do trabalho.
5. **O sócio enche o estádio e derruba a renda.** Correlação entre a fatia
   de sócios no público e a receita por torcedor: **-0,65**.
   Nos jogos com mais sócios que a mediana a renda por torcedor fica em
   **R$ 22,52**, contra **R$ 29,60** nos
   demais — os planos Diamante e Ouro dão ingresso incluso, então o sócio
   ocupa a cadeira sem passar pela bilheteria. Faça a dispersão
   `Publico_Socios` × `Renda por Torcedor`. É um trade-off real de gestão,
   não um erro do dado: o clube troca receita de portaria por receita
   recorrente, que é mais previsível.
6. **Clássico é outro campeonato.** O Derby do Café e o clássico estadual
   levam em média **20.568** pessoas contra
   **10.144** de um jogo comum — e enchem a Arena até na
   Série C, quando nada mais enchia.

## Números do gabarito (versão limpa)

| Indicador | Valor |
|---|---|
| Sócios que passaram pelo quadro | 14.000 |
| Sócios ativos em 30/06/2026 | 6.471 |
| Churn mensal médio | 7,4% |
| Receita de mensalidades (recebida) | R$ 6.426.366,70 |
| Receita de bilheteria | R$ 19.599.499,02 |
| Receita da loja (líquida de desconto) | R$ 7.712.907,33 |
| Partidas | 120 (59 em casa) |
| Público médio em casa | 12.088 |
| Artilheiro do período | Erivaldo (25 gols) |

## Erros plantados (incidência baixa e irregular)

1. **O nome do adversário aparece grafado de vários jeitos** em
   `PART-Adversario_Nome_Sumula` — é o campo digitado à mão na súmula de
   cada jogo: `Vila Marítima FC`, `VILA MARÍTIMA FC`, `Vila Maritima FC`,
   `Vila`, `Vila Marítima F.C.`. O MESMO clube, cinco linhas no gráfico.

   **Esta é a lição mais importante da limpeza deste dataset:** não relacione
   tabelas por nome, relacione por **chave**. `PART-Adversario_ID` está
   limpo e resolve tudo. A coluna de texto existe justamente para mostrar o
   que acontece com quem tenta agrupar pelo nome — e para treinar o de-para
   quando não há chave disponível (que é a situação real de quem recebe uma
   planilha de fora).
2. **O estádio é digitado à mão na súmula**: `Arena Gleba Palhano`,
   `Gleba Palhano`, `ARENA GLEBA PALHANO`, `Ar. Gleba Palhano`,
   `Arena Gleba Palhano ` — com e sem o prefixo, com e sem acento.
3. Espaços perdidos, CAIXA alta/baixa e acentos removidos em nomes de
   sócios, cidades, posições e apelidos.
4. **Datas em formatos mistos** e diferentes POR TABELA — o sistema de
   sócios, a bilheteria e a súmula são três sistemas distintos.
5. Valores como texto com vírgula decimal e alguns `R$ 1.234,56`; a nota do
   jogador ora `7.4`, ora `7,4`.
6. Percentuais ora `0,30`, ora `0,30%`.
7. Booleanos por coluna inteira: `Sim/Não`, `S/N`, `1/0`, `VERDADEIRO/FALSO`.
8. Sinônimos: `Vitória`/`VITORIA`/`V`; `Casa`/`Mandante`/`M`;
   `Meia-entrada`/`MEIA`/`1/2 entrada`; `Titular`/`11 inicial`;
   `Cancelado`/`Inativo`.
9. CPF e telefone com e sem máscara.
10. **Duplicatas** por reprocessamento: mensalidades (88), escalação (47),
    loja (64), bilheteria (29), partidas (6) e tabelão (92). A duplicata na
    escalação é traiçoeira: **infla os gols do artilheiro** e quebra a
    validação de 11 titulares.
11. **Sentinelas de texto**: `Não se aplica` em `SOC-Data_Cancelamento`
    (sócio ativo), `JOG-Data_Saida` (quem está no elenco), `Não paga` em
    `MENS-Data_Pagamento` e `Não se aplica` em `LOJA-Socio_ID` (venda para
    não sócio). Converta com `try ... otherwise null`.

**As chaves (`*_ID`) NUNCA foram sujadas** — nenhum relacionamento quebra.

## Roteiro Power Query (estado ótimo)

1. Importar com `;`, **desligar** a detecção automática de tipos.
2. `Text.Trim` / `Text.Clean` em tudo. Para adversário e estádio, montar um
   **de-para** (Inserir Dados + Mesclar) — não tente resolver com
   `Text.Proper`, porque `Vila` e `Vila Marítima FC` continuam diferentes.
3. Datas com localidade pt-BR, tratando as sentinelas antes.
4. Valores: remover `R$ `, tipar decimal. Nos percentuais, remover o `%`
   **sem** dividir por 100 (o número já está em fração).
5. **Remover duplicatas pelas chaves** — na escalação isso é obrigatório
   antes de qualquer soma de gols.
6. Colunas deixadas de fora **de propósito**:
   * `Coorte_Adesao` = ano-mês de `SOC-Data_Adesao` (a chave do achado 3).
   * `Meses_Desde_Adesao` = meses entre a coorte e a competência (o eixo da
     curva de retenção).
   * `Receita_Item` = quantidade × preço × (1 − desconto).
   * `Renda_Por_Torcedor` = `PART-Renda_Bruta` ÷ `PART-Publico_Total`.
   * `Taxa_Ocupacao` = `PART-Publico_Total` ÷ 28.000.
   * `Saldo_Gols` = gols marcados − sofridos; `Aproveitamento` = pontos ÷ 3.
7. Relacione `dim_calendario[CAL-Data]` com `PART-Data_Partida`,
   `MENS-Data_Competencia` e `LOJA-Data_Venda` — os três **ativos**, porque
   cada um é o único caminho do calendário até a sua tabela. Crie também
   `dim_calendario[CAL-Data]` → `dim_socios[SOC-Data_Cancelamento]`, mas
   **inativo**: ativo, ele abriria um segundo caminho do calendário até as
   mensalidades e as vendas (passando por `dim_socios`) e o modelo ficaria
   ambíguo. A medida `Cancelamentos` liga essa relação com `USERELATIONSHIP`.

## Medidas DAX

```dax
-- ══ Quadro social e churn ═══════════════════════════════════════════════
Sócios Ativos = DISTINCTCOUNT(fato_socio_mensalidade[MENS-Socio_ID])
Receita de Sócios = SUM(fato_socio_mensalidade[MENS-Valor_Pago])
Ticket Médio do Sócio = DIVIDE([Receita de Sócios], [Sócios Ativos])

Cancelamentos =
    CALCULATE(DISTINCTCOUNT(dim_socios[SOC-Socio_ID]),
        USERELATIONSHIP(dim_calendario[CAL-Data],
                        dim_socios[SOC-Data_Cancelamento]))

Churn Mensal % = DIVIDE([Cancelamentos], [Sócios Ativos])

-- ══ COORTE: o coração do dataset ════════════════════════════════════════
-- Eixo X = Meses_Desde_Adesao, quebra = Coorte_Adesao (ambas criadas no
-- Power Query). A matriz resultante É a curva de retenção.
Sócios da Coorte =
    CALCULATE(DISTINCTCOUNT(fato_socio_mensalidade[MENS-Socio_ID]),
        ALLEXCEPT(dim_socios, dim_socios[SOC-Coorte_Adesao]))

Retenção % =
VAR base = CALCULATE([Sócios Ativos],
    fato_socio_mensalidade[MENS-Meses_Como_Socio] = 1,
    ALLEXCEPT(dim_socios, dim_socios[SOC-Coorte_Adesao]))
RETURN DIVIDE([Sócios Ativos], base)

-- ══ Desempenho em campo ════════════════════════════════════════════════
Pontos = SUM(fato_partidas[PART-Pontos_Conquistados])
Jogos = COUNTROWS(fato_partidas)
Aproveitamento % = DIVIDE([Pontos], [Jogos] * 3)
Vitórias = CALCULATE([Jogos], fato_partidas[PART-Resultado] = "Vitória")
Saldo de Gols = SUM(fato_partidas[PART-Gols_Marcados])
              - SUM(fato_partidas[PART-Gols_Sofridos])

-- ══ Ponte N:N — medidas que vivem na escalação ═════════════════════════
Gols do Jogador = SUM(fato_escalacao[ESC-Gols])
Minutos = SUM(fato_escalacao[ESC-Minutos_Jogados])
Gols por 90 min = DIVIDE([Gols do Jogador] * 90, [Minutos])
Partidas do Jogador = DISTINCTCOUNT(fato_escalacao[ESC-Partida_ID])
Cartões por 90 min = DIVIDE(
    (SUM(fato_escalacao[ESC-Cartoes_Amarelos])) * 90, [Minutos])

-- Aproveitamento do time COM determinado jogador em campo:
Aproveitamento com o Jogador =
VAR jogos = VALUES(fato_escalacao[ESC-Partida_ID])
RETURN DIVIDE(
    CALCULATE([Pontos], TREATAS(jogos, fato_partidas[PART-Partida_ID])),
    CALCULATE([Jogos], TREATAS(jogos, fato_partidas[PART-Partida_ID])) * 3)

-- ══ Bilheteria e loja ══════════════════════════════════════════════════
Público Total = SUM(fato_partidas[PART-Publico_Total])
Público Médio = AVERAGE(fato_partidas[PART-Publico_Total])
Taxa de Ocupação = DIVIDE([Público Médio], 28000)
Renda de Bilheteria = SUM(fato_bilheteria[BIL-Receita_Setor])
Renda por Torcedor = DIVIDE([Renda de Bilheteria], [Público Total])
Receita da Loja = SUMX(fato_vendas_loja,
    fato_vendas_loja[LOJA-Quantidade] * fato_vendas_loja[LOJA-Preco_Unitario]
    * (1 - fato_vendas_loja[LOJA-Percentual_Desconto]))
Receita Total = [Receita de Sócios] + [Renda de Bilheteria] + [Receita da Loja]
```

## Sugestões de visuais

* **Cartões**: Sócios Ativos, Churn Mensal, Receita Total, Público Médio,
  Aproveitamento.
* **Linha com marcadores de evento**: sócios ativos mês a mês, com linhas
  verticais em 24/11/2024 (rebaixamento) e 05/10/2025 (acesso). O gráfico
  conta a história inteira sozinho.
* **Matriz de coorte** (o visual mais importante): linhas = mês de adesão,
  colunas = meses desde a adesão, valores = retenção %, com formatação
  condicional. A linha de out/2025 a fev/2026 descolora bem antes das outras.
* **Combinado**: churn mensal (linha) × aproveitamento nos últimos 5 jogos
  (coluna). A relação inversa salta aos olhos.
* **Dispersão**: sócios presentes × renda por torcedor, um ponto por partida
  (achado 5).
* **Barras**: público por partida, com o clássico destacado; e as três
  receitas empilhadas por mês (sócio, bilheteria, loja).
* **Tabela de artilheiros**: jogador, partidas, minutos, gols, gols por 90.
* **Decomposition Tree**: Receita Total → Fonte → Mês → Plano/Setor/Produto.
* **Segmentações**: temporada, competição, divisão, plano, canal de adesão.

## Checagens contra a versão limpa

* Exatamente **11 titulares** em cada partida (depois de remover as
  duplicatas da escalação!) e no máximo 5 substituições.
* Exatamente **1 goleiro titular** por partida.
* A soma de `ESC-Gols` de uma partida é **igual** a `PART-Gols_Marcados`.
* Nenhum jogador escalado fora da janela entre `JOG-Data_Chegada` e
  `JOG-Data_Saida`, e nenhum em duas partidas no mesmo dia.
* `BIL-Receita_Setor = BIL-Quantidade × BIL-Preco_Unitario` em 100% das
  linhas.
* Nenhuma mensalidade antes da adesão ou depois do cancelamento, e nunca
  duas no mesmo mês para o mesmo sócio.
* Bilheteria só existe para partidas com `PART-Mando_Campo = "Casa"`.
