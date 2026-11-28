'use strict';
document.documentElement.classList.add('js');
let pageController;
let revealObserver;
function initMotion(){
 if(revealObserver) revealObserver.disconnect();
 const main=document.querySelector('main');
 if(!main)return;
 main.classList.remove('motion-ready');
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const targets=Array.from(main.querySelectorAll('.hero-grid>div:first-child>*,.hero-art,.pagehead .shell>*,.section-heading,.card,.feature,.split>div,.institution-call .actions,.faq>details'))
 .filter(el=>!el.closest('details:not([open]),.areas-track'));
 // Only animate elements below or inside the viewport; never hide content above it.
 revealObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');revealObserver.unobserve(entry.target);}}},{rootMargin:'0px 0px -12px 0px',threshold:0});
 main.classList.add('motion-ready');
 targets.forEach(el=>{
  el.classList.add('reveal-item');
  if(el.getBoundingClientRect().bottom<0)return;
  const siblings=Array.from(el.parentElement.children).filter(node=>targets.includes(node));
  el.style.setProperty('--reveal-delay',`${Math.min(siblings.indexOf(el),3)*65}ms`);
  el.classList.add('reveal-pending');revealObserver.observe(el);
 });
 // Reveal immediately on keyboard focus, including when a link jumps into view.
 main.addEventListener('focusin',e=>{const node=e.target.closest('.reveal-pending');if(node){node.classList.remove('reveal-pending');revealObserver?.unobserve(node);}},{signal:pageController.signal});
}

/* Home: carrossel das áreas de atuação, com pausa persistente até retomar. */
function initAreasCarousel(signal){
 const heading=[...document.querySelectorAll('main > section .section-heading')].find(el=>el.querySelector('h2')?.textContent.trim()==='Como podemos ajudar');
 const track=heading?.nextElementSibling;
 if(!track||!track.classList.contains('grid')||track.classList.contains('areas-track'))return;
 const cards=[...track.querySelectorAll(':scope > .card')];if(cards.length!==3)return;
 const section=heading.closest('section'), title=heading.querySelector('h2');
 title.id='areas-title';section.classList.add('areas-carousel');section.setAttribute('aria-labelledby',title.id);section.setAttribute('role','region');section.setAttribute('aria-roledescription','carrossel');
 track.classList.add('areas-track');track.id='areas-track';track.tabIndex=0;track.setAttribute('aria-label','Áreas de atuação — deslize ou use as setas');
 const photos=[['tecnologia',6424590,'workspace.webp'],['mentoria',7688454,'hero.webp'],['educacao',6549856,'method.webp']];
 let embedded=null;try{const node=document.getElementById('offline-data');if(node)embedded=JSON.parse(node.textContent).assets;}catch{}
 const setPhoto=(card,url)=>card.style.setProperty('--area-photo','url("'+url+'")');
 cards.forEach((card,i)=>{
  const [name,id,fallback]=photos[i], local='/assets/area-'+name+'.jpg';
  const backup=embedded?embedded['/assets/'+fallback]:'/assets/'+fallback;
  if(backup)setPhoto(card,backup);
  card.setAttribute('aria-roledescription','slide');card.setAttribute('aria-label',(i+1)+' de '+cards.length);
  if(embedded?.[local]){setPhoto(card,embedded[local]);return;}
  const remote='https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w=1200';
  const load=url=>{const photo=new Image();photo.referrerPolicy='no-referrer';photo.onload=()=>{if(!signal.aborted)setPhoto(card,url);};photo.onerror=()=>{if(!signal.aborted&&url===local)load(remote);};photo.src=url;};
  load(embedded?remote:local);
 });
 const controls=document.createElement('div');controls.className='areas-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Controles do carrossel');
 const button=(label,txt,cls)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.setAttribute('aria-label',label);b.setAttribute('aria-controls',track.id);b.textContent=txt;controls.append(b);return b;};
 const pause=button('Pausar rotação','Ⅱ','areas-pause'),prev=button('Anterior','‹','areas-arrow');
 const dots=cards.map((card,i)=>button('Mostrar '+card.querySelector('h3').textContent,'●','areas-dot'));
 const next=button('Próximo','›','areas-arrow');track.after(controls);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,timer=0,paused=reduced.matches,hover=false,visible=!('IntersectionObserver' in window),raf=0,observer,firstAdvance=true;
 const stop=()=>{clearTimeout(timer);timer=0;};
 const update=()=>{dots.forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Retomar rotação':'Pausar rotação');};
 const go=(i,instant=false)=>{index=(i+cards.length)%cards.length;track.scrollTo({left:cards[index].offsetLeft-cards[0].offsetLeft,behavior:instant||reduced.matches?'instant':'smooth'});update();};
 const start=()=>{stop();const running=!paused&&!hover&&visible&&!document.hidden&&!signal.aborted;next.classList.toggle('areas-next-hint',running&&firstAdvance&&!reduced.matches);if(running)timer=setTimeout(()=>{firstAdvance=false;next.classList.remove('areas-next-hint');go(index+1,index===cards.length-1);start();},5000);};
 const halt=()=>{paused=true;firstAdvance=false;next.classList.remove('areas-next-hint');stop();update();};
 track.addEventListener('pointerdown',halt,{signal});track.addEventListener('focusin',halt,{signal});
 section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;start();}},{signal});
 section.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;start();}},{signal});
 track.addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const pos=track.scrollLeft;index=cards.reduce((best,c,i)=>Math.abs(c.offsetLeft-cards[0].offsetLeft-pos)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-pos)?i:best,0);update();});},{passive:true,signal});
 prev.addEventListener('click',()=>{halt();go(index-1)},{signal});next.addEventListener('click',()=>{halt();go(index+1)},{signal});
 dots.forEach((b,i)=>b.addEventListener('click',()=>{halt();go(i)},{signal}));
 pause.addEventListener('click',()=>{paused=!paused;hover=false;update();start();},{signal});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();halt();go(index+(e.key==='ArrowLeft'?-1:1));}},{signal});
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start();},{threshold:.15});observer.observe(track);}
 document.addEventListener('visibilitychange',start,{signal});
 const onMotion=e=>{if(e.matches)halt();};reduced.addEventListener?.('change',onMotion,{signal});
 signal.addEventListener('abort',()=>{stop();observer?.disconnect();if(raf)cancelAnimationFrame(raf);},{once:true});
 update();start();
}

function initPage(){
if(pageController)pageController.abort();pageController=new AbortController();
const signal=pageController.signal;
window.CLTheme?.mount();
initAreasCarousel(signal);
initMotion();
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}},{signal})}
const form=document.querySelector('#briefing');
if(form){document.querySelector('#briefing-fields').disabled=false;const status=document.querySelector('#form-status');const makeText=()=>{if(!form.reportValidity())return null;const data=new FormData(form);return ['SOLICITAÇÃO — CÓDIGO LUCRATIVO','Assunto: '+data.get('assunto'),'Nome: '+data.get('nome'),'Objetivo: '+data.get('objetivo'),'Detalhes: '+data.get('detalhes')].join('\n')};form.addEventListener('submit',e=>{e.preventDefault();const msg=makeText();if(!msg)return;const blob=new Blob([msg],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='briefing-codigo-lucrativo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Briefing baixado no seu dispositivo. Nenhuma mensagem foi enviada.'});document.querySelector('#copy-briefing').addEventListener('click',async()=>{const msg=makeText();if(!msg)return;try{await navigator.clipboard.writeText(msg);status.textContent='Briefing copiado. Nenhuma mensagem foi enviada.'}catch{status.textContent='Não foi possível copiar automaticamente. Utilize a opção Baixar briefing.'}});document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',e=>{const msg=makeText();if(!msg){e.preventDefault();return}if(a.dataset.contact==='email'){a.href=a.dataset.base+'?subject='+encodeURIComponent('Contato — Código Lucrativo')+'&body='+encodeURIComponent(msg)}else{a.href=a.dataset.base+'?text='+encodeURIComponent(msg)}}))}

}
initPage();
