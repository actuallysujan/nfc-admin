/**
 * Portfolio template registry and client-side theme persistence helpers.
 * Dispatches a window event on change so the entire website theme updates live.
 */

export const TEMPLATE_IDS = {
  EDITORIAL_DARK: "editorial-dark",
  CINEMA_CRIMSON: "cinema-crimson",
  SWISS_EDITORIAL: "swiss-editorial",
};

export const DEFAULT_TEMPLATE_ID = TEMPLATE_IDS.EDITORIAL_DARK;
export const PORTFOLIO_THEME_EVENT = "portfolio:theme-change";

export const PORTFOLIO_TEMPLATES = [
  {
    id: TEMPLATE_IDS.EDITORIAL_DARK,
    name: "Editorial Dark",
    description:
      "Bold black crumpled-paper canvas with Anton display typography, amber accents, and torn-paper sections.",
    badge: "Classic",
    preview: {
      bg: "#0b0b0d",
      card: "#f5f5f4",
      accent: "#f59e0b",
    },
  },
  {
    id: TEMPLATE_IDS.CINEMA_CRIMSON,
    name: "Cinema Crimson",
    description:
      "Vintage crimson & charcoal aesthetic with Cinzel serif display typography, filmstrip gallery, and torn parchment cards.",
    badge: "New",
    preview: {
      bg: "#121212",
      card: "#861313",
      accent: "#f3ede4",
    },
  },
  {
    id: TEMPLATE_IDS.SWISS_EDITORIAL,
    name: "Swiss Editorial",
    description:
      "High-contrast warm cream cards, bold black typography, and vermilion red modular grid inspired by print magazines.",
    badge: "Editorial",
    preview: {
      bg: "#141414",
      card: "#f5efe4",
      accent: "#d93025",
    },
  },
];

const STORAGE_PREFIX = "nfc_portfolio_template_";

export function isValidTemplateId(id) {
  return Object.values(TEMPLATE_IDS).includes(id);
}

export function getStoredTemplate(userId) {
  if (typeof window === "undefined" || !userId) return DEFAULT_TEMPLATE_ID;
  const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
  return isValidTemplateId(saved) ? saved : DEFAULT_TEMPLATE_ID;
}

export function setStoredTemplate(userId, templateId) {
  if (typeof window === "undefined" || !userId) return;
  if (!isValidTemplateId(templateId)) return;
  window.localStorage.setItem(`${STORAGE_PREFIX}${userId}`, templateId);
  window.dispatchEvent(
    new CustomEvent(PORTFOLIO_THEME_EVENT, { detail: { userId, templateId } })
  );
}

export function resolveActiveTemplate({ profile, searchTemplate } = {}) {
  if (isValidTemplateId(searchTemplate)) return searchTemplate;
  if (isValidTemplateId(profile?.template)) return profile.template;
  if (profile?.userId) return getStoredTemplate(profile.userId);
  return DEFAULT_TEMPLATE_ID;
}
