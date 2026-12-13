
"use client";

import { useEffect, useRef, useState } from "react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Story", href: "#story" },
  { name: "Collection", href: "#collection" },
  { name: "Brewing Guide", href: "#brewing" },
  { name: "Contact", href: "#contact" },
];

const coffeeLinks = [
  { name: "Signature Blends", href: "#collection" },
  { name: "Single Origin", href: "#collection" },
  { name: "Dark Roast", href: "#collection" },
  { name: "Light Roast", href: "#collection" },
  { name: "Coffee Accessories", href: "#collection" },
];

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
        <path d="M13.4 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.1H7.5V13h2.7v8h3.2Z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c0-.8 0-1.8.2-2.7l1.3-5.4s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.6 0 1-.6 2.5-.9 3.9-.3 1.2.6 2.1 1.7 2.1 2 0 3.5-2.1 3.5-5.1 0-2.7-1.9-4.5-4.6-4.5-3.1 0-4.9 2.3-4.9 4.7 0 .9.3 1.9.8 2.5.1.2.2.3.1.6l-.3 1.1c-.1.4-.3.5-.7.3-1.4-.7-2.2-2.7-2.2-4.4 0-3.6 2.6-6.9 7.5-6.9 3.9 0 7 2.8 7 6.5 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.3-.6-2.7-1.3l-.8 3c-.3 1-.9 2-1.3 2.7A9.5 9.5 0 1 0 12 2.5Z" />
      </svg>
    ),
  },
];

/* Decorative Waves */

const WAVE_TOP =
  "M0,50 C220,0 440,95 720,45 C1000,-5 1220,85 1440,35";

const WAVE_BOTTOM =
  "M1440,40 C1220,95 1000,0 720,50 C440,100 220,5 0,55";

function WaveTop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className="absolute inset-x-0 -top-[59px] h-[60px] w-full md:-top-[89px] md:h-[90px]"
    >
      <path
        d={`${WAVE_TOP} L1440,90 L0,90 Z`}
        fill="#1c100a"
      />

      <path
        d={WAVE_TOP}
        fill="none"
        stroke="#c87942"
        strokeOpacity=".25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function WaveBottom() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className="absolute inset-x-0 top-[calc(100%-1px)] h-[60px] w-full md:h-[90px]"
    >
      <path
        d={`M0,0 L1440,0 L1440,40 ${WAVE_BOTTOM.slice(
          WAVE_BOTTOM.indexOf("C")
        )} Z`}
        fill="#1c100a"
      />

      <path
        d={WAVE_BOTTOM}
        fill="none"
        stroke="#c87942"
        strokeOpacity=".25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Footer() {
  const [inView, setInView] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    const el = root.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  /* Staggered fade-up reveal */

  const reveal = (i: number) => ({
    className: `min-w-0 transition-all duration-700 ease-out ${
      inView
        ? "translate-y-0 opacity-100"
        : "translate-y-6 opacity-0"
    }`,
    style: { transitionDelay: `${i * 110}ms` },
  });

  return (
    <footer
      ref={root}
      className="relative w-full overflow-hidden bg-[#100905]"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[280px] w-[280px] rounded-full bg-[#c87942]/10 blur-[110px] sm:h-[350px] sm:w-[350px] sm:blur-[130px]" />

      {/* Wavy Main Footer */}
      <div className="relative z-10 mt-16 bg-[#1c100a] pb-5 pt-12 sm:mt-20 sm:pt-16 md:mt-28 md:pb-6 md:pt-20">
        <WaveTop />

        <div className="relative mx-auto w-[90%] max-w-[1440px]">

          {/* Footer Grid */}
          <div className="grid grid-cols-1 gap-10 min-[480px]:grid-cols-2 min-[480px]:gap-x-8 min-[480px]:gap-y-12 lg:grid-cols-[1.25fr_auto_1fr_1fr_1fr] lg:gap-10 xl:gap-12">

            {/* Brand */}
            <div {...reveal(0)}>
              <a
                href="#home"
                aria-label="Phoenix Coffee Company - Home"
                className="group inline-flex max-w-full items-center"
              >
                <img
                  src="/images/logo.png"
                  alt="Phoenix Coffee Company"
                  className="h-[90px] w-[170px] max-w-full object-contain object-left transition-transform duration-500 group-hover:scale-105 sm:h-[110px] sm:w-[210px] lg:h-[130px] lg:w-[250px] xl:h-[150px] xl:w-[300px]"
                />
              </a>

              <p className="mt-4 max-w-[280px] font-serif text-base italic leading-7 text-[#b8a99a] sm:mt-5 sm:text-lg sm:leading-8">
                Remarkable coffee. Extraordinary origins. Every cup tells a story worth remembering.
              </p>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c87942]/50 text-[#e8a36a] transition-all duration-300 hover:-translate-y-1 hover:border-[#c87942] hover:bg-[#c87942] hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Vertical Divider */}
            <div
              aria-hidden="true"
              className="hidden w-px bg-gradient-to-b from-transparent via-[#c87942]/50 to-transparent lg:block"
            />

            {/* Quick Links */}
            <div {...reveal(1)}>
              <h3 className="mb-5 text-[11px] tracking-[2px] text-[#e8a36a] sm:mb-7">
                EXPLORE
              </h3>

              <ul className="space-y-3 sm:space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex min-h-7 items-center gap-2 text-sm text-[#b8a99a] transition-colors duration-300 hover:text-[#e8a36a]"
                    >
                      <span className="h-px w-0 shrink-0 bg-[#c87942] transition-all duration-300 group-hover:w-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coffee Collection */}
            <div {...reveal(2)}>
              <h3 className="mb-5 text-[11px] tracking-[2px] text-[#e8a36a] sm:mb-7">
                OUR COFFEE
              </h3>

              <ul className="space-y-3 sm:space-y-4">
                {coffeeLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex min-h-7 items-center gap-2 text-sm text-[#b8a99a] transition-colors duration-300 hover:text-[#e8a36a]"
                    >
                      <span className="h-px w-0 shrink-0 bg-[#c87942] transition-all duration-300 group-hover:w-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div {...reveal(3)}>
              <h3 className="mb-5 text-[11px] tracking-[2px] text-[#e8a36a] sm:mb-7">
                GET IN TOUCH
              </h3>

              <div className="space-y-5 break-words text-sm text-[#b8a99a]">

                <div>
                  <span className="mb-2 block text-[9px] tracking-[2px] text-[#c87942]">
                    EMAIL
                  </span>

                  <a
                    href="mailto:hello@phoenixcoffee.com"
                    className="break-all transition-colors hover:text-[#e8a36a]"
                  >
                    hello@phoenixcoffee.com
                  </a>
                </div>

                <div>
                  <span className="mb-2 block text-[9px] tracking-[2px] text-[#c87942]">
                    PHONE
                  </span>

                  <a
                    href="tel:+910000000000"
                    className="inline-block transition-colors hover:text-[#e8a36a]"
                  >
                    +91 00000 00000
                  </a>
                </div>

                <div>
                  <span className="mb-2 block text-[9px] tracking-[2px] text-[#c87942]">
                    HOURS
                  </span>

                  <p className="leading-6">
                    Monday – Saturday
                    <br />
                    9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <WaveBottom />
      </div>

      {/* Bottom Bar */}
      <div className="relative mx-auto w-[90%] max-w-[1440px] pt-20 sm:pt-24 md:pt-28">

        {/* Back to Top */}
        <a
          href="#home"
          aria-label="Back to top"
          className="group absolute -top-3 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#c87942]/60 bg-[#100905] text-[#e8a36a] transition-all duration-300 hover:-translate-y-1 hover:bg-[#c87942] hover:text-white sm:-top-4 sm:h-11 sm:w-11 md:-top-6"
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
            ↑
          </span>
        </a>

        <div className="flex flex-col items-center gap-4 border-t border-[#c87942]/15 pb-6 pt-5 text-center sm:flex-row sm:justify-between sm:gap-5 sm:text-left">

          <p className="text-[9px] leading-5 tracking-wide text-[#8e7d6e] sm:text-[10px]">
            © {currentYear ?? "2026"} PHOENIX COFFEE COMPANY. ALL RIGHTS RESERVED.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[9px] text-[#8e7d6e] sm:justify-end sm:gap-6 sm:pr-14 sm:text-[10px]">
            <a
              href="#privacy"
              className="transition-colors hover:text-[#e8a36a]"
            >
              PRIVACY POLICY
            </a>

            <a
              href="#terms"
              className="transition-colors hover:text-[#e8a36a]"
            >
              TERMS & CONDITIONS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
