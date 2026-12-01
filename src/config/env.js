/**
 * Environment configuration helper with automatic fallbacks, URL normalization,
 * and same-origin browser proxy support to prevent CORS preflight (403) errors.
 */

const DEFAULT_API_URL =
  "https://nfc-smart-business-card-backend.onrender.com/api/v1";

/**
 * Returns the full backend API URL (used on the server and for media URLs).
 */
export function getApiBaseUrl() {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!envUrl) {
    return DEFAULT_API_URL;
  }

  const sanitized = envUrl.replace(/\/+$/, "");

  if (!sanitized.includes("/api/")) {
    return `${sanitized}/api/v1`;
  }

  return sanitized;
}

export const API_BASE_URL = getApiBaseUrl();

/**
 * In the browser, route XHR/fetch through Next.js same-origin rewrite (/api/backend)
 * so cross-origin OPTIONS preflight requests are never triggered.
 */
export const CLIENT_API_BASE_URL =
  typeof window !== "undefined" ? "/api/backend" : API_BASE_URL;
