// Безпечна обгортка: якщо тег заблоковано (AdBlock) — сайт не ламається
export function track(eventName, params = {}) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  } catch (e) {
    console.warn("analytics:", e);
  }
}

// Кліки на телефон і Viber — по всьому сайту, через делегування
export function initContactTracking() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="tel:"], a[href^="viber:"]');
    if (!link) return;

    const method = link.href.startsWith("tel:") ? "phone" : "viber";
    const section = link.closest("section, header, footer")?.id || "unknown";

    track("contact_click", { method, link_location: section });
  });
}
