// Titan Stat Book (Claude Edition) service worker. Pages and data: network first, so updates show up; offline falls back to cache.
const CACHE='titan-claude-ce-spino-2-mods';
const SHELL=["./", "index.html", "data.json", "pot-stat-book.webmanifest", "ce-spino.ico", "icons/ce-spino-16.png", "icons/ce-spino-192.png", "icons/ce-spino-32.png", "icons/ce-spino-48.png", "icons/ce-spino-512.png", "icons/ce-spino-apple-180.png", "icons/ce-spino-maskable-192.png", "icons/ce-spino-maskable-512.png", "img/achillobator.jpg", "img/albertaceratops.jpg", "img/alioramus.jpg", "img/allosaurus.jpg", "img/amargasaurus.jpg", "img/anodontosaurus.jpg", "img/barsboldia.jpg", "img/camptosaurus.jpg", "img/ceratosaurus.jpg", "img/concavenator.jpg", "img/daspletosaurus.jpg", "img/deinocheirus.jpg", "img/deinonychus.jpg", "img/eotriceratops.jpg", "img/eurhinosaurus.jpg", "img/hatzegopteryx.jpg", "img/iguanodon.jpg", "img/kaiwhekea.jpg", "img/kentrosaurus.jpg", "img/lambeosaurus.jpg", "img/latenivenatrix.jpg", "img/leedsichthys.jpg", "img/megalania.jpg", "img/metriacanthosaurus.jpg", "img/microraptor.jpg", "img/miragaia.jpg", "img/pachycephalosaurus.jpg", "img/pycnonemosaurus.jpg", "img/rhamphorhynchus.jpg", "img/sarcosuchus.jpg", "img/spinosaurus.jpg", "img/stegosaurus.jpg", "img/struthiomimus.jpg", "img/styracosaurus.jpg", "img/suchomimus.jpg", "img/thalassodromeus.jpg", "img/tylosaurus.jpg", "img/tyrannosaurus.jpg", "img/tyrannotitan.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('titan-claude-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const fresh=e.request.mode==='navigate'||u.pathname.endsWith('.json')||u.pathname.endsWith('.webmanifest')||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
  if(fresh){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))}
  else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}
});
