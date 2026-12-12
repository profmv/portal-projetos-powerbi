Resumo. Projeto final de 3 horas: transformar uma tabela larga e suja do quadro de servidores de Porto das Acácias (2023-2025) e um arquivo auxiliar do censo em um modelo estrela de 8 tabelas, cerca de 15 medidas DAX e um relatório para o Conselho Municipal de Equidade.

# Espelho da Cidade - roteiro do projeto final (3 horas)

## 1. Contexto e pergunta

Porto das Acácias é uma cidade fictícia. O Conselho Municipal de Equidade quer saber:

> O quadro da prefeitura se parece com a cidade que atende e as carreiras avançam no mesmo ritmo para todos?

Você recebe um retrato do quadro em 31 de dezembro de 2023, 2024 e 2025 e uma tabela do censo por distrito. Os dados são fictícios, sem nomes nem CPF, e contêm problemas intencionais de formato e qualidade. Seu trabalho é limpar, modelar, medir e apresentar. Associação não é prova de causa: escreva suas conclusões com cautela.

## 2. Arquivos

| Pasta | Arquivo | Grão | O que observar |
|---|---|---|---|
| `1_tabela_unica/` | `quadro_servidores_2023_2025.csv` | um vínculo por ano (retrato de dezembro) | Tabela larga: colunas com prefixos `SRV-` (pessoa), `CAR-` (cargo, carreira e nível), `UNI-` (unidade e secretaria), `DIS-` (distrito de residência) e `QDR-` (fatos do retrato: ano, remuneração, dias de afastamento, liderança, situação). |
| `2_auxiliar/` | `censo_distritos.csv` | ano x distrito x sexo, com uma coluna por raça/cor | Formato largo; o código do distrito está escrito de forma diferente da tabela principal. |
| raiz | `LEIA-ME.md` | - | Dicionário de colunas, separador e codificação. Leia antes de importar. |

Uma pessoa (`SRV-`) pode ter mais de um vínculo (matrícula). Decida em cada medida se você conta pessoas ou vínculos.

## 3. Cronograma de 3 horas

| Horário | Duração | Bloco | Resultado esperado |
|---|---|---|---|
| 0:00-0:20 | 20 min | Entender o caso e os dados | Pergunta reescrita com suas palavras; lista de colunas por prefixo; grão anotado. |
| 0:20-1:20 | 60 min | Power Query | Consultas limpas e 8 tabelas carregadas. |
| 1:20-1:50 | 30 min | Modelagem | Relacionamentos 1:N, calendário marcado, filtros em uma direção. |
| 1:50-2:30 | 40 min | DAX | Cerca de 15 medidas validadas com uma tabela de conferência. |
| 2:30-3:00 | 30 min | Relatório e conclusões | 3 páginas e uma síntese com três recomendações. |
| **Total** | **180 min** | | |

Dica de ritmo: se o Power Query passar de 1:20, carregue o que já está limpo e volte depois. Um modelo simples e correto vale mais que uma limpeza perfeita sem relatório.

## 4. Passo a passo no Power Query (0:20-1:20)

Crie uma consulta de origem `stg_quadro` (sem carregar) e, a partir dela, as demais consultas por **Referência**. Faça o mesmo com `stg_censo`.

1. **Importação.** Use o separador e a codificação indicados no LEIA-ME. Confira se acentos aparecem corretamente e se a primeira linha é mesmo o cabeçalho.
2. **Limpeza de texto.** Aplique *Aparar* e *Limpar* em todas as colunas de texto. Padronize maiúsculas e minúsculas (*Colocar Cada Palavra em Maiúscula* ou *MAIÚSCULAS*) e unifique grafias com e sem acento com *Substituir Valores* ou uma tabela de-para. Junte sinônimos de categoria em um único rótulo.
3. **Datas.** As colunas de data chegam em mais de um formato. Use *Alterar Tipo > Usando Localidade* (Português - Brasil) e, onde não bastar, divida e recomponha a data. Verifique linhas em que a data de fim é anterior à de ingresso e decida um tratamento documentado.
4. **Moeda e números.** Remova `R$`, separador de milhar e texto de unidade antes de converter para *Número Decimal* com localidade pt-BR. Confira mínimo e máximo no *Perfil da Coluna*.
5. **Booleanos.** Converta as variações de sim e não (texto, letra, número) em verdadeiro/falso com uma coluna condicional.
6. **Duplicatas.** Selecione todas as colunas e use *Remover Duplicatas*. Anote quantas linhas havia antes e depois.
7. **Normalizar a tabela larga por prefixo.** Para cada dimensão, crie uma referência de `stg_quadro`, mantenha apenas a chave e as colunas do prefixo e remova duplicatas pela chave:
   - `dim_servidor` - colunas `SRV-` (chave: id do servidor).
   - `dim_cargo` - colunas `CAR-` (chave: código do cargo/nível).
   - `dim_unidade` - colunas `UNI-` (chave: código da unidade; secretaria vira atributo).
   - `dim_distrito` - colunas `DIS-` (chave: código do distrito).
   - `fato_quadro` - colunas `QDR-` mais as chaves estrangeiras (servidor, cargo, unidade, distrito, raça/cor) e a matrícula.
   Confira que cada chave é única na dimensão (*Agrupar Por* com contagem).
8. **Despivotar o censo.** Em `stg_censo`, selecione ano, distrito e sexo e use *Transformar > Despivotar Outras Colunas*. Renomeie para `raca_cor` e `habitantes`. Normalize o código do distrito para o mesmo formato de `dim_distrito`. Resultado: `fato_censo`.
9. **Dimensão compartilhada de raça/cor.** Crie `dim_raca_cor` a partir dos valores distintos de raça/cor do quadro e do censo combinados (*Acrescentar* e *Remover Duplicatas*), com os rótulos padronizados. Inclua a categoria de não declarado.
10. **Calendário.** Crie `dim_calendario` em DAX (`CALENDAR` de 01/01/2023 a 31/12/2025) ou em Power Query, com ano, mês e data.

Antes de fechar, desative o carregamento das consultas `stg_*`.

## 5. Modelo alvo (1:20-1:50)

```
                 dim_calendario
                       |
dim_servidor ---+      |      +--- dim_unidade
                |      |      |
dim_cargo ------+-- fato_quadro --+--- dim_distrito ---+
                       |                                |
                 dim_raca_cor ---------------------- fato_censo
```

* Todos os relacionamentos são 1:N, da dimensão para o fato, com filtro em direção única.
* `dim_distrito` e `dim_raca_cor` filtram os dois fatos; é isso que permite comparar quadro e população.
* `fato_quadro` relaciona-se com `dim_calendario` pela data do retrato (31/12 de cada ano) ou pelo ano; `fato_censo` pelo ano. Escolha uma regra e documente.
* Marque `dim_calendario` como tabela de datas. Oculte chaves estrangeiras no modo relatório.

## 6. Medidas DAX (1:50-2:30)

Crie uma tabela vazia `_Medidas` para organizá-las. Valide cada medida em uma matriz por ano antes de usar em visuais.

| # | Medida | Definição |
|---|---|---|
| 1 | Servidores ativos | Pessoas distintas com situação ativa no retrato (`DISTINCTCOUNT` do id do servidor). |
| 2 | Vínculos ativos | Linhas (matrículas) ativas no retrato. |
| 3 | % Mulheres | Servidores ativos mulheres / Servidores ativos (`DIVIDE`). |
| 4 | % Pessoas negras | Servidores ativos pretos e pardos / Servidores ativos, explicitando como entram os não declarados. |
| 5 | Remuneração total | Soma da remuneração bruta do retrato. |
| 6 | Remuneração mediana | Mediana da remuneração bruta por vínculo (`MEDIAN`). |
| 7 | Gap salarial de gênero | (Mediana dos homens - mediana das mulheres) / mediana dos homens. |
| 8 | % Liderança | Vínculos com função de liderança / Vínculos ativos. |
| 9 | % Mulheres na liderança | Mulheres em liderança / total de pessoas em liderança. |
| 10 | Admissões | Vínculos com data de ingresso dentro do ano do contexto. |
| 11 | Desligamentos | Vínculos com data de fim dentro do ano do contexto. |
| 12 | Rotatividade | ((Admissões + Desligamentos) / 2) / Vínculos ativos médios. |
| 13 | Absenteísmo | Dias de afastamento / dias de exposição no ano. |
| 14 | População | Soma de habitantes em `fato_censo`. |
| 15 | Índice de representação | Participação do grupo no quadro / participação do mesmo grupo na população (1 = proporcional). |
| 16 | Variação anual | Variação de uma medida em relação ao ano anterior (`CALCULATE` com `SAMEPERIODLASTYEAR` ou filtro de ano - 1). |
| 17 | Supressão n<10 | Versão protegida das medidas de proporção: retorna `BLANK()` quando o grupo tem menos de 10 pessoas. |

Conferência rápida: o total de *Servidores ativos* deve ser menor ou igual ao de *Vínculos ativos*; as proporções somam 100% quando abertas por todas as categorias.

## 7. Páginas do relatório (2:30-3:00)

1. **O espelho.** O quadro se parece com a cidade? Cartões de servidores e população, barras comparando participação por raça/cor e sexo no quadro e no censo, índice de representação por distrito de residência.
2. **Quem faz o quê.** Matriz secretaria/carreira x grupo, composição em 100% por nível, remuneração mediana e gap de gênero.
3. **A escada e o movimento.** % liderança e % mulheres na liderança por ano, admissões, desligamentos, rotatividade e absenteísmo com variação anual.

Em todas as páginas: segmentação por ano, títulos que afirmam o achado, rótulos além da cor, tooltips com numerador e denominador e células pequenas suprimidas.

## 8. Checklist de entrega

- [ ] Arquivo `.pbix` abre sem erros e atualiza a partir da pasta dos dados.
- [ ] 8 tabelas carregadas com nomes do modelo alvo; consultas `stg_*` sem carregamento.
- [ ] Relacionamentos 1:N em direção única; calendário marcado como tabela de datas.
- [ ] Medidas em `_Medidas`, com nomes claros e formato (%, R$, inteiro).
- [ ] 3 páginas do relatório com filtro de ano e supressão n<10 aplicada.
- [ ] Síntese curta (até uma página) com três achados, três recomendações e os limites dos dados.
- [ ] Registro de limpeza: linhas antes e depois, duplicatas removidas e decisões tomadas.

## 9. Rubrica (100 pontos)

| Critério | Pontos | O que se avalia |
|---|---|---|
| Power Query: limpeza e padronização | 25 | Texto, datas, moeda, booleanos e duplicatas tratados; etapas legíveis e rastreáveis. |
| Normalização e modelo estrela | 20 | 8 tabelas, chaves únicas, relacionamentos 1:N, censo despivotado e chave de distrito compatível. |
| Medidas DAX | 25 | Definições corretas, pessoa x vínculo, `DIVIDE`, `CALCULATE`, tempo e supressão. |
| Relatório e visualização | 20 | 3 páginas que respondem à pergunta, acessíveis e com denominadores visíveis. |
| Síntese e ética | 10 | Conclusões cautelosas, recomendações acionáveis, LGPD e limites declarados. |
| **Total** | **100** | |
