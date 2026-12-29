// Интернэтгүй үед апп нээгдэх боломж. Файлын жагсаалтыг build үед vite.config.ts бөглөнө.
const PREFIX = "genz-psych-";
const CACHE = PREFIX + "__VERSION__";
const FILES = __FILES__;
const scope = self.registration.scope;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(new URL(file, scope), { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function networkFirst(request, key) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then(response => { if (response.ok) cache.put(key, response.clone()); return response; });
  network.catch(() => {});
  const saved = await cache.match(key);
  if (!saved) return network;
  // Сүлжээ удаан бол 4 секундын дараа хадгалсан хувилбарыг нээнэ.
  const timeout = new Promise(resolve => setTimeout(resolve, 4000, saved));
  return Promise.race([network.then(response => response.ok ? response : saved, () => saved), timeout]);
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  const path = new URL(request.url).pathname.slice(new URL(scope).pathname.length);
  if (request.mode === "navigate") { if (path === "" || path === "index.html") event.respondWith(networkFirst(request, scope)); }
  else if (path === "news.json") event.respondWith(networkFirst(request, new URL("news.json", scope).href));
  else if (path.startsWith("assets/")) event.respondWith(cacheFirst(request));
  else if (FILES.includes("./" + path)) event.respondWith(networkFirst(request, new URL(path, scope).href));
});
