const nav=document.querySelector('#mainNav'),menu=document.querySelector('#menuButton');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
window.addEventListener('scroll',()=>{const bar=document.querySelector('#readingBar'),max=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.width=`${max>0?scrollY/max*100:0}%`},{passive:true});

const filters=document.querySelector('#resourceFilters'),grid=document.querySelector('#resourceGrid');
const categories=['Todos',...new Set(RESOURCES.map(item=>item.cat))];
let activeCategory='Todos',searchTerm='';
const search=document.createElement('input');search.type='search';search.placeholder='Buscar na biblioteca';search.setAttribute('aria-label','Buscar materiais');search.style.cssText='min-width:220px;height:38px;border-radius:999px;background:#fff';
filters.append(search);
categories.forEach(cat=>{const button=document.createElement('button');button.type='button';button.textContent=cat;button.className=cat==='Todos'?'active':'';button.addEventListener('click',()=>{activeCategory=cat;filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===button));renderResources()});filters.append(button)});
search.addEventListener('input',()=>{searchTerm=search.value.toLocaleLowerCase('pt-BR').trim();renderResources()});
function renderResources(){grid.innerHTML='';const items=RESOURCES.filter(item=>(activeCategory==='Todos'||item.cat===activeCategory)&&(!searchTerm||`${item.title} ${item.desc} ${item.cat} ${item.type}`.toLocaleLowerCase('pt-BR').includes(searchTerm)));items.forEach(item=>{const card=document.createElement('a');card.className='resource-card';card.href=item.url;card.target='_blank';card.rel='noopener';card.innerHTML=`<div class="resource-meta"><span>${item.cat.toUpperCase()}</span><span>${item.type}</span></div><h3>${item.title}</h3><p>${item.desc}</p><b>Abrir material ↗</b>`;grid.append(card)});if(!items.length)grid.innerHTML='<p>Nenhum material encontrado.</p>'}
renderResources();

const templateProjects=[
 {slug:'horizonte',name:'Horizonte Hotéis'},
 {slug:'estrela',name:'Estrela do Sul'},
 {slug:'serra',name:'Mineração Serra Vermelha'},
 {slug:'cesta',name:'Supermercados Cesta Farta'},
 {slug:'vivence',name:'Clínicas Vivence'},
 {slug:'acredits',name:'Acredits Financeira'},
 {slug:'alianca',name:'Aliança Gleba Palhano F.C.'},
 {slug:'moinhos',name:'Moinhos de Ouro'}
];
const variants=[['executivo','Executivo'],['analitico','Analítico'],['narrativa','Narrativa'],['detalhamento','Detalhamento']];
const templateGrid=document.querySelector('#templateGrid');
templateProjects.forEach(project=>{const card=document.createElement('article');card.className='template-card';const links=variants.map(([slug,label])=>`<a href="templates/${project.slug}/${project.slug}-${slug}-1920x1080.png" download>${label} ↓</a>`).join('');card.innerHTML=`<img loading="lazy" src="templates/${project.slug}/${project.slug}-executivo-1920x1080.png" alt="Prévia do template executivo de ${project.name}"><div class="template-info"><h3>${project.name}</h3><p>Quatro fundos 16:9 alinhados à identidade visual do projeto.</p><div class="template-links">${links}<a class="zip" href="templates/templates-${project.slug}.zip" download>Pacote ZIP ↓</a></div></div>`;templateGrid.append(card)});

const form=document.querySelector('#submissionForm'),toast=document.querySelector('#toast');
const showToast=text=>{toast.textContent=text;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)};
const safeName=value=>value.trim().replace(/\s+/g,' ');
form?.addEventListener('submit',async event=>{event.preventDefault();const data=new FormData(form),student=safeName(data.get('student')),className=safeName(data.get('class')),project=data.get('project'),link=data.get('link').trim(),notes=data.get('notes').trim(),email=data.get('email').trim();localStorage.setItem('portal-student',student);localStorage.setItem('portal-class',className);const subject=`Entrega Power BI — ${project} — ${student}`;const body=[`Nome: ${student}`,`Turma: ${className}`,`Projeto: ${project}`,`Link do .pbix: ${link}`,notes?`Observação: ${notes}`:'',`Enviado em: ${new Date().toLocaleString('pt-BR')}`].filter(Boolean).join('\n');if(email){window.location.href=`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;showToast('Mensagem preparada no seu e-mail.');return}if(navigator.share){try{await navigator.share({title:subject,text:body});showToast('Envio compartilhado.');return}catch(error){if(error.name==='AbortError')return}}try{await navigator.clipboard.writeText(`${subject}\n\n${body}`);showToast('Resumo copiado. Cole no canal da turma.')}catch{showToast('Não foi possível copiar. Use um e-mail de destino.')}});
const savedStudent=localStorage.getItem('portal-student'),savedClass=localStorage.getItem('portal-class');if(savedStudent)form.elements.student.value=savedStudent;if(savedClass)form.elements.class.value=savedClass;
