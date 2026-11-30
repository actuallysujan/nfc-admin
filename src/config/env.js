/**
 * Environment configuration helper with automatic fallbacks and URL normalization.
 */

const DEFAULT_API_URL = "https://nfc-smart-business-card-backend.onrender.com/api/v1";

/**
 * Returns the sanitized backend API base URL.
 * Automatically adds /api/v1 if omitted in deployment environment variables,
 * strips trailing slashes, and falls back to the live Render backend if undefined.
 */
export function getApiBaseUrl() {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!envUrl) {
    return DEFAULT_API_URL;
  }

  const sanitized = envUrl.replace(/\/+$/, "");

  // If the user configured just the domain e.g. https://...onrender.com without /api/v1
  if (!sanitized.includes("/api/")) {
    return `${sanitized}/api/v1`;
  }

  return sanitized;
}

export const API_BASE_URL = getApiBaseUrl();
