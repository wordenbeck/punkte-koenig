// Alle Projekte auf wordenbeck.github.io teilen sich einen Speicher: nur eigene Fächer anfassen
const CACHE="punktekoenig-v17";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192-v6.png","./icon-512-v6.png","./apple-touch-icon-v6.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("punktekoenig-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});