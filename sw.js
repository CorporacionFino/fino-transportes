/* Service worker de Fino Transportes: hace la app instalable, la abre sin conexión
   y muestra las notificaciones push aunque la app esté cerrada.
   Siempre intenta la red primero (para que los cambios publicados lleguen al instante);
   solo usa la copia guardada si no hay internet. No guarda nada de Supabase ni de otros sitios. */
const CACHE = 'fino-v3';
const BASICOS = ['./', './index.html', './manifest.webmanifest', './logo.jpg',
  './app/icono-192.png', './app/icono-512.png', './app/aviso-96.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (/\/(p|p\.html|pasajero\.html)$/.test(new URL(req.url).pathname)) return;   // el enlace del pasajero va siempre directo a la red
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});

// Aviso push enviado por el servidor (servicio extra nuevo, servicio aceptado, mensaje del chat)
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { titulo: 'Fino Transportes', cuerpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Fino Transportes', {
    body: d.cuerpo || '',
    icon: 'app/icono-192.png',
    badge: 'app/aviso-96.png',   // silueta blanca con fondo transparente: Android la pinta en la barra
    tag: d.etiqueta || undefined,
    renotify: !!d.etiqueta,
    // un aviso de ruta se queda en pantalla hasta que lo toquen, vibra y trae su botón
    requireInteraction: !!d.fija,
    vibrate: d.fija ? [300, 150, 300, 150, 300] : undefined,
    actions: d.ir === 'ruta' ? [{ action: 'abrir', title: 'Abrir mi ruta' }] : undefined,
    data: { ir: d.ir || '' },
  }));
});

// Al tocar una notificación, abre (o trae al frente) la app
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
      const w = ws.find((x) => x.url.startsWith(self.registration.scope));
      const ir = e.notification.data?.ir || '';
      if (!w) return self.clients.openWindow(ir ? './?ir=' + encodeURIComponent(ir) : './');
      if (ir) w.postMessage({ ir });   // la app ya está abierta: que muestre esa pantalla
      return w.focus();
    })
  );
});
