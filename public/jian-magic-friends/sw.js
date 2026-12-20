const version='jian-0.1.6'
const files=[...Array.from({length:9},(_,i)=>'assets/theme'+i+'.mp3'),'assets/bed.webp','./','index.html','manifest.webmanifest','game.js','assets/icon.png','assets/legs.webp','assets/long.webp',...Object.entries({pin:16,worn:8,i:4,h:6,s:8,d:40,r:8}).flatMap(([k,n])=>Array.from({length:n},(_,i)=>'assets/'+k+i+'.webp'))]
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(path=>new Request(path,{cache:'reload'}))).then(()=>self.skipWaiting())))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jian-')&&k!==version).map(k=>caches.delete(k)))))
self.onmessage=e=>{if(e.data==='update')self.skipWaiting()}
self.onfetch=e=>e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
