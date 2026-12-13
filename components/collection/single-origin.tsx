
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function SingleOrigin() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="single-origin"
      className="overflow-hidden bg-[#100905] text-[#f6eee4]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[720px] lg:grid-cols-2">

        {/* LEFT - IMAGE */}
        <div
          className={`relative min-h-[350px] overflow-hidden sm:min-h-[480px] lg:min-h-[720px] ${
            visible ? "origin-visible" : "origin-hidden"
          }`}
        >
          <Image
            src="/images/single-origin.png"
            alt="Single origin coffee plantation with coffee cherries and roasted beans"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="origin-image object-cover object-[90%_center]"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/50 via-transparent to-[#100905]/10 lg:bg-gradient-to-r lg:from-transparent lg:to-[#100905]/30" />

          {/* Image Label */}
          <div className="absolute bottom-7 left-6 border border-[#e8a36a]/60 bg-[#100905]/60 px-5 py-3 backdrop-blur-sm sm:bottom-10 sm:left-10">
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#e8a36a]">
              Phoenix Coffee Company
            </p>
            <p className="mt-1 font-serif text-xl text-[#f6eee4]">
              From the Origin
            </p>
          </div>
        </div>

        {/* RIGHT - CONTENT */}
        <div
          className={`relative flex flex-col justify-center px-6 py-16 sm:px-12 sm:py-20 lg:px-14 xl:px-20 ${
            visible ? "content-visible" : "content-hidden"
          }`}
        >
          {/* Decorative Circle */}
          <div className="pointer-events-none absolute right-8 top-10 h-32 w-32 rounded-full border border-[#c87942]/10 sm:right-12 sm:top-14 sm:h-48 sm:w-48" />

          {/* Eyebrow */}
          <p className="relative flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#c87942] sm:text-xs">
            <span className="h-px w-8 bg-[#c87942]" />
            The Phoenix Collection
          </p>

          {/* Heading */}
          <h2 className="relative mt-7 font-serif text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
            Single
            <br />
            <span className="italic text-[#c87942]">
              Origin.
            </span>
          </h2>

          <p className="mt-5 font-serif text-xl italic text-[#e8a36a] sm:text-2xl">
            Coffee from Distinct Regions.
          </p>

          {/* Description */}
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#b8a99a] sm:text-base sm:leading-8">
            Unique coffees sourced from specific regions,
            showcasing the natural flavors, climate, and
            character of their origin. Every cup tells a
            story of the land where it begins.
          </p>

          {/* Features */}
          <div className="mt-9 grid grid-cols-3 border-y border-white/15 py-6">

            <div className="origin-feature pr-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c87942] text-xl text-[#e8a36a] sm:h-14 sm:w-14 sm:text-2xl">
                ⛰
              </div>
              <p className="mt-3 text-[9px] uppercase leading-5 tracking-[0.12em] text-[#f6eee4] sm:text-[11px] sm:tracking-[0.18em]">
                Region
                <br />
                Specific
              </p>
            </div>

            <div className="origin-feature border-l border-white/15 px-3 sm:px-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c87942] text-xl text-[#e8a36a] sm:h-14 sm:w-14 sm:text-2xl">
                ❧
              </div>
              <p className="mt-3 text-[9px] uppercase leading-5 tracking-[0.12em] text-[#f6eee4] sm:text-[11px] sm:tracking-[0.18em]">
                Unique
                <br />
                Flavours
              </p>
            </div>

            <div className="origin-feature border-l border-white/15 pl-3 sm:pl-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c87942] text-xl text-[#e8a36a] sm:h-14 sm:w-14 sm:text-2xl">
                ◉
              </div>
              <p className="mt-3 text-[9px] uppercase leading-5 tracking-[0.12em] text-[#f6eee4] sm:text-[11px] sm:tracking-[0.18em]">
                Traceable
                <br />
                Sourcing
              </p>
            </div>

          </div>

          {/* CTA */}
          <Link
            href="/collection"
            className="group mt-9 flex w-fit items-center gap-5 border border-[#c87942] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6eee4] transition-all duration-300 hover:bg-[#c87942] hover:text-[#100905] sm:px-8 sm:text-xs"
          >
            Explore Single Origin

            <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>

          {/* Bottom Text */}
          <p className="mt-10 text-[9px] uppercase tracking-[0.35em] text-[#b8a99a]/50">
            Pure Origins · Exceptional Coffee
          </p>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        .origin-hidden {
          opacity: 0;
          transform: translateX(-35px);
        }

        .origin-visible {
          opacity: 1;
          transform: translateX(0);
          transition: opacity 1s ease, transform 1s ease;
        }

        .content-hidden {
          opacity: 0;
          transform: translateX(35px);
        }

        .content-visible {
          opacity: 1;
          transform: translateX(0);
          transition: opacity 0.9s ease 0.2s,
            transform 0.9s ease 0.2s;
        }

        .origin-image {
          transition: transform 1.4s ease;
        }

        .origin-visible:hover .origin-image {
          transform: scale(1.06);
        }

        .origin-feature {
          opacity: 0;
          transform: translateY(15px);
        }

        .content-visible .origin-feature {
          animation: featureReveal 0.7s ease forwards;
        }

        .content-visible .origin-feature:nth-child(1) {
          animation-delay: 0.5s;
        }

        .content-visible .origin-feature:nth-child(2) {
          animation-delay: 0.7s;
        }

        .content-visible .origin-feature:nth-child(3) {
          animation-delay: 0.9s;
        }

        @keyframes featureReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .origin-hidden,
          .content-hidden {
            opacity: 1;
            transform: none;
          }

          .origin-visible,
          .content-visible {
            transition: none;
          }

          .content-visible .origin-feature {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
