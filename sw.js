/* abre rápido e funciona com internet ruim; sempre tenta a versão nova primeiro */
const V='tc-4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','config.js','turbo.webp','galo.webp','logo-g.webp','logo-p.webp','manifest.json'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const guarda=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q,c)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const meu=u.origin===location.origin,fixo=/^(www\.gstatic|fonts\.(gstatic|googleapis))\.com$/.test(u.hostname);if(!meu&&!fixo)return;
 if(fixo||/\.(webp|png)$/.test(u.pathname)){e.respondWith(caches.match(q).then(h=>{const n=fetch(q).then(r=>guarda(q,r));if(h){n.catch(()=>{});return h}return n}));return}
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>guarda(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode==='navigate'?caches.match('./'):Response.error()))))});
