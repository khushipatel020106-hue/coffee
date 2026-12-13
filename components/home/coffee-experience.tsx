
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const brewingSteps = [
  {
    number: "01",
    title: "Select",
    description: "Choose carefully selected coffee beans.",
  },
  {
    number: "02",
    title: "Grind",
    description: "Grind fresh to unlock rich aromas.",
  },
  {
    number: "03",
    title: "Brew",
    description: "Experience the art of perfect brewing.",
  },
  {
    number: "04",
    title: "Enjoy",
    description: "Savour every sip of exceptional coffee.",
  },
];

export default function CoffeeExperience() {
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
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="brewing"
      className="relative isolate overflow-hidden bg-[#1c100a] px-4 py-16 text-[#f6eee4] sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-72 w-72 rounded-full bg-[#c87942]/10 blur-[120px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#8b451f]/15 blur-[120px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          className={`mb-10 text-center transition-all duration-1000 ease-out sm:mb-14 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#c87942] sm:mb-4 sm:text-[11px] sm:tracking-[0.35em]">
            THE ART OF BREWING
          </p>

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Experience the Art of
            <span className="block italic text-[#e8a36a]">
              Exceptional Coffee.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-xs leading-7 text-[#b8a99a] sm:mt-6 sm:text-sm md:text-base">
            Great coffee is more than a drink. It is a beautiful
            experience created through passion, patience, and
            the perfect brewing process.
          </p>

          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#c87942] to-transparent sm:mt-7 sm:w-20" />
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left: Coffee Experience Image */}
          <div
            className={`group relative mx-auto w-full max-w-[600px] transition-all duration-[1200ms] ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-24 opacity-0"
            }`}
          >
            <div className="absolute -inset-2 rounded-[24px] border border-[#c87942]/25 sm:-inset-3 sm:rounded-[30px]" />

            <div className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-[20px] sm:aspect-[5/4] sm:rounded-[24px] lg:aspect-[4/5]">

              <Image
                src="/images/experience.png"
                alt="Phoenix Coffee Company pour-over brewing experience"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/80 via-transparent to-[#100905]/10" />

              {/* Image Label */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">
                <p className="text-[9px] tracking-[0.25em] text-[#e8a36a] sm:text-[10px] sm:tracking-[0.3em]">
                  PHOENIX COFFEE EXPERIENCE
                </p>

                <h3 className="mt-2 font-serif text-2xl italic text-[#fff4e8] sm:mt-3 sm:text-4xl">
                  Crafted with passion.
                </h3>

                <div className="mt-4 h-px w-12 bg-[#c87942] sm:mt-5 sm:w-16" />
              </div>
            </div>
          </div>

          {/* Right: Experience Content */}
          <div
            className={`min-w-0 transition-all delay-200 duration-[1200ms] ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-24 opacity-0"
            }`}
          >
            <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-[#c87942] sm:mb-4 sm:text-[11px] sm:tracking-[0.3em]">
              FROM BEAN TO CUP
            </p>

            <h3 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Every Detail
              <span className="block italic text-[#e8a36a]">
                Makes a Difference.
              </span>
            </h3>

            <p className="mt-5 text-sm leading-7 text-[#b8a99a] sm:mt-6 sm:leading-8 md:text-base">
              At Phoenix Coffee Company, we believe the perfect cup
              begins long before the first sip. From choosing quality
              beans to the final pour, every step contributes to
              creating a remarkable coffee experience.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#b8a99a] sm:leading-8 md:text-base">
              Discover the beauty of coffee preparation and enjoy
              the aroma, flavour, and warmth that make every cup
              something special.
            </p>

            {/* Brewing Steps */}
            <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:mt-9 sm:gap-4">
              {brewingSteps.map((step, index) => (
                <div
                  key={step.number}
                  style={{
                    transitionDelay: `${350 + index * 130}ms`,
                  }}
                  className={`group min-w-0 rounded-xl border border-[#c87942]/20 bg-[#2b190f]/60 p-4 transition-all duration-700 hover:-translate-y-1 hover:border-[#c87942]/60 hover:bg-[#351e12] sm:p-5 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm text-[#c87942]">
                      {step.number}
                    </span>

                    <span className="h-px w-10 bg-[#c87942]/40 transition-all duration-300 group-hover:w-16" />
                  </div>

                  <h4 className="mt-3 font-serif text-lg text-[#f6eee4] transition-colors duration-300 group-hover:text-[#e8a36a] sm:mt-4 sm:text-xl">
                    {step.title}
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-[#b8a99a]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Closing Quote */}
            <div className="mt-7 border-l-2 border-[#c87942] pl-4 sm:mt-9 sm:pl-5">
              <p className="font-serif text-base italic leading-7 text-[#e8a36a] sm:text-lg">
                "The perfect cup is an experience, not just a routine."
              </p>
            </div>

            {/* CTA */}
            <a
              href="#collection"
              className="mt-7 inline-flex items-center gap-3 border-b border-[#c87942] pb-2 text-[9px] tracking-[0.18em] text-[#e8a36a] transition-all duration-300 hover:gap-5 hover:text-[#fff4e8] sm:mt-8 sm:gap-4 sm:text-[10px] sm:tracking-[0.2em] sm:hover:gap-6"
            >
              EXPLORE OUR COFFEE
              <span className="text-lg">→</span>
            </a>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div
          className={`mt-14 h-px w-full bg-gradient-to-r from-transparent via-[#c87942]/40 to-transparent transition-all duration-1000 sm:mt-20 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        />

        <p className="mt-6 text-center font-serif text-base italic text-[#b8a99a] sm:mt-8 sm:text-xl">
          Remarkable coffee. Extraordinary moments.
        </p>
      </div>
    </section>
  );
}
