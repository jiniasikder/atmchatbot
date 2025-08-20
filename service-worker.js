self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("atm-cache").then((cache) =>
      cache.addAll([
        "index.html",
        "style.css",
        "script.js",
        "manifest.json",
        "image/5604049.jpg",
        "https://unpkg.com/rivescript@latest/dist/rivescript.min.js"
      ])
    )
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => resp || fetch(event.request))
  );
});

  