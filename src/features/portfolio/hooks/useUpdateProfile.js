"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/api/client";
import { profileApi } from "@/api/profile.api";
import { useAuth } from "@/store/auth.context";

export function useUpdateProfile() {
  const { user, syncUser } = useAuth();

  const updateProfileMutation = useMutation({
    mutationFn: profileApi.updateOwnProfile,
    onSuccess: (res) => {
      syncUser(res.user);
      toast.success(res.message || "Profile updated successfully");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to update profile"));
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
    if (!user) return;
    syncUser({ ...user, images });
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

  return {
    saveProfile: updateProfileMutation.mutateAsync,
    isSavingProfile: updateProfileMutation.isPending,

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
  };
}
