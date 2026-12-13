
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function CollectionHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-[680px] items-center justify-center overflow-hidden bg-[#100905] px-4 py-24 text-center text-[#f6eee4] min-[480px]:min-h-[720px] min-[480px]:px-6 sm:min-h-[80vh] sm:px-8 lg:min-h-[85vh]">

      {/* Background Image */}
      <Image
        src="/images/collection.png"
        alt="Phoenix Coffee Company coffee collection"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center transition-transform duration-[2000ms] ease-out scale-100"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#100905]/65" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#100905]/30 via-transparent to-[#100905]" />

      {/* Additional Side Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100905]/30 via-transparent to-[#100905]/30" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl">

        {/* Small Label */}
        <p
          className={`mb-4 text-[9px] font-semibold tracking-[0.25em] text-[#c87942] transition-all duration-1000 ease-out min-[480px]:mb-5 min-[480px]:text-[10px] min-[480px]:tracking-[0.35em] sm:text-xs ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          THE PHOENIX COLLECTION
        </p>

        {/* Main Heading */}
        <h1
          className={`font-serif text-4xl leading-[1.15] transition-all delay-200 duration-[1200ms] ease-out min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          Discover Our

          <span className="mt-2 block overflow-hidden italic text-[#e8a36a]">
            <span
              className={`inline-block transition-all delay-500 duration-[1400ms] ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
            >
              World of Coffee.
            </span>
          </span>
        </h1>

        {/* Description */}
        <p
          className={`mx-auto mt-5 max-w-xl text-xs leading-6 text-[#e0d0bf] transition-all delay-700 duration-1000 ease-out min-[480px]:mt-6 min-[480px]:text-sm min-[480px]:leading-7 sm:max-w-2xl sm:text-base sm:leading-8 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          From bold and intense roasts to smooth signature blends
          and distinctive single origins, discover coffee crafted
          to make every moment extraordinary.
        </p>

        {/* Explore Button */}
        <div
          className={`mt-7 transition-all delay-1000 duration-1000 ease-out min-[480px]:mt-9 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="#dark-roast"
            className="group inline-flex items-center justify-center gap-3 border border-[#c87942] px-5 py-3.5 text-[9px] font-medium tracking-[0.15em] text-[#e8a36a] transition-all duration-300 hover:bg-[#c87942] hover:text-[#100905] min-[400px]:gap-4 min-[400px]:px-7 min-[400px]:text-[10px] sm:px-9 sm:py-4 sm:text-[10px]"
          >
            EXPLORE COLLECTION

            <span className="text-base transition-transform duration-300 group-hover:translate-x-2 min-[480px]:text-lg">
              →
            </span>
          </a>
        </div>

        {/* Bottom Decoration */}
        <div
          className={`mx-auto mt-9 h-10 w-px bg-gradient-to-b from-[#c87942] to-transparent transition-all delay-[1200ms] duration-1000 sm:mt-12 sm:h-12 ${
            isVisible
              ? "scale-y-100 opacity-100"
              : "scale-y-0 opacity-0"
          }`}
        />

      </div>

      {/* Bottom Gradient */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#100905] to-transparent sm:h-32" />

    </section>
  );
}
