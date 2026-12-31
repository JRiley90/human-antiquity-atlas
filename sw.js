/* Atlas offline shell v326: cache shell + core index, runtime-cache opened
same-origin GETs. Never force-downloads the full archive. */
var CACHE="atlas-shell-v326";
var SHELL=["./","index.html","assets/data/atlas-core-index.json","assets/critic25.js","assets/verified313.js","assets/inspect-all.js","assets/best326.js","icon.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;var u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(function(r){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});return r;})
 .catch(function(){return caches.match(e.request).then(function(m){return m||caches.match("index.html");});}));});
