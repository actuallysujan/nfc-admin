/**
 * Public profile API — calls the Next.js BFF route handler.
 * No auth token is sent from the client; the BFF uses the server-side service token.
 */
import { normalizeAuthUser } from "@/api/auth.api";

export const publicApi = {
  /**
   * Fetch a publicly viewable user profile by userId.
   * @param {string} userId
   * @returns {Promise<import("@/api/auth.api").NormalizedUser>}
   */
  getPublicProfile: async (userId) => {
    const res = await fetch(`/api/public/profile/${userId}`, {
      cache: "no-store", // react-query handles its own caching
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Profile not found");
    }

    const data = await res.json();
    return normalizeAuthUser(data.user);
  },
};
