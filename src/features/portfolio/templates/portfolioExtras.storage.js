/**
 * Client-side persistence for extended portfolio sections
 * (availability, grouped skills, project case studies, social links,
 * resume PDF URL, testimonials, work process, and "Now" line).
 */

export const PORTFOLIO_EXTRAS_EVENT = "portfolio:extras-change";
const STORAGE_PREFIX = "nfc_portfolio_extras_";

export const DEFAULT_WORK_PROCESS = [
  {
    step: "01",
    title: "Understand",
    description: "Clarify goals, target users, and core constraints.",
  },
  {
    step: "02",
    title: "Design",
    description: "Wireframe user flows and craft clean UI systems.",
  },
  {
    step: "03",
    title: "Build",
    description: "Develop responsive, modular, production-ready code.",
  },
  {
    step: "04",
    title: "Test",
    description: "Verify edge cases, mobile layouts, and performance.",
  },
  {
    step: "05",
    title: "Launch",
    description: "Deploy, monitor, and iterate on real feedback.",
  },
];

export const DEFAULT_PORTFOLIO_EXTRAS = {
  valueStatement: "",
  availability: "Open to full-time & freelance opportunities",
  whatImGoodAt: "Turning complex ideas into fast, intuitive products.",
  nowLine: "",
  resumeUrl: "",
  skills: {
    development: ["React", "Next.js", "Node.js", "MongoDB", "REST APIs"],
    design: ["Figma", "UI/UX Design", "Prototyping", "Design Systems"],
    tools: ["Git", "Postman", "Vercel", "Tailwind CSS"],
  },
  socialLinks: {
    linkedin: "",
    github: "",
    behance: "",
    dribbble: "",
    whatsapp: "",
    calendly: "",
  },
  projects: [],
  testimonials: [],
  workProcess: DEFAULT_WORK_PROCESS,
};

export function getStoredPortfolioExtras(userId) {
  if (typeof window === "undefined" || !userId) {
    return DEFAULT_PORTFOLIO_EXTRAS;
  }
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return DEFAULT_PORTFOLIO_EXTRAS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PORTFOLIO_EXTRAS,
      ...parsed,
      skills: {
        ...DEFAULT_PORTFOLIO_EXTRAS.skills,
        ...(parsed.skills || {}),
      },
      socialLinks: {
        ...DEFAULT_PORTFOLIO_EXTRAS.socialLinks,
        ...(parsed.socialLinks || {}),
      },
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
      workProcess:
        Array.isArray(parsed.workProcess) && parsed.workProcess.length > 0
          ? parsed.workProcess
          : DEFAULT_WORK_PROCESS,
    };
  } catch {
    return DEFAULT_PORTFOLIO_EXTRAS;
  }
}

export function setStoredPortfolioExtras(userId, extras) {
  if (typeof window === "undefined" || !userId) return;
  window.localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(extras));
  window.dispatchEvent(
    new CustomEvent(PORTFOLIO_EXTRAS_EVENT, { detail: { userId } })
  );
}

/**
 * Merges real backend profile fields over local fallback extras so
 * saved backend data always takes precedence across all devices.
 */
export function mergeProfileWithExtras(profile, localExtras = DEFAULT_PORTFOLIO_EXTRAS) {
  if (!profile) return localExtras;

  const hasBackendSkills =
    profile.skills?.development?.length > 0 ||
    profile.skills?.design?.length > 0 ||
    profile.skills?.tools?.length > 0;

  return {
    ...localExtras,
    valueStatement: profile.valueStatement || localExtras.valueStatement || "",
    availability: profile.availability || localExtras.availability || "",
    whatImGoodAt: profile.whatImGoodAt || localExtras.whatImGoodAt || "",
    nowLine: profile.nowLine || localExtras.nowLine || "",
    resumeUrl: profile.resumeUrl || localExtras.resumeUrl || "",
    skills: hasBackendSkills ? profile.skills : localExtras.skills,
    socialLinks: {
      ...(localExtras.socialLinks || {}),
      ...(Object.fromEntries(
        Object.entries(profile.socialLinks || {}).filter(([, v]) => Boolean(v))
      )),
    },
    projects:
      profile.projects?.length > 0 ? profile.projects : localExtras.projects || [],
    testimonials:
      profile.testimonials?.length > 0
        ? profile.testimonials
        : localExtras.testimonials || [],
    workProcess:
      profile.howIWork?.length > 0
        ? profile.howIWork.map((s, idx) => ({
            step: `0${s.stepNumber || idx + 1}`,
            title: s.title,
            description: s.description,
          }))
        : localExtras.workProcess || DEFAULT_WORK_PROCESS,
  };
}
