Resumo. Roteiro de oito aulas para construir um observatório de equidade, testar hipóteses e apresentar recomendações ao Conselho Municipal de Equidade de Porto das Acácias.

# Espelho da Cidade - roteiro do estudante

## O desafio

Porto das Acácias é uma cidade fictícia. O Conselho quer compreender quem ingressa no serviço público, como as carreiras avançam e quem participa das decisões. Você receberá arquivos brutos de 2015 a 2025, com problemas intencionais de formato e qualidade. Construa um relatório Power BI que explique as escolhas metodológicas e ajude o Conselho a agir. Não trate associações como prova de causa.

O cenário inclui uma lei de cotas em 2017, seleção transparente para diretores escolares em 2019, pandemia em 2020-2021, campanha de autodeclaração em 2021 e canal de ouvidoria em 2022. Essas datas orientam perguntas, não antecipam conclusões.

Três personagens compostos abrem a investigação: Lia trabalha na Educação e encontra uma via transparente para concorrer à direção; Nara trabalha na Saúde e retorna de licença-maternidade; Davi trabalha em Serviços Urbanos e mora na periferia. Eles não correspondem a pessoas ou chaves da base. Use suas situações para formular perguntas e mostre somente indicadores coletivos.

## Oito marcos

1. **Inventário e perguntas.** Identifique fonte, período, grão e chave de cada arquivo. Formule hipóteses verificáveis para os cinco capítulos e registre limites das fontes.
2. **Ingestão e qualidade.** Combine a folha, trate os três conjuntos de cabeçalhos e a codificação legada, datas e categorias. Guarde o valor original, registre erros de interpretação e confira duplicatas e totais antes e depois das transformações.
3. **Modelo histórico.** Construa dimensões e fatos em estrela, com filtro de dimensão para fato. Resolva lotação, carreira e declaração na data aplicável. Distingua pessoa de vínculo e documente grãos, chaves, cardinalidades e exceções.
4. **Medidas fundamentais.** Conte pessoas ativas no fechamento, calcule participação com denominador claro, remuneração comparável e favorabilidade das perguntas comuns. Valide com contagens independentes.
5. **Carreira e movimento.** Crie indicadores de concurso, progressão, nomeações, retenção e rotatividade por motivo. Explicite população em risco, janela e tratamento de saídas.
6. **Território, remuneração e relatos.** Compare residência e trabalho, ausência por saúde e remuneração por grupos; reconcilie manifestações distintas após expansão de categorias. Apresente série de clima separada da série de registros.
7. **Análise avançada e proteção.** Implemente desafios avançados, teste filtros e segurança com identidades fictícias, aplique supressão e confira se totais e exportações permitem recuperar células ocultas.
8. **Defesa.** Revise cinco capítulos, acessibilidade e limitações. Entregue o relatório, a síntese e a nota metodológica; apresente as conclusões e recomendações em dez minutos.

## Cinco capítulos do relatório

1. **O espelho.** Quem está representado em relação à população? Mostre pirâmide populacional e mapa esquemático dos distritos; esclareça se o corte é de residência. Compatibilize domínios de censo e quadro e explicite categorias sem correspondência.
2. **Quem faz o quê.** Como os grupos se distribuem nas carreiras e níveis? Use matriz de gênero e raça/cor, pequenos múltiplos e índice de dissimilaridade, com denominadores visíveis.
3. **A escada.** Como ingresso, progressão e acesso à liderança variam? Mostre funil de concursos, tempo até evento com censura e fluxo de movimentações. Explique a diferença salarial com cascata de composição e parcela restante.
4. **A vida fora do trabalho.** Como licenças e território se relacionam com oportunidades e saídas? Compare retenção por coorte e território e use árvore de decomposição. Licenças parentais não são ausência por saúde.
5. **Voz e decisões.** Compare as perguntas equivalentes de clima nas ondas e os registros de ouvidoria em séries separadas. Um aumento de registros não identifica, por si só, a incidência real. Termine com cartões de ação.

Use drill-through agregado por carreira, unidade ou território, tooltips com numerador e denominador, e bookmarks para uma sequência guiada. Adicione rótulos ou padrões além das cores, contraste acessível e respeite preferência por movimento reduzido quando aplicável.

## Desafios DAX

**Básico**

- Conte pessoas distintas ativas no último dia do período; explique a diferença entre pessoa e vínculo.
- Calcule a participação de um grupo no quadro, incluindo não declarados no denominador aplicável. Calcule favorabilidade como respostas favoráveis divididas por respostas válidas, por pergunta e onda.
- Calcule a mediana da remuneração por vínculo principal, ajustada para jornada de referência; informe competências e rubricas usadas.

**Intermediário**

- Calcule rotatividade por motivo sobre quadro médio e absenteísmo por dias úteis líquidos sobre dias previstos. Documente datas, sobreposições, licenças excluídas e denominadores.
- Construa retenção de uma coorte de ingresso e variação anual. Faça um índice de representação: participação no quadro dividida pela participação no censo, com `TREATAS` nos domínios realmente comparáveis. Não invente denominador censitário para deficiência.
- Conte protocolos distintos após expandir categorias de ouvidoria e mostre por que a soma por categoria pode superar o total de protocolos.

**Avançado**

- Calcule o índice de Duncan por carreira para dois grupos e apresente a população coberta. Compare o diferencial bruto de medianas com o contrafactual reponderado por cargo e nível, usando suporte comum e explicitando os pesos.
- Estime tempo até primeiro posto ou promoção, com população elegível, censura por saída e fim da observação; explique se a mediana é estimável. Construa hierarquia com `PATH`, papéis de distrito com `USERELATIONSHIP`, parâmetro de campo para lentes e cenário What-if de espelhamento das nomeações ao grupo elegível.
- Implemente RLS por secretaria e testes de acesso cruzado; aplique proteção a todas as saídas. Documente as limitações de pesquisa e censo, que não são vinculados a pessoas do cadastro.

## Proteção e ética

Suprima toda célula cujo numerador ou denominador pertinente tenha `n < 10`; aplique supressão complementar quando um total, filtro, diferença entre consultas ou exportação permitir recuperar uma célula oculta. Teste gráficos, cartões, tooltips, drill-through, tabelas, totais, downloads e interações combinadas. Se não for possível impedir a recuperação, generalize ou retire o recorte. Apresente denominadores protegidos e explique a ausência de valores sem revelar contagens suprimidas.

Raça/cor e saúde vinculados a pessoas exigem proteção reforçada em dados reais; trate deficiência com a mesma proteção operacional. IDs opacos não são anonimização. Nunca vincule pesquisa anônima ou ouvidoria a servidores, nem associe deficiência, saúde e capacidade. Documente limitações, vieses de participação, diferenças entre sexo censitário e gênero, e impossibilidade de inferir causa individual. Consulte a [LGPD, art. 5º, II](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e a [metodologia de cor ou raça do IBGE](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html?edicao=38698&t=destaques).

## Entregas e avaliação

Entregue o `.pbix`; uma síntese executiva de uma página com três recomendações ao Conselho; uma nota metodológica sobre fontes, transformações, validações, limites e LGPD; e apresentação de dez minutos. O relatório deve conter os cinco capítulos e os recursos de navegação e proteção indicados acima.

| Critério | Pontos |
|---|---:|
| Inventário, ingestão, qualidade e reconciliação | 15 |
| Modelo histórico, grãos e relacionamentos | 15 |
| Medidas básicas e validação de denominadores | 15 |
| Medidas intermediárias e recortes de coorte | 15 |
| Desafios avançados, escolhas e testes | 15 |
| Ética, supressão, RLS e acessibilidade | 10 |
| Narrativa, visuais, navegação e recomendações | 10 |
| Nota metodológica e apresentação de dez minutos | 5 |
| **Total** | **100** |

A avaliação considera correção, evidência e justificativa. Registre o que não foi implementado e seus limites; uma fórmula sem definição de população ou teste não comprova o indicador.
