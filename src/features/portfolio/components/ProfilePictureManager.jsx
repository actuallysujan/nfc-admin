"use client";

import { useRef } from "react";
import { Camera, Loader2, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { validateImageFile } from "@/features/portfolio/schemas/profile.schema";

export function ProfilePictureManager({
  profileImage,
  fullName,
  onUpload,
  onDelete,
  isUploading,
  isDeleting,
}) {
  const inputRef = useRef(null);
  const busy = isUploading || isDeleting;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    await onUpload(file);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Profile Picture</h2>
          <p className="text-xs text-zinc-400">
            JPG, PNG, GIF or WEBP up to 5MB. Shown on your About section.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white/80 bg-zinc-800 shadow-lg">
          {profileImage ? (
            <img
              src={profileImage}
              alt={fullName || "Profile picture"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-zinc-400">
              <UserRound className="h-9 w-9" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          <Button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Camera className="mr-2 h-4 w-4" />
                {profileImage ? "Change Photo" : "Upload Photo"}
              </>
            )}
          </Button>

          {profileImage && (
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={onDelete}
              className="border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Removing...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Remove
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
