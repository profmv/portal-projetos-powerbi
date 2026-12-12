import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Accessibility, BookOpen, Boxes, Check, ChevronDown, CircleHelp, Database,
  Download, Expand, Eye, FileArchive, FileText, Home, Layers3, Map, Menu,
  Minimize, Network, Presentation, ShieldCheck, Sparkles, Target, X,
} from 'lucide-react'
import './styles.css'

const BASE = import.meta.env.BASE_URL

const projects = {
  'espelho-da-cidade': {
    slug: 'espelho-da-cidade',
    variant: 'civic',
    eyebrow: 'Observatório de equidade no serviço público',
    title: 'Espelho da Cidade',
    deck: 'Quem entra, quem progride e quem chega aos espaços de decisão?',
    intro: 'Em Porto das Acácias, o Conselho Municipal de Equidade precisa entender se o quadro da prefeitura se parece com a cidade que atende e se as carreiras avançam no mesmo ritmo para todos.',
    client: 'Conselho Municipal de Equidade',
    clientLabel: 'Pergunta do cliente',
    challenge: 'Como representação, carreira, remuneração, território e clima organizacional se conectam - e onde a gestão deve investigar antes de agir?',
    scope: 'Educação, Saúde, Assistência Social, Serviços Urbanos, Finanças, Jurídico e Administração',
    hero: 'espelho-da-cidade-hero.png',
    stamp: 'Porto das Acácias / cenário fictício',
    finalProject: {
      duration: '3 horas',
      lead: 'Esta é a sua chance de praticar tudo o que você aprendeu no curso, do dado bruto ao painel.',
      caseLabel: 'Pergunta do caso',
      question: 'O quadro da prefeitura se parece com a cidade que atende e as carreiras avançam no mesmo ritmo para todos?',
      numbers: [['1 + 1', 'tabelas de origem'], ['8', 'tabelas no modelo'], ['~15', 'medidas em DAX'], ['2023-2025', 'anos analisados']],
      planTitle: 'Sua jornada em 3 horas',
      plan: [
        ['0:00-0:20', 'Entender o caso e os dados', 'Leia a pergunta e inspecione as duas tabelas.'],
        ['0:20-1:20', 'Power Query', 'Limpar, padronizar e normalizar em 8 tabelas.'],
        ['1:20-1:50', 'Modelagem', 'Fatos, dimensões, relacionamentos 1:N e calendário.'],
        ['1:50-2:30', 'DAX', 'Cerca de 15 medidas: CALCULATE, DIVIDE e tempo.'],
        ['2:30-3:00', 'Painel e conclusões', 'Visuais, narrativa e síntese para a decisão.'],
      ],
      skillsTitle: 'O que você reutiliza',
      skills: [
        ['Power Query', 'Importar e limpar; padronizar texto, datas e moeda; remover duplicatas; despivotar; normalizar uma tabela larga em modelo estrela.'],
        ['Modelagem', 'Fatos e dimensões, relacionamentos 1:N e tabela calendário.'],
        ['DAX', 'Medidas básicas, CALCULATE, DIVIDE, inteligência de tempo e medidas de proporção.'],
        ['Visualização e narrativa', 'Um painel claro que responde à pergunta e conta uma história.'],
      ],
      deliverable: 'Entrega: arquivo .pbix funcional e uma síntese curta com as suas conclusões.',
    },
    stats: [
      ['8 aulas', 'Percurso sugerido'],
      ['Intermediário', 'Nível de Power BI'],
      ['2015-2025', 'Janela analítica'],
    ],
    timeline: [
      ['2017', 'Lei municipal fictícia de cotas', 'Observe ingresso e composição sem confundir marco normativo com efeito causal.'],
      ['2019', 'Seleção transparente de diretores', 'Compare vias de acesso à liderança e populações elegíveis.'],
      ['2020-21', 'Pandemia e contratos temporários', 'Separe composição do quadro, tipo de vínculo e motivos de saída.'],
      ['2021', 'Campanha de autodeclaração', 'Trate mudanças de cobertura e vigência antes de comparar grupos.'],
      ['2022', 'Novo canal de ouvidoria', 'Leia registros administrativos e percepção de segurança como sinais distintos.'],
    ],
    sources: [
      { icon: 'people', title: 'Pessoas e vínculos', files: 'XLSX', paths: ['cadastro_servidores.xlsx'], grain: 'pessoa, vínculo e declaração por vigência', mess: 'Datas mistas, grafias divergentes, mais de um vínculo e não declaração.' },
      { icon: 'money', title: 'Folha mensal', files: 'CSV', paths: ['folha/folha_AAAA_MM.csv'], grain: 'vínculo por competência', mess: 'Três famílias de cabeçalhos, rubricas em colunas e arquivos legados em Latin-1.' },
      { icon: 'career', title: 'Carreira, concursos e afastamentos', files: 'CSV + XLSX', paths: ['movimentacoes.csv', 'concursos.csv', 'afastamentos.xlsx'], grain: 'evento ordenado, concurso e episódio por vínculo', mess: 'Eventos fora de ordem, campos condicionais e dias sobrepostos.' },
      { icon: 'voice', title: 'Clima e ouvidoria', files: 'XLSX + JSON', paths: ['pesquisa_clima_AAAA.xlsx', 'ouvidoria.json'], grain: 'resposta anônima e manifestação', mess: 'Perguntas em formato largo, arrays, categorias repetidas e ondas diferentes.' },
      { icon: 'map', title: 'Estrutura e território', files: 'XLSX + CSV + TopoJSON', paths: ['estrutura_organizacional.xlsx', 'tabela_carreiras.xlsx', 'censo_distritos.csv', 'mapa_distritos.topojson'], grain: 'unidade, carreira e célula censitária', mess: 'Hierarquia, vigências, códigos com zeros e geometria esquemática.' },
    ],
    model: {
      dimensions: ['Data', 'Servidor', 'Vínculo', 'Cargo e nível', 'Unidade', 'Distrito', 'Grupo demográfico'],
      facts: ['Quadro mensal', 'Folha mensal', 'Eventos de carreira', 'Afastamentos', 'Clima', 'Ouvidoria', 'Censo', 'Concursos'],
      grain: 'Defina primeiro se cada linha representa pessoa, vínculo, evento, competência ou resposta. Uma pessoa pode ter mais de um vínculo legítimo.',
      relation: 'Prefira dimensões compartilhadas, fatos separados e filtros em uma direção. Papéis de distrito exigem relações explícitas.',
    },
    transformations: [
      ['01', 'Inventarie antes de combinar', 'Registre arquivos, codificação, período, cabeçalhos e chaves. Não promova a primeira linha por reflexo.'],
      ['02', 'Normalize sem apagar significado', 'Padronize texto, datas e categorias; preserve não coletado, não declarado e erro de origem como estados distintos.'],
      ['03', 'Reconstrua o tempo', 'Ordene eventos, aplique vigências e materialize o estado do vínculo no fechamento de cada competência.'],
      ['04', 'Proteja os denominadores', 'Declare quem podia estar em cada análise, qual o vínculo principal e quando uma célula precisa ser suprimida.'],
      ['05', 'Reconcilie', 'Confira aberturas, admissões e saídas; totais da folha; funil de concursos; geometrias e chaves sem correspondência.'],
    ],
    chapters: [
      ['O espelho', 'Representação do quadro em relação à população, com recorte territorial declarado.', ['pirâmide ou barras divergentes', 'mapa esquemático', 'cartões com denominador']],
      ['Quem faz o quê', 'Concentração de grupos entre carreiras e níveis, sem reduzir pessoas a uma única dimensão.', ['matriz carreira x grupo', 'pequenos múltiplos', 'composição em 100%']],
      ['A escada', 'Ingresso, progressão e acesso à liderança ao longo do tempo.', ['funil de concursos', 'tempo até evento', 'fluxo de carreira']],
      ['A vida fora do trabalho', 'Deslocamento, licenças, jornada e retenção lidos com cautela.', ['coortes de retenção', 'comparação territorial', 'árvore de decomposição']],
      ['Voz e decisões', 'Clima e ouvidoria como fontes diferentes, sem identificar pessoas.', ['série por onda', 'inclinação entre grupos', 'cartões de ação']],
    ],
    personas: [
      ['Lia', 'Educação', 'O que muda quando os critérios de acesso à direção se tornam transparentes?'],
      ['Nara', 'Saúde', 'O acesso a funções de confiança muda depois do retorno da licença-maternidade?'],
      ['Davi', 'Serviços Urbanos', 'Como território, deslocamento e escala entram na análise de retenção?'],
    ],
    ethicsTitle: 'Equidade exige contexto e proteção',
    ethics: [
      'Mostre denominadores e cobertura em cada comparação.',
      'Suprima células com menos de 10 pessoas ou respostas válidas. Proteja também os totais que permitam deduzir essas células.',
      'Não associe afastamento ou deficiência à capacidade individual.',
      'Diferencie associação, mecanismo plausível e conclusão causal.',
      'Use somente agregados protegidos em painéis, tooltips e exportações.',
    ],
    glossary: [
      ['Vínculo principal', 'Regra analítica para contar pessoas uma vez em distribuições ocupacionais; não elimina os demais vínculos.'],
      ['Vigência', 'Intervalo em que uma declaração, lotação ou regra vale para uma observação.'],
      ['Índice de representação', 'Relação entre participação no quadro e participação em uma população de referência compatível.'],
      ['Retenção por coorte', 'Acompanhamento de grupos que ingressaram no mesmo período, respeitando censura e exposição.'],
      ['Favorabilidade', 'Proporção de respostas favoráveis entre respostas válidas de uma pergunta comparável.'],
      ['Supressão', 'Ocultação de células pequenas, inclusive de forma complementar, para reduzir risco de identificação.'],
    ],
    delivery: ['Arquivo .pbix organizado e funcional', 'Síntese executiva de uma página com três recomendações', 'Nota metodológica sobre limites, denominadores e LGPD', 'Apresentação de 10 minutos com sequência guiada'],
    rubric: [
      ['Inventário, ingestão, qualidade e reconciliação', 15, 'Arquivos, tipos, chaves, rastreabilidade e conciliações.'],
      ['Modelo histórico, grãos e relacionamentos', 15, 'Vigências, granularidade e filtros coerentes.'],
      ['Medidas básicas e validação de denominadores', 15, 'Definições, populações e testes reproduzíveis.'],
      ['Medidas intermediárias e recortes de coorte', 15, 'Exposição, tempo e comparabilidade declarados.'],
      ['Desafios avançados, escolhas e testes', 15, 'Implementações justificadas e limites registrados.'],
      ['Ética, supressão, RLS e acessibilidade', 10, 'Proteções aplicadas a todas as saídas.'],
      ['Narrativa, visuais, navegação e recomendações', 10, 'Cinco capítulos e decisões sustentadas.'],
      ['Nota metodológica e apresentação de dez minutos', 5, 'Síntese, limites e defesa consistentes.'],
    ],
  },
  'sala-situacao-fiscal': {
    slug: 'sala-situacao-fiscal',
    variant: 'fiscal',
    eyebrow: 'Gestão fiscal, compras e entregas públicas',
    title: 'Sala de Situação Fiscal',
    deck: 'Onde o dinheiro público perde ritmo antes de virar serviço?',
    intro: 'A Secretaria da Fazenda e Planejamento e a Controladoria-Geral precisam acompanhar Serra Dourada e seus municípios sem confundir alerta, evidência e conclusão.',
    client: 'Secretaria da Fazenda e Planejamento + Controladoria-Geral',
    clientLabel: 'Missão da sala',
    challenge: 'O Estado e seus municípios sustentam os serviços públicos - e em quais etapas da receita, despesa, compra ou obra a execução pede uma investigação mais profunda?',
    scope: 'Estado de Serra Dourada e seus 96 municípios fictícios, incluindo Porto das Acácias',
    hero: 'sala-situacao-fiscal-hero.png',
    stamp: 'Serra Dourada / cenário fictício',
    finalProject: {
      duration: '3 horas',
      lead: 'Esta é a sua chance de praticar tudo o que você aprendeu no curso, do dado bruto ao painel.',
      caseLabel: 'Pergunta do caso',
      question: 'Em quais etapas da receita e da despesa dos 96 municípios a execução perde ritmo antes de virar serviço?',
      numbers: [['1 + 1', 'tabelas de origem'], ['6', 'tabelas no modelo'], ['~15', 'medidas em DAX'], ['96', 'municípios, 2023‑2025']],
      planTitle: 'Sua jornada em 3 horas',
      plan: [
        ['0:00-0:20', 'Entender o caso e os dados', 'Leia a pergunta e inspecione as duas tabelas.'],
        ['0:20-1:15', 'Power Query', 'Limpar, padronizar e normalizar em 6 tabelas.'],
        ['1:15-1:45', 'Modelagem', 'Fatos, dimensões, relacionamentos 1:N e calendário.'],
        ['1:45-2:30', 'DAX', 'Cerca de 15 medidas: CALCULATE, DIVIDE e tempo.'],
        ['2:30-3:00', 'Painel e conclusões', 'Visuais, narrativa e síntese para a decisão.'],
      ],
      skillsTitle: 'O que você reutiliza',
      skills: [
        ['Power Query', 'Importar e limpar; padronizar texto, datas e moeda; remover duplicatas; despivotar; normalizar uma tabela larga em modelo estrela.'],
        ['Modelagem', 'Fatos e dimensões, relacionamentos 1:N e tabela calendário.'],
        ['DAX', 'Medidas básicas, CALCULATE, DIVIDE, inteligência de tempo e medidas de proporção.'],
        ['Visualização e narrativa', 'Um painel claro que responde à pergunta e conta uma história.'],
      ],
      deliverable: 'Entrega: arquivo .pbix funcional e uma síntese curta com as suas conclusões.',
    },
    stats: [
      ['8 aulas', 'Percurso sugerido'],
      ['Intermediário', 'Nível de Power BI'],
      ['2013-2025', 'Janela analítica'],
    ],
    timeline: [
      ['2015-16', 'Recessão', 'Leia receita, despesa e valores reais no mesmo calendário.'],
      ['2018', 'Compras consorciadas', 'Compare itens equivalentes, escala, concorrência e logística.'],
      ['2019', 'Reforma de pessoal e previdência', 'Separe mudança de regra, estoque e fluxo ao longo do tempo.'],
      ['2020-21', 'Compras emergenciais', 'Isole fundamentos e contexto antes de avaliar modalidade ou preço.'],
      ['2021', 'Pregão eletrônico no cenário', 'Acompanhe competição e desconto em universos comparáveis.'],
    ],
    sources: [
      { icon: 'money', title: 'Receita e orçamento', files: 'CSV + XLSX', paths: ['receita/arrecadacao_AAAA_MM.csv', 'despesa/execucao_AAAA.csv', 'loa_previsao.xlsx', 'deflator.csv'], grain: 'competência, tributo, dotação e estágio', mess: 'Cabeçalhos variáveis e previsão e realização em estruturas diferentes.' },
      { icon: 'document', title: 'Contas, transferências e regras', files: 'XLSX + CSV', paths: ['contas_municipais/contas_AAAA.csv', 'transferencias.xlsx', 'relatorios_fiscais.csv', 'parametros_legais.xlsx'], grain: 'ente por ano ou quadrimestre e fluxo entre entes', mess: 'Contas pai e filha, anos sem declaração e regras que dependem de escopo e vigência.' },
      { icon: 'procurement', title: 'Licitações e contratos', files: 'JSON + CSV + XLSX', paths: ['licitacoes.json', 'contratos.csv', 'aditivos.csv', 'fornecedores.csv', 'catalogo_itens.xlsx'], grain: 'processo, item, lance, contrato e aditivo', mess: 'Arrays, fornecedores duplicados, unidades de embalagem e fundamentos heterogêneos.' },
      { icon: 'works', title: 'Obras e medições', files: 'XLSX', paths: ['obras.xlsx'], grain: 'obra, boletim e evento financeiro', mess: 'Acumulados, datas ausentes, status de fechamento e relação com contratos.' },
      { icon: 'map', title: 'Pessoal, previdência e território', files: 'CSV + XLSX + TopoJSON', paths: ['folha_previdencia.csv', 'cadastro_municipios.xlsx', 'mapa_municipios.topojson'], grain: 'ente por competência e município por ano', mess: 'Estoques semiaditivos, códigos divergentes, população anual e geometria esquemática.' },
    ],
    model: {
      dimensions: ['Data', 'Ente', 'Município', 'Conta', 'Item', 'Fornecedor', 'Modalidade', 'Contrato e obra'],
      facts: ['Receita', 'Orçamento e execução', 'Restos a pagar', 'Transferências', 'Processos e lances', 'Contratos e aditivos', 'Medições', 'Pessoal e previdência'],
      grain: 'Não some estágios da despesa entre si. Declare se a linha representa saldo, movimento, item, processo, contrato ou fechamento.',
      relation: 'Modele papéis de comprador, recebedor e destino sem ambiguidade. Saldos usam o último fechamento aplicável; fluxos podem ser somados no período.',
    },
    transformations: [
      ['01', 'Catalogue escopo e estágio', 'Identifique ente, competência, classificação, unidade monetária e se o valor é previsto, autorizado, empenhado, liquidado ou pago.'],
      ['02', 'Resolva cadastros', 'Canonize códigos de entes, fornecedores e itens; preserve aliases e registre correspondências incompletas.'],
      ['03', 'Normalize o comparável', 'Converta embalagens, especificações, moeda real e população antes de comparar preço, gasto ou capacidade fiscal.'],
      ['04', 'Trate tempo e saldos', 'Construa calendário comum, janela móvel completa e regra de último fechamento para dívida, caixa e progresso físico.'],
      ['05', 'Reconcilie o fluxo', 'Evite dupla contagem entre execução e restos; conecte processo, lance, contrato, aditivo, obra e medição.'],
    ],
    chapters: [
      ['De onde vem o dinheiro', 'Explique a composição da receita e compare a previsão com a arrecadação.', ['cascata da receita', 'previsto e realizado', 'série real e per capita']],
      ['Do orçamento ao pagamento', 'Siga autorização, empenho, liquidação e pagamento. Acompanhe os restos separadamente.', ['funil de estágios', 'calendário dos empenhos', 'posição dos restos']],
      ['Saúde fiscal dos municípios', 'Compare a autonomia das receitas e os indicadores fiscais na escala de cada ente.', ['mapa municipal', 'dispersão de autonomia e pessoal', 'perfil do ente']],
      ['Comprar e construir', 'Compare licitantes e preços equivalentes. Relacione a execução dos contratos com o avanço físico das obras.', ['histograma de valores', 'distribuição de preços', 'cronograma previsto e real']],
      ['Sustentabilidade', 'Relacione pessoal, previdência, dívida e caixa para sustentar as recomendações.', ['séries de fechamento', 'árvore de decomposição', 'cartões de recomendação']],
    ],
    ethicsTitle: 'O que verificar antes de concluir',
    ethics: [
      'Declare base, regime, abrangência e vigência de cada regra.',
      'Consulte Parâmetros para a regra verificada por escopo, regime e data. Use Limiar didático [VERIFY] somente na análise da distribuição.',
      'Compare preços apenas entre especificações, unidades e períodos compatíveis.',
      'Trate economia contrafactual como referência de triagem, não como valor garantido.',
      'Indique a evidência adicional necessária antes de concluir sobre cada alerta.',
    ],
    glossary: [
      ['RCL', 'Receita Corrente Líquida usada em indicadores fiscais; exige escopo e janela temporal compatíveis.'],
      ['Empenho', 'Reserva orçamentária para uma despesa; não equivale automaticamente a entrega ou pagamento.'],
      ['Liquidação', 'Reconhecimento de que o objeto ou serviço devido foi verificado nas condições registradas.'],
      ['Restos a pagar', 'Despesas empenhadas e não pagas até o encerramento, com situação acompanhada em exercícios seguintes.'],
      ['ASPS', 'Ações e Serviços Públicos de Saúde, cujo enquadramento depende de classificação e regra aplicável.'],
      ['Aditivo', 'Alteração contratual de valor, prazo ou objeto que deve ser lida por natureza e base de referência.'],
    ],
    delivery: ['Arquivo .pbix organizado e funcional', 'Síntese fiscal de uma página com três recomendações e estimativa explicada', 'Nota metodológica sobre lacunas, regras e interpretação de alertas', 'Apresentação de 10 minutos com evidência e próximo passo'],
    rubric: [
      ['Ingestão e qualidade', 20, 'Transformações rastreáveis, cobertura, rejeições e reconciliações.'],
      ['Modelo e segurança', 20, 'Grãos, relações, calendário, semiaditividade e testes de RLS.'],
      ['Medidas e regras', 25, 'Catálogo implementado, bases corretas, testes e limites compatíveis.'],
      ['Análise e narrativa', 15, 'Cinco capítulos, visuais legíveis, contexto e interpretação responsável.'],
      ['Síntese e apresentação', 15, 'Três recomendações, economia justificada, evidências e defesa oral.'],
      ['Nota metodológica', 5, 'Lacunas, hipóteses, exclusões e diligências.'],
    ],
  },
}

const sourceIcons = {
  people: Network, money: Database, career: Layers3, voice: CircleHelp, map: Map,
  document: FileText, procurement: Boxes, works: Presentation,
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-20% 0px -65%', threshold: [0, .2, .5] })
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function Header({ project }) {
  const [open, setOpen] = useState(false)
  const links = [['projeto-final', 'Projeto final'], ['missao', 'Missão'], ['fontes', 'Fontes'], ['modelo', 'Modelo'], ['roteiro', 'Roteiro'], ['entrega', 'Entrega']]
  const active = useActiveSection(useMemo(() => links.map(([id]) => id), []))
  return <header className="kit-nav">
    <a className="kit-brand" href={`${BASE}#projetos`} aria-label="Voltar ao portal de projetos"><span>PB</span><strong>Projetos Power BI</strong></a>
    <button className="menu-button" type="button" aria-expanded={open} aria-controls="kit-menu" onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}<span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span></button>
    <nav id="kit-menu" className={open ? 'open' : ''} aria-label="Navegação do kit">
      {links.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="nav-home" href={`${BASE}#projetos`}><Home /> Portal</a>
  </header>
}

function Hero({ project }) {
  const dataUrl = `${BASE}projetos/${project.slug}/downloads/base-v1-${project.slug}.zip`
  return <section className="hero" id="inicio">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-image" style={{ backgroundImage: `url(${BASE}assets/projects/${project.hero})` }}><div className="hero-scan" /></div>
    <div className="hero-copy">
      <p className="eyebrow">{project.eyebrow}</p>
      <h1>{project.title}</h1>
      <p className="hero-deck">{project.deck}</p>
      <p className="hero-intro">{project.intro}</p>
      <div className="hero-actions">
        <a className="primary-action" href={dataUrl} download><Download /> Baixar base V1</a>
        <a className="secondary-action" href="#missao"><Target /> Ler a missão</a>
      </div>
      <p className="download-note"><FileArchive /> Dados brutos para limpar e normalizar no Power Query.</p>
    </div>
    <aside className="hero-brief" aria-label="Resumo do projeto">
      <span>{project.stamp}</span>
      {project.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><small>{label}</small></div>)}
    </aside>
  </section>
}

function Mission({ project }) {
  return <section className="mission section-shell" id="missao">
    <div className="section-kicker"><Target /><span>{project.clientLabel}</span></div>
    <div className="mission-grid">
      <div><p className="client-name">{project.client}</p><h2>{project.challenge}</h2></div>
      <div className="scope-card"><span>Escopo do caso</span><p>{project.scope}</p><small>Os órgãos, as pessoas e os dados do caso são fictícios.</small></div>
    </div>
    <div className="timeline" aria-label="Linha do tempo do cenário">
      {project.timeline.map(([year, title, text]) => <article key={year}><span className="timeline-year">{year}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
    </div>
    {project.personas && <div className="personas">
      <h3>Perguntas a partir de personagens compostos</h3>
      <div>{project.personas.map(([name, area, question]) => <article key={name}>
        <span>{area}</span><h4>{name}</h4><p>{question}</p>
      </article>)}</div>
      <p>Os personagens inspiram a investigação. Eles não correspondem a registros da base.</p>
    </div>}
  </section>
}

function useFullscreen(ref) {
  const [active, setActive] = useState(false)
  const supported = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled)
  useEffect(() => {
    const sync = () => setActive(document.fullscreenElement === ref.current)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [ref])
  const toggle = () => {
    if (document.fullscreenElement === ref.current) document.exitFullscreen()
    else ref.current?.requestFullscreen?.()
  }
  return { active, supported, toggle }
}

// 16:9 slide. All sizes scale with the container width (see the "Final project slide" block in styles.css).
function SlideFrame({ project }) {
  const data = project.finalProject
  return <div className="fp-frame" data-slide-frame>
    <article className="fp-slide" aria-labelledby="fp-title">
      <div className="fp-grid" aria-hidden="true" />
      <header className="fp-top">
        <p className="fp-eyebrow">Projeto final do curso <span aria-hidden="true">/</span> <b>{project.title}</b></p>
        <p className="fp-duration"><strong>{data.duration}</strong><span>para entregar</span></p>
      </header>
      <div className="fp-main">
        <div className="fp-intro">
          <h3 id="fp-title">Projeto final <span>do curso</span></h3>
          <p className="fp-lead">{data.lead}</p>
          <div className="fp-case"><span>{data.caseLabel}</span><p>{data.question}</p></div>
          <dl className="fp-numbers">
            {data.numbers.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}
          </dl>
        </div>
        <div className="fp-plan">
          <h4>{data.planTitle}</h4>
          <ol>
            {data.plan.map(([time, title, text]) => <li key={time}><time>{time}</time><div><strong>{title}</strong><span>{text}</span></div></li>)}
          </ol>
        </div>
      </div>
      <div className="fp-skills">
        <h4>{data.skillsTitle}</h4>
        <ul>{data.skills.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
      </div>
      <p className="fp-deliverable"><Check aria-hidden="true" />{data.deliverable}<small>Cenário e dados fictícios</small></p>
    </article>
  </div>
}

function FinalProjectSlide({ project }) {
  const data = project.finalProject
  const stageRef = useRef(null)
  const exitRef = useRef(null)
  const { active, supported, toggle } = useFullscreen(stageRef)
  // Fullscreen hides the page controls, so keyboard focus moves to the exit button inside the stage.
  useEffect(() => { if (active) exitRef.current?.focus() }, [active])
  const png = `${BASE}assets/slides/${project.slug}-projeto-final-1920x1080.png`
  return <section className="final-project section-shell" id="projeto-final" aria-labelledby="fp-heading">
    <div className="section-heading">
      <div><span>Contexto do projeto final</span><h2 id="fp-heading">O que esperar do projeto final</h2></div>
      <p>Este é o último desafio do curso. Use o slide para alinhar a turma antes de abrir os dados.</p>
    </div>
    <div className="fp-actions">
      {supported && <button className="primary-action" type="button" aria-pressed={active} onClick={toggle}><Expand /> Ver em tela cheia</button>}
      <a className="secondary-action" href={png} download><Download /> Baixar slide (PNG)</a>
    </div>
    <div className="fp-stage" ref={stageRef}>
      <SlideFrame project={project} />
      {active && <button className="fp-exit" ref={exitRef} type="button" onClick={toggle}><Minimize /> Sair da tela cheia <small>(Esc)</small></button>}
    </div>
    <div className="fp-text" aria-label="Resumo em texto do projeto final">
      <h3>{data.caseLabel}</h3><p>{data.question}</p>
      <h3>{data.planTitle}</h3>
      <ol>{data.plan.map(([time, title, text]) => <li key={time}><time>{time}</time><strong>{title}</strong> {text}</li>)}</ol>
      <h3>{data.skillsTitle}</h3>
      <ul>{data.skills.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}</ul>
      <p className="fp-text-delivery">{data.deliverable}</p>
    </div>
  </section>
}

function focusTab(event, index, count, select) {
  const previous = (index + count - 1) % count
  const following = (index + 1) % count
  const target = {
    ArrowUp: previous,
    ArrowLeft: previous,
    ArrowDown: following,
    ArrowRight: following,
    Home: 0,
    End: count - 1,
  }[event.key]
  if (target === undefined) return
  event.preventDefault()
  select(target)
  event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[target].focus()
}

function Sources({ project }) {
  const [selected, setSelected] = useState(0)
  const item = project.sources[selected]
  return <section className="sources section-shell" id="fontes">
    <div className="section-heading"><div><span>Arquivos de origem</span><h2>Conheça as fontes antes de modelar.</h2></div><p>Identifique o que cada linha representa e registre os defeitos que precisam de tratamento no Power Query.</p></div>
    <div className="source-workbench">
      <div className="source-tabs" role="tablist" aria-label="Famílias de arquivos" aria-orientation="vertical">
        {project.sources.map((source, index) => {
          const Icon = sourceIcons[source.icon] || Database
          return <button id={`source-tab-${index}`} key={source.title} type="button" role="tab" aria-controls="source-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onKeyDown={event => focusTab(event, index, project.sources.length, setSelected)} onClick={() => setSelected(index)}><Icon /><span>{source.title}</span><small>{source.files}</small></button>
        })}
      </div>
      <article id="source-panel" className="source-detail" role="tabpanel" aria-labelledby={`source-tab-${selected}`} tabIndex={0}>
        <div className="file-stack" aria-hidden="true"><i /><i /><i /><span>{item.files}</span></div>
        <div><span className="detail-label">Grão de origem</span><h3>{item.grain}</h3><span className="detail-label">Defeitos de origem</span><p>{item.mess}</p><ul className="source-paths">{item.paths.map(path => <li key={path}><code>{path}</code></li>)}</ul><div className="source-rule"><ShieldCheck /><span>Preserve a referência ao valor original, registre a regra aplicada e isole erros sem resolução segura.</span></div></div>
      </article>
    </div>
  </section>
}

function Model({ project }) {
  return <section className="model-section section-shell" id="modelo">
    <div className="section-heading inverse"><div><span>Grão e arquitetura</span><h2>Como os dados se relacionam</h2></div><p>{project.model.grain}</p></div>
    <div className="model-board">
      <div className="model-column"><span>Dimensões</span>{project.model.dimensions.map(item => <div key={item}><span className="key-dot" />{item}</div>)}</div>
      <div className="model-core"><Network /><strong>Modelo semântico</strong><p>{project.model.relation}</p></div>
      <div className="model-column facts"><span>Fatos</span>{project.model.facts.map(item => <div key={item}><span className="fact-dot" />{item}</div>)}</div>
    </div>
    <div className="transformations">
      {project.transformations.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
    </div>
  </section>
}

function Story({ project }) {
  const [chapter, setChapter] = useState(0)
  const current = project.chapters[chapter]
  return <section className="story section-shell" id="roteiro">
    <div className="section-heading"><div><span>Narrativa visual</span><h2>Cinco capítulos para organizar o relatório</h2></div><p>Escolha os visuais que ajudam a responder a pergunta de cada capítulo.</p></div>
    <div className="story-layout">
      <div className="chapter-list" role="tablist" aria-label="Capítulos sugeridos" aria-orientation="vertical">
        {project.chapters.map(([title], index) => <button id={`chapter-tab-${index}`} type="button" key={title} role="tab" aria-controls="chapter-panel" aria-selected={chapter === index} tabIndex={chapter === index ? 0 : -1} onKeyDown={event => focusTab(event, index, project.chapters.length, setChapter)} onClick={() => setChapter(index)}><span>{String(index + 1).padStart(2, '0')}</span>{title}</button>)}
      </div>
      <article id="chapter-panel" className="chapter-stage" role="tabpanel" aria-labelledby={`chapter-tab-${chapter}`} tabIndex={0}>
        <div className="stage-top"><h3>{current[0]}</h3><p>{current[1]}</p></div>
        <div className="visual-sketch" aria-hidden="true"><div className="mini-kpis"><i /><i /><i /></div><div className="mini-chart"><i /><i /><i /><i /><i /></div><div className="mini-side"><i /><i /><i /></div></div>
        <div className="visual-tags">{current[2].map(tag => <span key={tag}><Eye />{tag}</span>)}</div>
      </article>
    </div>
    <div className="accessibility-note"><Accessibility /><div><h3>Como tornar o relatório acessível</h3><p>Use rótulos diretos, ordem de leitura, contraste, texto alternativo e foco visível. Informe unidade, período e denominador nos tooltips. Teste o relatório com zoom e teclado.</p></div></div>
  </section>
}

function EthicsGlossary({ project }) {
  return <section className="ethics section-shell">
    <div className="ethics-card"><div className="section-kicker"><ShieldCheck /><span>Leitura responsável</span></div><h2>{project.ethicsTitle}</h2><ul>{project.ethics.map(item => <li key={item}><Check />{item}</li>)}</ul></div>
    <div className="glossary-card"><div className="section-kicker"><BookOpen /><span>Glossário essencial</span></div><div className="glossary-list">{project.glossary.map(([term, definition]) => <details key={term}><summary>{term}<ChevronDown /></summary><p>{definition}</p></details>)}</div></div>
  </section>
}

function Delivery({ project }) {
  const routeUrl = `${BASE}projetos/${project.slug}/downloads/roteiro-aluno.md`
  const templateUrl = `${BASE}templates/templates-${project.slug}.zip`
  return <section className="delivery section-shell" id="entrega">
    <div className="delivery-top">
      <div><span>Marco final</span><h2>Entregue uma análise que outra pessoa consiga auditar.</h2><p>Documente as medidas, os filtros e os limites da análise na nota metodológica.</p></div>
      <div className="delivery-actions"><a className="primary-action" href={routeUrl} download><FileText /> Baixar roteiro do aluno</a><a className="secondary-action" href={templateUrl} download><Sparkles /> Baixar fundos visuais</a></div>
    </div>
    <div className="delivery-grid">
      <div className="checklist"><h3>Pacote de entrega</h3>{project.delivery.map(item => <div key={item}><Check />{item}</div>)}</div>
      <div className="rubric"><div className="rubric-title"><h3>Avaliação em 100 pontos</h3></div>{project.rubric.map(([title, points, detail]) => <article key={title}><div><strong>{title}</strong><p>{detail}</p></div><span>{points}</span></article>)}</div>
    </div>
    <div className="final-steps">
      <a href={`${BASE}#templates`}><Sparkles /> Ver todos os templates no portal</a>
      <a href={`${BASE}#entrega`}><Presentation /> Abrir a área de entrega do portal</a>
    </div>
  </section>
}

function Footer({ project }) {
  return <footer className="kit-footer"><div><a className="kit-brand" href={`${BASE}#projetos`} aria-label="Voltar ao portal de projetos"><span>PB</span><strong>Projetos Power BI</strong></a><p>{project.title}. Kit didático com cenário e dados fictícios.</p></div><div><a href="#inicio">Início</a><a href="#fontes">Fontes</a><a href="#entrega">Entrega</a></div></footer>
}

function App() {
  const slug = document.documentElement.dataset.project
  const project = projects[slug] || projects['espelho-da-cidade']
  useEffect(() => { document.body.dataset.theme = project.variant }, [project.variant])
  // ?slide=1 renders only the 16:9 slide, used by tools/render_slides.mjs to export the PNG.
  if (new URLSearchParams(location.search).has('slide')) return <div className="fp-render"><SlideFrame project={project} /></div>
  return <><a className="skip-link" href="#conteudo">Ir para o conteúdo</a><Header project={project} /><main id="conteudo" tabIndex={-1}><Hero project={project} /><FinalProjectSlide project={project} /><Mission project={project} /><Sources project={project} /><Model project={project} /><Story project={project} /><EthicsGlossary project={project} /><Delivery project={project} /></main><Footer project={project} /></>
}

createRoot(document.getElementById('root')).render(<App />)
