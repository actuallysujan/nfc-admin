"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateImageFile } from "@/features/portfolio/schemas/profile.schema";

const MAX_GALLERY_BATCH = 10;

export function GalleryManager({
  images = [],
  onUploadImages,
  onUpdateCaption,
  onDeleteImage,
  isUploading,
  isUpdatingCaption,
  isDeletingImage,
}) {
  const fileInputRef = useRef(null);
  const [stagedItems, setStagedItems] = useState([]);
  const [captionDrafts, setCaptionDrafts] = useState({});
  const [activeImageId, setActiveImageId] = useState(null);

  const handleSelectFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    if (picked.length === 0) return;

    const remainingSlots = MAX_GALLERY_BATCH - stagedItems.length;
    if (remainingSlots <= 0) {
      toast.error(`You can upload up to ${MAX_GALLERY_BATCH} images at a time.`);
      return;
    }

    const accepted = [];
    for (const file of picked.slice(0, remainingSlots)) {
      const error = validateImageFile(file);
      if (error) {
        toast.error(error);
        continue;
      }
      accepted.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        caption: "",
      });
    }

    if (picked.length > remainingSlots) {
      toast.warning(`Only ${MAX_GALLERY_BATCH} images can be queued per upload.`);
    }

    if (accepted.length > 0) {
      setStagedItems((prev) => [...prev, ...accepted]);
    }
  };

  const removeStagedItem = (id) => {
    setStagedItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const updateStagedCaption = (id, value) => {
    setStagedItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, caption: value } : item))
    );
  };

  const handleUploadBatch = async () => {
    if (stagedItems.length === 0) return;
    await onUploadImages({
      files: stagedItems.map((item) => item.file),
      captions: stagedItems.map((item) => item.caption.trim()),
    });
    stagedItems.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setStagedItems([]);
  };

  const handleSaveCaption = async (image) => {
    const nextCaption = captionDrafts[image._id] ?? image.caption ?? "";
    setActiveImageId(image._id);
    try {
      await onUpdateCaption({ imageId: image._id, caption: nextCaption });
    } finally {
      setActiveImageId(null);
    }
  };

  const handleDelete = async (imageId) => {
    setActiveImageId(imageId);
    try {
      await onDeleteImage(imageId);
    } finally {
      setActiveImageId(null);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Portfolio Showcase Images
          </h2>
          <p className="text-xs text-zinc-400">
            Upload work samples (max 10 per upload, 5MB each) and manage captions.
          </p>
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleSelectFiles}
            className="hidden"
          />

          <Button
            type="button"
            variant="outline"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200"
          >
            <ImagePlus className="mr-2 h-4 w-4" />
            Add Images
          </Button>
        </div>
      </div>

      {/* Staged upload queue */}
      {stagedItems.length > 0 && (
        <div className="space-y-4 rounded-xl border border-amber-400/30 bg-zinc-950/80 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Ready to Upload ({stagedItems.length})
            </p>
            <Button
              type="button"
              size="sm"
              disabled={isUploading}
              onClick={handleUploadBatch}
              className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-1.5 h-3.5 w-3.5" />
                  Upload {stagedItems.length}{" "}
                  {stagedItems.length === 1 ? "Image" : "Images"}
                </>
              )}
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stagedItems.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900 p-2.5"
              >
                <button
                  type="button"
                  onClick={() => removeStagedItem(item.id)}
                  aria-label="Remove staged image"
                  className="absolute right-4 top-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white hover:bg-red-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
                <img
                  src={item.previewUrl}
                  alt="Preview"
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
                <Input
                  value={item.caption}
                  maxLength={200}
                  onChange={(e) => updateStagedCaption(item.id, e.target.value)}
                  placeholder="Optional caption..."
                  className="mt-2.5 h-8 border-white/15 bg-zinc-950 text-xs text-white placeholder:text-zinc-500"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Existing saved images */}
      {images.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => {
            const draftValue = captionDrafts[image._id] ?? image.caption ?? "";
            const isRowBusy =
              activeImageId === image._id &&
              (isUpdatingCaption || isDeletingImage);

            return (
              <div
                key={image._id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-zinc-950/90 p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-900">
                  <img
                    src={image.url}
                    alt={image.caption || "Portfolio work"}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3 space-y-2.5">
                  <Input
                    value={draftValue}
                    maxLength={200}
                    disabled={isRowBusy}
                    onChange={(e) =>
                      setCaptionDrafts((prev) => ({
                        ...prev,
                        [image._id]: e.target.value,
                      }))
                    }
                    placeholder="Add a caption..."
                    className="h-8 border-white/15 bg-zinc-900 text-xs text-white placeholder:text-zinc-500"
                  />

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={isRowBusy}
                      onClick={() => handleSaveCaption(image)}
                      className="flex-1 border-white/15 bg-white/5 text-xs text-white hover:bg-white/15"
                    >
                      {isRowBusy && isUpdatingCaption ? (
                        <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="mr-1.5 h-3.5 w-3.5" />
                      )}
                      Save Caption
                    </Button>

                    <Button
                      type="button"
                      size="icon-sm"
                      variant="outline"
                      disabled={isRowBusy}
                      onClick={() => handleDelete(image._id)}
                      aria-label="Delete image"
                      className="border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200"
                    >
                      {isRowBusy && isDeletingImage ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/50 py-10 text-center text-sm text-zinc-400">
          No gallery images uploaded yet. Click &ldquo;Add Images&rdquo; to showcase your work.
        </div>
      )}
    </div>
  );
}
