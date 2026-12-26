const { chromium } = require('playwright');
const fs = require('node:fs');
const base=process.env.BASE_URL||'https://marcelorobadell.github.io/Institucional-CodigoLucrativo-v4/';
const cases=[
 ['celular-compacto',320,568,true],['celular',360,800,true],
 ['celular-grande',393,852,true],['celular-paisagem',852,393,true],
 ['tablet-retrato',768,1024,true],['tablet-paisagem',1024,768,true],
 ['tablet-grande',820,1180,true]
];
(async()=>{
 fs.mkdirSync('auditoria-capturas',{recursive:true});
 const browser=await chromium.launch({headless:true});
 let results=[];
 for(const [name,width,height,touch] of cases){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,hasTouch:touch,isMobile:true,reducedMotion:'reduce'});
  const page=await context.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(base,{waitUntil:'networkidle',timeout:45000});
   await page.waitForTimeout(600);
   const info=await page.evaluate(()=>{
    const box=e=>{let b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),width:Math.round(b.width),height:Math.round(b.height)}};
    let track=document.querySelector('.works'), tile=track?.querySelector('.tile'), img=tile?.querySelector('img'), menu=document.querySelector('.menu');
    return {viewport:innerWidth,docWidth:document.documentElement.scrollWidth,header:box(document.querySelector('header')),tile:tile&&box(tile),img:img&&box(img),imgNatural:img&&[img.naturalWidth,img.naturalHeight],imgFit:img&&getComputedStyle(img).objectFit,menu:menu&&{display:getComputedStyle(menu).display,box:box(menu)},projects:document.querySelectorAll('.showcase .tile').length};
   });
   await page.screenshot({path:'auditoria-capturas/'+name+'-inicio.png',fullPage:true});
   const previewButton=page.getByRole('button',{name:/Ampliar imagem de Tartaruga/});
   const enlargeVisible=await previewButton.isVisible();
   const buttonSize=await previewButton.evaluate(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}));
   if(buttonSize.width<110 || buttonSize.scrollWidth>buttonSize.clientWidth)throw Error('Botão ampliar cortado: '+JSON.stringify(buttonSize));
   await previewButton.click();
   const dialogVisible=await page.getByRole('dialog').isVisible();
   const dialogImage=page.locator('.project-preview img');
   const normalWidth=await dialogImage.evaluate(el=>el.getBoundingClientRect().width);
   await page.getByRole('button',{name:'Aumentar imagem'}).click();
   const zoomWidth=await dialogImage.evaluate(el=>el.getBoundingClientRect().width);
   if(zoomWidth<=normalWidth)throw new Error('A ampliação não aumentou a imagem');
   await page.getByRole('button',{name:'Fechar imagem ampliada'}).click();
   const next=page.getByRole('button',{name:'Próximo projeto'});
   const before=await page.locator('.showcase .works .tile').first().innerText();
   await next.click();await page.waitForTimeout(800);
   const after=await page.locator('.showcase .works .tile').first().innerText();
   let menuOk=null;
   if(info.menu?.display!=='none'){await page.locator('.menu').click();menuOk=await page.locator('.menu').getAttribute('aria-expanded');await page.locator('.menu').click();}
   await page.getByRole('link',{name:/Pedir orçamento/}).click();
   let contact={url:page.url(),title:await page.locator('h1').innerText(),send:await page.getByRole('button',{name:/Enviar|WhatsApp/i}).count(),download:await page.getByRole('button',{name:'Baixar briefing'}).count()};
   await page.screenshot({path:'auditoria-capturas/'+name+'-contato.png',fullPage:true});
   const whatsapp=page.locator('a[data-contact="whatsapp"]');
   if(await whatsapp.count()!==1)throw Error('Botão WhatsApp ausente');
   await page.locator('[name=objetivo]').fill('Criar um site');
   await page.locator('[name=detalhes]').fill('Apresentar serviços');
   let target='';
   await page.route('https://wa.me/**',route=>{target=route.request().url();return route.abort();});
   await whatsapp.click({timeout:5000}).catch(()=>{});
   if(!target)target=await whatsapp.getAttribute('href');
   const parsed=new URL(target);
   if(parsed.pathname!='/5599984843091' || !parsed.searchParams.get('text')?.includes('Criar um site') || !parsed.searchParams.get('text')?.includes('Apresentar serviços'))throw Error('WhatsApp não preencheu o contato e a mensagem corretamente: '+target);
   contact.whatsappDestination=parsed.pathname;
   contact.messagePrefilled=true;
   await page.goto(base+'portfolio/',{waitUntil:'networkidle',timeout:45000});
   await page.getByLabel('Buscar projeto').fill('Tartaruga');
   const filterVisible=await page.locator('.work:visible').count();
   const portWidth=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);
   results.push({name,width,height,info,enlargeVisible,buttonSize,dialogVisible,normalWidth,zoomWidth,carouselChanged:before!==after,menuExpanded:menuOk,contact,filterVisible,portWidth,errors});
  }catch(e){results.push({name,width,height,error:e.message,errors})}
  await context.close();
 }
 await browser.close();
 fs.writeFileSync('auditoria-capturas/resultados.json',JSON.stringify(results,null,2));
 console.log('AUDITORIA_RESULTADOS='+JSON.stringify(results));
})().catch(e=>{console.error(e);process.exit(1)});
