import type { CSSProperties } from "react";

/* rising embers: left position, size (px), duration (s), delay (s), sideways drift (px) */
const embers = [
  { left: "52%", size: 4, dur: 9, delay: 0, drift: 40 },
  { left: "63%", size: 3, dur: 12, delay: 2, drift: -30 },
  { left: "71%", size: 5, dur: 10, delay: 4, drift: 55 },
  { left: "79%", size: 3, dur: 13, delay: 1, drift: -45 },
  { left: "86%", size: 4, dur: 11, delay: 6, drift: 25 },
  { left: "92%", size: 2, dur: 9, delay: 3, drift: -20 },
  { left: "58%", size: 2, dur: 14, delay: 7, drift: 35 },
  { left: "75%", size: 3, dur: 10, delay: 8, drift: -50 },
];

const features = [
  { icon: "✳", lines: ["PREMIUM", "QUALITY"] },
  { icon: "♧", lines: ["ETHICALLY", "SOURCED"] },
  { icon: "☕\uFE0E", lines: ["EXCEPTIONAL", "TASTE"] },
];

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative isolate w-full overflow-hidden bg-espresso">
      {/* Background image, slow zoom */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 animate-hero-zoom bg-cover bg-[position:70%_center] bg-no-repeat md:bg-center"
        style={{ backgroundImage: "url('/images/hero.png')" }}
      />

      {/* Overlays: vertical on mobile (text sits over the image), horizontal on desktop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso/85 via-espresso/70 to-espresso/95 md:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/95 via-espresso/65 to-transparent max-md:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/50 via-transparent to-black/10"
      />

      {/* Pulsing background glow */}
      <div
        aria-hidden
        className="absolute -left-[150px] top-[20%] -z-10 h-[350px] w-[350px] animate-glow rounded-full bg-copper/10 blur-[120px] max-md:-left-[120px] max-md:h-[260px] max-md:w-[260px]"
      />

      {/* Rising embers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5]">
        {embers.map((e, i) => (
          <span
            key={i}
            className={`absolute -bottom-3 animate-ember rounded-full bg-amber opacity-0 shadow-[0_0_10px_2px_rgb(232_163_106/0.6)] will-change-transform ${
              i > 4 ? "max-md:hidden" : ""
            }`}
            style={
              {
                left: e.left,
                width: e.size,
                height: e.size,
                animationDuration: `${e.dur}s`,
                animationDelay: `${e.delay}s`,
                "--drift": `${e.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Content */}
      <div className="mx-auto flex min-h-[100svh] w-[90%] max-w-[1440px] items-center py-32 md:min-h-[700px] md:py-28">
        <div className="w-full max-w-[680px]">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-4 sm:mb-7">
            <span className="h-px w-10 origin-left animate-line-grow bg-copper sm:w-12" style={delay(100)} />
            <span
              className="animate-slide-in-left text-[10px] font-medium tracking-[3px] text-amber sm:text-xs sm:tracking-[4px]"
              style={delay(200)}
            >
              THE ART OF SPECIALTY COFFEE
            </span>
          </div>

          {/* Heading: each line rises out of a mask */}
          <h1 className="font-serif text-[clamp(46px,9vw,96px)] font-normal leading-[1.08] tracking-[-0.03em] text-cream">
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span className="block animate-reveal-up" style={delay(250)}>
                Where Flame
              </span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span className="block animate-reveal-up" style={delay(400)}>
                Becomes <em className="font-normal text-amber">Story.</em>
              </span>
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-6 max-w-[460px] animate-fade-up text-sm leading-7 tracking-wide text-sand sm:mt-7 sm:text-base sm:leading-8"
            style={delay(650)}
          >
            Curated specialty coffees selected for remarkable producers, expressive processing, and
            unforgettable sensory experiences.
          </p>

          {/* Buttons */}
          <div
            className="mt-8 flex animate-fade-up flex-col items-stretch gap-5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7"
            style={delay(800)}
          >
            <a
              href="#collection"
              className="group inline-flex min-h-[54px] items-center justify-between gap-5 border border-copper px-6 text-[10px] tracking-[2px] text-cream transition-all duration-500 hover:-translate-y-1 hover:bg-copper hover:text-white sm:justify-start"
            >
              EXPLORE OUR COLLECTION
              <span className="text-lg text-amber transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                ↗
              </span>
            </a>

            <a
              href="#story"
              className="py-2 text-center text-[10px] tracking-[2px] text-sand transition-colors duration-300 hover:text-amber sm:py-0"
            >
              DISCOVER OUR STORY
            </a>
          </div>

          {/* Brand features: 3-up grid on mobile, inline row from sm */}
          <div
            className="mt-12 grid max-w-[460px] animate-fade-up grid-cols-3 gap-4 sm:mt-14 sm:flex sm:max-w-none sm:items-center sm:gap-7"
            style={delay(950)}
          >
            {features.map((f, i) => (
              <div
                key={f.lines[0]}
                className={`flex flex-col gap-2 ${i > 0 ? "border-l border-copper/40 pl-4 sm:pl-7" : ""}`}
              >
                <span className="text-2xl text-copper">{f.icon}</span>
                <span className="text-[9px] leading-5 tracking-[1.5px] text-sand">
                  {f.lines[0]}
                  <br />
                  {f.lines[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#collection"
        className="absolute bottom-7 left-[5%] hidden items-center gap-4 text-[9px] tracking-[2px] text-[#c7b5a5] transition-colors hover:text-amber md:flex"
      >
        SCROLL TO EXPLORE
        <span className="h-px w-12 animate-scroll-line bg-copper" />
      </a>

      {/* Mobile bottom fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso/60 to-transparent md:hidden" />
    </section>
  );
}