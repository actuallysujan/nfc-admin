/**
 * Public profile API — fetches public user data via BFF and submits contact form directly.
 */
import { normalizeAuthUser } from "@/api/auth.api";
import { CLIENT_API_BASE_URL } from "@/config/env";
import { API_ENDPOINTS } from "@/api/endpoints";

export const publicApi = {
  getPublicProfile: async (userId) => {
    const res = await fetch(`/api/public/profile/${userId}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Profile not found");
    }

    const data = await res.json();
    return normalizeAuthUser(data.user);
  },

  submitContactMessage: async (userId, { name, email, message }) => {
    const res = await fetch(
      `${CLIENT_API_BASE_URL}${API_ENDPOINTS.PUBLIC.USER_CONTACT(userId)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      }
    );

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || "Failed to send message");
    }
    return data;
  },
};
