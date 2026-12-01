// Зберігає рекламні мітки з URL (gclid, UTM), щоб передати їх разом із заявкою.
// Людина може прийти з реклами, погортати сайт і залишити заявку пізніше —
// тому мітки зберігаються в localStorage на 90 днів (як вікно конверсій Google Ads).

const STORAGE_KEY = "tdm_attribution";
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

const CLICK_IDS = ["gclid", "gbraid", "wbraid"];
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const TRACKED_KEYS = [...CLICK_IDS, ...UTM_KEYS];

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || Date.now() - saved.ts > TTL_MS) return null;
    return saved;
  } catch {
    return null;
  }
}

function write(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Приватний режим або заблоковане сховище — просто не зберігаємо
  }
}

// Викликається один раз при завантаженні сторінки.
// Нові мітки в URL перезаписують старі (атрибуція за останнім кліком).
export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = {};

  TRACKED_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 300);
  });

  if (Object.keys(fromUrl).length === 0) return;

  write({
    ...fromUrl,
    landing_page: (window.location.origin + window.location.pathname).slice(0, 300),
    ts: Date.now(),
  });
}

// Дані для відправки разом із заявкою (порожній об'єкт, якщо міток немає)
export function getAttribution() {
  const saved = read();
  if (!saved) return {};

  const { ts, ...fields } = saved;
  return fields;
}
