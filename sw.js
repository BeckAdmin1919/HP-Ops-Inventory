// Minimal service worker for phone push notifications (standalone use only;
// inside George's app his service worker handles this).
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) { d = { title: 'Plant Nerd Supplies', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Plant Nerd Supplies', { body: d.body || '', icon: 'logo.svg', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(e.notification.data.url)); });
