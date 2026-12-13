
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const storyStats = [
  { value: 100, suffix: "%", label: "Organic Selection" },
  { value: 24, suffix: "h", label: "Freshly Roasted" },
  { value: 50, suffix: "+", label: "Coffee Blends" },
];

function AnimatedCounter({
  value,
  suffix,
  label,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame: number;
    const duration = 1800;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value]);

  return (
    <div className="min-w-0 text-center sm:text-left">
      <p className="font-serif text-xl text-[#e8a36a] min-[400px]:text-2xl sm:text-3xl">
        {count}
        {suffix}
      </p>

      <p className="mt-1 text-[9px] leading-4 text-[#b8a99a] min-[400px]:text-[10px] sm:mt-2 sm:text-xs">
        {label}
      </p>
    </div>
  );
}

export default function OurStory() {
  const statsRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [startCounting, setStartCounting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Scroll-triggered entrance animation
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
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Scroll-triggered counter animation
  useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative isolate overflow-hidden border-y border-[#c87942]/30 bg-[#1c100a] px-4 py-16 text-[#f6eee4] min-[480px]:px-6 sm:py-20 md:px-8 md:py-24 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-64 w-64 rounded-full bg-[#c87942]/10 blur-[90px] sm:h-80 sm:w-80 sm:blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-64 w-64 rounded-full bg-[#8b451f]/15 blur-[90px] sm:h-80 sm:w-80 sm:blur-[100px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left: Phoenix Coffee Image */}
        <div
          className={`relative mx-auto w-full max-w-[550px] transform transition-all duration-[1200ms] ease-out ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-16 opacity-0 sm:-translate-x-32"
          }`}
        >
          <div className="absolute -inset-2 rounded-[24px] border border-[#c87942]/20 sm:-inset-3 sm:rounded-[32px]" />

          <div className="relative aspect-[4/5] max-h-[440px] overflow-hidden rounded-[20px] min-[480px]:aspect-[5/4] sm:max-h-[500px] sm:rounded-[26px] lg:aspect-[4/5] lg:max-h-[540px]">
            <Image
              src="/images/story.png"
              alt="Phoenix Coffee Company coffee plantation and signature latte"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#100905]/50 via-transparent to-transparent" />

            {/* Image label */}
            <div className="absolute bottom-3 left-3 rounded-full border border-[#f6eee4]/30 bg-[#100905]/60 px-3 py-2 backdrop-blur-md min-[480px]:bottom-5 min-[480px]:left-5 min-[480px]:px-4">
              <span className="text-[9px] tracking-[0.15em] text-[#e8a36a] min-[480px]:text-xs min-[480px]:tracking-[0.2em]">
                CRAFTED WITH PASSION
              </span>
            </div>
          </div>
        </div>

        {/* Right: Story Content */}
        <div
          className={`relative min-w-0 transform transition-all duration-[1200ms] delay-200 ease-out ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "translate-x-16 opacity-0 sm:translate-x-32"
          }`}
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#c87942] sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
            OUR STORY
          </p>

          <h2 className="font-serif text-3xl leading-tight text-[#f6eee4] min-[400px]:text-4xl sm:text-5xl">
            Every Cup Has
            <span className="block italic text-[#e8a36a]">
              A Story to Tell.
            </span>
          </h2>

          {/* Main Story Card */}
          <div className="mt-6 rounded-2xl border border-[#c87942]/30 bg-gradient-to-br from-[#482718]/70 to-[#24140d]/80 p-4 shadow-[0_15px_50px_rgba(0,0,0,0.25)] backdrop-blur-md min-[480px]:mt-8 min-[480px]:p-6 sm:p-8">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
              <h3 className="font-serif text-xl text-[#f6eee4] min-[480px]:text-2xl">
                Our Coffee Story
              </h3>

              <span className="rounded-full border border-[#c87942]/40 px-2.5 py-1 text-[9px] tracking-widest text-[#e8a36a] sm:px-3 sm:text-[10px]">
                PHOENIX
              </span>
            </div>

            <p className="text-xs leading-6 text-[#c9b8a7] min-[480px]:text-sm min-[480px]:leading-7 sm:text-base">
              At Phoenix Coffee Company, we believe every cup should be
              an experience worth remembering. From carefully selected
              coffee beans to the art of brewing, we bring together
              quality, passion, and craftsmanship in every sip.
            </p>

            <p className="mt-3 text-xs leading-6 text-[#c9b8a7] min-[480px]:mt-4 min-[480px]:text-sm min-[480px]:leading-7 sm:text-base">
              Our journey is inspired by the love of remarkable coffee
              and the people who make every moment special. Every cup
              tells a story of warmth, flavour, and extraordinary origins.
            </p>

            {/* Animated Statistics */}
            <div
              ref={statsRef}
              className="mt-6 grid grid-cols-3 gap-2 border-t border-[#c87942]/20 pt-5 min-[480px]:mt-8 min-[480px]:gap-3 min-[480px]:pt-6"
            >
              {storyStats.map((stat) => (
                <AnimatedCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  start={startCounting}
                />
              ))}
            </div>
          </div>

          {/* Closing Quote */}
          <p className="mt-5 font-serif text-base italic text-[#c9b8a7] min-[480px]:mt-6 min-[480px]:text-lg">
            "Remarkable coffee. Extraordinary origins."
          </p>
        </div>
      </div>

      {/* Decorative Milk Splash */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 w-full overflow-hidden opacity-80">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="h-[45px] w-full sm:h-[65px] md:h-[90px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 65 C90 10 120 95 210 55 C300 15 330 100 420 65 C520 20 550 95 650 50 C750 10 800 100 900 60 C1000 15 1050 100 1150 55 C1250 15 1330 95 1440 45 L1440 110 L0 110 Z"
            fill="#f6eee4"
          />

          <path
            d="M0 65 C90 10 120 95 210 55 C300 15 330 100 420 65 C520 20 550 95 650 50 C750 10 800 100 900 60 C1000 15 1050 100 1150 55 C1250 15 1330 95 1440 45"
            stroke="#fffaf3"
            strokeWidth="3"
          />
        </svg>
      </div>
    </section>
  );
}
