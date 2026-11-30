export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    PROFILE: "/auth/profile",
    PROFILE_PICTURE: "/auth/profile/picture",
    PROFILE_IMAGES: "/auth/profile/images",
    PROFILE_IMAGE_BY_ID: (imageId) => `/auth/profile/images/${imageId}`,
  },
  ADMIN: {
    USERS: "/auth/users",
    REGISTER_USER: "/auth/register-user",
    USER_BY_ID: (userId) => `/auth/users/${userId}`,
    PROMOTE_USER: (userId) => `/auth/users/${userId}/promote`,
    DEMOTE_USER: (userId) => `/auth/users/${userId}/demote`,
    ACTIVATE_USER: (userId) => `/auth/users/${userId}/activate`,
    DEACTIVATE_USER: (userId) => `/auth/users/${userId}/deactivate`,
  },
};
