"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/api/client";
import { profileApi } from "@/api/profile.api";
import { AUTH_QUERY_KEYS } from "@/store/auth.constants";
import { useAuth } from "@/store/auth.context";

export function useUpdateProfile() {
  const { user, syncUser } = useAuth();
  const queryClient = useQueryClient();

  const invalidateProfileQueries = () => {
    queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.profile });
    queryClient.invalidateQueries({ queryKey: ["public-profile"] });
  };

  const updateProfileMutation = useMutation({
    mutationFn: profileApi.updateOwnProfile,
    onSuccess: (res) => {
      syncUser(res.user);
      invalidateProfileQueries();
      toast.success(res.message || "Profile updated successfully");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to update profile"));
    },
  });

  const updatePeopleProfileMutation = useMutation({
    mutationFn: profileApi.updateOwnPeopleProfile,
    onSuccess: (res) => {
      syncUser(res.user);
      invalidateProfileQueries();
      toast.success(res.message || "People profile updated");
    },
    onError: (err) => {
      toast.error(
        extractApiErrorMessage(err, "Failed to update People profile")
      );
    },
  });

  const updateDeveloperProfileMutation = useMutation({
    mutationFn: profileApi.updateOwnDeveloperProfile,
    onSuccess: (res) => {
      syncUser(res.user);
      invalidateProfileQueries();
      toast.success(res.message || "Developer profile updated");
    },
    onError: (err) => {
      toast.error(
        extractApiErrorMessage(err, "Failed to update Developer profile")
      );
    },
  });

  const uploadPictureMutation = useMutation({
    mutationFn: profileApi.uploadProfilePicture,
    onSuccess: (res) => {
      syncUser(res.user);
      toast.success(res.message || "Profile picture updated");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to upload picture"));
    },
  });

  const deletePictureMutation = useMutation({
    mutationFn: profileApi.deleteProfilePicture,
    onSuccess: (res) => {
      syncUser(res.user);
      toast.success(res.message || "Profile picture removed");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to remove picture"));
    },
  });

  const syncGalleryImages = (images) => {
    if (user) {
      syncUser({ ...user, images });
    }
    invalidateProfileQueries();
  };

  const uploadImagesMutation = useMutation({
    mutationFn: ({ files, captions }) =>
      profileApi.uploadGalleryImages(files, captions),
    onSuccess: (res) => {
      syncGalleryImages(res.images);
      toast.success(res.message || "Gallery images uploaded");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to upload images"));
    },
  });

  const updateCaptionMutation = useMutation({
    mutationFn: profileApi.updateGalleryImageCaption,
    onSuccess: (res) => {
      syncGalleryImages(res.images);
      toast.success(res.message || "Caption updated");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to update caption"));
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: profileApi.deleteGalleryImage,
    onSuccess: (res) => {
      syncGalleryImages(res.images);
      toast.success(res.message || "Image deleted");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to delete image"));
    },
  });

  const uploadResumeMutation = useMutation({
    mutationFn: profileApi.uploadResume,
    onSuccess: (res) => {
      syncUser(res.user);
      toast.success(res.message || "Resume PDF uploaded");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to upload resume PDF"));
    },
  });

  const deleteResumeMutation = useMutation({
    mutationFn: profileApi.deleteResume,
    onSuccess: (res) => {
      syncUser(res.user);
      toast.success(res.message || "Resume removed");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to remove resume"));
    },
  });

  const uploadProjectImagesMutation = useMutation({
    mutationFn: profileApi.uploadProjectImages,
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to upload project image"));
    },
  });

  const uploadVideoMutation = useMutation({
    mutationFn: profileApi.uploadGalleryVideo,
    onSuccess: (res) => {
      syncGalleryImages(res.images);
      toast.success(res.message || "Video uploaded");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to upload video"));
    },
  });

  return {
    saveProfile: updateProfileMutation.mutateAsync,
    isSavingProfile: updateProfileMutation.isPending,

    savePeopleProfile: updatePeopleProfileMutation.mutateAsync,
    isSavingPeopleProfile: updatePeopleProfileMutation.isPending,

    saveDeveloperProfile: updateDeveloperProfileMutation.mutateAsync,
    isSavingDeveloperProfile: updateDeveloperProfileMutation.isPending,

    uploadProfilePicture: uploadPictureMutation.mutateAsync,
    isUploadingPicture: uploadPictureMutation.isPending,

    deleteProfilePicture: deletePictureMutation.mutateAsync,
    isDeletingPicture: deletePictureMutation.isPending,

    uploadGalleryImages: uploadImagesMutation.mutateAsync,
    isUploadingImages: uploadImagesMutation.isPending,

    updateImageCaption: updateCaptionMutation.mutateAsync,
    isUpdatingCaption: updateCaptionMutation.isPending,

    deleteGalleryImage: deleteImageMutation.mutateAsync,
    isDeletingImage: deleteImageMutation.isPending,

    uploadResume: uploadResumeMutation.mutateAsync,
    isUploadingResume: uploadResumeMutation.isPending,

    deleteResume: deleteResumeMutation.mutateAsync,
    isDeletingResume: deleteResumeMutation.isPending,

    uploadProjectImages: uploadProjectImagesMutation.mutateAsync,
    isUploadingProjectImages: uploadProjectImagesMutation.isPending,

    uploadGalleryVideo: uploadVideoMutation.mutateAsync,
    isUploadingVideo: uploadVideoMutation.isPending,
  };
}
