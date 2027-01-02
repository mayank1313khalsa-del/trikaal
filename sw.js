// This address has moved to astransh.in. Clear the old offline copy and stop.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(kaalchakra|astransh)-/.test(k)).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
