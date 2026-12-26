"""Gera preview.html independente, sem servidor ou dependências externas."""
from pathlib import Path
import base64, json, re, mimetypes

def make_preview(root, dist):
    assets={}
    def embed(url):
        if url not in assets:
            file=dist/url.lstrip('/')
            assets[url]='data:'+mimetypes.guess_type(file.name)[0]+';base64,'+base64.b64encode(file.read_bytes()).decode('ascii')
        return assets[url]
    pages={}
    for f in sorted(dist.rglob('*.html')):
        source=f.read_text(); title=re.search(r'<title>(.*?)</title>',source).group(1)
        body=re.split(r'<body(?:\s[^>]*)?>',source,maxsplit=1)[1].rsplit('</body>',1)[0]
        body=re.sub(r'(src|href)="(/assets/[^"<>]+)"',lambda m:m[1]+'="'+embed(m[2])+'"',body)
        body=re.sub(r'href="(/[^"<>]*)"',lambda m:'href="#'+m[1]+'"',body)
        route='/'+str(f.relative_to(dist)).replace('index.html','');pages[route]={'title':title,'body':body}
    # Optional cached photographs for the areas carousel.
    for name in ('tecnologia','mentoria','educacao'):
        url='/assets/area-'+name+'.jpg'
        if (dist/url.lstrip('/')).is_file():embed(url)
    # De-duplicate base64 images across all templates using placeholders.
    for route,p in pages.items():
        for url, data in assets.items():p['body']=p['body'].replace(data,'OFFLINE_ASSET:'+url)
    payload=json.dumps({'pages':pages,'assets':assets},ensure_ascii=False).replace('<','\\u003c')
    css=(root/'assets/site.css').read_text();js=(root/'assets/site.js').read_text();theme=(root/'assets/theme.js').read_text()
    initial=pages['/']['body']
    for url,data in assets.items():
        if url=='/assets/logo.png':
            initial=initial.replace('src="OFFLINE_ASSET:'+url+'"','src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-offline-asset="'+url+'"')
        else:
            initial=initial.replace('OFFLINE_ASSET:'+url,data)
    router='''
const offline=JSON.parse(document.getElementById('offline-data').textContent);
document.querySelectorAll('[data-offline-asset]').forEach(img=>{img.src=offline.assets[img.dataset.offlineAsset];img.removeAttribute('data-offline-asset');});
function showRoute(){
 const [key,args]= (location.hash.slice(1)||'/').split('?'); if(key==='main')return;
 const p=offline.pages[key]||offline.pages['/404.html'];
 document.title=p.title+' — Preview offline';
 document.getElementById('offline-root').innerHTML=p.body.replace(/OFFLINE_ASSET:(\\/assets\\/[^"<>]+)"/g,(m,key)=>offline.assets[key]+'"');
 window.scrollTo({top:0,left:0,behavior:"instant"}); mount(args);
 const main=document.getElementById('main');if(main){main.tabIndex=-1;main.focus({preventScroll:true});}
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#main"]');if(!a)return;e.preventDefault();const main=document.getElementById('main');if(main){main.tabIndex=-1;main.focus();main.scrollIntoView();}});
window.addEventListener('hashchange',showRoute);if(location.hash&&location.hash!=='#/')showRoute();else mount('');
'''
    html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Código Lucrativo — Preview offline</title><script>'+theme+'</script><style>'+css+'</style></head><body><div id="offline-root">'+initial+'</div><script type="application/json" id="offline-data">'+payload+'</script><script>'+js+'\n'+router+'</script></body></html>'
    (root/'preview.html').write_text(html,encoding='utf-8')
