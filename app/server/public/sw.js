// Shows notifications on phones while FRIENDMEET is closed, and a page of its own when the host's computer is off.
// It doesn't store the app's pages, so an update is never held back.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(Promise.all([self.clients.claim(), self.registration.navigationPreload?.enable()])));
const AWAY = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>FRIENDMEET</title>
<style>body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-content:center;justify-items:center;gap:12px;padding:24px;box-sizing:border-box;text-align:center;background:#17162b;color:#f3efff;font:17px/1.5 system-ui,sans-serif}h1{font-size:24px;margin:0}p{margin:0;max-width:34ch;opacity:.85}button{font:inherit;font-weight:600;padding:12px 24px;border:0;border-radius:12px;background:#ffc14d;color:#241a00}</style>
<h1>FRIENDMEET can't be reached</h1><p id="why"></p><button onclick="location.reload()">Try again</button>
<script>const why=document.getElementById('why');const say=()=>{why.textContent=navigator.onLine?"The computer that runs it may be off or asleep. This page opens FRIENDMEET by itself once it's back.":"Your phone isn't connected to the internet."};say();
const look=()=>{say();if(!document.hidden)fetch('/app.webmanifest',{cache:'no-store'}).then((r)=>{if(r.ok)location.reload()},()=>{})};setInterval(look,10000);addEventListener('online',look);document.addEventListener('visibilitychange',look)</script></html>`;
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  const away = () => new Response(AWAY, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  e.respondWith((async () => {
    try {
      const page = (await e.preloadResponse) || await fetch(e.request);
      return page.status >= 502 && page.status <= 504 ? away() : page;
    } catch { return away(); }
  })());
});
self.addEventListener('push', (e) => {
  let n = {};
  try { n = e.data.json(); } catch { /* shown as plain news below */ }
  e.waitUntil(self.registration.showNotification(n.title || 'FRIENDMEET', { body: n.body || '', icon: '/icon-192.png', badge: '/icon-badge.png', tag: n.path || '/', renotify: true, requireInteraction: n.call === true, data: { path: n.path || '/' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { path } = e.notification.data;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (open) => {
    const page = open.find((c) => c.visibilityState === 'visible') || open[0];
    if (!page) return self.clients.openWindow(path);
    page.postMessage({ open: path });
    return page.focus();
  }));
});
