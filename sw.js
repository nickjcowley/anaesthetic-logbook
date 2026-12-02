const CACHE='logbook-v12';
const V='?v=1.8.1';
const SHELL=['./','index.html','style.css'+V,'app.js'+V,'manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
/* Fetch the shell straight from the server (cache:'reload') so a half-updated browser cache can't pair a new page with an old app.js. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>{const old=k.filter(x=>x!==CACHE);return Promise.all(old.map(x=>caches.delete(x))).then(()=>old.length)}).then(n=>self.clients.claim().then(()=>n?self.clients.matchAll({type:'window'}).then(cs=>cs.forEach(c=>{try{c.navigate(c.url)}catch(e){}})):null)))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const nav=e.request.mode==='navigate';
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(nav?'index.html':e.request);
    const net=fetch(nav?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(nav?'index.html':e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
