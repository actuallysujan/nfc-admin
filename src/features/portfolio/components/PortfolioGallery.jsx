"use client";

import { useState } from "react";
import { Image as ImageIcon, Maximize2, PlayCircle, X } from "lucide-react";
import { AmberSquiggle } from "@/features/portfolio/components/PortfolioDecorations";

const SHOWCASE_CATEGORIES = [
  {
    title: "Social Media",
    description: "Scroll-stopping campaign posts & promotional visuals",
  },
  {
    title: "Print Media",
    description: "Brochures, business cards & editorial layouts",
  },
  {
    title: "Branding",
    description: "Identity systems, packaging & visual guidelines",
  },
];

export function PortfolioGallery({ profile }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const images = profile?.images || [];

  if (images.length === 0) return null;

  return (
    <section
      id="showcase"
      className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="relative">
          <h2 className="portfolio-display text-5xl text-white sm:text-7xl">
            MY GALLERY
          </h2>
          <p className="portfolio-script -mt-4 ml-2 text-4xl font-bold sm:-mt-6 sm:text-5xl">
            Moments &amp; Memories
          </p>
        </div>

        <AmberSquiggle className="h-7 w-16 -rotate-6" />
      </div>

      {images.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((item, idx) => (
            <button
              key={item._id || `${item.url}-${idx}`}
              type="button"
              onClick={() => setSelectedImage(item)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left shadow-xl transition-all hover:-translate-y-1 hover:border-amber-400/50"
            >
              {item.mediaType === "video" ? (
                <>
                  <video
                    src={item.url}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    <PlayCircle className="h-3.5 w-3.5" />
                    Video
                  </span>
                </>
              ) : (
                <img
                  src={item.url}
                  alt={item.caption || `Portfolio item ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="line-clamp-2 text-sm font-semibold text-white">
                  {item.caption || `Project #${idx + 1}`}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {SHOWCASE_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/75 p-6 shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-400">
                <ImageIcon className="h-5 w-5" />
              </div>

              <div className="mt-8 space-y-1.5">
                <h3 className="portfolio-display text-2xl text-white">
                  {category.title}
                </h3>
                <p className="text-sm text-zinc-400">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-amber-500 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>

            {selectedImage.mediaType === "video" ? (
              <video
                src={selectedImage.url}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full object-contain bg-black"
              />
            ) : (
              <img
                src={selectedImage.url}
                alt={selectedImage.caption || "Portfolio preview"}
                className="max-h-[75vh] w-full object-contain bg-black"
              />
            )}

            {selectedImage.caption && (
              <div className="border-t border-white/10 px-5 py-4">
                <p className="text-sm font-medium text-zinc-100">
                  {selectedImage.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
