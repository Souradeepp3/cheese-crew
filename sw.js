// Offline play. The page itself always comes fresh from the network when there is one, so updates arrive at once.
// Raise the number when a file in FILES other than the page changes.
const PREFIX='cheese-crew-',CACHE=PREFIX+'1';
const FILES=['./','manifest.webmanifest','fonts/bowlby-one.woff2','fonts/rubik.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// other games on the same site share this storage, so only clear our own
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode!=='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(hit=>hit||fetch(r)));return}
 const kept=()=>caches.open(CACHE).then(c=>c.match('./'));
 const fresh=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok&&!res.redirected){const c=await caches.open(CACHE);await c.put('./',res.clone())}return res});
 e.waitUntil(fresh.catch(()=>{}));
 // on a very slow connection, open the kept copy after four seconds
 e.respondWith(Promise.race([fresh.then(res=>res.ok?res:kept().then(k=>k||res)),new Promise(ok=>setTimeout(ok,4000)).then(kept).then(k=>k||fresh)]).catch(()=>kept().then(k=>k||Response.error())))});
