
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const values = [
  {
    number: "01",
    title: "Sustainability",
    description:
      "We believe in responsible sourcing and making choices that respect our planet.",
    icon: "♧",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "Every bean is carefully selected to deliver exceptional flavour and freshness.",
    icon: "✧",
  },
  {
    number: "03",
    title: "Community",
    description:
      "We celebrate the people, connections, and shared moments behind every cup.",
    icon: "♡",
  },
  {
    number: "04",
    title: "Passion",
    description:
      "Our love for coffee inspires us to create something remarkable every day.",
    icon: "✦",
  },
];

export default function OurPhilosophy() {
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
      id="philosophy"
      className="relative isolate w-full overflow-hidden bg-[#100905] px-4 py-16 text-[#f6eee4] sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-72 w-72 rounded-full bg-[#c87942]/10 blur-[120px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#8b451f]/15 blur-[120px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-1000 ease-out sm:mb-14 md:mb-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#c87942] sm:mb-4 sm:text-[11px] sm:tracking-[0.35em]">
            WHAT WE BELIEVE IN
          </p>

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            More Than Coffee,
            <span className="block italic text-[#e8a36a]">
              It's Our Philosophy.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-7 text-[#b8a99a] sm:mt-6 sm:text-sm md:text-base">
            At Phoenix Coffee Company, our values shape everything
            we do. From the beans we choose to the people we serve,
            we believe in making every cup meaningful.
          </p>

          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#c87942] to-transparent sm:mt-7 sm:w-20" />
        </div>

        {/* Main Content */}
        <div className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left: Philosophy Image */}
          <div
            className={`group relative mx-auto w-full max-w-[600px] transition-all duration-[1200ms] ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-24 opacity-0"
            }`}
          >
            <div className="absolute -inset-2 rounded-[24px] border border-[#c87942]/25 sm:-inset-3 sm:rounded-[30px]" />

            <div className="relative aspect-[4/5] max-h-[540px] overflow-hidden rounded-[20px] sm:aspect-[5/4] sm:rounded-[24px] lg:aspect-[4/5]">

              <Image
                src="/images/philosophy.png"
                alt="Phoenix Coffee Company values: Sustainability, Quality, Community and Passion"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/70 via-transparent to-[#100905]/10" />

              {/* Image Caption */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-9 sm:left-9 sm:right-9">
                <p className="text-[9px] tracking-[0.25em] text-[#e8a36a] sm:text-[10px] sm:tracking-[0.3em]">
                  THE PHOENIX WAY
                </p>

                <h3 className="mt-2 font-serif text-2xl italic text-[#fff4e8] sm:mt-3 sm:text-4xl">
                  Crafted with purpose.
                </h3>

                <div className="mt-4 h-px w-12 bg-[#c87942] sm:mt-5 sm:w-16" />
              </div>
            </div>
          </div>

          {/* Right: Philosophy Content */}
          <div
            className={`min-w-0 transition-all delay-200 duration-[1200ms] ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-24 opacity-0"
            }`}
          >
            <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-[#c87942] sm:mb-4 sm:text-[11px] sm:tracking-[0.3em]">
              OUR CORE VALUES
            </p>

            <h3 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              The Values Behind
              <span className="block italic text-[#e8a36a]">
                Every Cup.
              </span>
            </h3>

            <p className="mt-5 text-sm leading-7 text-[#b8a99a] sm:mt-6 sm:leading-8 md:text-base">
              We believe great coffee begins with great values.
              Our philosophy brings together responsibility,
              craftsmanship, meaningful relationships, and
              a genuine passion for exceptional coffee.
            </p>

            {/* Core Values */}
            <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:mt-9 sm:gap-4">
              {values.map((value, index) => (
                <div
                  key={value.number}
                  style={{
                    transitionDelay: `${350 + index * 130}ms`,
                  }}
                  className={`group relative min-w-0 overflow-hidden rounded-xl border border-[#c87942]/20 bg-gradient-to-br from-[#2b190f]/90 to-[#160d08]/90 p-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#c87942]/60 hover:shadow-[0_15px_40px_rgba(200,121,66,0.10)] sm:p-5 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  {/* Card Glow */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#c87942]/10 blur-[40px] transition-all duration-500 group-hover:bg-[#c87942]/20 sm:h-28 sm:w-28 sm:blur-[45px]" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm text-[#c87942]">
                        {value.number}
                      </span>

                      <span className="text-xl text-[#e8a36a] transition-transform duration-500 group-hover:scale-110 sm:text-2xl">
                        {value.icon}
                      </span>
                    </div>

                    <h4 className="mt-4 font-serif text-lg text-[#f6eee4] transition-colors duration-300 group-hover:text-[#e8a36a] sm:mt-5 sm:text-xl">
                      {value.title}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-[#b8a99a]">
                      {value.description}
                    </p>

                    <div className="mt-4 h-px w-10 bg-[#c87942]/50 transition-all duration-500 group-hover:w-16 sm:mt-5" />
                  </div>
                </div>
              ))}
            </div>

            {/* Closing Quote */}
            <div className="mt-7 border-l-2 border-[#c87942] pl-4 sm:mt-9 sm:pl-5">
              <p className="font-serif text-base italic leading-7 text-[#e8a36a] sm:text-lg sm:leading-8">
                "Our values are the soul behind every remarkable cup."
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div
          className={`mt-14 h-px w-full bg-gradient-to-r from-transparent via-[#c87942]/40 to-transparent transition-all duration-1000 sm:mt-20 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        />

        <p className="mt-6 text-center font-serif text-base italic text-[#b8a99a] sm:mt-8 sm:text-xl">
          Quality in every bean. Passion in every pour.
        </p>
      </div>
    </section>
  );
}
