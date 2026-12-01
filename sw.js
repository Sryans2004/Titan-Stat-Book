// Titan Stat Book (Claude Edition) service worker. Pages and data: network first, so updates show up; offline falls back to cache.
const CACHE='titan-claude-fad70a723f';
const SHELL=["./", "index.html", "data.json", "titan-claude.webmanifest", "titan-dino-favicon.ico", "icons/titan-dino-16.png", "icons/titan-dino-192.png", "icons/titan-dino-32.png", "icons/titan-dino-48.png", "icons/titan-dino-512.png", "icons/titan-dino-apple-180.png", "icons/titan-dino-maskable-192.png", "icons/titan-dino-maskable-512.png", "icons/titan-dino.svg", "img/achillobator.jpg", "img/albertaceratops.jpg", "img/alioramus.jpg", "img/allosaurus.jpg", "img/amargasaurus.jpg", "img/anodontosaurus.jpg", "img/barsboldia.jpg", "img/camptosaurus.jpg", "img/ceratosaurus.jpg", "img/concavenator.jpg", "img/daspletosaurus.jpg", "img/deinocheirus.jpg", "img/deinonychus.jpg", "img/eotriceratops.jpg", "img/eurhinosaurus.jpg", "img/hatzegopteryx.jpg", "img/iguanodon.jpg", "img/kaiwhekea.jpg", "img/kentrosaurus.jpg", "img/lambeosaurus.jpg", "img/latenivenatrix.jpg", "img/leedsichthys.jpg", "img/megalania.jpg", "img/metriacanthosaurus.jpg", "img/microraptor.jpg", "img/miragaia.jpg", "img/pachycephalosaurus.jpg", "img/pycnonemosaurus.jpg", "img/rhamphorhynchus.jpg", "img/sarcosuchus.jpg", "img/spinosaurus.jpg", "img/stegosaurus.jpg", "img/struthiomimus.jpg", "img/styracosaurus.jpg", "img/suchomimus.jpg", "img/thalassodromeus.jpg", "img/tylosaurus.jpg", "img/tyrannosaurus.jpg", "img/tyrannotitan.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const fresh=e.request.mode==='navigate'||u.pathname.endsWith('.json')||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
  if(fresh){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))}
  else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}
});
