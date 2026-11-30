import apiClient from "@/api/client";
import { API_ENDPOINTS } from "@/api/endpoints";
import { normalizeAuthUser, normalizeImages } from "@/api/auth.api";

export const profileApi = {
  getOwnProfile: async () => {
    const { data } = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);
    return normalizeAuthUser(data.user);
  },

  updateOwnProfile: async (payload) => {
    const { data } = await apiClient.put(API_ENDPOINTS.AUTH.PROFILE, payload);
    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  uploadProfilePicture: async (file) => {
    const formData = new FormData();
    formData.append("profileImage", file);

    const { data } = await apiClient.put(
      API_ENDPOINTS.AUTH.PROFILE_PICTURE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  deleteProfilePicture: async () => {
    const { data } = await apiClient.delete(API_ENDPOINTS.AUTH.PROFILE_PICTURE);
    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  uploadGalleryImages: async (files, captions = []) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });
    if (captions.length > 0) {
      formData.append("captions", JSON.stringify(captions));
    }

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_IMAGES,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },

  updateGalleryImageCaption: async ({ imageId, caption }) => {
    const { data } = await apiClient.patch(
      API_ENDPOINTS.AUTH.PROFILE_IMAGE_BY_ID(imageId),
      { caption }
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },

  deleteGalleryImage: async (imageId) => {
    const { data } = await apiClient.delete(
      API_ENDPOINTS.AUTH.PROFILE_IMAGE_BY_ID(imageId)
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },
};
