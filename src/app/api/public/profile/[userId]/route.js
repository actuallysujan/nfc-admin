import { API_BASE_URL } from "@/config/env";

/**
 * BFF Route Handler — Public profile by userId.
 * Calls the backend's public endpoint GET /auth/public/users/:userId (no token required).
 * If that fails and API_SERVICE_TOKEN is configured, falls back to GET /auth/users/:userId.
 *
 * GET /api/public/profile/:userId
 */
export async function GET(_request, { params }) {
  const { userId } = await params;

  if (!userId) {
    return Response.json({ message: "userId is required" }, { status: 400 });
  }

  const baseUrl = API_BASE_URL;
  const serviceToken = process.env.API_SERVICE_TOKEN;

  try {
    // 1. First attempt: call the backend's dedicated public endpoint (no auth needed)
    let res = await fetch(`${baseUrl}/auth/public/users/${userId}`, {
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 60 },
    });

    // 2. Fallback: if public route is unavailable or 404, try protected endpoint with serviceToken if provided
    if (!res.ok && serviceToken) {
      res = await fetch(`${baseUrl}/auth/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
        next: { revalidate: 60 },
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

    // Strip sensitive fields before sending to client
    const publicUser = {
      userId: user.userId || user._id || userId,
      name: user.name || user.fullName || "",
      fullName: user.fullName || user.name || "",
      lastName: user.lastName || "",
      bio: user.bio || "",
      mobileNumber: user.mobileNumber || "",
      permanentAddress: user.permanentAddress || "",
      currentPosition: user.currentPosition || "",
      profileImage: user.profileImage || "",
      images: Array.isArray(user.images) ? user.images : [],
      experience: Array.isArray(user.experience) ? user.experience : [],
      education: Array.isArray(user.education) ? user.education : [],
      isActive: user.isActive ?? true,
      createdAt: user.createdAt || null,
      updatedAt: user.updatedAt || null,
      // email intentionally omitted for privacy
    };

    return Response.json({ user: publicUser });
  } catch (err) {
    console.error("[public/profile] fetch error:", err);
    return Response.json({ message: "Failed to load profile." }, { status: 500 });
  }
}
