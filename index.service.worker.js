// Le jeu a changé d'adresse (https://by-pes.github.io/ma-theorie/). Cet ancien « service worker » vide la mémoire
// qu'il gardait, recharge les pages ouvertes (elles reçoivent alors la page de renvoi) et se retire.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
	event.waitUntil(
		caches.keys()
			.then(function (cles) { return Promise.all(cles.map(function (c) { return caches.delete(c); })); })
			.then(function () { return self.clients.claim(); })
			.then(function () { return self.clients.matchAll({ type: 'window' }); })
			.then(function (pages) { return Promise.all(pages.map(function (p) { return p.navigate(p.url).catch(function () {}); })); })
			.then(function () { return self.registration.unregister(); })
			.catch(function () { return self.registration.unregister(); })
	);
});
