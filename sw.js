// Keeps the app and its reading tools on this computer so it opens fast and works offline.
const CACHE = "pdf-tools-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png",
  "lib/pdf.min.js", "lib/pdf.worker.min.js", "lib/exceljs.min.js", "lib/docx.umd.js", "lib/tesseract.min.js", "lib/worker.min.js",
  "lib/tesseract-core-lstm.wasm.js", "lib/tesseract-core-simd-lstm.wasm.js", "lib/lang/eng.traineddata.gz"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
