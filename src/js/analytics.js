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

// Які посилання відстежуємо і як їх називаємо
const CONTACT_METHODS = [
  { selector: 'a[href^="tel:"]',          method: "phone" },
  { selector: 'a[href^="viber:"]',        method: "viber" },
  { selector: 'a[href*="t.me/"]',         method: "telegram" },
  { selector: 'a[href*="instagram.com"]', method: "instagram" },
];

// Визначає, в якій частині сайту елемент
export function getLocation(el) {
  if (el.closest("[data-modal]")) return "modal";
  return el.closest("section, header, footer")?.id || "page";
}

// Кліки на контакти по всьому сайту, через делегування
export function initContactTracking() {
  document.addEventListener("click", (e) => {
    const match = CONTACT_METHODS.find(({ selector }) =>
      e.target.closest(selector)
    );
    if (!match) return;

    const link = e.target.closest(match.selector);
    track("contact_click", {
      method: match.method,
      link_location: getLocation(link),
    });
  });
}
