const DEFAULT_API_URL =
  "https://nfc-smart-business-card-backend.onrender.com/api/v1";

function getBackendDestination() {
  const raw = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return DEFAULT_API_URL;
  return raw.includes("/api/") ? raw : `${raw}/api/v1`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    const backendBase = getBackendDestination();
    return [
      {
        source: "/api/backend/:path*",
        destination: `${backendBase}/:path*`,
      },
    ];
  },
};

export default nextConfig;
