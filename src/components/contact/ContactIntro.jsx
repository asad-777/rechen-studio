import React from 'react';
import ContactAside from './ContactAside';
import BookMeetingForm from './BookMeetingForm';

export default function ContactIntro() {
  return (
    <section className="relative w-full overflow-hidden bg-black pt-32 sm:pt-40">
      {/* Soft ambient glow, matching the home hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary-color/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary-color">
            Contact Araa Soft
          </span>
          <h1 className="font-heading text-4xl font-bold leading-[0.95] tracking-tight text-text-content sm:text-6xl">
            Get in touch.{' '}
            <br className="hidden sm:block" />
            <span className="text-primary-color">Let&apos;s map your next move.</span>
          </h1>
          <p className="mx-auto max-w-2xl font-sans text-base leading-relaxed text-text-content/70 sm:text-lg">
            Tell us about your trade, current bottlenecks, and target service
            area. We will review your local competitors and come back with an
            actionable blueprint within one business day.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-10 pb-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ContactAside />
          </div>
          <div className="lg:col-span-7">
            <BookMeetingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
