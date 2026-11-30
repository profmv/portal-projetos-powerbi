Resumo. Investigue a sustentabilidade fiscal e a conversão de recursos públicos em serviços no Estado fictício de Serra Dourada. O exercício percorre oito marcos, da base bruta à apresentação de uma proposta fundamentada.

# Sala de Situação Fiscal - roteiro do aluno

## Missão e entregas

A Secretaria da Fazenda e Planejamento e a Controladoria-Geral querem compreender a arrecadação, a execução orçamentária, a situação dos municípios e a qualidade das compras e obras. Os dados e os territórios são fictícios, de 2013 a 2025. Sua equipe atuará como analista: identifique padrões, explicite incertezas e proponha decisões verificáveis.

Entregue um arquivo `.pbix` funcional, uma síntese fiscal de uma página para a Secretaria com três recomendações e uma estimativa de economia, uma nota metodológica sobre cobertura, lacunas e interpretação dos alertas, e uma apresentação de dez minutos. Para cada alerta, indique a evidência adicional necessária e a decisão que ela informaria. A estimativa de economia é contrafactual e deve apresentar universo, hipótese, cálculo, exclusões e limitações; não a apresente como economia já obtida.

## Oito marcos

1. **Inventário e perguntas.** Examine o conteúdo do ZIP e o LEIA-ME. Registre fonte, período, grão, chaves, campos e qualidade de cada arquivo. Formule perguntas para os cinco capítulos e documente limites de comparabilidade.
2. **Receitas e território.** Combine os arquivos mensais de arrecadação respeitando codificação e cabeçalhos históricos. Padronize tributo, setor e código municipal com tabela de correspondência validada; confira totais antes e depois. Transforme população anual e deflator em tabelas por ano e preserve a origem territorial.
3. **Orçamento e contas.** Separe execução corrente e restos a pagar; trate os blocos da LOA, exclua subtotais e diferencie previsão de receita de dotação. Nas contas municipais, preserve a situação de entrega e use contas folha sem somar pais e filhos. Despivote transferências e reconcilie o subconjunto estadual com contas locais sem duplicá-lo.
4. **Compras e obras.** Expanda processos, itens, licitantes e lances em tabelas de grãos próprios. Valide vencedores e fornecedores; normalize itens e embalagens com equivalências e especificações. Separe contrato, item, aditivo, obra e medição; identifique pagamentos pontuais comparáveis e rejeições justificadas.
5. **Modelo e qualidade.** Construa dimensões compartilhadas e fatos com relacionamentos um-para-muitos e filtro em uma direção. Documente calendários e papéis de ente, comprador, origem e destinatário. Verifique unicidade, órfãos, totais, cobertura, estornos e reconciliações; mantenha nulos e dados ausentes distintos de zero.
6. **Indicadores.** Implemente o catálogo abaixo, documentando fórmula, numerador, denominador, recorte, unidade, cobertura e limitações. Reconcile a janela móvel com os relatórios fiscais e trate estoques como semiaditivos. Valide o cálculo em exemplos rastreáveis.
7. **Narrativa e revisão fiscal.** Construa os cinco capítulos, com ferramenta de detalhamento por ente, navegação por bookmarks e tooltips com as bases. Aplique regras oficiais somente quando vigência, regime, escopo e base forem compatíveis. Diferencie regra legal verificada, limiar didático e situação não verificável.
8. **Entrega e defesa.** Revise o PBIX e a nota metodológica, apresente a síntese e defenda as três recomendações em dez minutos. Demonstre pelo menos uma reconciliação, um alerta e a estimativa de economia; explique o que seria necessário confirmar antes da decisão.

## Cinco capítulos do relatório

| Capítulo | Pergunta | Visuais sugeridos |
|---|---|---|
| De onde vem o dinheiro | Como se compõe a arrecadação e como a previsão se compara ao realizado? | Cascata de receita; previsto e realizado por ano. |
| Do orçamento ao pagamento | Onde a execução desacelera e qual é o saldo de restos? | Funil de etapas; calendário de empenhos; evolução dos restos. |
| Saúde fiscal dos municípios | Como variam autonomia, dependência e indicadores fiscais? | Mapa esquemático; marcadores de limite; dispersão por município. |
| Comprar e construir | Quais processos, preços e obras merecem revisão? | Histograma; distribuição de preços; Pareto de fornecedores; cronograma. |
| Sustentabilidade | Como pessoal, previdência, dívida e caixa se relacionam? | Séries; árvore de decomposição; perfil do ente; recomendações. |

O mapa é esquemático e não representa limites geográficos reais. Use rótulos e ícones textuais além da cor; apresente cobertura e denominador em cada visual relevante.

## Catálogo obrigatório de medidas e técnicas

| Nível | Medidas e práticas |
|---|---|
| Básico | Totais com grão declarado e participações; execução paga sobre autorizada; diferença entre orçamento e execução; média de licitantes distintos por processo; desconto ponderado como um menos adjudicado sobre estimado. |
| Intermediário | Acumulado no ano e comparação com ano anterior; valores reais e por habitante; índice de sazonalidade; MAPE; autonomia de receita própria e dependência de transferências; dívida e caixa no último fechamento disponível; Pareto de fornecedores. |
| Avançado | RCL móvel de 12 meses; razão de pessoal e semáforo com regra legal aplicável; nota fiscal A a D com pesos ajustáveis; cobertura dos restos por caixa; HHI de fornecedores; dispersão e economia contrafactual por item; histograma ao redor do limiar didático; aditivos por natureza; desvios de custo e prazo; hierarquia de contas com `PATH`; grupo de cálculo nominal/real/per capita/% RCL; parâmetros de campo e RLS por ente. |

Declare quando uma medida for indisponível por falta de cobertura ou de base compatível. A nota fiscal é uma classificação didática com polaridade e pesos explícitos; não altera limites legais. Teste a segurança usando identidades fictícias e documente o alcance de cada papel.

## Regras e interpretação

Use `parametros_legais.xlsx` para localizar regra, escopo, período, operador, base e referência. Selecione uma única regra verificada e consulte o texto oficial aplicável ao exercício; uma correspondência ausente ou ambígua exige status `[VERIFY]`, não um semáforo conclusivo. Limiares simulados da aba `Limiar didático` são apenas referências para o histograma: não comprovam direito à dispensa nem irregularidade. Diferencie emergência de dispensa por valor e use o regime do contrato na análise de aditivos.

Fontes de partida: [LRF](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm), [Resolução do Senado 40/2001](https://legis.senado.leg.br/norma/562458/publicacao?tipoDocumento=RSF&tipoTexto=PUB), [LC 141/2012](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp141.htm), [Constituição](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm), [Lei 8.666/1993](https://www.planalto.gov.br/ccivil_03/leis/l8666cons.htm), [Lei 14.133/2021](https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm) e [Lei 13.979/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13979.htm). Registre artigo, versão histórica, data, escopo e justificativa.

Não infira causalidade ou infração apenas de uma associação ou alerta. Compare preços somente para itens, especificações, unidades e períodos compatíveis; avalie frete, escala, prazo, qualidade e condições de entrega. Valores da função Saúde e ASPS têm escopos distintos. Não interprete ausência de prestação como despesa ou receita zero.

## Avaliação - 100 pontos

| Critério | Pontos | Evidência esperada |
|---|---:|---|
| Ingestão e qualidade | 20 | Transformações rastreáveis, cobertura, rejeições e reconciliações. |
| Modelo e segurança | 20 | Grãos, relações, calendário, semiaditividade e testes de RLS. |
| Medidas e regras | 25 | Catálogo implementado, bases corretas, testes e limites compatíveis. |
| Análise e narrativa | 15 | Cinco capítulos, visuais legíveis, contexto e interpretação responsável. |
| Síntese e apresentação | 15 | Três recomendações, economia justificada, evidências e defesa oral. |
| Nota metodológica | 5 | Lacunas, hipóteses, exclusões e diligências. |
| **Total** | **100** | |

## Glossário breve

RCL é a receita corrente líquida usada como base fiscal aplicável; empenho reserva dotação, liquidação verifica a obrigação e pagamento quita a despesa; restos a pagar são despesas inscritas para pagamento posterior; ASPS são ações e serviços públicos de saúde elegíveis; aditivo modifica condições contratuais e deve ser classificado por natureza.

## PROVA

```json
{"phase":3,"scope":"student brief","evidence":["approved project design","eight milestones","five chapters","100-point rubric"],"status":"prepared for review"}
```
