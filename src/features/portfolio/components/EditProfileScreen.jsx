"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Loader2,
  LogOut,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePortfolioProfile } from "@/features/portfolio/hooks/usePortfolioProfile";
import { useUpdateProfile } from "@/features/portfolio/hooks/useUpdateProfile";
import { editProfileSchema } from "@/features/portfolio/schemas/profile.schema";
import { ProfilePictureManager } from "@/features/portfolio/components/ProfilePictureManager";
import { GalleryManager } from "@/features/portfolio/components/GalleryManager";
import { TemplateSelectorCard } from "@/features/portfolio/components/TemplateSelectorCard";
import { ExtrasManager } from "@/features/portfolio/components/ExtrasManager";
import { MessagesInboxCard } from "@/features/portfolio/components/MessagesInboxCard";
import {
  TEMPLATE_IDS,
  resolveActiveTemplate,
} from "@/features/portfolio/templates/template.constants";
import { useAuth } from "@/store/auth.context";
import "@/features/portfolio/styles/portfolio.css";

function toDateInputValue(value) {
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().split("T")[0];
}

export function EditProfileScreen() {
  const router = useRouter();
  const { logout } = useAuth();
  const { profile, isLoading } = usePortfolioProfile();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const activeTemplate =
    selectedTemplate ?? resolveActiveTemplate({ profile });
  const {
    saveProfile,
    isSavingProfile,
    uploadProfilePicture,
    isUploadingPicture,
    deleteProfilePicture,
    isDeletingPicture,
    uploadGalleryImages,
    isUploadingImages,
    updateImageCaption,
    isUpdatingCaption,
    deleteGalleryImage,
    isDeletingImage,
    uploadResume,
    isUploadingResume,
    deleteResume,
    isDeletingResume,
  } = useUpdateProfile();

  const formValues = useMemo(
    () => ({
      name: profile?.fullName || profile?.name || "",
      lastName: profile?.lastName || "",
      currentPosition: profile?.currentPosition || "",
      mobileNumber: profile?.mobileNumber || "",
      permanentAddress: profile?.permanentAddress || "",
      bio: profile?.bio || "",
      experience: (profile?.experience || []).map((item) => ({
        company: item.company || "",
        position: item.position || "",
        startDate: toDateInputValue(item.startDate),
        endDate: toDateInputValue(item.endDate),
        isCurrent: Boolean(item.isCurrent),
        description: item.description || "",
      })),
      education: (profile?.education || []).map((item) => ({
        institution: item.institution || "",
        degree: item.degree || "",
        fieldOfStudy: item.fieldOfStudy || "",
        startDate: toDateInputValue(item.startDate),
        endDate: toDateInputValue(item.endDate),
        description: item.description || "",
      })),
    }),
    [profile]
  );

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(editProfileSchema),
    values: formValues,
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({ control, name: "experience" });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: "education" });

  const bioValue = watch("bio") || "";

  const onSubmit = handleSubmit(async (values) => {
    const cleanedExperience = values.experience.map((item) => ({
      company: item.company,
      position: item.position,
      startDate: item.startDate || undefined,
      endDate: item.isCurrent ? undefined : item.endDate || undefined,
      isCurrent: Boolean(item.isCurrent),
      description: item.description || "",
    }));

    const cleanedEducation = values.education.map((item) => ({
      institution: item.institution,
      degree: item.degree,
      fieldOfStudy: item.fieldOfStudy || "",
      startDate: item.startDate || undefined,
      endDate: item.endDate || undefined,
      description: item.description || "",
    }));

    await saveProfile({
      name: values.name,
      lastName: values.lastName,
      currentPosition: values.currentPosition,
      mobileNumber: values.mobileNumber,
      permanentAddress: values.permanentAddress,
      bio: values.bio,
      experience: cleanedExperience,
      education: cleanedEducation,
    });
  });

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const isCrimson = activeTemplate === TEMPLATE_IDS.CINEMA_CRIMSON;
  const isSwiss = activeTemplate === TEMPLATE_IDS.SWISS_EDITORIAL;

  if (isLoading) {
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-3">
        <Loader2 className="h-7 w-7 animate-spin text-amber-400" />
        <p className="text-sm font-medium text-zinc-300">
          Loading profile settings...
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        isCrimson
          ? "min-h-screen bg-[#121212] text-[#f3ede4]"
          : isSwiss
            ? "min-h-screen bg-[#141414] text-[#f5efe4]"
            : "portfolio-canvas"
      }
      style={
        isCrimson
          ? {
              background:
                "radial-gradient(circle at 75% 15%, #5c0b0b 0%, #260606 42%, #121212 100%)",
            }
          : undefined
      }
    >
      <div className="relative z-10 min-h-screen pb-16">
        {/* Top Bar */}
        <header
          className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
            isCrimson
              ? "border-red-900/50 bg-[#1a0707]/90"
              : isSwiss
                ? "border-[#d93025]/40 bg-[#141414]/95"
                : "border-white/10 bg-[#09090b]/85"
          }`}
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link
              href="/profile"
              className={`inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition-colors ${
                isCrimson
                  ? "hover:text-red-300"
                  : isSwiss
                    ? "hover:text-[#d93025]"
                    : "hover:text-amber-400"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15 hover:text-white"
            >
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-5xl space-y-8 px-4 pt-10 sm:px-6">
          {/* Page Title */}
          <div>
            <h1
              className={`text-4xl text-white sm:text-6xl ${
                isCrimson ? "portfolio-gothic font-bold" : "portfolio-display"
              }`}
            >
              UPDATE PROFILE
            </h1>
            <p
              className={`-mt-2 text-2xl font-bold sm:-mt-3 sm:text-3xl ${
                isCrimson
                  ? "portfolio-gothic text-red-400"
                  : isSwiss
                    ? "uppercase tracking-wider text-[#d93025]"
                    : "portfolio-script"
              }`}
            >
              Personalize Your Portfolio
            </p>
          </div>

          {/* Profile Picture Section */}
          <ProfilePictureManager
            profileImage={profile?.profileImage}
            fullName={profile?.fullName || profile?.name}
            onUpload={uploadProfilePicture}
            onDelete={deleteProfilePicture}
            isUploading={isUploadingPicture}
            isDeleting={isDeletingPicture}
          />

          {/* Portfolio Template Selector */}
          <TemplateSelectorCard
            userId={profile?.userId}
            activeTemplate={activeTemplate}
            onChange={setSelectedTemplate}
          />

          {/* Main Profile Details Form */}
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
              <h2 className="text-lg font-semibold text-white">
                Basic Information &amp; Contact
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-zinc-300">
                    First / Display Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Divyesh"
                    className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lastName" className="text-zinc-300">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Rathava"
                    className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
                    {...register("lastName")}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="currentPosition" className="text-zinc-300">
                    Role / Title
                  </Label>
                  <Input
                    id="currentPosition"
                    placeholder="Graphic Designer"
                    className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
                    {...register("currentPosition")}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="mobileNumber" className="text-zinc-300">
                    Phone Number
                  </Label>
                  <Input
                    id="mobileNumber"
                    placeholder="+91 98765 43210"
                    className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
                    {...register("mobileNumber")}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-zinc-300">
                    Email (Read-only)
                  </Label>
                  <Input
                    id="email"
                    value={profile?.email || ""}
                    disabled
                    className="h-10 border-white/10 bg-zinc-950/60 text-zinc-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="permanentAddress" className="text-zinc-300">
                    Address / Location
                  </Label>
                  <Input
                    id="permanentAddress"
                    placeholder="City, State, Country"
                    className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
                    {...register("permanentAddress")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="bio" className="text-zinc-300">
                    Bio / About Summary
                  </Label>
                  <span className="text-xs text-zinc-400">
                    {bioValue.length}/500
                  </span>
                </div>
                <textarea
                  id="bio"
                  rows={4}
                  maxLength={500}
                  placeholder="Tell visitors about your creative work and background..."
                  className="w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  {...register("bio")}
                />
                {errors.bio && (
                  <p className="text-xs text-red-400">{errors.bio.message}</p>
                )}
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-amber-400" />
                  <h2 className="text-lg font-semibold text-white">Experience</h2>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    appendExperience({
                      company: "",
                      position: "",
                      startDate: "",
                      endDate: "",
                      isCurrent: false,
                      description: "",
                    })
                  }
                  className="border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Experience
                </Button>
              </div>

              {experienceFields.length === 0 ? (
                <p className="text-sm text-zinc-400">
                  No experience entries added yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {experienceFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="space-y-3 rounded-xl border border-white/10 bg-zinc-950/75 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                          Role #{index + 1}
                        </span>
                        <Button
                          type="button"
                          size="icon-xs"
                          variant="ghost"
                          onClick={() => removeExperience(index)}
                          className="text-red-400 hover:bg-red-500/15 hover:text-red-300"
                          aria-label="Remove experience"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <Input
                            placeholder="Company *"
                            className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                            {...register(`experience.${index}.company`)}
                          />
                          {errors.experience?.[index]?.company && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.experience[index].company.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <Input
                            placeholder="Position *"
                            className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                            {...register(`experience.${index}.position`)}
                          />
                          {errors.experience?.[index]?.position && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.experience[index].position.message}
                            </p>
                          )}
                        </div>
                        <Input
                          type="date"
                          className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                          {...register(`experience.${index}.startDate`)}
                        />
                        <Input
                          type="date"
                          disabled={watch(`experience.${index}.isCurrent`)}
                          className="h-9 border-white/15 bg-zinc-900 text-sm text-white disabled:opacity-40"
                          {...register(`experience.${index}.endDate`)}
                        />
                      </div>

                      <label className="flex items-center gap-2 text-xs text-zinc-300">
                        <input
                          type="checkbox"
                          className="h-3.5 w-3.5 accent-amber-500"
                          {...register(`experience.${index}.isCurrent`)}
                        />
                        Currently working here
                      </label>

                      <textarea
                        rows={2}
                        placeholder="Short description of responsibilities..."
                        className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                        {...register(`experience.${index}.description`)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Education Section */}
            <div className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-amber-400" />
                  <h2 className="text-lg font-semibold text-white">Education</h2>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    appendEducation({
                      institution: "",
                      degree: "",
                      fieldOfStudy: "",
                      startDate: "",
                      endDate: "",
                      description: "",
                    })
                  }
                  className="border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Education
                </Button>
              </div>

              {educationFields.length === 0 ? (
                <p className="text-sm text-zinc-400">
                  No education entries added yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {educationFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="space-y-3 rounded-xl border border-white/10 bg-zinc-950/75 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                          Education #{index + 1}
                        </span>
                        <Button
                          type="button"
                          size="icon-xs"
                          variant="ghost"
                          onClick={() => removeEducation(index)}
                          className="text-red-400 hover:bg-red-500/15 hover:text-red-300"
                          aria-label="Remove education"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <Input
                            placeholder="Institution *"
                            className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                            {...register(`education.${index}.institution`)}
                          />
                          {errors.education?.[index]?.institution && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.education[index].institution.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <Input
                            placeholder="Degree *"
                            className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                            {...register(`education.${index}.degree`)}
                          />
                          {errors.education?.[index]?.degree && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.education[index].degree.message}
                            </p>
                          )}
                        </div>
                        <Input
                          placeholder="Field of study"
                          className="h-9 border-white/15 bg-zinc-900 text-sm text-white sm:col-span-2"
                          {...register(`education.${index}.fieldOfStudy`)}
                        />
                        <Input
                          type="date"
                          className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                          {...register(`education.${index}.startDate`)}
                        />
                        <Input
                          type="date"
                          className="h-9 border-white/15 bg-zinc-900 text-sm text-white"
                          {...register(`education.${index}.endDate`)}
                        />
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Notes or achievements..."
                        className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                        {...register(`education.${index}.description`)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                disabled={isSavingProfile}
                className={`h-11 px-8 font-bold ${
                  isCrimson
                    ? "bg-[#f3ede4] text-[#141414] hover:bg-white"
                    : isSwiss
                      ? "bg-[#d93025] text-white hover:bg-[#b91c1c]"
                      : "bg-amber-500 text-zinc-950 hover:bg-amber-400"
                }`}
              >
                {isSavingProfile ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Profile Details
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Portfolio Gallery Manager */}
          <GalleryManager
            images={profile?.images || []}
            onUploadImages={uploadGalleryImages}
            onUpdateCaption={updateImageCaption}
            onDeleteImage={deleteGalleryImage}
            isUploading={isUploadingImages}
            isUpdatingCaption={isUpdatingCaption}
            isDeletingImage={isDeletingImage}
          />

          {/* Extended Portfolio Sections (Skills, Projects, Links, Resume, Testimonials) */}
          <ExtrasManager
            profile={profile}
            onSaveToBackend={saveProfile}
            isSaving={isSavingProfile}
            onUploadResume={uploadResume}
            onDeleteResume={deleteResume}
            isUploadingResume={isUploadingResume}
            isDeletingResume={isDeletingResume}
            isMidnight={false}
          />

          {/* Contact Messages Inbox */}
          <MessagesInboxCard isMidnight={false} />
        </div>
      </div>
    </div>
  );
}
