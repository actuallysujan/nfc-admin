import apiClient from "@/api/client";
import { API_ENDPOINTS } from "@/api/endpoints";
import { normalizeImages, resolveMediaUrl } from "@/api/auth.api";

function normalizeAdminUser(rawUser) {
  if (!rawUser) return null;

  return {
    id: rawUser.userId || rawUser.id || rawUser._id || "",
    userId: rawUser.userId || rawUser._id || rawUser.id || "",
    name: rawUser.name || rawUser.fullName || "",
    lastName: rawUser.lastName || "",
    email: rawUser.email || "",
    role: (rawUser.role || "USER").trim().toUpperCase(),
    status: rawUser.status || (rawUser.isActive === false ? "Inactive" : "Active"),
    isActive: rawUser.status ? rawUser.status === "Active" : rawUser.isActive ?? true,
    phone: rawUser.phone || rawUser.mobileNumber || "Not provided",
    address: rawUser.address || rawUser.permanentAddress || "Not provided",
    currentPosition: rawUser.currentPosition || "",
    joinDate: rawUser.joinDate || (rawUser.createdAt ? String(rawUser.createdAt).split("T")[0] : "N/A"),
    profileImage: resolveMediaUrl(rawUser.profileImage || ""),
    images: normalizeImages(rawUser.images),
    createdBy: rawUser.createdBy || null,
  };
}

export const adminApi = {
  getAllUsers: async () => {
    const { data } = await apiClient.get(API_ENDPOINTS.ADMIN.USERS);
    const list = Array.isArray(data.users) ? data.users : [];
    return {
      count: data.count ?? list.length,
      users: list.map(normalizeAdminUser).filter(Boolean),
    };
  },

  registerUser: async ({ name, email, password, role = "USER" }) => {
    const { data } = await apiClient.post(API_ENDPOINTS.ADMIN.REGISTER_USER, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
    });
    return {
      message: data.message,
      user: normalizeAdminUser(data.user),
    };
  },

  activateUser: async (userId) => {
    const { data } = await apiClient.patch(API_ENDPOINTS.ADMIN.ACTIVATE_USER(userId));
    return { message: data.message };
  },

  deactivateUser: async (userId) => {
    const { data } = await apiClient.patch(API_ENDPOINTS.ADMIN.DEACTIVATE_USER(userId));
    return { message: data.message };
  },

  promoteToAdmin: async (userId) => {
    const { data } = await apiClient.patch(API_ENDPOINTS.ADMIN.PROMOTE_USER(userId));
    return { message: data.message };
  },

  demoteToUser: async (userId) => {
    const { data } = await apiClient.patch(API_ENDPOINTS.ADMIN.DEMOTE_USER(userId));
    return { message: data.message };
  },

  deleteUser: async (userId) => {
    const { data } = await apiClient.delete(API_ENDPOINTS.ADMIN.USER_BY_ID(userId));
    return { message: data.message };
  },

  resetUserPassword: async ({ userId, newPassword }) => {
    const { data } = await apiClient.patch(
      API_ENDPOINTS.ADMIN.RESET_USER_PASSWORD(userId),
      { newPassword }
    );
    return { message: data.message };
  },
};
