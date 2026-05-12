"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Category = "all" | "makeup" | "brows" | "nails";

type Photo = {
  src: string;
  category: Exclude<Category, "all">;
  title: string;
  note: string;
  aspect: "tall" | "portrait" | "square";
};

const photos: Photo[] = [
  {
    src: "/images/portfolio/makeup-07.jpg",
    category: "makeup",
    title: "Fantasy — Zebra",
    note: "Competition look · OMC category",
    aspect: "tall",
  },
  {
    src: "/images/portfolio/makeup-08.jpg",
    category: "makeup",
    title: "Editorial Glam",
    note: "Soft smoky · sculpted lip",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/makeup-01.jpg",
    category: "makeup",
    title: "Evening Liner",
    note: "Lifted wing · nude lip",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/nails-01.jpg",
    category: "nails",
    title: "Pearl Nude",
    note: "Russian manicure · gel shimmer",
    aspect: "square",
  },
  {
    src: "/images/portfolio/makeup-02.jpg",
    category: "makeup",
    title: "Soft Glam Portrait",
    note: "Bronze eye · warm tone",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/nails-05.jpg",
    category: "nails",
    title: "Classic French",
    note: "Square shape · two hands",
    aspect: "square",
  },
  {
    src: "/images/portfolio/brows-01.jpg",
    category: "brows",
    title: "Architecture Study",
    note: "Symmetry & line · shaping macro",
    aspect: "tall",
  },
  {
    src: "/images/portfolio/makeup-03.jpg",
    category: "brows",
    title: "Brow Mapping I",
    note: "Lifted arch · individualized form",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/nails-02.jpg",
    category: "nails",
    title: "Pink French",
    note: "Glossy tip · short square",
    aspect: "square",
  },
  {
    src: "/images/portfolio/makeup-04.jpg",
    category: "brows",
    title: "Brow Mapping II",
    note: "Soft fluff · natural finish",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/nails-04.jpg",
    category: "nails",
    title: "Bridal Shimmer",
    note: "French tip · iridescent base",
    aspect: "square",
  },
  {
    src: "/images/portfolio/makeup-05.jpg",
    category: "brows",
    title: "Brow Mapping III",
    note: "Lamination · groomed direction",
    aspect: "portrait",
  },
  {
    src: "/images/portfolio/nails-07.jpg",
    category: "nails",
    title: "Milk Almond",
    note: "Extensions · gradient white",
    aspect: "square",
  },
  {
    src: "/images/portfolio/makeup-06.jpg",
    category: "makeup",
    title: "Evening Sculpt",
    note: "Soft liner · burgundy mood",
    aspect: "tall",
  },
  {
    src: "/images/portfolio/nails-03.jpg",
    category: "nails",
    title: "Long Almond",
    note: "Extensions · nude pink",
    aspect: "square",
  },
  {
    src: "/images/portfolio/nails-06.jpg",
    category: "nails",
    title: "Shimmer Pearl",
    note: "Natural length · clean cuticle",
    aspect: "square",
  },
];

const filters: { key: Category; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "makeup", label: "Makeup" },
  { key: "brows", label: "Brows" },
  { key: "nails", label: "Nails" },
];

const aspectClass = {
  tall: "aspect-[3/4]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export default function PortfolioGallery() {
  const [active, setActive] = useState<Category>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = active === "all" ? photos : photos.filter((p) => p.category === active);

  useEffect(() => {
    if (lightboxIdx === null) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    }

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, filtered.length]);

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 lg:gap-3 mb-12 lg:mb-16">
        {filters.map((f) => {
          const isActive = active === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`text-[11px] tracking-luxe uppercase px-5 py-3 border transition-all ${
                isActive
                  ? "bg-foreground text-background border-foreground"
                  : "border-line text-muted hover:border-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
        {filtered.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setLightboxIdx(i)}
            className="group block text-left"
            style={{
              animation: "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
              animationDelay: `${(i % 9) * 50}ms`,
            }}
          >
            <div className={`relative overflow-hidden bg-card border border-line ${aspectClass[p.aspect]}`}>
              <Image
                src={p.src}
                alt={p.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />

              {/* Index number top-left */}
              <span className="absolute top-3 left-3 lg:top-4 lg:left-4 text-[10px] tracking-luxe uppercase text-background/80 mix-blend-difference">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Category badge top-right, fades in on hover */}
              <span className="absolute top-3 right-3 lg:top-4 lg:right-4 text-[10px] tracking-luxe uppercase text-background/0 group-hover:text-accent transition-colors duration-500">
                {p.category}
              </span>
            </div>

            {/* Caption below the photo */}
            <div className="mt-3 lg:mt-4 px-1">
              <p className="font-serif text-lg lg:text-xl leading-tight">{p.title}</p>
              <p className="text-[10px] tracking-luxe uppercase text-muted mt-1.5">
                {p.note}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-xs tracking-luxe uppercase text-muted py-20">
          No work in this category yet
        </p>
      )}

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setLightboxIdx(null)}
          style={{ animation: "fadeIn 0.3s ease both" }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            className="absolute top-6 right-6 text-background text-xs tracking-luxe uppercase hover:text-accent transition-colors z-10"
            aria-label="Close"
          >
            Close ×
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
            }}
            className="absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 text-background text-2xl hover:text-accent transition-colors z-10 p-4"
            aria-label="Previous"
          >
            ←
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
            }}
            className="absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 text-background text-2xl hover:text-accent transition-colors z-10 p-4"
            aria-label="Next"
          >
            →
          </button>

          <div
            className="relative w-full h-full max-w-5xl max-h-[82vh] mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].title}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center px-6">
            <p className="font-serif text-xl lg:text-2xl text-background">
              {filtered[lightboxIdx].title}
            </p>
            <p className="text-[10px] tracking-luxe uppercase text-background/60 mt-2">
              {filtered[lightboxIdx].note} · {filtered[lightboxIdx].category}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
