self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const appWindow = windows.find((client) => client.url.startsWith(self.registration.scope));

    if (appWindow) {
      await appWindow.focus();
      if (event.action) {
        appWindow.postMessage({
          type: "incoming-call-action",
          action: event.action,
          callId: event.notification.data?.callId
        });
      }
      return;
    }

    await self.clients.openWindow(self.registration.scope);
  })());
});
