// Service worker: offline reading and the optional daily study reminder.
// Pages: network first, falling back to the cached copy. Assets: cached copy first, refreshed in the background.
const CACHE = 'easy-review-v3';
const REMINDER_CACHE = 'easy-review-reminder'; // written by src/lib/reminder.ts
const MAX_ENTRIES = 1000;
const scope = new URL(self.registration.scope);
const isAsset = (url) => /\.(js|css|woff2?|webp|png|svg|ico|json|webmanifest)$/.test(url.pathname);
const isOurs = (url) => url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
// GitHub Pages redirects "/topic" to "/topic/", so both forms of a page share one entry.
const keyOf = (url) => url.origin + (isAsset(url) ? url.pathname : url.pathname.replace(/\/*$/, '/'));

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('easy-review-') && k !== CACHE && k !== REMINDER_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !isOurs(url)) return;
  event.respondWith(isAsset(url) ? staleWhileRevalidate(request, event) : networkFirst(request, event));
});

// The worker starts after the first page has loaded, so that page lists what it used and this saves it.
self.addEventListener('message', (event) => {
  if (event.data?.type === 'save') event.waitUntil(saveMissing(event.data.urls));
});

async function saveMissing(urls) {
  const cache = await caches.open(CACHE);
  await Promise.allSettled(
    urls.map(async (href) => {
      const url = new URL(href);
      if (!isOurs(url)) return;
      // Offline pages are saved again each time, so they stay current and are never the oldest entries.
      if (url.pathname.endsWith('/offline/') || !(await cache.match(keyOf(url)))) await store(url, await fetch(url));
    }),
  );
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES)).map((key) => cache.delete(key)));
}

async function store(url, response) {
  if (!response.ok) return;
  // Browsers refuse a redirected response for a navigation, so keep a plain copy of it.
  const copy = response.redirected ? new Response(response.body, { headers: response.headers }) : response;
  await (await caches.open(CACHE)).put(keyOf(url), copy);
}

async function networkFirst(request, event) {
  const url = new URL(request.url);
  try {
    const response = await fetch(request);
    event.waitUntil(store(url, response.clone()));
    return response;
  } catch {
    const cache = await caches.open(CACHE);
    const [first] = url.pathname.slice(scope.pathname.length).split('/');
    return (
      (await cache.match(keyOf(url))) ??
      (await cache.match(`${scope.href}${first}/offline/`)) ??
      (await cache.match(`${scope.href}offline/`)) ??
      Response.error()
    );
  }
}

async function staleWhileRevalidate(request, event) {
  const url = new URL(request.url);
  const cached = await (await caches.open(CACHE)).match(keyOf(url));
  const fresh = fetch(request).then((response) => {
    event.waitUntil(store(url, response.clone()));
    return response;
  });
  if (cached) {
    event.waitUntil(fresh.catch(() => undefined));
    return cached;
  }
  return fresh;
}

// Fired by Periodic Background Sync (installed app, Chromium) about once a day when the reminder is on.
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'study-reminder') event.waitUntil(showReminder());
});

// The page saves the text in the reader's language when the reminder is turned on.
async function showReminder() {
  const saved = await (await caches.open(REMINDER_CACHE)).match(`${scope.href}reminder-text`);
  const { title, body, url } = saved
    ? await saved.json()
    : { title: 'Time for a quick review', body: 'A few flashcards a day keep the exam close. Pick up where you left off.', url: scope.href };
  await self.registration.showNotification(title, {
    body,
    data: { url },
    icon: `${scope.pathname}icons/icon-192.png`,
    badge: `${scope.pathname}icons/badge-96.png`,
    tag: 'study-reminder',
  });
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((windows) => {
      const open = windows.find((w) => w.url.startsWith(scope.href));
      return open ? open.focus() : self.clients.openWindow(event.notification.data?.url ?? scope.href);
    }),
  );
});
