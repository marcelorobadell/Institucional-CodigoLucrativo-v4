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
 .filter(el=>!el.closest('details:not([open])'));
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
function initPage(){
if(pageController)pageController.abort();pageController=new AbortController();
const signal=pageController.signal;
window.CLTheme?.mount();
initMotion();
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}},{signal})}
const form=document.querySelector('#briefing');
if(form){document.querySelector('#briefing-fields').disabled=false;const status=document.querySelector('#form-status');const makeText=()=>{if(!form.reportValidity())return null;const data=new FormData(form);return ['SOLICITAÇÃO — CÓDIGO LUCRATIVO','Assunto: '+data.get('assunto'),'Nome: '+data.get('nome'),'Objetivo: '+data.get('objetivo'),'Detalhes: '+data.get('detalhes')].join('\n')};form.addEventListener('submit',e=>{e.preventDefault();const msg=makeText();if(!msg)return;const blob=new Blob([msg],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='briefing-codigo-lucrativo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Briefing baixado no seu dispositivo. Nenhuma mensagem foi enviada.'});document.querySelector('#copy-briefing').addEventListener('click',async()=>{const msg=makeText();if(!msg)return;try{await navigator.clipboard.writeText(msg);status.textContent='Briefing copiado. Nenhuma mensagem foi enviada.'}catch{status.textContent='Não foi possível copiar automaticamente. Utilize a opção Baixar briefing.'}});document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',e=>{const msg=makeText();if(!msg){e.preventDefault();return}if(a.dataset.contact==='email'){a.href=a.dataset.base+'?subject='+encodeURIComponent('Contato — Código Lucrativo')+'&body='+encodeURIComponent(msg)}else{a.href=a.dataset.base+'?text='+encodeURIComponent(msg)}}))}

}
initPage();
