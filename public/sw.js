// Almanca Okulum — minimal service worker.
// Sadece uygulamanın telefona "yüklenebilir" (PWA) sayılması için var; hiçbir şeyi önbelleğe ALMAZ,
// bütün istekler her zamanki gibi ağdan gelir (eski sürüm takılı kalma riski yok).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {
  /* ağdan devam */
});
