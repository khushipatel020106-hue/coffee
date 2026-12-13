
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const coffees = [
  {
    number: "01",
    name: "Dark Roast",
    description: "Bold · Intense · Rich",
    image: "/images/dark-roast.png",
    href: "#dark-roast",
  },
  {
    number: "02",
    name: "Signature Blend",
    description: "Balanced · Smooth · Aromatic",
    image: "/images/signature-blend.png",
    href: "#signature-blend",
  },
  {
    number: "03",
    name: "Single Origin",
    description: "Distinct · Authentic · Traceable",
    image: "/images/single-origin.png",
    href: "#single-origin",
  },
];

export default function CoffeeCollectionShowcase() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="coffee-collection"
      className="relative overflow-hidden bg-[#100905] px-5 py-20 text-[#f6eee4] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#c87942]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#351c10]/50 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1350px]">

        {/* Section Heading */}
        <div
          className={`mb-12 text-center sm:mb-16 ${
            visible ? "show-content" : "hide-content"
          }`}
        >
          <p className="flex items-center justify-center gap-4 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#c87942] sm:text-xs">
            <span className="h-px w-8 bg-[#c87942]" />
            The Phoenix Collection
            <span className="h-px w-8 bg-[#c87942]" />
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            Explore Our{" "}
            <span className="italic text-[#c87942]">
              Collection
            </span>
          </h2>

          <p className="mt-4 font-serif text-base italic text-[#b8a99a] sm:text-xl">
            Three unique blends, crafted for every coffee lover.
          </p>
        </div>

        {/* Coffee Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">

          {coffees.map((coffee, index) => (
            <Link
              href={coffee.href}
              key={coffee.number}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c87942]/50 bg-[#1c100a] transition-all duration-700 hover:-translate-y-2 hover:border-[#e8a36a] hover:shadow-[0_20px_50px_rgba(200,121,66,0.15)] ${
                visible ? "show-card" : "hide-card"
              }`}
            >
              {/* Complete Banner Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#100905]">
                <Image
                  src={coffee.image}
                  alt={`${coffee.name} coffee collection`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col items-center px-4 pb-7 pt-7 text-center sm:px-5 sm:pb-9">

                <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#c87942]">
                  Coffee Collection {coffee.number}
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-tight text-[#f6eee4] sm:text-3xl">
                  {coffee.name}
                </h3>

                <p className="mt-3 text-[10px] tracking-[0.12em] text-[#c87942] sm:text-xs sm:tracking-[0.15em]">
                  {coffee.description}
                </p>

                {/* Arrow Button */}
                <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-full border border-[#c87942] text-xl text-[#e8a36a] transition-all duration-300 group-hover:bg-[#c87942] group-hover:text-[#100905]">
                  →
                </div>
              </div>
            </Link>
          ))}

        </div>

        {/* Browse All Button */}
        <div
          className={`mt-12 flex justify-center sm:mt-16 ${
            visible ? "show-content" : "hide-content"
          }`}
        >
          <Link
            href="/collection"
            className="group flex items-center gap-5 border border-[#c87942] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f6eee4] transition-all duration-300 hover:bg-[#c87942] hover:text-[#100905] sm:px-10 sm:text-xs"
          >
            Browse All Coffees

            <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

      </div>

      {/* Animations */}
      <style jsx>{`
        .hide-content,
        .hide-card {
          opacity: 0;
          transform: translateY(30px);
        }

        .show-content {
          opacity: 1;
          transform: translateY(0);
          transition:
            opacity 0.8s ease,
            transform 0.8s ease;
        }

        .show-card {
          opacity: 1;
          transform: translateY(0);
          transition:
            opacity 0.8s ease,
            transform 0.8s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .hide-content,
          .hide-card {
            opacity: 1;
            transform: none;
          }

          .show-content,
          .show-card {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
