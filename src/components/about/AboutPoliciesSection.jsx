import React from 'react';
import { FileText } from '@phosphor-icons/react/dist/ssr';
import AboutPolicies from './AboutPolicies';

export default function AboutPoliciesSection() {
  return (
    <section
      id="terms"
      className="relative w-full scroll-mt-24 border-b border-base-c bg-black py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary-color">
            How we work
          </span>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-text-content sm:text-5xl">
            Terms of service &amp;{' '}
            <span className="text-primary-color">studio policies</span>
          </h2>
          <p className="font-sans text-base leading-relaxed text-text-content/70">
            We believe in total transparency, ethical engineering, and zero hidden
            clauses. Here is how we protect your business and guarantee project
            success.
          </p>
        </div>

        <AboutPolicies />

        <div className="mt-10 flex items-center gap-4 rounded-2xl border border-base-c bg-base-b p-6 font-mono text-xs text-text-content/60">
          <FileText weight="duotone" className="h-6 w-6 shrink-0 text-primary-color" />
          <span>
            All bespoke development engagements include a formal signed master
            services agreement (MSA).
          </span>
        </div>
      </div>
    </section>
  );
}
