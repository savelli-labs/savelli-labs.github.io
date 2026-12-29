'use strict';
// Customize this object before publication. No API key or private secret belongs here.
const CONFIG = { brand: 'Savelli Labs', contactEmail: '' };
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();
if (CONFIG.brand !== 'Savelli Labs') {
  $$('[data-brand], [data-brand-plain]').forEach(el => el.textContent = CONFIG.brand);
  document.title = CONFIG.brand + ' — Sites, automação, vídeos e atendimento';
}
const nav = $('#navlinks'), toggle = $('.menu-toggle');
function closeMenu(){ nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Abrir menu'); }
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();toggle.focus();}});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.07});
 document.documentElement.classList.add('js'); $$('.reveal').forEach(el=>observer.observe(el));
}
const scenarios={
 documents:{kind:'DOCUMENTOS',title:'De documentos a dados organizados',description:'Um fluxo ilustrativo de leitura, extração e consolidação de informações.',steps:['Receber os arquivos de exemplo','Extrair campos e organizar informações','Consolidar o resultado em um resumo'],output:'Exemplo: 3 documentos classificados, com campos organizados em um resumo para revisão.'},
 support:{kind:'ATENDIMENTO',title:'Organize solicitações em segundos',description:'Simule uma triagem que identifica o assunto e encaminha uma solicitação à equipe adequada.',steps:['Receber solicitação demonstrativa','Identificar a categoria da mensagem','Preparar encaminhamento para revisão'],output:'Exemplo: solicitação identificada como suporte técnico e encaminhamento preparado para aprovação humana.'},
 reports:{kind:'INDICADORES',title:'Dados dispersos, visão centralizada',description:'Explore um modelo de coleta, consolidação e apresentação de indicadores.',steps:['Carregar dados fictícios','Consolidar indicadores','Gerar painel com resumo de desempenho'],output:'Exemplo: 12 registros simulados reunidos em um resumo operacional para conferência.'}
};
let current='documents', run=0;
function renderScenario(key){run++; current=key; const s=scenarios[key]; $('#demo-kind').textContent=s.kind;$('#demo-title').textContent=s.title;$('#demo-description').textContent=s.description;$('#demo-steps').replaceChildren();s.steps.forEach((text,i)=>{const row=document.createElement('div');row.className='demo-step';const num=document.createElement('span');num.className='step-number';num.textContent=String(i+1).padStart(2,'0');const label=document.createElement('span');label.textContent=text;const state=document.createElement('span');state.className='step-state';state.textContent='Aguardando';row.append(num,label,state);$('#demo-steps').append(row);});$('#demo-run').disabled=false;$('#demo-status').textContent='Pronto para simular';$('#demo-result').hidden=true;$$('.demo-tab').forEach(b=>{b.classList.toggle('active',b.dataset.scenario===key);b.setAttribute('aria-pressed',String(b.dataset.scenario===key));});}
$$('.demo-tab').forEach(b=>b.addEventListener('click',()=>renderScenario(b.dataset.scenario)));
$('#demo-run').addEventListener('click',async()=>{const key=current;renderScenario(key);const id=run;$('#demo-run').disabled=true;$('#demo-status').textContent='Executando simulação…';const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:550;for(const step of $$('.demo-step')){if(id!==run)return;step.classList.add('running');step.querySelector('.step-state').textContent='Processando…';await new Promise(r=>setTimeout(r,delay));if(id!==run)return;step.classList.remove('running');step.classList.add('done');step.querySelector('.step-state').textContent='Concluído';step.querySelector('.step-number').textContent='✓';}$('#demo-output').textContent=scenarios[key].output;$('#demo-result').hidden=false;$('#demo-status').textContent='Simulação concluída';$('#demo-run').disabled=false;});
renderScenario(current);
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>{$('#service').value=a.dataset.service;}));
let brief='';
$('#lead-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);brief=['Resumo de projeto — '+CONFIG.brand,'Nome: '+data.get('name'),'E-mail: '+data.get('email'),'Empresa: '+(data.get('company')||'Não informada'),'Interesse: '+data.get('service'),'Desafio: '+data.get('message')].join('\n');$('#form-message').textContent='Resumo preparado! Copie ou baixe para compartilhar com a equipe.';$('#form-result').hidden=false;if(CONFIG.contactEmail){const link=$('#email-brief');link.href='mailto:'+encodeURIComponent(CONFIG.contactEmail)+'?subject='+encodeURIComponent('Novo projeto — '+CONFIG.brand)+'&body='+encodeURIComponent(brief);link.hidden=false;}});
$('#copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);$('#form-message').textContent='Resumo copiado.';}catch{ $('#form-message').textContent='Não foi possível copiar. Use o botão Baixar resumo.';}});
$('#download-brief').addEventListener('click',()=>{const blob=new Blob([brief],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='resumo-projeto.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#form-message').textContent='Resumo disponível para download.';});
