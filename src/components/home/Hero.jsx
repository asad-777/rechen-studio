'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ArrowUpRight } from '@phosphor-icons/react';
import { trackEvent } from '../../lib/analytics';
import Stack from '../ui/Stack';

// Swap these URLs for your own portraits whenever you have them.
const AVATARS = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg',
];

// Card stack imagery — screenshots supplied in /public/hero-neeche.
const TRADE_CARDS = [
  { src: '/hero-neeche/Screenshot%202026-11-29%20131501.png', alt: 'Plumbing website' },
  { src: '/hero-neeche/Screenshot%202026-11-29%20131608.png', alt: 'Home services website' },
  { src: '/hero-neeche/Screenshot%202026-11-29%20131947.png', alt: 'AI booking website' },
  { src: '/hero-neeche/Screenshot%202026-11-29%20132102.png', alt: 'AI dispatch website' },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-base-a text-text-content transition-colors duration-300">
      {/* Background videos */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute left-0 top-0 hidden h-full w-full object-cover opacity-60 md:block"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute left-0 top-0 block h-full w-full object-cover opacity-60 md:hidden"
        >
          <source src="/hero_mobile.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-base-a/50" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-20 pt-32 sm:px-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 lg:px-16 lg:py-0 xl:gap-16">
        {/* Left: copy */}
        <div className="flex flex-col items-center space-y-6 text-center lg:items-start lg:space-y-8 lg:text-left">
          <h1 className="font-heading text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-6xl xl:text-7xl">
            <span className="block">Less Noise.</span>
            <span className="block">More Signal.</span>
          </h1>

          <p className="max-w-xl font-sans text-base leading-relaxed text-text-content/75 sm:text-lg">
            {"We build custom websites, and the AI 360 that answers every enquiry behind them. It replies while you're still on the tools, follows up until the job is booked, and puts it on your calendar."}
          </p>

          {/* Desktop buttons */}
          <div className="hidden flex-wrap items-center gap-3 pt-2 md:flex">
            <Link
              href="/contact-us"
              onClick={() =>
                trackEvent('hero_book_call_click', { label: 'Get a Quote' })
              }
              className="cursor-target inline-flex items-center justify-center rounded-full p-1 outline-2 outline-offset-0 outline-primary-color transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary-color focus-visible:ring-offset-2 focus-visible:ring-offset-base-a active:scale-95"
            >
              <span className="flex items-center gap-2.5 rounded-full bg-primary-color px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-black transition-colors duration-300 hover:bg-primary-color/90">
                <span>Get a Quote</span>
              </span>
            </Link>

            <Link
              href="/services/ai360"
              onClick={() =>
                trackEvent('hero_see_work_click', { label: '360 AI Bundle' })
              }
              className="cursor-target inline-flex items-center gap-2 rounded-full border border-text-content/25 px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-text-content transition-all duration-300 hover:border-primary-color hover:text-primary-color focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-color focus-visible:ring-offset-2 focus-visible:ring-offset-base-a active:scale-95"
            >
              <span>360 AI Bundle</span>
              <ArrowUpRight weight="bold" className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile CTA */}
          <div className="pt-2 md:hidden">
            <Link
              href="/contact-us"
              onClick={() =>
                trackEvent('hero_cta_click', { label: 'Get a Quote', device: 'mobile' })
              }
              className="flex items-center justify-center rounded-full p-1 outline-2 outline-offset-0 outline-primary-color"
            >
              <span className="cursor-target flex w-full items-center justify-center gap-2.5 rounded-full bg-primary-color px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-primary-color/90 active:scale-95 sm:w-auto">
                <span>Get a Quote</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Right: work mockup (desktop only) */}
        <div className="hidden w-full justify-self-end lg:block">
          <div className="relative mx-auto w-full max-w-[520px]">
            {/* Site screenshots — draggable stack, no window chrome */}
            <div className="mx-auto w-full max-w-[440px]">
              <div className="relative aspect-[4/3] w-full">
                <Stack
                  cards={TRADE_CARDS.map((card) => (
                    <img
                      key={card.src}
                      src={card.src}
                      alt={card.alt}
                      draggable={false}
                    />
                  ))}
                  layout="fan"
                  sendToBackOnClick
                  radius={18}
                  spread={0.9}
                  depth={0.5}
                />
              </div>
            </div>

            {/* Social proof — freeform, centred under the stack */}
            <div className="mt-8 flex flex-col items-center text-center">
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  {AVATARS.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 rounded-full border-2 border-base-a object-cover"
                    />
                  ))}
                </div>
                <span className="ml-3 font-mono text-sm font-semibold text-text-content/70">
                  +30
                </span>
              </div>

              <div className="mt-4 flex items-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} weight="fill" className="h-4 w-4" />
                ))}
              </div>

              <p className="mt-2 font-mono text-sm leading-tight text-text-content/70">
                <span className="font-bold text-text-content">4.8</span> from 37+
                satisfied customers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
