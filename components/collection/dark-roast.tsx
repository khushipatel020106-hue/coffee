
"use client";

import Image from "next/image";
import Link from "next/link";

export default function DarkRoast() {
  return (
    <section
      id="dark-roast"
      className="relative overflow-hidden bg-[#100905] text-[#f6eee4]"
    >
      <div className="mx-auto grid min-h-[650px] max-w-[1440px] grid-cols-1 items-center lg:min-h-[720px] lg:grid-cols-2">

        {/* Text Content */}
        <div className="relative z-10 order-1 px-6 py-20 sm:px-10 md:px-16 lg:order-1 lg:py-24 lg:pl-20 lg:pr-8">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.45em] text-[#c87942] sm:text-xs">
            The Phoenix Collection
          </p>

          <h2 className="font-serif text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
            Dark
            <br />
            <span className="italic text-[#c87942]">Roast.</span>
          </h2>

          <p className="mt-6 text-sm font-medium tracking-[0.2em] text-[#e8a36a] sm:text-base">
            BOLD. RICH. INTENSE.
          </p>

          <p className="mt-6 max-w-md text-sm leading-7 text-[#b8a99a] sm:text-base sm:leading-8">
            Crafted for those who appreciate depth and character.
            Our Dark Roast delivers a powerful coffee experience
            with deep roasted notes and a beautifully bold finish.
          </p>

          {/* Coffee Details */}
          <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-y border-[#ffffff20] py-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#c87942]">
                Flavor
              </p>
              <p className="mt-2 text-sm text-[#f6eee4] sm:text-base">
                Smoky
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#c87942]">
                Body
              </p>
              <p className="mt-2 text-sm text-[#f6eee4] sm:text-base">
                Full
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#c87942]">
                Acidity
              </p>
              <p className="mt-2 text-sm text-[#f6eee4] sm:text-base">
                Low
              </p>
            </div>
          </div>

          <Link
            href="/collection"
            className="group mt-9 inline-flex items-center gap-5 border border-[#c87942] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f6eee4] transition-all duration-300 hover:bg-[#c87942] hover:text-[#100905] sm:text-xs"
          >
            Explore Dark Roast
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

        {/* Coffee Image */}
        <div className="relative order-2 h-[360px] overflow-hidden sm:h-[480px] lg:order-2 lg:h-full lg:min-h-[720px]">
          <Image
            src="/images/dark-roast.png"
            alt="Phoenix Coffee Company dark roast coffee"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[85%_center] transition-transform duration-1000 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#100905]/20 lg:via-transparent lg:to-transparent" />
        </div>
      </div>

      {/* Decorative Detail */}
      <div className="pointer-events-none absolute bottom-7 right-8 hidden text-[10px] uppercase tracking-[0.4em] text-[#c87942]/60 lg:block">
        Phoenix Coffee Company
      </div>
    </section>
  );
}
