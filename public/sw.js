// Avvikler service workeren. Nettstedet var tidligere en PWA, og nettlesere som har den gamle
// workeren, sjekker denne adressen for oppdateringer. Denne versjonen tømmer cachen, avregistrerer
// seg og laster åpne faner på nytt fra nettet. Kan slettes når de fleste har vært innom igjen.
self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        (async () => {
            const names = await caches.keys();
            await Promise.all(
                names.filter((name) => name.startsWith("fg-")).map((name) => caches.delete(name)),
            );
            await self.registration.unregister();
            const clients = await self.clients.matchAll({ type: "window" });
            for (const client of clients) {
                client.navigate(client.url);
            }
        })(),
    );
});
