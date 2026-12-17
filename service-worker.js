// The site's old app registered a service worker here. This one removes itself and its caches,
// so returning visitors get the current site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  // reload open gallery tabs only: the old chat app (now /mobile-ux-chat/) still registers this file
  for (const c of await self.clients.matchAll({ type: 'window' })) if (new URL(c.url).pathname === '/') c.navigate(c.url);
})()));
