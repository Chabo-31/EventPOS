// Migration only: replaces previously registered EventPOS workers.
 // No fetch handler, no app caching, no new registration from the lite app.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.registration.unregister();
})()));
