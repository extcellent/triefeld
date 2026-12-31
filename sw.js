const key='triefeld-4',files=['./','./index.html','./style.css','./art.js','./game.js','./deck.js','./icons.js','./manifest.webmanifest','./assets/anton.woff2','./assets/outfit.woff2','./assets/dice.svg']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('triefeld-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))}
