import { API_BASE_URL } from "@/config/env";

/**
 * BFF Route Handler — Public profile by userId.
 * Calls GET /auth/public/users/:userId (no token required).
 */
export async function GET(_request, { params }) {
  const { userId } = await params;

  if (!userId) {
    return Response.json({ message: "userId is required" }, { status: 400 });
  }

  const baseUrl = API_BASE_URL;
  const serviceToken = process.env.API_SERVICE_TOKEN;

  try {
    let res = await fetch(`${baseUrl}/auth/public/users/${userId}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (!res.ok && serviceToken) {
      res = await fetch(`${baseUrl}/auth/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });
    }

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return Response.json(
        { message: err.message || "Profile not found" },
        { status: res.status }
      );
    }

    const data = await res.json();
    const user = data.user || data || {};

    const publicUser = {
      userId: user.userId || user._id || userId,
      name: user.name || user.fullName || "",
      fullName: user.fullName || user.name || "",
      lastName: user.lastName || "",
      email: user.email || "",
      bio: user.bio || "",
      personalBio: user.personalBio || "",
      whatIDoInLife: user.whatIDoInLife || "",
      peopleTitle: user.peopleTitle || "",
      peopleRole: user.peopleRole || "",
      peopleEmail: user.peopleEmail || "",
      peopleMobileNumber: user.peopleMobileNumber || "",
      personalLocation: user.personalLocation || "",
      developerTitle: user.developerTitle || user.currentPosition || "",
      developerRole: user.developerRole || "",
      developerEmail: user.developerEmail || "",
      developerMobileNumber:
        user.developerMobileNumber || user.mobileNumber || "",
      valueStatement: user.valueStatement || "",
      location: user.location || "",
      availability: user.availability || "",
      whatImGoodAt: user.whatImGoodAt || "",
      nowLine: user.nowLine || "",
      currentRoleExperienceYears:
        typeof user.currentRoleExperienceYears === "number"
          ? user.currentRoleExperienceYears
          : null,
      totalExperienceYears:
        typeof user.totalExperienceYears === "number"
          ? user.totalExperienceYears
          : null,
      mobileNumber: user.mobileNumber || "",
      permanentAddress: user.permanentAddress || "",
      currentPosition: user.currentPosition || "",
      profileImage: user.profileImage || "",
      resumeUrl: user.resumeUrl || "",
      resumeFilename: user.resumeFilename || "",
      socialLinks: user.socialLinks || {},
      skills: user.skills || {},
      images: Array.isArray(user.images) ? user.images : [],
      projects: Array.isArray(user.projects) ? user.projects : [],
      experience: Array.isArray(user.experience) ? user.experience : [],
      education: Array.isArray(user.education) ? user.education : [],
      testimonials: Array.isArray(user.testimonials) ? user.testimonials : [],
      howIWork: Array.isArray(user.howIWork) ? user.howIWork : [],
      articles: Array.isArray(user.articles) ? user.articles : [],
      experiments: Array.isArray(user.experiments) ? user.experiments : [],
      seo: user.seo || {},
      views: user.views || null,
      isActive: user.isActive ?? true,
      createdAt: user.createdAt || null,
      updatedAt: user.updatedAt || null,
    };

    return Response.json({ user: publicUser });
  } catch (err) {
    console.error("[public/profile] fetch error:", err);
    return Response.json({ message: "Failed to load profile." }, { status: 500 });
  }
}
