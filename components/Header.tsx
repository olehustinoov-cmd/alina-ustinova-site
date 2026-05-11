"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onDarkHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "bg-background/90 backdrop-blur-md border-b border-line text-foreground"
            : onDarkHero
            ? "bg-transparent border-b border-transparent text-background"
            : "bg-transparent border-b border-transparent text-foreground"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-2xl tracking-tight hover:opacity-80"
            onClick={() => setOpen(false)}
          >
            {site.shortName}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="group flex items-center gap-3 text-[12px] tracking-luxe uppercase hover:text-accent"
            aria-label="Toggle menu"
          >
            <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
            <span className="relative w-7 h-3 flex flex-col justify-between">
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        className="menu-overlay fixed inset-0 z-40 bg-foreground"
        data-open={open}
      >
        <div className="h-full flex flex-col justify-center px-6 lg:px-20 pt-24">
          <nav className="grid lg:grid-cols-2 gap-y-2 lg:gap-y-4 max-w-6xl">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="menu-link group block py-3 lg:py-4"
                style={{ ["--menu-delay" as string]: `${150 + i * 50}ms` }}
              >
                <span className="flex items-baseline gap-4 lg:gap-6">
                  <span className="text-[10px] tracking-luxe uppercase text-background/40">
                    0{i + 1}
                  </span>
                  <span className="font-serif text-4xl lg:text-6xl text-background font-light group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          <div
            className="menu-foot mt-12 lg:mt-20 pt-10 border-t border-background/15 max-w-6xl flex flex-col lg:flex-row justify-between gap-6"
          >
            <div className="space-y-1 text-background/70">
              <a
                href={site.phoneHref}
                className="block hover:text-background"
              >
                {site.phone}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-background"
              >
                @{site.instagram}
              </a>
            </div>
            <p className="text-xs tracking-luxe uppercase text-background/50">
              {site.location} · By Appointment
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
