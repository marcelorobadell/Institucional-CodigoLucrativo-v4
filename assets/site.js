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
  const [name,id,fallback]=photos[i], local='/Institucional-CodigoLucrativo-v4/assets/area-'+name+'.jpg';
  const backup=embedded?embedded['/Institucional-CodigoLucrativo-v4/assets/'+fallback]:'/Institucional-CodigoLucrativo-v4/assets/'+fallback;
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
if(form){document.querySelector('#briefing-fields').disabled=false;const status=document.querySelector('#form-status');const makeText=()=>{if(!form.reportValidity())return null;const data=new FormData(form);return ['SOLICITAÇÃO — CÓDIGO LUCRATIVO','Assunto: '+data.get('assunto'),'Nome: '+data.get('nome'),'Objetivo: '+data.get('objetivo'),'Detalhes: '+data.get('detalhes')].join('\n')};form.addEventListener('submit',e=>{e.preventDefault();const msg=makeText();if(!msg)return;const blob=new Blob([msg],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='briefing-codigo-lucrativo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Briefing baixado no seu dispositivo. Nenhuma mensagem foi enviada.'});document.querySelector('#copy-briefing').addEventListener('click',async()=>{const msg=makeText();if(!msg)return;try{await navigator.clipboard.writeText(msg);status.textContent='Briefing copiado. Nenhuma mensagem foi enviada.'}catch{status.textContent='Não foi possível copiar automaticamente. Utilize a opção Baixar briefing.'}});const share=form.querySelector('#share');if(share&&navigator.share){share.hidden=false;share.onclick=async()=>{const text=makeText();if(text)try{await navigator.share({title:'Briefing',text})}catch(e){if(e.name!=='AbortError')status.textContent='Use Copiar ou Baixar briefing.'}}}document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',e=>{const msg=makeText();if(!msg){e.preventDefault();return}if(a.dataset.contact==='email'){a.href=a.dataset.base+'?subject='+encodeURIComponent('Contato — Código Lucrativo')+'&body='+encodeURIComponent(msg)}else{a.href=a.dataset.base+'?text='+encodeURIComponent(msg)}}))}

}

const app=document.querySelector('#offline-root')||document.body;
function mount(args){
 initPage();
 enhance(args);
 const names=JSON.parse(document.querySelector('main').dataset.projects||'{}');
 const form=document.querySelector('#briefing');
 if(form&&args){const q=new URLSearchParams(args),i=q.get('p');
 if(q.has('parceria'))form.elements.assunto.value='Parceria';
 if(i!==null&&Object.prototype.hasOwnProperty.call(names,i)){form.elements.assunto.value=i==='5'?'Aplicativo ou jogo':'Desenvolvimento de site ou sistema';form.elements.objetivo.value='Desenvolver um projeto semelhante ao '+names[i]}}
}
function enhance(args){
 const q=new URLSearchParams(args),$=s=>app.querySelector(s);
 const find=$('#find')
 if(find){
 let cat='Todos'
 const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function filter(){let n=0;app.querySelectorAll('[data-filter]').forEach(b=>{let on=cat===b.dataset.filter;b.classList.toggle('primary',on);b.classList.toggle('secondary',!on);b.setAttribute('aria-pressed',on)})
 app.querySelectorAll('.work').forEach(w=>{w.hidden=(cat!=='Todos'&&w.dataset.category!==cat)||!plain(w.querySelector('h3').textContent).includes(plain(find.value.trim()));if(!w.hidden)n++})
 $('#count').textContent=n?n+(n===1?' projeto':' projetos'):'Nenhum projeto encontrado.';$('#reset').hidden=!!n}
 find.oninput=filter;$('#reset').onclick=()=>{cat='Todos';find.value='';filter()}
 app.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{cat=b.dataset.filter;filter()})
 app.querySelectorAll('[data-big]').forEach(b=>b.onclick=()=>{
 const d=document.createElement('dialog');d.className='zoom';d.innerHTML='<header><strong></strong><button aria-label="Alternar zoom">±</button><button aria-label="Fechar">×</button></header><div></div>'
 const img=b.querySelector('img').cloneNode();d.querySelector('strong').textContent=img.alt;d.querySelector('div').append(img);app.append(d);img.onclick=d.querySelector('button').onclick=()=>img.classList.toggle('full');d.querySelector('button:last-child').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()})
 if(/^[0-9]+$/.test(q.get('ver'))&&document.getElementById('work'+q.get('ver'))){const w=$('#work'+q.get('ver'));w.querySelector('details').open=true;requestAnimationFrame(()=>w.scrollIntoView({behavior:'instant',block:'center'}))}
 }
 const f=$('#briefing')
 if(f){
 if(q.has('orcamento')){f.elements.assunto.selectedIndex=1;$('h1').textContent='Prepare seu pedido de orçamento'}
 if(q.has('mentoria'))f.elements.assunto.value='Mentoria'
 function update(){let e=f.elements,n=+!!e.objetivo.value.trim() + +!!e.detalhes.value.trim();$('#progress').textContent=n+' de 2 campos obrigatórios preenchidos';$('#progress').style.setProperty('--filled',n*50+'%');$('#review').textContent=['Assunto: '+e.assunto.value,e.nome.value&&'Nome: '+e.nome.value,'Objetivo: '+(e.objetivo.value||'—'),'Detalhes: '+(e.detalhes.value||'—')].filter(Boolean).join('\n')}
 f.oninput=update;queueMicrotask(update)
 }
}

if(app===document.body) mount(location.search);
;
(()=>{
 const bar=document.createElement('div');bar.className='scroll-bar';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 const progress=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?scrollY/m:0})`;};
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
 /* Leva os cards do portfólio para o quadro "Em destaque" sempre que a home é renderizada */
 const move=()=>{
  const box=document.querySelector('main .showcase'),works=document.querySelector('main section .works');
  if(!box||!works||box.querySelector('.works'))return;
  const shell=works.parentElement,section=works.closest('section');
  if(!shell.classList.contains('shell'))return;
  shell.classList.replace('shell','portfolio-top');box.prepend(shell);section.classList.add('portfolio-moved');
  shell.querySelectorAll('.reveal-pending').forEach(e=>e.classList.remove('reveal-pending'));
 };
 new MutationObserver(()=>{move();progress();}).observe(document.body,{childList:true,subtree:true});
 move();progress();
})();

;
(()=>{
 const root=app,bar=document.querySelector('.scroll-bar');
 let frame=0;
 function sync(){
   if(frame)return;
   frame=requestAnimationFrame(()=>{
     frame=0;
     const max=document.documentElement.scrollHeight-innerHeight;
     bar.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';
   });
 }
 function layout(){
   sync();
   const box=root.querySelector('.showcase');
   if(!box||box.dataset.ready||!box.querySelector('.portfolio-top'))return;
   box.dataset.ready='1';box.setAttribute('role','region');
   box.closest('main').classList.add('home');
   box.previousElementSibling.classList.add('intro');
   box.prepend(box.querySelector(':scope > .eyebrow'));
   const track=box.querySelector('.works'),signal=pageController.signal;
   const controls=document.createElement('div');
   controls.className='slide-controls';
   controls.innerHTML='<button aria-label="Projeto anterior">←</button><button></button><button aria-label="Próximo projeto">→</button>';
   track.after(controls);
   const [prev,toggle,next]=controls.children;
   const enlarge=document.createElement('button');
   enlarge.type='button';enlarge.className='project-enlarge';
   controls.after(enlarge);
   function updateEnlarge(){
     const image=track.firstElementChild?.querySelector('img');
     enlarge.hidden=!image;
     if(image){enlarge.textContent='Ampliar imagem';enlarge.setAttribute('aria-label','Ampliar imagem de '+image.alt);}
   }
   enlarge.onclick=()=>{
     const original=track.firstElementChild?.querySelector('img');
     if(!original)return;
     paused=true;update();
     const dialog=document.createElement('dialog');
     dialog.className='project-preview';
     dialog.setAttribute('aria-label','Imagem ampliada de '+original.alt);
     const close=document.createElement('button');close.type='button';close.textContent='Fechar';close.setAttribute('aria-label','Fechar imagem ampliada');
     const img=original.cloneNode();img.removeAttribute('style');
     const zoom=document.createElement('button');zoom.type='button';zoom.textContent='Aumentar imagem';zoom.setAttribute('aria-pressed','false');
     zoom.onclick=()=>{const on=dialog.classList.toggle('is-zoomed');zoom.textContent=on?'Reduzir imagem':'Aumentar imagem';zoom.setAttribute('aria-pressed',String(on));};
     dialog.append(close,zoom,img);document.body.append(dialog);
     close.onclick=()=>dialog.close();dialog.onclose=()=>{dialog.remove();enlarge.focus();};
     dialog.showModal();close.focus();
   };
   updateEnlarge();
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   let paused=motion.matches,hover=false,focus=false,visible=false,timer,busy=false,down=null,dragged=false;
   function schedule(){
     clearTimeout(timer);
     if(!signal.aborted&&visible&&!paused&&!hover&&!focus&&!down&&!busy&&!document.hidden)timer=setTimeout(()=>move(1),4200);
   }
   function update(){
     toggle.textContent=paused?'▶':'❚❚';
     toggle.setAttribute('aria-label',paused?'Reproduzir apresentação':'Pausar apresentação');
     schedule();
   }
   function move(dir){
     if(busy||signal.aborted)return;
     clearTimeout(timer);busy=true;
     if(track.children.length<2)return;const step=track.children[1].offsetLeft-track.children[0].offsetLeft;
     if(dir<0)track.prepend(track.lastElementChild);
     const finish=()=>{
       if(dir>0)track.append(track.firstElementChild);
       busy=false;track.scrollLeft=0;updateEnlarge();schedule();
     };
     if(motion.matches||!step){finish();return}
     const anim=[...track.children].map(el=>el.animate([{translate:(dir>0?0:-step)+'px 0'},{translate:(dir>0?-step:0)+'px 0'}],{duration:520,easing:'cubic-bezier(.22,.72,.25,1)'}));
     Promise.all(anim.map(a=>a.finished)).then(finish,finish);
   }
   prev.onclick=()=>move(-1);next.onclick=()=>move(1);
   toggle.onclick=()=>{paused=!paused;update()};
   track.onpointerenter=e=>{hover=e.pointerType==='mouse';schedule()};
   track.onpointerleave=()=>{hover=false;schedule()};
   track.onfocusin=e=>{
     focus=true;schedule();
     if(!busy&&e.target.matches('.tile:focus-visible')){
       if(e.target.offsetLeft+e.target.offsetWidth>track.clientWidth+1)track.scrollLeft=e.target.offsetLeft;else track.scrollLeft=0;
     }
   };
   track.onfocusout=()=>{focus=false;track.scrollLeft=0;schedule()};
   track.onkeydown=e=>{
     if(!['ArrowRight','ArrowLeft'].includes(e.key)||busy)return;
     e.preventDefault();
     const a=e.target,other=e.key==='ArrowRight'?a.nextElementSibling||track.firstElementChild:a.previousElementSibling||track.lastElementChild;
     other.focus({preventScroll:true});
   };
   track.ondragstart=e=>e.preventDefault();
   track.onpointerdown=e=>{
     if(!e.isPrimary)return;
     down=[e.clientX,e.clientY];dragged=false;schedule();
     e.target.setPointerCapture(e.pointerId);
   };
   track.onpointerup=e=>{
     if(!down)return;
     const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null;
     if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){dragged=true;move(dx<0?1:-1)}
     schedule();
   };
   track.onpointercancel=()=>{down=null;schedule()};
   track.onclick=e=>{if(dragged&&e.detail) e.preventDefault();dragged=false};
   const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()});
   observer.observe(track);
   signal.addEventListener('abort',()=>{clearTimeout(timer);observer.disconnect()});
   document.addEventListener('visibilitychange',schedule,{signal});
   motion.addEventListener('change',()=>{paused=motion.matches;update()},{signal});
   update();
 }
 new MutationObserver(layout).observe(root,{childList:true,subtree:true});
 if(window.ResizeObserver)new ResizeObserver(sync).observe(root);
 layout();
})();
