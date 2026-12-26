// Shows an alert when the school shares something, or when a parent writes to the school, even when the app
// is closed. The alert that arrives is empty, so the text is always one of these. This file keeps no pages or data.
const TEXTS = {
	parent: 'ಶಾಲೆಯಿಂದ ಹೊಸ ಸುದ್ದಿ ಇದೆ. ನೋಡಲು ಒತ್ತಿ.\nThere is something new from the school. Tap to see it.',
	staff: 'A parent wrote, or a new form arrived. Tap to see it.'
};
// staff/assets/js/alerts.js adds this to the address on the phones of staff.
const text = self.location.search === '?for=staff' ? TEXTS.staff : TEXTS.parent;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
	event.waitUntil(self.registration.showNotification('Elite Pre-School', {
		body: text,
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
