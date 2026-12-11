"use client";

import { useState } from "react";
import {
  ArrowRight,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { publicApi } from "@/api/public.api";
import { PeopleSocialIcons } from "@/features/portfolio/components/PeopleSocialIcons";
import "@/features/portfolio/styles/portfolio.css";

function Starburst({ className = "h-5 w-5", color = "#CE5A28" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    </svg>
  );
}

function EmptyImageSpace({ className = "aspect-[4/3]", label = "" }) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-[#D2BFA9] bg-[#F1E6D8]/75 ${className}`}
      aria-label={label || "Image placeholder"}
    />
  );
}

function SlideCard({
  children,
  handle = "@portfolio",
  leftTop = "star",
  rightTop = "Personal Portfolio",
  rightBottom = "01",
  id,
}) {
  return (
    <section
      id={id}
      className="relative flex overflow-hidden rounded-2xl bg-[#FAF4EC] text-[#1F1B18] shadow-[0_14px_34px_rgba(31,27,24,0.16)]"
    >
      {/* Left Vertical Rail */}
      <div className="hidden w-10 shrink-0 flex-col items-center justify-between border-r border-[#D8C7B8]/70 py-5 sm:flex">
        <div>
          {leftTop === "star" ? (
            <Starburst className="h-4 w-4" color="#CE5A28" />
          ) : (
            <span className="text-[10px] font-medium tracking-widest text-[#5C514A]">
              {leftTop}
            </span>
          )}
        </div>
        <span
          className="text-[8px] font-medium uppercase tracking-[0.26em] text-[#5C514A]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          DESIGN · BRANDING · VISUAL · DIGITAL
        </span>
        <span className="h-2 w-2 rounded-full bg-[#D8C7B8]" />
      </div>

      {/* Main Slide Body */}
      <div className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        {children}

        {/* Bottom Handle Row */}
        <div className="mt-6 flex items-center justify-between border-t border-[#D8C7B8]/60 pt-3 text-[11px] font-medium text-[#5C514A]">
          <span>{handle}</span>
          <span className="sm:hidden">{rightBottom}</span>
        </div>
      </div>

      {/* Right Vertical Rail */}
      <div className="hidden w-10 shrink-0 flex-col items-center justify-between border-l border-[#D8C7B8]/70 py-5 sm:flex">
        <span
          className="text-[9px] font-medium tracking-[0.2em] text-[#5C514A]"
          style={{ writingMode: "vertical-rl" }}
        >
          {rightTop}
        </span>
        <span className="h-12 w-px bg-[#D8C7B8]" />
        <div className="flex flex-col items-center gap-2">
          <Starburst className="h-3.5 w-3.5" color="#1F1B18" />
          <span className="text-[10px] font-semibold tracking-wider text-[#1F1B18]">
            {rightBottom}
          </span>
        </div>
      </div>
    </section>
  );
}

const DEFAULT_WORKFLOW_STEPS = [
  { num: "01", title: "Discover", desc: "Define goals & direction." },
  { num: "02", title: "Research", desc: "Understand people & context." },
  { num: "03", title: "Design", desc: "Create clear visual concepts." },
  { num: "04", title: "Refine", desc: "Polish details & craft." },
  { num: "05", title: "Deliver", desc: "Share with confidence." },
];

const PALETTE_SWATCHES = ["#C86D3B", "#6CA69E", "#E29E63", "#262A2C"];

export function TerracottaEditorialTemplate({ profile, extras, navbar }) {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const firstName = profile?.fullName || profile?.name || "Creative";
  const lastName = profile?.lastName || "";
  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const roleTitle = profile?.currentPosition || "Creative Designer";
  const bio = profile?.bio || "";
  const valueStatement = extras?.valueStatement || "";
  const availability = extras?.availability || "";
  const nowLine = extras?.nowLine || "";
  const location = profile?.location || profile?.permanentAddress || "";
  const email = profile?.email || "";
  const phone = profile?.mobileNumber || "";
  const images = (profile?.images || []).slice(0, 4);

  const social = extras?.socialLinks || {};
  const socialLinks = [
    { key: "facebook", label: "Facebook", url: social.facebook },
    { key: "instagram", label: "Instagram", url: social.instagram },
    { key: "whatsapp", label: "WhatsApp", url: social.whatsapp },
    { key: "twitter", label: "Twitter / X", url: social.twitter },
    { key: "youtube", label: "YouTube", url: social.youtube },
    { key: "website", label: "Website", url: social.website },
  ].filter((item) => Boolean(item.url));

  const handleTag = `@${firstName.toLowerCase().replace(/\s+/g, "") || "portfolio"}`;

  const aboutHighlights = [
    roleTitle,
    availability,
    location,
    nowLine,
  ].filter(Boolean);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!profile?.userId) return;

    setIsSending(true);
    try {
      const res = await publicApi.submitContactMessage(profile.userId, {
        name: contactName,
        email: contactEmail,
        message: contactMessage,
      });
      toast.success(res.message || "Message sent!");
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err) {
      toast.error(err?.message || "Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="terracotta-root min-h-screen overflow-x-hidden bg-[#C86D3B] text-[#1F1B18]">
      {navbar}

      <main className="mx-auto max-w-5xl space-y-6 px-3 py-6 sm:space-y-8 sm:px-6 sm:py-10">
        {/* 01. HERO SLIDE */}
        <SlideCard
          id="top"
          handle={handleTag}
          leftTop="star"
          rightTop="PORTFOLIO"
          rightBottom="01"
        >
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <h1 className="terracotta-hero-name text-5xl font-extrabold uppercase text-[#CE5A28] sm:text-7xl">
                  {firstName}
                  {lastName ? (
                    <>
                      <br />
                      {lastName}
                    </>
                  ) : null}
                </h1>
                <Starburst className="mt-2 h-8 w-8 shrink-0" color="#CE5A28" />
              </div>

              <div className="space-y-1.5 pt-2">
                <p className="text-xl font-medium tracking-tight text-[#1F1B18] sm:text-2xl">
                  {roleTitle}
                </p>
                {availability && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#CE5A28]">
                    {availability}
                  </p>
                )}
                <PeopleSocialIcons
                  socialLinks={extras?.socialLinks}
                  variant="terracotta"
                  className="pt-2"
                />
              </div>
            </div>

            <div className="md:col-span-5">
              {profile?.profileImage ? (
                <div className="overflow-hidden border border-[#D8C7B8] bg-[#F1E6D8]">
                  <img
                    src={profile.profileImage}
                    alt={fullName}
                    className="aspect-[4/4.4] w-full object-cover"
                  />
                </div>
              ) : (
                <EmptyImageSpace
                  className="aspect-[4/4.4] w-full"
                  label="Hero portrait"
                />
              )}
            </div>
          </div>
        </SlideCard>

        {/* 02. ABOUT ME SLIDE */}
        <SlideCard
          id="about"
          handle={handleTag}
          leftTop="star"
          rightTop="Personal Portfolio"
          rightBottom="02"
        >
          <div className="grid items-start gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight text-[#CE5A28] sm:text-4xl">
                About me
              </h2>

              {bio ? (
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#3E3732]">
                  {bio}
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-[#5C514A]">
                  Personal introduction and story shared with the outside world.
                </p>
              )}

              {aboutHighlights.length > 0 && (
                <div className="border border-[#D8C7B8] bg-[#FAF4EC] p-4">
                  <ul className="space-y-1.5 text-xs font-medium text-[#2E2622]">
                    {aboutHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#CE5A28]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="md:col-span-5">
              <EmptyImageSpace
                className="aspect-[4/4.6] w-full"
                label="About me portrait"
              />
            </div>
          </div>
        </SlideCard>

        {/* 03. PHILOSOPHY / WHAT I DO SLIDE */}
        <SlideCard
          handle={handleTag}
          leftTop="03"
          rightTop="Personal Portfolio"
          rightBottom="03"
        >
          <div className="grid items-start gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#CE5A28] sm:text-4xl">
                What I Do
                <br />
                in Life
              </h2>
              <p className="text-sm leading-relaxed text-[#3E3732]">
                {valueStatement ||
                  nowLine ||
                  "Exploring creativity, craft, and meaningful connections every day."}
              </p>
            </div>

            <div className="space-y-4 md:col-span-7">
              <EmptyImageSpace
                className="aspect-[16/9] w-full"
                label="Lifestyle feature photo"
              />

              <div className="flex items-end justify-between gap-4 border-t border-[#D8C7B8] pt-3">
                <ul className="space-y-1 text-xs font-medium text-[#3E3732]">
                  <li>— Authentic &amp; Human-Centered</li>
                  <li>— Creative Expression</li>
                  <li>— Continuous Learning</li>
                  <li>— Community &amp; Collaboration</li>
                </ul>
                <Starburst className="h-6 w-6 shrink-0" color="#CE5A28" />
              </div>
            </div>
          </div>
        </SlideCard>

        {/* 04. WORKFLOW / MOMENTS STRIP */}
        <SlideCard
          handle={handleTag}
          leftTop="star"
          rightTop="PORTFOLIO"
          rightBottom="04"
        >
          <div className="space-y-5">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#CE5A28] sm:text-4xl">
              Creative Rhythm &amp;
              <br />
              Daily Focus
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {DEFAULT_WORKFLOW_STEPS.map((step) => (
                <div key={step.num} className="space-y-2">
                  <EmptyImageSpace
                    className="aspect-[4/3] w-full"
                    label={step.title}
                  />
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F1B18]">
                    <span>{step.num}</span>
                    <ArrowRight className="h-3 w-3 text-[#CE5A28]" />
                  </div>
                  <p className="text-xs font-semibold text-[#1F1B18]">
                    {step.title}
                  </p>
                  <p className="text-[11px] leading-snug text-[#5C514A]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideCard>

        {/* 05. GALLERY SHOWCASE (MAX 4 ITEMS W/ MAX 1 VIDEO) */}
        {images.length > 0 && (
          <SlideCard
            id="showcase"
            handle={handleTag}
            leftTop="star"
            rightTop="Personal Portfolio"
            rightBottom="05"
          >
          <div className="grid items-start gap-6 md:grid-cols-12">
            <div className="flex h-full flex-col justify-between space-y-4 md:col-span-4">
              <div className="space-y-3">
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#CE5A28] sm:text-4xl">
                  My
                  <br />
                  Gallery
                </h2>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#5C514A]">
                  Moments &amp; Memories
                </p>
                <p className="text-xs leading-relaxed text-[#4B433E]">
                  {nowLine ||
                    "Curated moments, snapshots, and a featured video clip (up to 4 items)."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Starburst className="h-7 w-7" color="#1F1B18" />
                <div className="flex items-center gap-1.5">
                  {PALETTE_SWATCHES.map((hex) => (
                    <span
                      key={hex}
                      className="h-5 w-5 rounded-full border border-[#D8C7B8]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:col-span-8">
              {[0, 1, 2, 3].map((slotIdx) => {
                const item = images[slotIdx];
                if (!item) {
                  return (
                    <EmptyImageSpace
                      key={`empty-${slotIdx}`}
                      className="aspect-[4/3] w-full"
                      label={`Gallery slot ${slotIdx + 1}`}
                    />
                  );
                }

                return (
                  <button
                    key={item._id || slotIdx}
                    type="button"
                    onClick={() => setSelectedMedia(item)}
                    className="group relative aspect-[4/3] w-full overflow-hidden border border-[#D8C7B8] bg-[#EFE4D6] text-left"
                  >
                    {item.mediaType === "video" ? (
                      <>
                        <video
                          src={item.url}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-[#1F1B18]/85 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#FAF4EC]">
                          <PlayCircle className="h-3 w-3" />
                          Video
                        </span>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.caption || `Gallery ${slotIdx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    {item.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-[#1F1B18]/80 px-2.5 py-1 text-[11px] text-[#FAF4EC]">
                        <p className="truncate">{item.caption}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </SlideCard>
        )}

        {/* 06. CONTACT NOW SLIDE */}
        <SlideCard
          id="contact"
          handle={handleTag}
          leftTop="star"
          rightTop="Personal Portfolio"
          rightBottom="06"
        >
          <div className="grid items-start gap-8 md:grid-cols-12">
            <div className="space-y-5 md:col-span-7">
              <div>
                <p className="text-sm font-medium text-[#3E3732]">
                  Let&apos;s Work Together!
                </p>
                <h2 className="terracotta-hero-name mt-1 text-5xl font-extrabold uppercase text-[#CE5A28] sm:text-6xl">
                  CONTACT
                  <br />
                  NOW
                </h2>
              </div>

              <div className="space-y-2.5 text-sm text-[#2E2622]">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 hover:text-[#CE5A28]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F1B18] text-[#FAF4EC]">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate font-medium">{email}</span>
                  </a>
                )}
                {social.website && (
                  <a
                    href={social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#CE5A28]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F1B18] text-[#FAF4EC]">
                      <Globe className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate font-medium">
                      {social.website}
                    </span>
                  </a>
                )}
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="flex items-center gap-3 hover:text-[#CE5A28]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F1B18] text-[#FAF4EC]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">{phone}</span>
                  </a>
                )}
                {location && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F1B18] text-[#FAF4EC]">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">{location}</span>
                  </div>
                )}
              </div>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {socialLinks.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#D8C7B8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F1B18] transition-colors hover:border-[#CE5A28] hover:text-[#CE5A28]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}

              {/* Quick Message Form */}
              <form
                onSubmit={handleContactSubmit}
                className="space-y-2.5 border-t border-[#D8C7B8] pt-4"
              >
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="h-9 rounded-md border border-[#D8C7B8] bg-white px-3 text-xs text-[#1F1B18] placeholder:text-[#8A7D73] focus:border-[#CE5A28] focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="h-9 rounded-md border border-[#D8C7B8] bg-white px-3 text-xs text-[#1F1B18] placeholder:text-[#8A7D73] focus:border-[#CE5A28] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Write a message..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full rounded-md border border-[#D8C7B8] bg-white px-3 py-2 text-xs text-[#1F1B18] placeholder:text-[#8A7D73] focus:border-[#CE5A28] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#CE5A28] px-4 text-xs font-bold uppercase tracking-wider text-[#FAF4EC] transition-colors hover:bg-[#B44A1D] disabled:opacity-60"
                >
                  {isSending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            <div className="md:col-span-5">
              <EmptyImageSpace
                className="aspect-[4/5] w-full"
                label="Contact portrait"
              />
            </div>
          </div>
        </SlideCard>
      </main>

      {/* Media Preview Lightbox */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl rounded-xl bg-[#FAF4EC] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMedia(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#1F1B18] text-[#FAF4EC] hover:bg-[#CE5A28]"
            >
              <X className="h-4 w-4" />
            </button>
            {selectedMedia.mediaType === "video" ? (
              <video
                src={selectedMedia.url}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] w-auto rounded bg-black object-contain"
              />
            ) : (
              <img
                src={selectedMedia.url}
                alt={selectedMedia.caption || "Portfolio preview"}
                className="max-h-[80vh] w-auto rounded object-contain"
              />
            )}
            {selectedMedia.caption && (
              <p className="pt-2 text-center text-xs font-semibold text-[#1F1B18]">
                {selectedMedia.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
