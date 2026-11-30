'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Newsletter from '../common/Newsletter';
import { useSmoothHashScroll } from '../../lib/useSmoothHashScroll';

const navLinks = [
  { name: 'What we do', href: '/services' },
  { name: 'How it works', href: '/#process' },
  { name: 'About Us', href: '/about' },
  { name: 'Ai360', href: '/ai360' },
  { name: 'Contact Us', href: '/contact-us' },
];

const offices = [
  {
    country: 'United States',
    flag: '/flags/us.svg',
    city: 'Greenwich',
    region: 'Connecticut',
    lines: ['', 'Greenwich, CT 06830'],
    hq: true,
  },
  {
    country: 'United States',
    flag: '/flags/us.svg',
    city: 'Reston',
    region: 'Virginia',
    lines: ['', 'Reston, VA 20190'],
  },
  {
    country: 'Türkiye',
    flag: '/flags/tr.svg',
    city: 'Istanbul',
    lines: ['Büyükdere Caddesi 185', 'Levent, 34394 İstanbul'],
  },
];

export default function Footer() {
  const { handleHashClick, scrollToTop } = useSmoothHashScroll();
  const wordmarkRef = React.useRef(null);

  React.useEffect(() => {
    const node = wordmarkRef.current;
    if (!node) return undefined;

    let done = false;
    let timer;
    let interval;
    let ticks = 0;
    const check = () => {
      if (done) return;
      const rect = node.getBoundingClientRect();
      if (rect.top >= window.innerHeight) return;
      done = true;
      node.classList.add('is-live');
      timer = window.setTimeout(() => node.classList.remove('is-live'), 1200);
      window.clearInterval(interval);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };

    interval = window.setInterval(() => {
      check();
      if (++ticks > 120) window.clearInterval(interval);
    }, 250);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <footer
      id="footer"
      className="relative flex h-svh max-h-svh w-full flex-col border-t border-base-c bg-black text-text-content"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4  pt-[clamp(3.75rem,8vh,8rem)] sm:px-6  lg:px-8">
        <div className="grid gap-4 sm:gap-[clamp(1.25rem,2vh,2.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start lg:gap-[clamp(2rem,5vh,5rem)]">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="Araa Soft home"
            >
              <Image
                src="/image.png"
                alt=""
                width={40}
                height={40}
                className="h-9 w-auto object-contain transition-opacity group-hover:opacity-80"
              />
              <span className="font-heading text-2xl font-bold tracking-tight text-text-content">
                Araa Soft
              </span>
            </Link>

            <p className="mt-3 max-w-sm font-sans text-[15px] leading-relaxed text-text-content/70">
              Websites, Google listings and AI chat for people who work with
              their hands.
            </p>

            <nav
              aria-label="Footer"
              className="mt-5 hidden flex-wrap gap-x-8 gap-y-3 sm:flex"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleHashClick(e, link.href)}
                  className="font-sans text-2xl text-text-content/80 transition-colors hover:text-primary-color"
                >
                  {link.name} <span className="text-primary-color">●</span>
                </Link>
              ))}
            </nav>
          </div>

          <section
            id="newsletter"
            aria-label="Studio newsletter"
            className="w-full lg:justify-self-end"
          >
            <Newsletter />
          </section>
        </div>

        <div className="mt-4 grid gap-3 sm:mt-[clamp(1.25rem,2.5vh,3rem)] sm:grid-cols-3 sm:gap-6">
          {offices.map((office) => (
            <article key={office.city} className="min-w-0">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={office.flag}
                  alt=""
                  width={24}
                  height={16}
                  loading="lazy"
                  decoding="async"
                  className="h-4 w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-white/10"
                />
                <h3 className="font-heading text-lg font-semibold leading-none tracking-tight text-text-content sm:text-2xl">
                  {office.country}
                </h3>
              </div>

              <p className="mt-1.5 font-sans text-[15px] leading-6 text-text-content/70">
                <span className="font-semibold text-text-content">
                  {office.city}
                </span>
                {office.region && <span>, {office.region}</span>}
                {office.hq && (
                  <span className="ml-2 font-semibold uppercase tracking-wider text-primary-color">
                    HQ
                  </span>
                )}
              </p>

              <address className="mt-1 not-italic font-sans text-xl leading-5 text-text-content/60 sm:leading-6">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </article>
          ))}
        </div>

        <div className="pt-[clamp(0.5rem,1vh,2rem)]">
          <div className="flex flex-col gap-1.5 border-t border-white/[0.08] pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-4">
            <p className="font-sans text-xl flex gap-2 text-text-content/50">
              <span className="text-4xl">©</span> {new Date().getFullYear()} Araa Soft. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-sans text-3xl text-text-content/60">
              <Link
                href="/about#privacy"
                className="transition-colors hover:text-primary-color"
              >
                Privacy
              </Link>
              <Link
                href="/about#terms"
                className="transition-colors hover:text-primary-color"
              >
                Terms
              </Link>
              <button
                type="button"
                onClick={scrollToTop}
                className="text-primary ml-4 transition-colors hover:text-primary-color"
              >
                Back to top
              </button>
            </div>
          </div>

          <p
            ref={wordmarkRef}
            aria-hidden="true"
            className="footer-wordmark  select-none overflow-hidden whitespace-nowrap font-heading font-bold leading-[1.48] sm:mt-[clamp(0.75rem,2vh,1.5rem)]"
            style={{ fontSize: 'min(18vw, 19vh, 15rem)' }}
          >
            {'Araa Soft'.split('').map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="footer-wordmark-letter"
                style={{ '--i': index }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
