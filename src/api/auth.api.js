import apiClient from "@/api/client";
import { API_ENDPOINTS } from "@/api/endpoints";
import { API_BASE_URL } from "@/config/env";

export function resolveMediaUrl(url = "") {
  if (!url) return "";
  if (/^(https?:|blob:|data:)/i.test(url)) return url;

  const baseApiUrl = API_BASE_URL;
  const origin = baseApiUrl.replace(/\/api\/v\d+\/?$/i, "");
  if (!origin) return url;

  return url.startsWith("/") ? `${origin}${url}` : `${origin}/${url}`;
}

export function normalizeImages(images = []) {
  if (!Array.isArray(images)) return [];
  return images.map((img) => ({
    ...img,
    url: resolveMediaUrl(img.url || ""),
    mediaType: img.mediaType || "image",
    caption: img.caption || "",
  }));
}

export function normalizeProjects(projects = []) {
  if (!Array.isArray(projects)) return [];
  return projects.map((proj) => ({
    ...proj,
    coverImage: resolveMediaUrl(proj.coverImage || ""),
    screenshots: normalizeImages(proj.screenshots),
    finalUiImages: normalizeImages(proj.finalUiImages),
    techStack: Array.isArray(proj.techStack) ? proj.techStack : [],
  }));
}

export function normalizeAuthUser(rawUser) {
  if (!rawUser) return null;

  const fullName = rawUser.fullName || rawUser.name || "";

  return {
    userId: rawUser.userId || rawUser._id || "",
    name: rawUser.name || rawUser.fullName || "",
    fullName,
    lastName: rawUser.lastName || "",
    email: rawUser.email || "",
    role: (rawUser.role || "").trim().toUpperCase(),
    bio: rawUser.bio || "",
    personalBio: rawUser.personalBio || "",
    whatIDoInLife: rawUser.whatIDoInLife || "",
    valueStatement: rawUser.valueStatement || "",
    location: rawUser.location || "",
    availability: rawUser.availability || "",
    whatImGoodAt: rawUser.whatImGoodAt || "",
    nowLine: rawUser.nowLine || "",
    currentRoleExperienceYears:
      typeof rawUser.currentRoleExperienceYears === "number"
        ? rawUser.currentRoleExperienceYears
        : null,
    totalExperienceYears:
      typeof rawUser.totalExperienceYears === "number"
        ? rawUser.totalExperienceYears
        : null,
    mobileNumber: rawUser.mobileNumber || "",
    permanentAddress: rawUser.permanentAddress || "",
    currentPosition: rawUser.currentPosition || "",
    peopleTitle: rawUser.peopleTitle || "",
    peopleRole: rawUser.peopleRole || "",
    peopleEmail: rawUser.peopleEmail || "",
    peopleMobileNumber: rawUser.peopleMobileNumber || "",
    personalLocation: rawUser.personalLocation || "",
    developerTitle: rawUser.developerTitle || rawUser.currentPosition || "",
    developerRole: rawUser.developerRole || "",
    developerEmail: rawUser.developerEmail || "",
    developerMobileNumber:
      rawUser.developerMobileNumber || rawUser.mobileNumber || "",
    profileImage: resolveMediaUrl(rawUser.profileImage || ""),
    resumeUrl: resolveMediaUrl(rawUser.resumeUrl || ""),
    resumeFilename: rawUser.resumeFilename || "",
    socialLinks: {
      linkedin: rawUser.socialLinks?.linkedin || "",
      github: rawUser.socialLinks?.github || "",
      naukri: rawUser.socialLinks?.naukri || "",
      behance: rawUser.socialLinks?.behance || "",
      dribbble: rawUser.socialLinks?.dribbble || "",
      website: rawUser.socialLinks?.website || "",
      whatsapp: rawUser.socialLinks?.whatsapp || "",
      calendly: rawUser.socialLinks?.calendly || "",
      facebook: rawUser.socialLinks?.facebook || "",
      instagram: rawUser.socialLinks?.instagram || "",
      twitter: rawUser.socialLinks?.twitter || "",
      youtube: rawUser.socialLinks?.youtube || "",
    },
    skills: {
      development: Array.isArray(rawUser.skills?.development)
        ? rawUser.skills.development
        : [],
      design: Array.isArray(rawUser.skills?.design)
        ? rawUser.skills.design
        : [],
      tools: Array.isArray(rawUser.skills?.tools)
        ? rawUser.skills.tools
        : [],
    },
    images: normalizeImages(rawUser.images),
    projects: normalizeProjects(rawUser.projects),
    experience: Array.isArray(rawUser.experience) ? rawUser.experience : [],
    education: Array.isArray(rawUser.education) ? rawUser.education : [],
    testimonials: Array.isArray(rawUser.testimonials)
      ? rawUser.testimonials
      : [],
    howIWork: Array.isArray(rawUser.howIWork) ? rawUser.howIWork : [],
    articles: Array.isArray(rawUser.articles) ? rawUser.articles : [],
    experiments: Array.isArray(rawUser.experiments) ? rawUser.experiments : [],
    developerTheme: rawUser.developerTheme || null,
    seo: {
      metaTitle: rawUser.seo?.metaTitle || "",
      metaDescription: rawUser.seo?.metaDescription || "",
      socialShareImage: resolveMediaUrl(rawUser.seo?.socialShareImage || ""),
    },
    views: rawUser.views
      ? {
          people: rawUser.views.people
            ? {
                ...rawUser.views.people,
                profileImage: resolveMediaUrl(
                  rawUser.views.people.profileImage || ""
                ),
                gallery: normalizeImages(rawUser.views.people.gallery),
              }
            : null,
          developer: rawUser.views.developer
            ? {
                ...rawUser.views.developer,
                profileImage: resolveMediaUrl(
                  rawUser.views.developer.profileImage || ""
                ),
                projects: normalizeProjects(rawUser.views.developer.projects),
                resume: {
                  url: resolveMediaUrl(
                    rawUser.views.developer.resume?.url || ""
                  ),
                  filename: rawUser.views.developer.resume?.filename || "",
                  downloadUrl: resolveMediaUrl(
                    rawUser.views.developer.resume?.downloadUrl || ""
                  ),
                },
              }
            : null,
        }
      : null,
    isActive: rawUser.isActive ?? true,
    createdAt: rawUser.createdAt || null,
    updatedAt: rawUser.updatedAt || null,
  };
}

export const authApi = {
  login: async ({ email, password }) => {
    const { data } = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      email: email.trim().toLowerCase(),
      password,
    });

    return {
      message: data.message,
      token: data.token,
      user: normalizeAuthUser(data.user),
    };
  },

  getProfile: async () => {
    const { data } = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);

    return {
      message: data.message,
      user: normalizeAuthUser(data.user),
    };
  },
};
