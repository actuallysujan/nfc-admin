"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Briefcase,
  Code2,
  GraduationCap,
  Loader2,
  LogOut,
  Plus,
  Save,
  Trash2,
  UserRound,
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
import {
  ExtrasManager,
  buildExtrasPayload,
} from "@/features/portfolio/components/ExtrasManager";
import { MessagesInboxCard } from "@/features/portfolio/components/MessagesInboxCard";
import { usePortfolioExtras } from "@/features/portfolio/hooks/usePortfolioExtras";
import { mergeProfileWithExtras } from "@/features/portfolio/templates/portfolioExtras.storage";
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
  const [editSection, setEditSection] = useState("people");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [extrasDraft, setExtrasDraft] = useState(null);
  const { extras: localExtras, updateExtras } = usePortfolioExtras(
    profile?.userId
  );
  const activeTemplate =
    selectedTemplate ?? resolveActiveTemplate({ profile });
  const {
    saveProfile,
    isSavingProfile,
    savePeopleProfile,
    isSavingPeopleProfile,
    saveDeveloperProfile,
    isSavingDeveloperProfile,
    uploadProfilePicture,
    isUploadingPicture,
    deleteProfilePicture,
    isDeletingPicture,
    uploadGalleryImages,
    isUploadingImages,
    uploadGalleryVideo,
    isUploadingVideo,
    updateImageCaption,
    isUpdatingCaption,
    deleteGalleryImage,
    isDeletingImage,
    uploadResume,
    isUploadingResume,
    deleteResume,
    isDeletingResume,
  } = useUpdateProfile();

  const isSavingAny =
    isSavingProfile || isSavingPeopleProfile || isSavingDeveloperProfile;

  const formValues = useMemo(
    () => ({
      name: profile?.fullName || profile?.name || "",
      lastName: profile?.lastName || "",
      currentPosition: profile?.currentPosition || "",
      developerTitle: profile?.developerTitle || profile?.currentPosition || "",
      developerRole: profile?.developerRole || "",
      developerEmail: profile?.developerEmail || "",
      developerMobileNumber:
        profile?.developerMobileNumber || profile?.mobileNumber || "",
      mobileNumber: profile?.mobileNumber || "",
      permanentAddress: profile?.permanentAddress || "",
      peopleTitle: profile?.peopleTitle || "",
      peopleRole: profile?.peopleRole || "",
      peopleEmail: profile?.peopleEmail || "",
      peopleMobileNumber: profile?.peopleMobileNumber || "",
      personalLocation: profile?.personalLocation || "",
      bio: profile?.bio || "",
      experience: (profile?.experience || []).map((item) => ({
        company: item.company || "",
        position: item.position || "",
        location: item.location || "",
        type: item.type || "",
        startDate: toDateInputValue(item.startDate),
        endDate: toDateInputValue(item.endDate),
        isCurrent: Boolean(item.isCurrent),
        description: item.description || "",
        tags: Array.isArray(item.tags) ? item.tags.join(", ") : "",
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
      location: item.location || "",
      type: item.type || "",
      startDate: item.startDate || undefined,
      endDate: item.isCurrent ? undefined : item.endDate || undefined,
      isCurrent: Boolean(item.isCurrent),
      description: item.description || "",
      tags: (item.tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    }));

    const cleanedEducation = values.education.map((item) => ({
      institution: item.institution,
      degree: item.degree,
      fieldOfStudy: item.fieldOfStudy || "",
      startDate: item.startDate || undefined,
      endDate: item.endDate || undefined,
      description: item.description || "",
    }));

    const extrasCurrent =
      extrasDraft || mergeProfileWithExtras(profile, localExtras);
    const extrasPayload = buildExtrasPayload(extrasCurrent, profile);

    if (editSection === "people") {
      await savePeopleProfile({
        name: values.name,
        lastName: values.lastName,
        peopleTitle: values.peopleTitle,
        peopleRole: values.peopleRole,
        peopleMobileNumber: values.peopleMobileNumber,
        peopleEmail: values.peopleEmail,
        personalLocation: values.personalLocation,
        whatIDoInLife: extrasPayload.whatIDoInLife,
        personalBio: extrasPayload.personalBio,
        socialLinks: extrasPayload.socialLinks,
      });
    } else if (saveDeveloperProfile) {
      await saveDeveloperProfile({
        name: values.name,
        lastName: values.lastName,
        developerTitle: values.developerTitle,
        currentPosition: values.developerTitle,
        developerRole: values.developerRole,
        developerMobileNumber: values.developerMobileNumber,
        mobileNumber: values.developerMobileNumber,
        developerEmail: values.developerEmail,
        permanentAddress: values.permanentAddress,
        location: values.permanentAddress,
        bio: values.bio,
        experience: cleanedExperience,
        education: cleanedEducation,
        ...extrasPayload,
      });
    } else {
      await saveProfile({
        name: values.name,
        lastName: values.lastName,
        currentPosition: values.developerTitle || values.currentPosition,
        mobileNumber: values.developerMobileNumber || values.mobileNumber,
        permanentAddress: values.permanentAddress,
        bio: values.bio,
        experience: cleanedExperience,
        education: cleanedEducation,
        ...extrasPayload,
      });
    }

    updateExtras(extrasCurrent);
    setExtrasDraft(null);
  });

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-white">
        <Loader2 className="h-7 w-7 animate-spin text-sky-500" />
        <p className="text-sm font-medium text-slate-600">
          Loading profile settings...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="relative z-10 min-h-screen pb-16">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 border-b border-sky-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-800"
            >
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-5xl space-y-8 px-4 pt-10 sm:px-6">
          {/* Page Title + View Switcher */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                UPDATE PROFILE
              </h1>
              <p className="mt-1 text-base font-semibold text-sky-600">
                {editSection === "people"
                  ? "Editing People View (Outer World, Gallery & Socials)"
                  : "Editing Developer View (Experience, Projects, Skills & Resume)"}
              </p>
            </div>

            <div className="inline-flex w-fit items-center rounded-xl border border-sky-200 bg-sky-50 p-1">
              <button
                type="button"
                onClick={() => setEditSection("people")}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  editSection === "people"
                    ? "bg-sky-500 text-white shadow-xs"
                    : "text-slate-600 hover:text-sky-700"
                }`}
              >
                <UserRound className="h-3.5 w-3.5" />
                People Profile
              </button>
              <button
                type="button"
                onClick={() => setEditSection("developer")}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  editSection === "developer"
                    ? "bg-sky-500 text-white shadow-xs"
                    : "text-slate-600 hover:text-sky-700"
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                Developer Profile
              </button>
            </div>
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

          {/* People View Theme Selector */}
          {editSection === "people" && (
            <TemplateSelectorCard
              userId={profile?.userId}
              activeTemplate={activeTemplate}
              onChange={setSelectedTemplate}
            />
          )}

          {/* Main Profile Details Form */}
          <form onSubmit={onSubmit} className="space-y-8">
            {/* Basic Info & Contact (1. Hero & 2. About Me Bio) */}
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editSection === "developer"
                    ? "1. Hero, Contact & About Me Bio"
                    : "Basic Information & Contact"}
                </h2>
                {editSection === "developer" && (
                  <p className="text-xs text-slate-500">
                    Displayed in your top Hero card, About Me bio/location, and Connect &amp; Hire section.
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-slate-700">
                    First / Display Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Divyesh"
                    className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lastName" className="text-slate-700">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Rathava"
                    className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                    {...register("lastName")}
                  />
                </div>

                {editSection === "people" ? (
                  <>
                    <div className="space-y-1.5">
                      <Label htmlFor="peopleTitle" className="text-slate-700">
                        People Title
                      </Label>
                      <Input
                        id="peopleTitle"
                        placeholder="Creative Designer & Explorer"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("peopleTitle")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="peopleRole" className="text-slate-700">
                        People Role
                      </Label>
                      <Input
                        id="peopleRole"
                        placeholder="Photographer, Traveller & Creator"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("peopleRole")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="peopleMobileNumber"
                        className="text-slate-700"
                      >
                        Personal Phone Number
                      </Label>
                      <Input
                        id="peopleMobileNumber"
                        placeholder="+91 98765 43210"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("peopleMobileNumber")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="peopleEmail" className="text-slate-700">
                        Personal Email
                      </Label>
                      <Input
                        id="peopleEmail"
                        type="email"
                        placeholder="hello@example.com"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("peopleEmail")}
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <Label
                        htmlFor="personalLocation"
                        className="text-slate-700"
                      >
                        Personal Location
                      </Label>
                      <Input
                        id="personalLocation"
                        placeholder="City, State, Country"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("personalLocation")}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="developerTitle"
                        className="text-slate-700"
                      >
                        Developer Title
                      </Label>
                      <Input
                        id="developerTitle"
                        placeholder="Mobile Application Developer"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("developerTitle")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="developerRole" className="text-slate-700">
                        Developer Role
                      </Label>
                      <Input
                        id="developerRole"
                        placeholder="Full-Stack / Flutter Lead"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("developerRole")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="developerMobileNumber"
                        className="text-slate-700"
                      >
                        Developer Phone Number
                      </Label>
                      <Input
                        id="developerMobileNumber"
                        placeholder="+91 98765 43210"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("developerMobileNumber")}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="developerEmail"
                        className="text-slate-700"
                      >
                        Developer Contact Email
                      </Label>
                      <Input
                        id="developerEmail"
                        type="email"
                        placeholder={profile?.email || "dev@example.com"}
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("developerEmail")}
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <Label
                        htmlFor="permanentAddress"
                        className="text-slate-700"
                      >
                        Work Address / Location
                      </Label>
                      <Input
                        id="permanentAddress"
                        placeholder="City, State, Country"
                        className="h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                        {...register("permanentAddress")}
                      />
                    </div>
                  </>
                )}
              </div>

              {editSection === "developer" && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bio" className="text-slate-700">
                      Developer Bio / About Summary
                    </Label>
                    <span className="text-xs text-slate-500">
                      {bioValue.length}/500
                    </span>
                  </div>
                  <textarea
                    id="bio"
                    rows={4}
                    maxLength={500}
                    placeholder="Tell visitors about your technical work and background..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
                    {...register("bio")}
                  />
                  {errors.bio && (
                    <p className="text-xs text-red-500">{errors.bio.message}</p>
                  )}
                </div>
              )}
            </div>

            {/* Developer Sections in exact Developer Profile order */}
            {editSection === "developer" && (
              <ExtrasManager
                editMode="developer"
                profile={profile}
                draft={extrasDraft}
                onDraftChange={setExtrasDraft}
                onUploadResume={uploadResume}
                onDeleteResume={deleteResume}
                isUploadingResume={isUploadingResume}
                isDeletingResume={isDeletingResume}
                careerSlot={
                  <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5 text-sky-500" />
                        <h2 className="text-lg font-semibold text-slate-900">
                          3. Career Timeline (Experience)
                        </h2>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          appendExperience({
                            company: "",
                            position: "",
                            location: "",
                            type: "",
                            startDate: "",
                            endDate: "",
                            isCurrent: false,
                            description: "",
                            tags: "",
                          })
                        }
                        className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                      >
                        <Plus className="mr-1.5 h-3.5 w-3.5" />
                        Add Experience
                      </Button>
                    </div>

                    {experienceFields.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No experience entries added yet.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {experienceFields.map((field, index) => (
                          <div
                            key={field.id}
                            className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                                Role #{index + 1}
                              </span>
                              <Button
                                type="button"
                                size="icon-xs"
                                variant="ghost"
                                onClick={() => removeExperience(index)}
                                className="text-red-500 hover:bg-red-50 hover:text-red-600"
                                aria-label="Remove experience"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <Input
                                  placeholder="Company *"
                                  className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                  {...register(`experience.${index}.company`)}
                                />
                                {errors.experience?.[index]?.company && (
                                  <p className="mt-1 text-xs text-red-500">
                                    {errors.experience[index].company.message}
                                  </p>
                                )}
                              </div>
                              <div>
                                <Input
                                  placeholder="Position *"
                                  className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                  {...register(`experience.${index}.position`)}
                                />
                                {errors.experience?.[index]?.position && (
                                  <p className="mt-1 text-xs text-red-500">
                                    {errors.experience[index].position.message}
                                  </p>
                                )}
                              </div>
                              <Input
                                placeholder="Location (e.g. Bengaluru, India)"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                {...register(`experience.${index}.location`)}
                              />
                              <Input
                                placeholder="Type (e.g. Full-time, Remote)"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                {...register(`experience.${index}.type`)}
                              />
                              <Input
                                type="date"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                {...register(`experience.${index}.startDate`)}
                              />
                              <Input
                                type="date"
                                disabled={watch(`experience.${index}.isCurrent`)}
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900 disabled:opacity-40"
                                {...register(`experience.${index}.endDate`)}
                              />
                              <Input
                                placeholder="Tags (comma-separated, e.g. React, Next.js, Node.js)"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900 sm:col-span-2"
                                {...register(`experience.${index}.tags`)}
                              />
                            </div>

                            <label className="flex items-center gap-2 text-xs text-slate-700">
                              <input
                                type="checkbox"
                                className="h-3.5 w-3.5 accent-sky-500"
                                {...register(`experience.${index}.isCurrent`)}
                              />
                              Currently working here
                            </label>

                            <textarea
                              rows={2}
                              placeholder="Short description of responsibilities..."
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
                              {...register(`experience.${index}.description`)}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                }
                educationSlot={
                  <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5 text-sky-500" />
                        <h2 className="text-lg font-semibold text-slate-900">
                          8. Education &amp; Certifications
                        </h2>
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
                        className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                      >
                        <Plus className="mr-1.5 h-3.5 w-3.5" />
                        Add Education
                      </Button>
                    </div>

                    {educationFields.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No education entries added yet.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {educationFields.map((field, index) => (
                          <div
                            key={field.id}
                            className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                                Education #{index + 1}
                              </span>
                              <Button
                                type="button"
                                size="icon-xs"
                                variant="ghost"
                                onClick={() => removeEducation(index)}
                                className="text-red-500 hover:bg-red-50 hover:text-red-600"
                                aria-label="Remove education"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <Input
                                  placeholder="Institution *"
                                  className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                  {...register(`education.${index}.institution`)}
                                />
                                {errors.education?.[index]?.institution && (
                                  <p className="mt-1 text-xs text-red-500">
                                    {errors.education[index].institution.message}
                                  </p>
                                )}
                              </div>
                              <div>
                                <Input
                                  placeholder="Degree *"
                                  className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                  {...register(`education.${index}.degree`)}
                                />
                                {errors.education?.[index]?.degree && (
                                  <p className="mt-1 text-xs text-red-500">
                                    {errors.education[index].degree.message}
                                  </p>
                                )}
                              </div>
                              <Input
                                placeholder="Field of study"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900 sm:col-span-2"
                                {...register(`education.${index}.fieldOfStudy`)}
                              />
                              <Input
                                type="date"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                {...register(`education.${index}.startDate`)}
                              />
                              <Input
                                type="date"
                                className="h-9 border-slate-200 bg-white text-sm text-slate-900"
                                {...register(`education.${index}.endDate`)}
                              />
                            </div>

                            <textarea
                              rows={2}
                              placeholder="Notes or achievements..."
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
                              {...register(`education.${index}.description`)}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                }
              />
            )}

          {/* Portfolio Gallery Manager & People Details (People View only) */}
          {editSection === "people" && (
            <>
              <GalleryManager
                images={profile?.images || []}
                onUploadImages={uploadGalleryImages}
                onUploadVideo={uploadGalleryVideo}
                onUpdateCaption={updateImageCaption}
                onDeleteImage={deleteGalleryImage}
                isUploading={isUploadingImages}
                isUploadingVideo={isUploadingVideo}
                isUpdatingCaption={isUpdatingCaption}
                isDeletingImage={isDeletingImage}
              />

              <ExtrasManager
                editMode="people"
                profile={profile}
                draft={extrasDraft}
                onDraftChange={setExtrasDraft}
                onUploadResume={uploadResume}
                onDeleteResume={deleteResume}
                isUploadingResume={isUploadingResume}
                isDeletingResume={isDeletingResume}
              />
            </>
          )}

            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                disabled={isSavingAny}
                className="h-11 bg-sky-500 px-8 font-bold text-white hover:bg-sky-600"
              >
                {isSavingAny ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Profile
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Contact Messages Inbox */}
          <MessagesInboxCard isMidnight={false} />
        </div>
      </div>
    </div>
  );
}
