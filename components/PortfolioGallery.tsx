"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Category = "all" | "makeup" | "brows" | "nails";

type Photo = {
  src: string;
  category: Exclude<Category, "all">;
  alt: string;
  aspect: "tall" | "portrait" | "square";
};

const photos: Photo[] = [
  { src: "/images/portfolio/makeup-07.jpg", category: "makeup", alt: "Fantasy editorial makeup — competition work", aspect: "tall" },
  { src: "/images/portfolio/makeup-08.jpg", category: "makeup", alt: "Editorial glam with black lace detail", aspect: "portrait" },
  { src: "/images/portfolio/makeup-01.jpg", category: "makeup", alt: "Soft smoky eye, neutral lip", aspect: "portrait" },
  { src: "/images/portfolio/nails-01.jpg", category: "nails", alt: "Russian manicure — shimmer nude", aspect: "square" },
  { src: "/images/portfolio/makeup-02.jpg", category: "makeup", alt: "Editorial portrait with soft glam", aspect: "portrait" },
  { src: "/images/portfolio/nails-05.jpg", category: "nails", alt: "Classic French manicure — two hands", aspect: "square" },
  { src: "/images/portfolio/brows-01.jpg", category: "brows", alt: "Brow shaping — perfected architecture", aspect: "tall" },
  { src: "/images/portfolio/makeup-03.jpg", category: "makeup", alt: "Glowy bridal-inspired finish", aspect: "portrait" },
  { src: "/images/portfolio/nails-02.jpg", category: "nails", alt: "Pink French manicure", aspect: "square" },
  { src: "/images/portfolio/makeup-04.jpg", category: "makeup", alt: "Editorial — high-fashion brow & lash", aspect: "portrait" },
  { src: "/images/portfolio/nails-04.jpg", category: "nails", alt: "Shimmer French — bridal nails", aspect: "square" },
  { src: "/images/portfolio/makeup-05.jpg", category: "makeup", alt: "Natural skin & glow", aspect: "portrait" },
  { src: "/images/portfolio/nails-07.jpg", category: "nails", alt: "Almond extensions — milky white", aspect: "square" },
  { src: "/images/portfolio/makeup-06.jpg", category: "makeup", alt: "Evening glam — lifted eyeliner", aspect: "tall" },
  { src: "/images/portfolio/nails-03.jpg", category: "nails", alt: "Long almond — nude pink", aspect: "square" },
  { src: "/images/portfolio/nails-06.jpg", category: "nails", alt: "Shimmer pearl nude", aspect: "square" },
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

  const counts = {
    all: photos.length,
    makeup: photos.filter((p) => p.category === "makeup").length,
    brows: photos.filter((p) => p.category === "brows").length,
    nails: photos.filter((p) => p.category === "nails").length,
  };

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
              {f.label} <span className="opacity-60 ml-1">· {counts[f.key]}</span>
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
            className={`group relative overflow-hidden bg-card border border-line ${aspectClass[p.aspect]}`}
            style={{
              animation: "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
              animationDelay: `${(i % 9) * 50}ms`,
            }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-colors duration-500" />
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-[10px] tracking-luxe uppercase text-background mix-blend-difference">
                {p.category}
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
          className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-300"
          onClick={() => setLightboxIdx(null)}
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
            className="relative w-full h-full max-w-5xl max-h-[88vh] mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-luxe uppercase text-background/70">
            {lightboxIdx + 1} / {filtered.length} · {filtered[lightboxIdx].category}
          </p>
        </div>
      )}
    </>
  );
}
