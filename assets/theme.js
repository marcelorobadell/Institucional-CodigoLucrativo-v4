/* Tema persistente: sistema, claro ou escuro. */
(function(){
 'use strict';
 const key='codigo-lucrativo-theme', root=document.documentElement;
 const media=window.matchMedia('(prefers-color-scheme: dark)');
 const valid=v=>['system','light','dark'].includes(v)?v:'system';
 let preference='system';
 try{preference=valid(localStorage.getItem(key));}catch(e){}
 function apply(){
  root.dataset.theme=preference==='system'?(media.matches?'dark':'light'):preference;
  root.dataset.themePreference=preference;
  document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===preference)));
 }
 function mount(){
  const nav=document.querySelector('.navlinks');
  if(nav&&!nav.querySelector('.theme-picker')){
   const group=document.createElement('div'); group.className='theme-picker'; group.setAttribute('role','group'); group.setAttribute('aria-label','Tema');
   group.innerHTML='<span class="theme-label" aria-hidden="true">Tema</span>'+[['system','Padrão'],['light','Claro'],['dark','Escuro']].map(([v,label])=>'<button class="theme-choice" type="button" data-theme-choice="'+v+'" aria-label="Tema - '+label+'" title="Tema - '+label+'" aria-pressed="false"><span class="theme-dot" aria-hidden="true"></span><span class="theme-name" aria-hidden="true">'+label+'</span></button>').join('');
   nav.append(group);
  }
  apply();
 }
 function choose(value){preference=valid(value);try{localStorage.setItem(key,preference);}catch(e){}apply();}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-choice]');if(b)choose(b.dataset.themeChoice);});
 const onChange=()=>{if(preference==='system')apply();};
 if(media.addEventListener)media.addEventListener('change',onChange);else media.addListener(onChange);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){preference=valid(e.newValue);apply();}});
 window.CLTheme={mount};apply();
})();
