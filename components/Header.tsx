
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Collection", href: "/collection" },
  { name: "Our Story", href: "/our-story" },
  { name: "Brewing", href: "/brewing" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  // Scroll effect
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Active navigation section / page
  useEffect(() => {
    const updateActivePage = () => {
      const path = window.location.pathname;

      if (path === "/") {
        setActiveId("home");
      } else {
        setActiveId(path.replace(/^\/|\/$/g, ""));
      }
    };

    updateActivePage();

    // Observe homepage sections only
    if (window.location.pathname !== "/") return;

    const sections = navLinks
      .filter((link) => link.href.startsWith("#"))
      .map((link) =>
        document.getElementById(link.href.slice(1))
      )
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu with Escape or desktop resize
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const onChange = () => {
      if (mediaQuery.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    mediaQuery.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("keydown", onKey);
      mediaQuery.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] border-b transition-[height,background-color,border-color] duration-500 ${
        solid
          ? "h-[88px] border-copper/20 bg-espresso/95 backdrop-blur-xl"
          : "h-[88px] border-transparent md:h-[110px]"
      }`}
    >
      <div className="mx-auto flex h-full w-[90%] max-w-[1440px] items-center justify-between">

        {/* PHOENIX LOGO */}
        <Link
          href="/"
          aria-label="Phoenix Coffee Company - Home"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center"
        >
          <img
            src="/images/logo.png"
            alt="Phoenix Coffee Company"
            className="h-[76px] w-[145px] object-contain transition-transform duration-500 group-hover:scale-105 sm:h-[88px] sm:w-[165px] md:h-[100px] md:w-[190px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-[42px]"
        >
          {navLinks.map((link) => {
            const active =
              activeId ===
              (link.href === "/"
                ? "home"
                : link.href.slice(1));

            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-[11px] uppercase tracking-[1.8px] transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-copper after:transition-[width] after:duration-300 hover:text-amber ${
                  active
                    ? "text-amber after:w-full"
                    : "text-cream after:w-0 hover:after:w-full"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* HEADER ACTIONS */}
        <div className="flex items-center gap-5">

          {/* Shop Button */}
          <Link
            href="/collection"
            className="group hidden items-center border border-copper/65 px-[19px] py-3 text-[10px] uppercase tracking-[1.5px] transition-all duration-300 hover:bg-copper hover:text-white lg:inline-flex"
          >
            Shop Coffee

            <span className="ml-[9px] text-amber transition-colors group-hover:text-white">
              ↗
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="flex h-[42px] w-[42px] flex-col items-center justify-center gap-[6px] border border-copper/50 transition-colors hover:border-copper md:hidden"
          >
            <span
              className={`h-px w-[18px] bg-cream transition-transform duration-300 ${
                menuOpen
                  ? "translate-y-[3.5px] rotate-45"
                  : ""
              }`}
            />

            <span
              className={`h-px w-[18px] bg-cream transition-transform duration-300 ${
                menuOpen
                  ? "-translate-y-[3.5px] -rotate-45"
                  : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-copper/20 bg-espresso/95 px-[7%] backdrop-blur-xl transition-[max-height,opacity,visibility,padding] duration-500 md:hidden ${
          menuOpen
            ? "visible max-h-[460px] py-4 opacity-100"
            : "invisible max-h-0 py-0 opacity-0"
        }`}
      >
        {navLinks.map((link, index) => {
          const active =
            activeId ===
            (link.href === "/"
              ? "home"
              : link.href.slice(1));

          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen
                  ? `${index * 70}ms`
                  : "0ms",
              }}
              className={`flex min-h-[65px] items-center gap-[17px] border-b border-white/10 font-serif text-[22px] transition-[opacity,transform,color] duration-[350ms] last:border-b-0 ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              } ${
                active ? "text-amber" : "text-cream"
              }`}
            >
              <span className="font-sans text-[9px] text-copper">
                0{index + 1}
              </span>

              {link.name}

              <span className="ml-auto text-[15px] text-amber">
                ↗
              </span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
