import { z } from "zod";

const experienceItemSchema = z.object({
  company: z.string().trim().min(1, "Company is required"),
  position: z.string().trim().min(1, "Position is required"),
  location: z.string().trim().optional().default(""),
  type: z.string().trim().optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().optional().default(""),
  tags: z.string().trim().optional().default(""),
});

const educationItemSchema = z.object({
  institution: z.string().trim().min(1, "Institution is required"),
  degree: z.string().trim().min(1, "Degree is required"),
  fieldOfStudy: z.string().trim().optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  description: z.string().trim().optional().default(""),
});

export const editProfileSchema = z.object({
  name: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().optional().default(""),
  currentPosition: z.string().trim().optional().default(""),
  developerTitle: z.string().trim().optional().default(""),
  developerRole: z.string().trim().optional().default(""),
  developerEmail: z.string().trim().optional().default(""),
  developerMobileNumber: z.string().trim().optional().default(""),
  mobileNumber: z.string().trim().optional().default(""),
  permanentAddress: z.string().trim().optional().default(""),
  peopleTitle: z.string().trim().optional().default(""),
  peopleRole: z.string().trim().optional().default(""),
  peopleEmail: z.string().trim().optional().default(""),
  peopleMobileNumber: z.string().trim().optional().default(""),
  personalLocation: z.string().trim().optional().default(""),
  bio: z
    .string()
    .trim()
    .max(500, "Bio must be 500 characters or fewer")
    .optional()
    .default(""),
  experience: z.array(experienceItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
});

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/gif",
  "image/webp",
]);

export function validateImageFile(file) {
  if (!file) return "No file selected.";
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return `"${file.name}" is not a supported image (jpeg, jpg, png, gif, webp).`;
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 5MB file size limit.`;
  }
  return null;
}
