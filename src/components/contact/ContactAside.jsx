import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Buildings, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react/dist/ssr';

// Addresses hidden per request — replaced with email + CTA below.
// const offices = [
//   {
//     country: 'United States',
//     flag: '/flags/us.svg',
//     city: 'Greenwich',
//     region: 'Connecticut',
//     address: 'Greenwich, CT 06830',
//     hours: 'Mon–Fri · 9am–6pm ET',
//     hq: true,
//   },
//   {
//     country: 'United States',
//     flag: '/flags/us.svg',
//     city: 'Reston',
//     region: 'Virginia',
//     address: 'Reston, VA 20190',
//     hours: 'Mon–Fri · 9am–6pm ET',
//   },
//   {
//     country: 'Türkiye',
//     flag: '/flags/tr.svg',
//     city: 'Istanbul',
//     region: 'Levent',
//     address: 'Büyükdere Caddesi 185, Levent, 34394 İstanbul',
//     hours: 'Mon–Fri · 9am–6pm TRT',
//   },
// ];

export default function ContactAside() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary-color">
          Our studios
        </span>
        <h2 className="font-heading text-3xl font-bold tracking-tight text-text-content sm:text-4xl">
          Three studios. One team.
        </h2>
        <p className="font-sans text-sm leading-relaxed text-text-content/70">
          Send a note through the form or email us directly. We work across US
          time zones and Istanbul, and reply within one business day.
        </p>
      </div>

      <div className="rounded-2xl border border-base-c bg-base-b p-5 transition-colors duration-300 hover:border-primary-color/50">
        <Image
          src="/image.png"
          alt="Araa Soft"
          width={48}
          height={48}
          className="h-12 w-auto object-contain"
        />
        <a
          href="mailto:info@araasoft.com"
          className="mt-4 flex items-center gap-2 font-sans text-base font-semibold tracking-tight text-text-content transition-colors hover:text-primary-color"
        >
          <EnvelopeSimple weight="duotone" className="h-4 w-4 shrink-0 text-primary-color" />
          info@araasoft.com
        </a>
        <a
          href="mailto:fitammar@icloud.com"
          className="mt-2 flex items-center gap-2 font-sans text-base tracking-tight text-text-content/80 transition-colors hover:text-primary-color"
        >
          <EnvelopeSimple weight="duotone" className="h-4 w-4 shrink-0 text-primary-color" />
          fitammar@icloud.com
        </a>
        <a
          href="tel:+923134037661"
          className="mt-2 flex items-center gap-2 font-sans text-base tracking-tight text-text-content/80 transition-colors hover:text-primary-color"
        >
          <Phone weight="duotone" className="h-4 w-4 shrink-0 text-primary-color" />
          +92 313 4037661
        </a>
        <p className="mt-2 flex items-start gap-2 font-sans text-sm leading-snug text-text-content/70">
          <MapPin weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-primary-color" />
          <span>Street number 5, Lahore, 54600, PK</span>
        </p>
        <Link
          href="#book-scoping-form"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-primary-color px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-primary-color/90"
        >
          Book a discovery call
        </Link>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-base-c bg-base-b/60 p-5">
        <Buildings weight="duotone" className="h-5 w-5 shrink-0 text-primary-color" />
        <p className="font-sans text-sm leading-relaxed text-text-content/70">
          Prefer to talk it through? Book the 30-minute scoping call and we&apos;ll
          come prepared with a first look at your local market.
        </p>
      </div>
    </div>
  );
}
