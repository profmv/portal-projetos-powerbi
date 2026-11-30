import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Download,
  ExternalLink, Menu, Search, Send, X,
} from 'lucide-react'
import { RESOURCES } from '../resources.js'
import './styles.css'

const BASE = import.meta.env.BASE_URL

const projects = [
  { slug: 'horizonte', short: 'Horizonte', name: 'Horizonte Hotéis', sector: 'Hotelaria', logo: null, hero: 'horizonte-hero.png', color: '#78a73a', url: 'https://profmv.github.io/kit-horizonte-hoteis/', desc: 'Analise reservas, hóspedes, diárias, canais, satisfação e desempenho das unidades.', tags: ['Ocupação', 'RevPAR', 'Reservas', 'Experiência'] },
  { slug: 'estrela', short: 'Estrela do Sul', name: 'Estrela do Sul', sector: 'Transporte rodoviário', logo: 'estrela-logo.png', hero: 'estrela-hero.png', color: '#d59d25', url: 'https://profmv.github.io/kit-estrela-do-sul/', desc: 'Conecte passageiros, viagens, linhas, veículos, pontualidade, ocupação e receita.', tags: ['Bilhetagem', 'Rotas', 'Ocupação', 'Pontualidade'] },
  { slug: 'serra', short: 'Serra Vermelha', name: 'Mineração Serra Vermelha', sector: 'Mineração', logo: 'serra-logo.png', hero: 'serra-hero.png', color: '#b94838', url: 'https://profmv.github.io/kit-serra-vermelha/', desc: 'Investigue lavra, beneficiamento, equipamentos, teor, custos, metas e ocorrências.', tags: ['Produção', 'Teor', 'Equipamentos', 'Segurança'] },
  { slug: 'cesta', short: 'Cesta Farta', name: 'Supermercados Cesta Farta', sector: 'Varejo alimentar', logo: 'cesta-logo.png', hero: 'cesta-hero.png', color: '#e75617', url: 'https://profmv.github.io/kit-cesta-farta/', desc: 'Transforme cupons, itens, lojas, clientes e promoções em decisões comerciais.', tags: ['Vendas', 'Margem', 'Cesta', 'Promoções'] },
  { slug: 'vivence', short: 'Vivence', name: 'Clínicas Vivence', sector: 'Saúde ambulatorial', logo: 'vivence-logo.png', hero: 'vivence-hero.png', color: '#159e8c', url: 'https://profmv.github.io/kit-clinicas-vivence/', desc: 'Explique agenda, atendimento, experiência, faturamento, glosas e recebimentos.', tags: ['Agenda', 'No-show', 'NPS', 'Glosa'] },
  { slug: 'acredits', short: 'Acredits', name: 'Acredits Financeira', sector: 'Crédito cooperativo', logo: 'acredits-logo.png', hero: 'acredits-hero.png', color: '#7a67b7', url: 'https://profmv.github.io/kit-acredits-financeira/', desc: 'Analise propostas, contratos, parcelas, saldos mensais, rating e inadimplência.', tags: ['Crédito', 'Carteira', 'Risco', 'Safra'] },
  { slug: 'alianca', short: 'Aliança', name: 'Aliança Gleba Palhano F.C.', sector: 'Gestão esportiva', logo: 'alianca-logo.png', hero: 'alianca-hero.png', color: '#e85a12', url: 'https://profmv.github.io/kit-alianca-gleba-palhano/', desc: 'Relacione partidas, sócios, churn, bilheteria, loja e desempenho esportivo.', tags: ['Coortes', 'Churn', 'Elenco', 'Receitas'] },
  { slug: 'moinhos', short: 'Moinhos de Ouro', name: 'Moinhos de Ouro', sector: 'Indústria de alimentos', logo: 'moinhos-logo.png', hero: 'moinhos-hero.jpg', color: '#a27b26', url: 'https://profmv.github.io/kit-moinhos-de-ouro/', desc: 'Explore pedidos, produtos, clientes, vendedores, unidades, produção e logística.', tags: ['Vendas', 'Produção', 'Logística', 'Metas'] },
  { slug: 'espelho-da-cidade', short: 'Espelho da Cidade', name: 'Espelho da Cidade', sector: 'Equidade no serviço público', mark: 'EC', hero: 'espelho-da-cidade-hero.png', color: '#66c2b6', url: `${BASE}projetos/espelho-da-cidade/`, internal: true, desc: 'Compare a população com o quadro municipal e investigue como as oportunidades de carreira variam por grupo, área e território.', tags: ['Representação', 'Carreiras', 'Remuneração', 'LGPD'] },
  { slug: 'sala-situacao-fiscal', short: 'Sala de Situação Fiscal', name: 'Sala de Situação Fiscal', sector: 'Finanças públicas', mark: 'SF', hero: 'sala-situacao-fiscal-hero.png', color: '#9cc7a7', url: `${BASE}projetos/sala-situacao-fiscal/`, internal: true, desc: 'Acompanhe a arrecadação, o orçamento e as compras para avaliar a situação fiscal de Serra Dourada e de seus municípios.', tags: ['Orçamento', 'Responsabilidade fiscal', 'Compras públicas', 'Obras'] },
]

const steps = [
  { number: '1', title: 'Escolha um projeto', text: 'Conheça o cenário e baixe a base V1 não normalizada.' },
  { number: '2', title: 'Prepare os dados', text: 'Importe, limpe, transforme e separe corretamente cada entidade.' },
  { number: '3', title: 'Construa o modelo', text: 'Crie relacionamentos, medidas DAX e valide os indicadores.' },
  { number: '4', title: 'Monte o dashboard', text: 'Organize a narrativa visual, revise filtros e teste a experiência.' },
  { number: '5', title: 'Entregue o trabalho', text: 'Salve o `.pbix`, compartilhe o arquivo e envie o link ao professor.' },
]

const variants = [['executivo', 'Executivo'], ['analitico', 'Analítico'], ['narrativa', 'Narrativa'], ['detalhamento', 'Detalhamento']]

function ProjectLogo({ project, decorative = false }) {
  if (project.mark) return <b className="civic-mark" aria-hidden="true">{project.mark}</b>
  if (!project.logo) return <span className="hotel-logo" aria-hidden={decorative}><b>H</b><i>Horizonte</i></span>
  return <img src={`${BASE}assets/projects/${project.logo}`} alt={decorative ? '' : `Logo ${project.name}`} />
}

function AnimatedBackground() {
  return <div className="animated-background" aria-hidden="true">
    <motion.i className="blob blob-one" animate={{ x: [0, 70, -20, 0], y: [0, -35, 45, 0], scale: [1, 1.12, .94, 1] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
    <motion.i className="blob blob-two" animate={{ x: [0, -60, 35, 0], y: [0, 50, -25, 0], scale: [1, .9, 1.15, 1] }} transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }} />
    <motion.i className="blob blob-three" animate={{ x: [0, 35, -45, 0], y: [0, -45, 20, 0] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} />
    <div className="soft-grid" />
  </div>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const links = [['#como-funciona', 'Como funciona'], ['#projetos', 'Projetos'], ['#materiais', 'Materiais'], ['#templates', 'Templates'], ['#entrega', 'Entrega']]
  return <header className="site-nav">
    <a className="nav-brand" href="#inicio"><span>PB</span><strong>Projetos Power BI</strong></a>
    <button className="nav-toggle" onClick={() => setOpen(value => !value)} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'open' : ''}>{links.map(([href, label]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <a className="nav-project" href="#projetos">Escolher projeto <ArrowRight size={15} /></a>
  </header>
}

function HeroCollage() {
  const wrap = useRef(null)
  const move = event => {
    const rect = wrap.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    wrap.current.style.setProperty('--collage-x', `${x * 14}px`)
    wrap.current.style.setProperty('--collage-y', `${y * 12}px`)
  }
  const reset = () => { wrap.current.style.setProperty('--collage-x', '0px'); wrap.current.style.setProperty('--collage-y', '0px') }
  return <div className="hero-collage" ref={wrap} onPointerMove={move} onPointerLeave={reset}>
    {[projects[6], projects[4], projects[1]].map((project, index) => <motion.a key={project.slug} className={`collage-card card-${index + 1}`} href={project.url} target="_blank" rel="noopener"
      initial={{ opacity: 0, y: 45, rotate: index === 1 ? 3 : -3 }} animate={{ opacity: 1, y: 0, rotate: index === 1 ? 3 : -3 }} transition={{ delay: .18 + index * .1, duration: .65 }}>
      <img src={`${BASE}assets/projects/${project.hero}`} alt="" /><span><ProjectLogo project={project} decorative /></span><small>{project.sector}</small>
    </motion.a>)}
    <motion.div className="collage-disc" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>POWER BI · PROJETOS · PRÁTICA ·</motion.div>
  </div>
}

function Intro() {
  const { scrollYProgress } = useScroll()
  const rawY = useTransform(scrollYProgress, [0, .22], [0, 110])
  const y = useSpring(rawY, { stiffness: 80, damping: 24 })
  return <section className="intro" id="inicio">
    <AnimatedBackground />
    <motion.div className="intro-decoration" style={{ y }} aria-hidden="true">PBI</motion.div>
    <div className="intro-copy">
      <h1>Projetos para praticar Power BI.</h1>
      <p>Escolha um cenário fictício, trabalhe a base desde a normalização e entregue um dashboard completo.</p>
      <div className="intro-actions"><a href="#projetos">Ver os projetos <ArrowDown size={17} /></a><a href="#como-funciona">Entender a atividade</a></div>
    </div>
    <HeroCollage />
    <div className="logo-marquee"><motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>{[...projects, ...projects].map((project, index) => <span key={`${project.slug}-${index}`}><ProjectLogo project={project} decorative /></span>)}</motion.div></div>
  </section>
}

function HowItWorks() {
  return <section className="how" id="como-funciona">
    <div className="section-title"><span>Como funciona</span><h2>Um percurso completo, do arquivo bruto à apresentação final.</h2><p>Você não precisa programar. Toda a atividade é conduzida no Power BI Desktop.</p></div>
    <div className="step-list">{steps.map((step, index) => <motion.article key={step.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ delay: index * .07 }}>
      <span>{step.number.padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p>{index < steps.length - 1 && <ChevronRight />}
    </motion.article>)}</div>
    <motion.div className="v1-note" initial={{ opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}><strong>Comece pela base V1 não normalizada.</strong><span>Separar as entidades e construir o modelo faz parte da avaliação. As bases divididas servem como checkpoint.</span></motion.div>
  </section>
}

function ProjectHero({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const copyY = useTransform(scrollYProgress, [0, 1], [35, -25])
  return <article className={`project-hero ${index % 2 && !project.internal ? 'align-right' : ''}`} ref={ref} style={{ '--accent': project.color }}>
    <motion.div className="project-image" style={{ y: imageY, backgroundImage: `url(${BASE}assets/projects/${project.hero})` }} />
    <div className="project-shade" />
    <motion.div className="project-content" style={{ y: copyY }}>
      <div className={`project-logo ${project.slug}`}><ProjectLogo project={project} /></div>
      <span className="project-sector">{String(index + 1).padStart(2, '0')} · {project.sector}</span>
      <h3>{project.name}</h3><p>{project.desc}</p>
      <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <a href={project.url} target={project.internal ? undefined : '_blank'} rel={project.internal ? undefined : 'noopener'}>Abrir projeto <ArrowUpRight size={18} /></a>
    </motion.div>
  </article>
}

function Projects() {
  return <section className="projects" id="projetos">
    <div className="projects-background" aria-hidden="true">
      <motion.i className="project-glow glow-one" animate={{ x: [0, 110, -35, 0], y: [0, -70, 45, 0], scale: [1, 1.15, .92, 1] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.i className="project-glow glow-two" animate={{ x: [0, -85, 55, 0], y: [0, 65, -30, 0], scale: [1, .9, 1.12, 1] }} transition={{ duration: 27, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.i className="project-glow glow-three" animate={{ x: [0, 45, -60, 0], y: [0, -45, 35, 0] }} transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="project-mesh" />
      <div className="project-rings" />
    </div>
    <div className="projects-heading"><span>Projetos disponíveis</span><h2>Escolha o contexto que mais desperta sua curiosidade.</h2><p>Cada site reúne briefing, base de dados, roteiro, glossário e sugestões de indicadores.</p></div>
    {projects.map((project, index) => <ProjectHero key={project.slug} project={project} index={index} />)}
  </section>
}

function Resources() {
  const categories = useMemo(() => ['Todos', ...new Set(RESOURCES.map(item => item.cat))], [])
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => RESOURCES.filter(item => (category === 'Todos' || item.cat === category) && `${item.title} ${item.desc} ${item.type}`.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR').trim())), [category, query])
  return <section className="resources" id="materiais">
    <div className="section-title"><span>Materiais de apoio</span><h2>Consulte exatamente o assunto de que precisa.</h2><p>Documentação, vídeos e referências organizados pelas etapas da atividade.</p></div>
    <div className="resource-tools"><div className="category-tabs">{categories.map(item => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><label><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar material" /></label></div>
    <div className="resource-count">{filtered.length} materiais encontrados</div>
    <div className="resource-list">{filtered.map((item, index) => <motion.a href={item.url} target="_blank" rel="noopener" key={`${item.title}-${index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(index * .015, .2) }}>
      <div><small>{item.cat} · {item.type}</small><h3>{item.title}</h3><p>{item.desc}</p></div><ExternalLink size={18} />
    </motion.a>)}</div>
  </section>
}

function Templates() {
  return <section className="templates" id="templates">
    <div className="templates-heading"><div><span>Fundos para dashboard</span><h2>Uma estrutura visual para começar.</h2><p>Quatro composições por projeto, em 1920 × 1080, com áreas para gráficos, cartões, filtros e tabelas.</p></div><a href={`${BASE}templates/templates-todos-os-projetos.zip`} download><Download size={18} /> Baixar todos os fundos</a></div>
    <div className="template-scroll">{projects.map(project => <article key={project.slug} style={{ '--accent': project.color }}>
      <img loading="lazy" src={`${BASE}templates/${project.slug}/${project.slug}-executivo-1920x1080.png`} alt={`Fundo executivo de ${project.name}`} />
      <div><h3>{project.name}</h3><p>Executivo, analítico, narrativa e detalhamento.</p><div>{variants.map(([slug, label]) => <a href={`${BASE}templates/${project.slug}/${project.slug}-${slug}-1920x1080.png`} download key={slug}>{label}<Download size={13} /></a>)}</div><a className="zip" href={`${BASE}templates/templates-${project.slug}.zip`} download>Baixar pacote ZIP</a></div>
    </article>)}</div>
    <div className="template-help"><span>1. Baixe o PNG</span><ArrowRight /><span>2. Abra Formatar página</span><ArrowRight /><span>3. Use como plano de fundo</span><ArrowRight /><span>4. Ajustar · 0% transparência</span></div>
  </section>
}

function Submission() {
  const [status, setStatus] = useState('')
  const submit = async event => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const clean = name => String(data.get(name) || '').trim().replace(/\s+/g, ' ')
    const student = clean('student'), className = clean('class'), project = clean('project'), link = clean('link'), email = clean('email'), notes = clean('notes')
    localStorage.setItem('portal-student', student); localStorage.setItem('portal-class', className)
    const subject = `Entrega Power BI — ${project} — ${student}`
    const body = [`Nome: ${student}`, `Turma: ${className}`, `Projeto: ${project}`, `Link do .pbix: ${link}`, notes ? `Observação: ${notes}` : '', `Enviado em: ${new Date().toLocaleString('pt-BR')}`].filter(Boolean).join('\n')
    if (email) { location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; setStatus('Mensagem preparada no seu e-mail.'); return }
    if (navigator.share) { try { await navigator.share({ title: subject, text: body }); setStatus('Dados compartilhados.'); return } catch (error) { if (error.name === 'AbortError') return } }
    try { await navigator.clipboard.writeText(`${subject}\n\n${body}`); setStatus('Resumo copiado. Cole no canal da turma.') } catch { setStatus('Preencha o e-mail do professor para preparar o envio.') }
  }
  useEffect(() => { const timer = setTimeout(() => setStatus(''), 3500); return () => clearTimeout(timer) }, [status])
  return <section className="submission" id="entrega">
    <div className="submission-info"><span>Entrega do trabalho</span><h2>Envie o link do seu dashboard final.</h2><p>Hospede o arquivo `.pbix` em um serviço de nuvem e permita o acesso pelo link. Esta página prepara o envio, mas não armazena anexos.</p><ul><li><Check />Arquivo abrindo sem erros</li><li><Check />Link acessível ao professor</li><li><Check />Nome e turma conferidos</li></ul></div>
    <form onSubmit={submit}>
      <div className="form-row"><label>Nome do aluno<input name="student" required defaultValue={localStorage.getItem('portal-student') || ''} placeholder="Nome completo" /></label><label>Turma<input name="class" required defaultValue={localStorage.getItem('portal-class') || ''} placeholder="Ex.: ADS — Noturno" /></label></div>
      <label>Projeto<select name="project" required defaultValue=""><option value="" disabled>Selecione o projeto</option>{projects.map(project => <option key={project.slug}>{project.name}</option>)}</select></label>
      <label>Link compartilhável do `.pbix`<input name="link" type="url" required placeholder="https://..." /></label>
      <label>E-mail do professor <small>opcional</small><input name="email" type="email" placeholder="professor@escola.edu.br" /></label>
      <label>Observação <small>opcional</small><textarea name="notes" rows="3" placeholder="Versão, equipe ou informação importante" /></label>
      <label className="confirm"><input name="confirm" type="checkbox" required /><span>Confirmei que o professor consegue acessar o link.</span></label>
      <button type="submit"><Send size={17} /> Preparar envio</button>
      {status && <motion.p className="form-status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><Check size={15} /> {status}</motion.p>}
    </form>
  </section>
}

function Footer() {
  return <footer><a className="nav-brand" href="#inicio"><span>PB</span><strong>Projetos Power BI</strong></a><p>Os cenários, as pessoas e os dados dos exercícios são fictícios.</p><div><a href="#projetos">Projetos</a><a href="#materiais">Materiais</a><a href="#entrega">Entrega</a></div></footer>
}

function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <><motion.div className="reading-progress" style={{ scaleX: progress }} /><Navigation /><main><Intro /><HowItWorks /><Projects /><Resources /><Templates /><Submission /></main><Footer /></>
}

createRoot(document.getElementById('root')).render(<App />)
