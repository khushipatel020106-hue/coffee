
"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect your newsletter API here.
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section className="relative overflow-hidden bg-[#100905] px-4 pt-8 sm:px-6 sm:pt-10 lg:px-[5%]">

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-stretch justify-between gap-7 overflow-hidden rounded-[28px] border border-[#c87942]/30 bg-[#351c10] px-5 py-8 sm:gap-8 sm:rounded-[36px] sm:px-8 sm:py-10 md:px-10 lg:flex-row lg:items-center lg:gap-10 lg:rounded-[45px] lg:px-16 lg:py-12">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-10 -top-24 h-48 w-48 rounded-full bg-[#c87942]/15 blur-[70px] sm:h-64 sm:w-64 sm:blur-[80px]" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 h-40 w-40 rounded-full bg-[#8b451f]/10 blur-[70px] sm:hidden" />

        {/* Heading */}
        <div className="relative z-10 w-full shrink-0 lg:w-auto">
          <span className="text-[9px] tracking-[2.5px] text-[#e8a36a] sm:text-[10px] sm:tracking-[3px]">
            THE PHOENIX JOURNAL
          </span>

          <h2 className="mt-3 font-serif text-3xl italic leading-tight text-[#f6eee4] sm:text-4xl md:text-[42px]">
            A little warmth,
            <br />
            delivered to you.
          </h2>
        </div>

        {/* Subscription Form */}
        <div className="relative z-10 w-full min-w-0 lg:max-w-[580px]">

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-2 rounded-[22px] border border-[#e8a36a]/50 p-2 sm:rounded-full sm:p-2 md:flex-row md:items-center"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-12 min-w-0 w-full flex-1 rounded-full bg-[#f6eee4] px-5 text-sm text-[#351c10] outline-none transition-all duration-300 placeholder:text-[#8e7d6e] focus:ring-2 focus:ring-[#e8a36a]/50 sm:px-6"
            />

            <button
              type="submit"
              className="h-12 w-full shrink-0 rounded-full border border-[#e8a36a]/50 px-6 text-[10px] tracking-[1.5px] text-[#f6eee4] transition-all duration-300 hover:bg-[#c87942] active:scale-[0.98] sm:px-8 md:w-auto"
            >
              SUBSCRIBE <span className="ml-2">↗</span>
            </button>
          </form>

          <p
            className="mt-3 px-2 text-[11px] leading-5 text-[#b8a99a] sm:px-3 sm:text-xs"
            aria-live="polite"
          >
            {subscribed
              ? "Thank you! Your subscription request has been received."
              : "By subscribing, you agree to receive our occasional coffee updates."}
          </p>
        </div>
      </div>
    </section>
  );
}
