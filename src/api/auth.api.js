import apiClient from "@/api/client";
import { API_ENDPOINTS } from "@/api/endpoints";
import { API_BASE_URL } from "@/config/env";

export function resolveMediaUrl(url = "") {
  if (!url) return "";
  if (/^(https?:|blob:|data:)/i.test(url)) return url;

  const baseApiUrl = API_BASE_URL;
  const origin = baseApiUrl.replace(/\/api\/v\d+\/?$/i, "");
  if (!origin) return url;

  return url.startsWith("/") ? `${origin}${url}` : `${origin}/${url}`;
}

export function normalizeImages(images = []) {
  if (!Array.isArray(images)) return [];
  return images.map((img) => ({
    ...img,
    url: resolveMediaUrl(img.url || ""),
    caption: img.caption || "",
  }));
}

export function normalizeAuthUser(rawUser) {
  if (!rawUser) return null;

  const fullName = rawUser.fullName || rawUser.name || "";

  return {
    userId: rawUser.userId || rawUser._id || "",
    name: rawUser.name || rawUser.fullName || "",
    fullName,
    lastName: rawUser.lastName || "",
    email: rawUser.email || "",
    role: (rawUser.role || "").trim().toUpperCase(),
    bio: rawUser.bio || "",
    mobileNumber: rawUser.mobileNumber || "",
    permanentAddress: rawUser.permanentAddress || "",
    currentPosition: rawUser.currentPosition || "",
    profileImage: resolveMediaUrl(rawUser.profileImage || ""),
    images: normalizeImages(rawUser.images),
    experience: Array.isArray(rawUser.experience) ? rawUser.experience : [],
    education: Array.isArray(rawUser.education) ? rawUser.education : [],
    isActive: rawUser.isActive ?? true,
    createdAt: rawUser.createdAt || null,
    updatedAt: rawUser.updatedAt || null,
  };
}

export const authApi = {
  login: async ({ email, password }) => {
    const { data } = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      email: email.trim().toLowerCase(),
      password,
    });

    return {
      message: data.message,
      token: data.token,
      user: normalizeAuthUser(data.user),
    };
  },

  getProfile: async () => {
    const { data } = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);

    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },
};
