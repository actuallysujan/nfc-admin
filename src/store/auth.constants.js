export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  USER: "USER",
};

export const VALID_ROLES = Object.values(ROLES);

export const ROLE_HOME_ROUTES = {
  [ROLES.SUPER_ADMIN]: "/admin/dashboard",
  [ROLES.ADMIN]: "/admin/dashboard",
  [ROLES.USER]: "/profile",
};

export function getHomeRouteForRole(role) {
  const normalized = (role || "").trim().toUpperCase();
  return ROLE_HOME_ROUTES[normalized] || "/login";
}

export const AUTH_STATUS = {
  CHECKING: "checking",
  AUTHENTICATED: "authenticated",
  UNAUTHENTICATED: "unauthenticated",
};

export const AUTH_QUERY_KEYS = {
  all: ["auth"],
  profile: ["auth", "profile"],
};
