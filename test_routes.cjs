const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync('preview.html','utf8');
const offline = JSON.parse(html.split('id="offline-data">')[1].split('</script>')[0]);
const js = html.split('<script>').pop().split('</script>')[0];
new vm.Script(js);
const root = {};
const ctx = {offline, document: {getElementById: id => id==='offline-root'?root:null},
 window:{scrollTo(){}}, mount: args => ctx.args=args, location:{}};
vm.runInNewContext(js.slice(js.indexOf('function showRoute()'),js.indexOf("document.addEventListener('click',e=>{const a=e.target.closest('a[href=",js.indexOf('function showRoute()'))),ctx);
for(const route of [...Object.keys(offline.pages),'/portfolio/?ver=4','/portfolio/?ver=5','/portfolio/?ver=8','/contato/?orcamento','/contato/?mentoria',...Array.from({length:8},(_,i)=>'/contato/?p='+i)]){
 ctx.location.hash='#'+route;
 ctx.showRoute();
 const [path,args]=route.split('?');
 assert.equal(ctx.args,args);
 assert.equal(ctx.document.title,offline.pages[path].title+' — Preview offline');
 assert(!root.innerHTML.includes('OFFLINE_ASSET:'));
 assert(!root.innerHTML.includes('src="undefined"'));
}
console.log('Navegação offline OK');
