
"use client";

import Image from "next/image";
import Link from "next/link";

export default function SignatureBlend() {
  return (
    <section
      id="signature-blend"
      className="overflow-hidden bg-[#f6eee4] text-[#1c100a]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24 lg:px-16">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#a65e32] sm:text-xs">
              Discover the Phoenix Difference
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
              A Blend Beyond
              <br />
              <span className="italic text-[#a65e32]">
                Ordinary.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#78675a]">
            Thoughtfully blended coffee, made for the moments
            that deserve something special.
          </p>
        </div>

        {/* Main Editorial Card */}
        <div className="grid overflow-hidden bg-[#21130c] lg:grid-cols-2">

          {/* Image - Full Image Visible */}
          <div className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#100905] sm:min-h-[360px] lg:min-h-[650px]">
            <Image
              src="/images/signature-blend.png"
              alt="Phoenix Signature Blend coffee bag and latte"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center px-7 py-14 text-[#f6eee4] sm:px-12 sm:py-16 lg:px-16 xl:px-20">

            <p className="text-[10px] uppercase tracking-[0.4em] text-[#c87942] sm:text-xs">
              No. 01 — House Blend
            </p>

            <h3 className="mt-6 font-serif text-5xl leading-[1.1] sm:text-6xl">
              Signature
              <br />
              <span className="italic text-[#c87942]">
                Blend
              </span>
            </h3>

            <div className="my-7 h-px w-16 bg-[#c87942]" />

            <p className="max-w-md text-sm leading-8 text-[#b8a99a] sm:text-base">
              A perfectly balanced coffee with rich aroma,
              smooth body, and a harmonious blend of bold
              and subtle notes. Every sip brings warmth,
              depth, and a little moment of luxury.
            </p>

            {/* Coffee Profile */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-y border-white/15 py-6">

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#c87942] sm:text-[10px]">
                  Flavour
                </p>
                <p className="mt-2 font-serif text-base sm:text-lg">
                  Balanced
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#c87942] sm:text-[10px]">
                  Body
                </p>
                <p className="mt-2 font-serif text-base sm:text-lg">
                  Smooth
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#c87942] sm:text-[10px]">
                  Aroma
                </p>
                <p className="mt-2 font-serif text-base sm:text-lg">
                  Rich
                </p>
              </div>

            </div>

            {/* CTA Button */}
            <Link
              href="/collection"
              className="group mt-9 flex w-fit items-center gap-6 border-b border-[#c87942] pb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f6eee4] transition-colors hover:text-[#e8a36a] sm:text-xs"
            >
              Discover Our Blend

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            {/* Footer Text */}
            <p className="mt-12 text-[9px] uppercase tracking-[0.35em] text-[#b8a99a]/50">
              Crafted with passion · Phoenix Coffee Company
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
