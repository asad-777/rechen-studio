"use client";

import React, { useEffect, useRef, useState } from "react";

const stats = [
  { id: "businesses", value: 37, label: "Businesses helped" },
  { id: "ai", value: 17, label: "AI360 transformations" },
  { id: "websites", value: 14, label: "Custom websites built" },
];

function CountUp({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || started) return;

        started = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min(1, Math.max(0, (now - start) / duration));
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        setDisplay(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

const Photo = ({ className = "" }) => (
  <div className={`overflow-hidden bg-base-b ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src="/trades/plumbing.webp"
      alt=""
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-center grayscale"
    />
    <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/40 to-black/5" />
    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
    <div className="absolute bottom-6 left-5 sm:bottom-8 sm:left-7 xl:bottom-10 xl:left-10">
      <p className="font-heading text-5xl font-bold leading-none tracking-tight text-text-content sm:text-6xl">
        Your Unfair Advantage
      </p>
      <p className="mt-2 font-sans text-xs text-text-content/70 sm:text-sm">
        See results in days not months!
      </p>
    </div>
  </div>
);

export default function ImpactStats() {
  return (
    <section className="relative isolate max-h-screen overflow-hidden border-b border-base-c bg-black py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16">
          <div className="max-w-xl">
            
            <h2 className="mt-4 font-heading text-4xl font-bold leading-[0.95] tracking-tight text-text-content sm:text-5xl xl:text-6xl">
              The work shows up
              <br />
              <span className="text-primary-color">in the numbers.</span>
            </h2>
            <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-text-content/70">
              Still got questions? Book a free consultation and we’ll show you how we can help your business grow.
            </p>
          </div>

          <Photo className="relative aspect-[16/10] w-full lg:aspect-[4/3]" />
        </div>

        <dl
          aria-label="Impact by the numbers"
          className="mt-14 grid grid-cols-3 gap-4 sm:mt-16 sm:gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col-reverse">
              <dt className="mt-3 font-sans text-lg leading-snug text-text-content/60">
                {stat.label}
              </dt>
              <dd className="m-0 font-heading text-6xl font-bold leading-[0.85] tracking-tight tabular-nums text-primary-color sm:text-8xl xl:text-9xl">
                <CountUp key={stat.value} value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
