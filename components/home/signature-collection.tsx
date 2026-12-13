
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const collections = [
  {
    number: "01",
    name: "Dark Roast",
    subtitle: "Bold & Intense",
    description:
      "A deep, rich coffee experience for those who love a stronger flavour.",
  },
  {
    number: "02",
    name: "Signature Blend",
    subtitle: "Rich & Balanced",
    description:
      "Our signature combination, crafted for a smooth and memorable cup.",
  },
  {
    number: "03",
    name: "Single Origin",
    subtitle: "Pure & Distinct",
    description:
      "Distinctive coffee character with a flavour worth discovering.",
  },
];

export default function SignatureCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="relative overflow-hidden bg-[#100905] px-4 py-16 text-[#f6eee4] min-[480px]:px-6 sm:py-20 md:px-8 md:py-24 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-64 w-64 rounded-full bg-[#c87942]/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-64 w-64 rounded-full bg-[#8b451f]/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-1000 ease-out sm:mb-14 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-[#c87942] min-[480px]:mb-4 min-[480px]:text-[11px] min-[480px]:tracking-[0.35em]">
            THE PHOENIX SELECTION
          </p>

          <h2 className="font-serif text-3xl leading-tight min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
            Discover Our
            <span className="block italic text-[#e8a36a]">
              Signature Collection.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-[#b8a99a] min-[480px]:mt-6 min-[480px]:text-sm min-[480px]:leading-7 sm:text-base">
            Every blend has its own character. Explore our carefully
            crafted collection and discover the coffee that speaks
            to your taste.
          </p>

          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#c87942] to-transparent min-[480px]:mt-7 min-[480px]:w-20" />
        </div>

        {/* Main Collection Image */}
        <div
          className={`group relative overflow-hidden rounded-[18px] border border-[#c87942]/30 shadow-[0_25px_80px_rgba(0,0,0,0.45)] transition-all duration-[1200ms] ease-out min-[480px]:rounded-[24px] ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0 sm:-translate-x-16"
          }`}
        >
          <div className="relative aspect-[4/5] min-h-[380px] w-full overflow-hidden min-[480px]:aspect-[5/4] min-[480px]:min-h-[400px] sm:aspect-[16/8] sm:min-h-0 lg:aspect-[16/7]">

            {/* Phoenix Signature Collection Image */}
            <Image
              src="/images/collection.png"
              alt="Phoenix Coffee Company Dark Roast, Signature Blend and Single Origin collection"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.04]"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/95 via-[#100905]/35 to-[#100905]/5" />

            <div className="absolute inset-0 bg-gradient-to-r from-[#100905]/40 via-transparent to-transparent" />

            {/* Image Text */}
            <div className="absolute bottom-0 left-0 w-full max-w-xl p-4 min-[400px]:p-5 min-[480px]:p-6 sm:p-10 lg:p-14">
              <p className="mb-2 text-[9px] tracking-[0.2em] text-[#e8a36a] min-[480px]:mb-3 min-[480px]:text-[10px] sm:text-xs sm:tracking-[0.3em]">
                CRAFTED FOR COFFEE LOVERS
              </p>

              <h3 className="font-serif text-2xl leading-tight text-[#fff4e8] min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                Find Your Perfect
                <span className="block italic text-[#e8a36a]">
                  Coffee Moment.
                </span>
              </h3>

              <p className="mt-3 max-w-md text-[11px] leading-5 text-[#e2d2c1] min-[480px]:mt-4 min-[480px]:text-xs min-[480px]:leading-6 sm:text-sm">
                From bold and intense to smooth and balanced,
                there is a Phoenix blend for every coffee moment.
              </p>

              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-3 border-b border-[#c87942] pb-2 text-[9px] tracking-[0.15em] text-[#e8a36a] transition-all duration-300 hover:gap-5 hover:text-[#fff4e8] min-[480px]:mt-6 min-[480px]:gap-4 min-[480px]:text-[10px] min-[480px]:tracking-[0.2em]"
              >
                DISCOVER PHOENIX
                <span className="text-base min-[480px]:text-lg">→</span>
              </a>
            </div>

            {/* Image corner label */}
            <div className="absolute right-5 top-5 hidden rounded-full border border-[#e8a36a]/40 bg-[#100905]/50 px-4 py-2 backdrop-blur-md sm:block">
              <span className="text-[9px] tracking-[0.2em] text-[#e8a36a]">
                PHOENIX COFFEE COMPANY
              </span>
            </div>
          </div>
        </div>

        {/* Collection Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:mt-10 min-[480px]:grid-cols-2 min-[480px]:gap-5 lg:mt-12 lg:grid-cols-3">
          {collections.map((item, index) => (
            <div
              key={item.number}
              style={{ transitionDelay: `${index * 150}ms` }}
              className={`group relative overflow-hidden rounded-xl border border-[#c87942]/20 bg-gradient-to-br from-[#2b190f] to-[#160d08] p-5 transition-all duration-1000 ease-out hover:-translate-y-2 hover:border-[#c87942]/60 hover:shadow-[0_15px_40px_rgba(200,121,66,0.10)] min-[480px]:rounded-2xl min-[480px]:p-6 sm:p-7 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
            >
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#c87942]/10 blur-[50px] transition-all duration-500 group-hover:bg-[#c87942]/20" />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between min-[480px]:mb-6">
                  <span className="font-serif text-sm text-[#c87942]">
                    {item.number}
                  </span>

                  <span className="h-px w-10 bg-[#c87942]/40 transition-all duration-500 group-hover:w-20 min-[480px]:w-12" />
                </div>

                <h3 className="font-serif text-xl text-[#f6eee4] transition-colors duration-300 group-hover:text-[#e8a36a] min-[480px]:text-2xl">
                  {item.name}
                </h3>

                <p className="mt-2 text-[9px] tracking-[0.15em] text-[#c87942] min-[480px]:text-[10px] min-[480px]:tracking-[0.2em]">
                  {item.subtitle.toUpperCase()}
                </p>

                <p className="mt-4 text-xs leading-6 text-[#b8a99a] min-[480px]:mt-5 min-[480px]:text-sm min-[480px]:leading-7">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#c87942]/20 pt-4 min-[480px]:mt-7 min-[480px]:pt-5">
                  <span className="text-[8px] tracking-[0.15em] text-[#8e7d6e] min-[480px]:text-[9px] min-[480px]:tracking-[0.2em]">
                    PHOENIX COLLECTION
                  </span>

                  <span className="text-xl text-[#e8a36a] transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Text */}
        <div
          className={`mt-10 text-center transition-all delay-500 duration-1000 sm:mt-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="font-serif text-base italic text-[#b8a99a] min-[480px]:text-lg sm:text-xl">
            "Not just coffee. A moment worth remembering."
          </p>
        </div>
      </div>
    </section>
  );
}
