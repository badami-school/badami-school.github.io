// Shows an alert when the school shares something, even when the app is closed. The alert that arrives
// is empty, so the text is always this one, in both languages. This file keeps no pages or data.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
	event.waitUntil(self.registration.showNotification('Elite Pre-School', {
		body: 'ಶಾಲೆಯಿಂದ ಹೊಸ ಸುದ್ದಿ ಇದೆ. ನೋಡಲು ಒತ್ತಿ.\nThere is something new from the school. Tap to see it.',
		icon: 'images/icon-192.png',
		tag: 'school', // A new alert takes the place of the old one, so they never pile up.
		renotify: true
	}));
});

self.addEventListener('notificationclick', (event) => {
	event.notification.close();
	event.waitUntil((async () => {
		const [open] = await self.clients.matchAll({ type: 'window' });
		if (!open) return self.clients.openWindow('./#today');
		await open.focus();
		return open.navigate('./#today');
	})());
});
