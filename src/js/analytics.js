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

// Розширені конверсії (Enhanced Conversions): передаємо телефон з форми.
// Тег Google сам хешує його (SHA-256) перед відправкою — у відкритому вигляді
// номер у Google не потрапляє. Викликати перед track("generate_lead").
export function setUserPhone(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  let e164 = "";
  if (/^380\d{9}$/.test(digits)) e164 = `+${digits}`;
  else if (/^0\d{9}$/.test(digits)) e164 = `+38${digits}`;
  if (!e164) return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("set", "user_data", { phone_number: e164 });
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
