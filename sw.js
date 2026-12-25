const CACHE = "v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))));
// الشبكة أولاً، والنسخة المحفوظة عند انقطاع الإنترنت (البيانات تبقى مشفّرة)
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url); url.search = "";
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(url.href, copy)); }
    return r;
  }).catch(() => caches.match(url.href)));
});
