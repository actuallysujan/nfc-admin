function capPeopleGallery(items = []) {
  const result = [];
  let videoAdded = false;

  for (const item of items) {
    if (!item?.url) continue;
    const isVideo = item.mediaType === "video";
    if (isVideo) {
      if (videoAdded) continue;
      videoAdded = true;
    }
    result.push(item);
    if (result.length >= 4) break;
  }

  return result;
}

const EMPTY_SKILLS = { development: [], design: [], tools: [] };

/**
 * Adapts profile + extras strictly for People View using backend `views.people`
 * (outer-world bio, what I do in life, max 4 gallery items w/ 1 video, and
 * personal social accounts only — no developer-only career/skills/projects/resume).
 */
export function buildPeopleViewData(profile, extras) {
  const peopleView = profile?.views?.people;
  const rawGallery = Array.isArray(peopleView?.gallery)
    ? peopleView.gallery
    : profile?.images || [];
  const gallery = capPeopleGallery(rawGallery);

  const rawSocial = {
    ...(extras?.socialLinks || {}),
    ...(profile?.socialLinks || {}),
    ...(peopleView?.socialAccounts || {}),
  };

  const peopleSocial = {
    facebook: peopleView?.socialAccounts?.facebook ?? rawSocial.facebook ?? "",
    instagram: peopleView?.socialAccounts?.instagram ?? rawSocial.instagram ?? "",
    whatsapp: peopleView?.socialAccounts?.whatsapp ?? rawSocial.whatsapp ?? "",
    twitter: peopleView?.socialAccounts?.twitter ?? rawSocial.twitter ?? "",
    youtube: peopleView?.socialAccounts?.youtube ?? rawSocial.youtube ?? "",
    website: peopleView?.socialAccounts?.website ?? rawSocial.website ?? "",
  };

  const peopleProfile = {
    ...profile,
    bio: peopleView?.about || profile?.personalBio || profile?.bio || "",
    currentPosition:
      peopleView?.whatIDo ||
      profile?.whatIDoInLife ||
      profile?.currentPosition ||
      "",
    images: gallery,
    experience: [],
    education: [],
    skills: EMPTY_SKILLS,
    projects: [],
    resumeUrl: "",
    resumeFilename: "",
    howIWork: [],
    articles: [],
    experiments: [],
    testimonials: [],
  };

  const peopleExtras = {
    ...extras,
    valueStatement: peopleView?.valueStatement || extras?.valueStatement || "",
    nowLine: peopleView?.nowLine || extras?.nowLine || "",
    availability: peopleView?.availability || extras?.availability || "",
    whatImGoodAt: "",
    projects: [],
    skills: EMPTY_SKILLS,
    workProcess: [],
    testimonials: [],
    resumeUrl: "",
    socialLinks: peopleSocial,
  };

  return { peopleProfile, peopleExtras };
}
