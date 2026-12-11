"use client";

import { useState } from "react";
import {
  ArrowRight,
  Eye,
  Globe,
  Layers,
  Loader2,
  Mail,
  MapPin,
  PenLine,
  Phone,
  PlayCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { publicApi } from "@/api/public.api";
import { PeopleSocialIcons } from "@/features/portfolio/components/PeopleSocialIcons";
import "@/features/portfolio/styles/portfolio.css";

function HandDrawnEye({ className = "h-16 w-24" }) {
  return (
    <svg viewBox="0 0 130 85" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 22L16 10M48 14L44 2M76 14L80 2M102 22L110 10"
        stroke="#E0522B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M8 46C30 20 96 20 118 46C96 72 30 72 8 46Z"
        stroke="#E0522B"
        strokeWidth="3.6"
        fill="#F7F1E5"
        strokeLinejoin="round"
      />
      <circle cx="63" cy="46" r="15" fill="#E0522B" />
      <circle cx="67" cy="42" r="4.5" fill="#F7F1E5" />
    </svg>
  );
}

function CircularStamp({ className = "h-20 w-20" }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      <defs>
        <path
          id="studioStampPath"
          d="M 55, 55 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
        />
      </defs>
      <text
        fill="#423C34"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="2.8"
      >
        <textPath href="#studioStampPath" startOffset="0%">
          PERSONAL • MOMENTS • STORIES •
        </textPath>
      </text>
      <g transform="translate(55 55)">
        <path
          d="M0 -14L2.5 -3.5L12 -8L4.5 0L14 2.5L3.5 4.5L8 12L0 5L-2.5 14L-4.5 4.5L-12 8L-5 0L-14 -2.5L-3.5 -4.5L-8 -12L0 -5Z"
          fill="#E0522B"
        />
      </g>
    </svg>
  );
}

function InkBrushStroke({ className = "h-10 w-36" }) {
  return (
    <svg viewBox="0 0 180 42" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 28C38 22 92 14 146 10C158 9 168 11 174 14C150 20 96 28 32 34C18 35 10 33 6 28Z"
        fill="#141414"
      />
      <path
        d="M14 22C52 17 110 10 162 6"
        stroke="#141414"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="10 6"
      />
    </svg>
  );
}

function DotGrid({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
      {[8, 22, 36, 50].map((y) =>
        [8, 22, 36, 50].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#141414" />
        ))
      )}
    </svg>
  );
}

function HandDrawnCrown({ className = "h-10 w-14" }) {
  return (
    <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 34L4 12L20 22L32 6L44 22L60 12L56 34H8Z"
        stroke="#141414"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Squiggle({ color = "#E0522B", className = "h-3 w-20" }) {
  return (
    <svg viewBox="0 0 100 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 10C14 2 22 14 34 6C46 -2 54 14 66 6C78 -2 86 14 98 6"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GallerySlotMedia({ item, fallbackAlt, className = "h-full w-full object-cover" }) {
  if (!item) {
    return (
      <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D2C5B0] bg-[#EFE6D5] text-xs font-medium uppercase tracking-widest text-[#7C7060]">
        Add photo in My Gallery
      </div>
    );
  }
  if (item.mediaType === "video") {
    return (
      <video
        src={item.url}
        muted
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return <img src={item.url} alt={item.caption || fallbackAlt} className={className} />;
}

export function StudioAmberTemplate({ profile, extras, navbar }) {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const rawFirst = profile?.fullName || profile?.name || "Niko";
  const rawLast = profile?.lastName || "";
  const nameWords = [rawFirst, rawLast].filter(Boolean).join(" ").trim().split(/\s+/);
  const firstName = nameWords[0] || "Niko";
  const lastName = nameWords.slice(1).join(" ");
  const fullName = nameWords.join(" ");
  const roleTitle = profile?.currentPosition || "Creative & Explorer";
  const bio = profile?.bio || "";
  const valueStatement = extras?.valueStatement || "";
  const availability = extras?.availability || "";
  const nowLine = extras?.nowLine || "";
  const location = profile?.location || profile?.permanentAddress || "";
  const email = profile?.email || "";
  const phone = profile?.mobileNumber || "";
  const images = (profile?.images || []).slice(0, 4);
  const firstSlideImg = images[0] || null;
  const secondSlideImg = images[1] || null;

  const social = extras?.socialLinks || {};

  const pillars = [
    {
      icon: Eye,
      title: "Who I Am",
      desc: roleTitle || "Curious, creative, and grounded in real-world experiences.",
    },
    {
      icon: PenLine,
      title: "What I Love",
      desc: valueStatement || "Capturing moments, stories, and meaningful everyday craft.",
    },
    {
      icon: Layers,
      title: "Current Vibe",
      desc: nowLine || "Exploring new ideas, places, and creative collaborations.",
    },
    {
      icon: Sparkles,
      title: "Availability",
      desc: availability || "Always open to connecting with interesting people.",
    },
  ];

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
    <div className="min-h-screen overflow-x-hidden bg-[#F7F1E5] text-[#141414]">
      {navbar}

      {/* 1. HERO SLIDE (FIRST GALLERY IMAGE) */}
      <section id="top" className="relative overflow-hidden border-b border-[#DDD3C2] bg-[#F7F1E5]">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E0522B]">
              {roleTitle}
            </span>
            <PeopleSocialIcons socialLinks={social} variant="swiss" />
          </div>

          <div className="grid items-end gap-6 md:grid-cols-12">
            {/* Left Column: Massive 2-line Condensed Name + Circular Stamp + Bio + Pill CTA */}
            <div className="space-y-5 pb-10 sm:pb-14 md:col-span-6">
              <div className="relative inline-block">
                <h1 className="terracotta-hero-name text-[4.5rem] font-extrabold uppercase leading-[0.84] tracking-tight text-[#141414] sm:text-[6.25rem] lg:text-[7.25rem]">
                  {firstName}
                  {lastName ? (
                    <>
                      <br />
                      {lastName}
                    </>
                  ) : null}
                </h1>

                <CircularStamp className="pointer-events-none mt-2 h-20 w-20 sm:absolute sm:-right-24 sm:bottom-1 sm:mt-0 sm:h-24 sm:w-24" />
              </div>

              <p className="max-w-xs text-xs leading-relaxed text-[#423C34] sm:text-sm">
                {valueStatement ||
                  bio ||
                  `Welcome to ${fullName}'s personal space, moments & gallery.`}
              </p>

              <div className="pt-1">
                <a
                  href={images.length > 0 ? "#showcase" : "#about"}
                  className="inline-flex h-10 items-center gap-5 rounded-full bg-[#EBB424] px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-[#141414] shadow-xs transition-transform hover:scale-105"
                >
                  <span>{images.length > 0 ? "My Gallery" : "About Me"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Tilted Mustard Block + Bottom-Flush Portrait + Eye + Brush + Dot Grid */}
            <div className="relative flex justify-center md:col-span-6 md:justify-end">
              {/* Tilted yellow painted block behind photo */}
              <div
                className="pointer-events-none absolute bottom-3 left-6 right-10 top-8 -rotate-6 rounded-sm bg-[#EBB424] sm:left-10 sm:right-14 sm:top-6"
                aria-hidden="true"
              />

              {/* Hand-drawn eye top-right */}
              <HandDrawnEye className="pointer-events-none absolute -right-2 top-0 z-20 h-14 w-22 sm:right-0 sm:top-2 sm:h-16 sm:w-26" />

              {/* Portrait flush at bottom edge */}
              <div className="relative z-10 w-full max-w-[360px] overflow-hidden rounded-t-xl bg-[#EFE6D5]/60 aspect-[4/4.3] sm:mr-10">
                <GallerySlotMedia item={firstSlideImg} fallbackAlt={fullName} />
              </div>

              {/* Ink brush stroke & dot grid at lower-right */}
              <InkBrushStroke className="pointer-events-none absolute bottom-16 right-0 z-20 hidden h-9 w-32 -rotate-12 sm:block" />
              <DotGrid className="pointer-events-none absolute bottom-3 right-2 z-20 hidden h-12 w-12 sm:block" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SLIDE (SECOND GALLERY IMAGE) */}
      <section id="about" className="border-b border-[#DDD3C2] bg-[#F7F1E5]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <HandDrawnCrown className="mb-1 ml-12 h-8 w-12" />
              <div className="overflow-hidden rounded-2xl border-2 border-[#141414] bg-[#EFE6D5] shadow-sm aspect-[4/3.6]">
                <GallerySlotMedia item={secondSlideImg} fallbackAlt="About me" />
              </div>
            </div>

            <div className="space-y-4 md:col-span-7 md:pl-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E0522B]">
                About Me
              </p>
              <h2 className="studio-serif text-3xl font-bold leading-tight text-[#141414] sm:text-5xl">
                Living with purpose.
                <br />
                Sharing with <span className="italic text-[#E0522B]">soul.</span>
              </h2>
              <Squiggle color="#141414" className="h-3 w-20" />

              {bio && (
                <p className="max-w-xl whitespace-pre-line text-sm leading-relaxed text-[#423C34]">
                  {bio}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="portfolio-script text-3xl font-bold text-[#141414]">
                  {fullName}
                </p>
                {location && (
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#EBB424] p-2 text-center text-[9px] font-bold uppercase leading-tight text-[#141414] shadow-xs">
                    <Globe className="mb-1 h-4 w-4" />
                    <span className="line-clamp-2">{location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK PILLARS BAND */}
      <section className="bg-[#141414] text-[#F7F1E5]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="space-y-2 md:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EBB424]">
                Personal Side
              </p>
              <h2 className="studio-serif text-3xl font-bold leading-tight text-white">
                What I&apos;m all about
              </h2>
              <Squiggle color="#EBB424" className="h-3 w-20" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:col-span-8">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="space-y-2 border-l border-white/15 pl-4"
                  >
                    <Icon className="h-5 w-5 text-[#EBB424]" />
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. MY GALLERY SECTION */}
      {images.length > 0 && (
        <section id="showcase" className="bg-[#F7F1E5]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid items-start gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E0522B]">
                  Moments &amp; Memories
                </p>
                <h2 className="studio-serif text-4xl font-bold leading-tight text-[#141414]">
                  My Gallery
                </h2>
                <Squiggle color="#E0522B" className="h-3 w-20" />
                <a
                  href="#contact"
                  className="mt-2 inline-flex h-9 items-center gap-2 rounded-full bg-[#EBB424] px-5 text-xs font-bold uppercase tracking-wider text-[#141414] hover:bg-[#dca519]"
                >
                  Say Hello
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 md:col-span-9">
                {images.map((item, idx) => (
                  <button
                    key={item._id || idx}
                    type="button"
                    onClick={() => setSelectedMedia(item)}
                    className="group overflow-hidden rounded-xl border border-[#DDD3C2] bg-[#FAF4EC] text-left shadow-xs transition hover:-translate-y-0.5"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE6D5]">
                      <GallerySlotMedia
                        item={item}
                        fallbackAlt={`Gallery ${idx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.mediaType === "video" && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#141414]/85 px-2.5 py-1 text-[10px] font-semibold uppercase text-[#EBB424]">
                          <PlayCircle className="h-3.5 w-3.5" />
                          Video
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="truncate text-xs font-bold uppercase tracking-wider text-[#141414]">
                        {item.caption || `Memory 0${idx + 1}`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#E0522B]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. VERMILION QUOTE / NOW BAND */}
      {(nowLine || valueStatement) && (
        <section className="bg-[#E0522B] text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="space-y-2 md:col-span-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FDE68A]">
                  Right Now
                </p>
                <h2 className="studio-serif text-3xl font-bold leading-tight text-white">
                  Currently focused on
                </h2>
                <Squiggle color="#EBB424" className="h-3 w-20" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-6 md:col-span-8">
                <p className="max-w-xl text-base italic leading-relaxed text-white/95 sm:text-lg">
                  &ldquo;{nowLine || valueStatement}&rdquo;
                </p>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EBB424] text-center text-[9px] font-bold uppercase leading-tight text-[#141414]">
                  ✦<br />Live<br />Now
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. MUSTARD CTA BAND */}
      <section className="bg-[#EBB424] text-[#141414]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#141414]/80">
              Let&apos;s Connect
            </p>
            <h2 className="studio-serif mt-1 text-3xl font-bold sm:text-4xl">
              Want to say hello?
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#141414] px-6 text-xs font-bold uppercase tracking-wider text-[#F7F1E5] hover:bg-zinc-800"
          >
            Send a Message
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* 7. DARK FOOTER & CONTACT FORM */}
      <footer id="contact" className="bg-[#141414] text-[#F7F1E5]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <h3 className="terracotta-hero-name text-3xl font-extrabold uppercase text-white">
              {fullName}
            </h3>
            <p className="text-xs leading-relaxed text-zinc-400">
              {roleTitle}
            </p>

            <div className="space-y-2 text-xs text-zinc-300">
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-[#EBB424]">
                  <Mail className="h-3.5 w-3.5 text-[#EBB424]" />
                  {email}
                </a>
              )}
              {phone && (
                <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-[#EBB424]">
                  <Phone className="h-3.5 w-3.5 text-[#EBB424]" />
                  {phone}
                </a>
              )}
              {location && (
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#EBB424]" />
                  {location}
                </p>
              )}
            </div>

            <PeopleSocialIcons socialLinks={social} variant="dark" className="pt-2" />
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-5 md:col-span-7"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="h-9 rounded-md border border-white/15 bg-[#141414] px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#EBB424] focus:outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="h-9 rounded-md border border-white/15 bg-[#141414] px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#EBB424] focus:outline-none"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Write a message..."
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#EBB424] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#EBB424] px-5 text-xs font-bold uppercase tracking-wider text-[#141414] hover:bg-[#dca519] disabled:opacity-60"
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
      </footer>

      {/* Lightbox */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl rounded-xl bg-[#F7F1E5] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMedia(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#141414] text-white hover:bg-[#E0522B]"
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
                alt={selectedMedia.caption || "Gallery preview"}
                className="max-h-[80vh] w-auto rounded object-contain"
              />
            )}
            {selectedMedia.caption && (
              <p className="pt-2 text-center text-xs font-semibold text-[#141414]">
                {selectedMedia.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
