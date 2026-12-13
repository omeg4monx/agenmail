// Register the PWA service worker in production builds only.
// In dev, a service worker would cache stale modules and fight HMR.
export function registerServiceWorker() {
  if (!import.meta.env.PROD) return;
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Registration is an enhancement; the app still works without it.
    });
  });
}
