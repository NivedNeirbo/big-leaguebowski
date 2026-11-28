const CACHE='leaguebowski-shell-v1';
const ROOT=new URL('./',self.location.href);
const shell=new URL('index.html',ROOT).href;
const assets=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(assets.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('leaguebowski-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
// Never cache live ledger or external API responses.
if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)await c.put(shell,response.clone());return response}catch(err){return await c.match(shell)||Response.error()}})());return;}
if(assets.includes(u.href)&&u.href!==shell)e.respondWith((async()=>{try{return await fetch(r)}catch(err){return await caches.match(r)||Response.error()}})());
});
