import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin } from '@phosphor-icons/react/dist/ssr';

const principles = [
  {
    title: 'Zero cookie-cutter bloat',
    desc: 'No slow WordPress templates or broken one-pagers. Every platform is hand-built with clean Next.js code for speed and conversion.',
  },
  {
    title: 'Built for immediate ROI',
    desc: 'We focus on what moves the needle for contractors: sub-second load times, Google Map Pack rankings, and instant lead alerts on your phone.',
  },
  {
    title: '100% client ownership',
    desc: 'No hostage fees, no lock-in contracts. When the job is done you own every line of code, design asset, and account outright.',
  },
];

export default function AboutIntro() {
  return (
    <section className="relative w-full overflow-hidden bg-black pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Soft ambient glow, matching the home hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary-color/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16">
          {/* Left: story */}
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary-color">
              About Araa Soft
            </span>

            <h1 className="mt-4 font-heading text-4xl font-bold leading-[0.95] tracking-tight text-text-content sm:text-6xl lg:text-7xl">
              We build the digital half
              <br className="hidden sm:block" />{' '}
              <span className="text-primary-color">of your business.</span>
            </h1>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-content/75 sm:text-lg">
              <p className="font-sans">
                Araa Soft started with a simple frustration: the best tradespeople
                in town were losing work to competitors with worse craftsmanship
                and better websites. Great service was invisible online.
              </p>
              <p className="font-sans">
                So we built a small studio that treats a plumber&apos;s booking page
                with the same care an engineer gives a product launch. Fast,
                custom-coded, owned outright by the business, and wired to answer
                every enquiry even at 9pm on a Sunday.
              </p>
              <p className="font-sans">
                Today we pair custom websites with local SEO and AI follow-up for
                contractors and service businesses. No bloated templates, no
                hostage retainers, just a digital engine that earns its keep.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact-us"
                className="cursor-target inline-flex items-center justify-center rounded-full p-1 outline-2 outline-offset-0 outline-primary-color transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary-color focus-visible:ring-offset-2 focus-visible:ring-offset-base-a active:scale-95"
              >
                <span className="flex items-center gap-2.5 rounded-full bg-primary-color px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-black transition-colors duration-300 hover:bg-primary-color/90">
                  Book a discovery call
                </span>
              </Link>

              <Link
                href="/services"
                className="cursor-target inline-flex items-center gap-2 rounded-full border border-text-content/25 px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-text-content transition-all duration-300 hover:border-primary-color hover:text-primary-color focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-color focus-visible:ring-offset-2 focus-visible:ring-offset-base-a active:scale-95"
              >
                <span>See what we do</span>
                <ArrowUpRight weight="bold" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: textured trade visual */}
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-base-c bg-base-b shadow-2xl">
              <Image
                src="/trades/plumbing.webp"
                alt="A tradesperson working on a job site"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-text-content/80 backdrop-blur">
                  <MapPin weight="fill" className="h-3.5 w-3.5 text-primary-color" />
                  Greenwich, CT &middot; HQ
                </span>
                <p className="mt-4 font-heading text-3xl font-bold leading-[0.95] tracking-tight text-text-content sm:text-4xl">
                  Built for people
                  <br />
                  who build.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Studio principles */}
        <div className="mt-16 grid gap-5 border-t border-base-c pt-14 sm:mt-20 sm:grid-cols-3">
          {principles.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-3xl border border-base-c bg-base-b p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-color/60"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary-color">
                0{idx + 1}. Principle
              </span>
              <h2 className="mt-3 font-heading text-xl font-bold tracking-tight text-text-content">
                {item.title}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-content/70">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
