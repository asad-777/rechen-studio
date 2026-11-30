import React from 'react';
import { Buildings, Clock, MapPin } from '@phosphor-icons/react/dist/ssr';

const offices = [
  {
    country: 'United States',
    flag: '/flags/us.svg',
    city: 'Greenwich',
    region: 'Connecticut',
    address: 'Greenwich, CT 06830',
    hours: 'Mon–Fri · 9am–6pm ET',
    hq: true,
  },
  {
    country: 'United States',
    flag: '/flags/us.svg',
    city: 'Reston',
    region: 'Virginia',
    address: 'Reston, VA 20190',
    hours: 'Mon–Fri · 9am–6pm ET',
  },
  {
    country: 'Türkiye',
    flag: '/flags/tr.svg',
    city: 'Istanbul',
    region: 'Levent',
    address: 'Büyükdere Caddesi 185, Levent, 34394 İstanbul',
    hours: 'Mon–Fri · 9am–6pm TRT',
  },
];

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
          Drop by the HQ or send a note through the form. We work across US time
          zones and Istanbul, and reply within one business day.
        </p>
      </div>

      <div className="space-y-3">
        {offices.map((office) => (
          <article
            key={office.city}
            className="rounded-2xl border border-base-c bg-base-b p-5 transition-colors duration-300 hover:border-primary-color/50"
          >
            <div className="flex items-center gap-3">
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
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 font-heading text-lg font-bold leading-none tracking-tight text-text-content">
                  {office.city}
                  {office.hq && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary-color">
                      HQ
                    </span>
                  )}
                </h3>
                <p className="mt-1 font-sans text-xs text-text-content/60">
                  {office.region}, {office.country}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-base-c/70 pt-4">
              <p className="flex items-start gap-2 font-sans text-sm leading-snug text-text-content/70">
                <MapPin weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-primary-color" />
                <span>{office.address}</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-content/55">
                <Clock weight="duotone" className="h-4 w-4 shrink-0 text-primary-color" />
                <span>{office.hours}</span>
              </p>
            </div>
          </article>
        ))}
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
