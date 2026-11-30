export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    PROFILE: "/auth/profile",
    PROFILE_PICTURE: "/auth/profile/picture",
    PROFILE_IMAGES: "/auth/profile/images",
    PROFILE_IMAGE_BY_ID: (imageId) => `/auth/profile/images/${imageId}`,
  },
};
