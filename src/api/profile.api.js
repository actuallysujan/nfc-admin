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

  updateOwnPeopleProfile: async (payload) => {
    const { data } = await apiClient.put(
      API_ENDPOINTS.AUTH.PROFILE_PEOPLE,
      payload
    );
    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  updateOwnDeveloperProfile: async (payload) => {
    const { data } = await apiClient.put(
      API_ENDPOINTS.AUTH.PROFILE_DEVELOPER,
      payload
    );
    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  changeOwnPassword: async ({ currentPassword, newPassword }) => {
    const { data } = await apiClient.patch(API_ENDPOINTS.AUTH.PROFILE_PASSWORD, {
      currentPassword,
      newPassword,
    });
    return { message: data.message };
  },

  uploadProfilePicture: async (file) => {
    const formData = new FormData();
    formData.append("profileImage", file);

    const { data } = await apiClient.put(
      API_ENDPOINTS.AUTH.PROFILE_PICTURE,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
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

  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append("resume", file);

    const { data } = await apiClient.put(
      API_ENDPOINTS.AUTH.PROFILE_RESUME,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  deleteResume: async () => {
    const { data } = await apiClient.delete(API_ENDPOINTS.AUTH.PROFILE_RESUME);
    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },

  uploadProjectImages: async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_PROJECT_IMAGES,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },

  uploadGalleryVideo: async ({ file, caption = "" }) => {
    const formData = new FormData();
    formData.append("video", file);
    if (caption?.trim()) {
      formData.append("caption", caption.trim());
    }

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_VIDEO,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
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
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },

  uploadGalleryVideo: async ({ file, caption = "" }) => {
    const formData = new FormData();
    formData.append("video", file);
    if (caption?.trim()) {
      formData.append("caption", caption.trim());
    }

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_VIDEO,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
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

  uploadGalleryVideo: async ({ file, caption = "" }) => {
    const formData = new FormData();
    formData.append("video", file);
    if (caption?.trim()) {
      formData.append("caption", caption.trim());
    }

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_VIDEO,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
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

  uploadGalleryVideo: async ({ file, caption = "" }) => {
    const formData = new FormData();
    formData.append("video", file);
    if (caption?.trim()) {
      formData.append("caption", caption.trim());
    }

    const { data } = await apiClient.post(
      API_ENDPOINTS.AUTH.PROFILE_VIDEO,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return {
      message: data.message,
      images: normalizeImages(data.images),
    };
  },

  getOwnMessages: async () => {
    const { data } = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE_MESSAGES);
    return Array.isArray(data.messages) ? data.messages : [];
  },

  markMessageRead: async (messageId) => {
    const { data } = await apiClient.patch(
      API_ENDPOINTS.AUTH.PROFILE_MESSAGE_READ(messageId)
    );
    return data;
  },

  deleteOwnMessage: async (messageId) => {
    const { data } = await apiClient.delete(
      API_ENDPOINTS.AUTH.PROFILE_MESSAGE_BY_ID(messageId)
    );
    return data;
  },
};
