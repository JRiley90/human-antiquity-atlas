/* Atlas offline shell v328: shell+core cached per-file; runtime cache capped
at 60 entries, .pack shards and images excluded (never piecemeal archive);
HTML fallback for navigations only, honest 504 otherwise. */
var CACHE="atlas-shell-v328",RUNTIME="atlas-runtime-v328",CAP=60;
var SHELL=["./","index.html","assets/data/atlas-core-index.json","assets/critic25.js","assets/verified313.js","assets/inspect-all.js","assets/best326.js","assets/lane5.js","icon.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k!==RUNTIME;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function trim(c){c.keys().then(function(ks){for(var i=0;i<ks.length-CAP;i++)c.delete(ks[i]);});}
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;var u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok&&!/\.pack($|\?)/.test(u.pathname)&&!/\.(webp|png|jpe?g|gif|svg)($|\?)/i.test(u.pathname)){var copy=r.clone();caches.open(RUNTIME).then(function(c){c.put(e.request,copy).then(function(){trim(c);});});}return r;})
 .catch(function(){return caches.match(e.request).then(function(m){if(m)return m;if(e.request.mode==="navigate")return caches.match("index.html");return new Response("Offline — this part of the Atlas is not saved on this device.",{status:504,headers:{"Content-Type":"text/plain"}});});}));});
