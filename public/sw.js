// Service Worker لإشعارات Web Push (المرحلة 3).
// يستقبل حمولة { title, body, url, tag } من lib/push.ts ويفتح الرابط
// الداخلي فقط عند النقر — لا وجهات خارجية من حمولة الإشعار.
self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { title: "Freezo Offers", body: event.data ? event.data.text() : "" };
  }
  const title = payload.title || "Freezo Offers";
  const options = {
    body: payload.body || "",
    tag: payload.tag || undefined,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-72.png",
    data: { url: typeof payload.url === "string" ? payload.url : "/" },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const raw = (event.notification.data && event.notification.data.url) || "/";
  // وجهة داخلية فقط: مسار يبدأ بـ / واحد، لا // ولا بروتوكول خارجي.
  const url = /^\/(?!\/)/.test(raw) ? raw : "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.navigate(url).catch(() => undefined);
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
