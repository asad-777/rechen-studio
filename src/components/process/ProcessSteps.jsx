'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

function FlowingProcessStep({ step, index }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.88;
      const end = windowHeight * 0.42;
      const rawProgress = (start - rect.top) / (start - end);
      const clamped = Math.min(Math.max(rawProgress, 0), 1);

      setProgress(clamped);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const isRight = index % 2 === 1;
  const descWords = step.description.split(' ');

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 gap-4 md:gap-8 lg:gap-16 py-12 sm:py-20 relative z-10 items-center"
    >
      <div className={`space-y-4 ${isRight ? 'order-2 pl-3 sm:pl-6 md:pl-8 lg:pl-14' : 'order-1 pr-3 sm:pr-6 md:pr-8 lg:pr-14'}`}>
        <h3 className="font-heading text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
          {step.headlineSegments.map((segment, sIdx) => {
            const words = segment.text.split(' ');
            return words.map((word, wIdx) => {
              const active = progress > 0.3;
              const opacity = Math.min(Math.max(progress * 1.5 + 0.25, 0.25), 1);

              if (segment.highlight) {
                return (
                  <span
                    key={`${sIdx}-${wIdx}`}
                    className="inline-block mr-[0.3em] transition-all duration-300 font-bold"
                    style={{
                      color: active ? 'var(--primary-color)' : 'rgba(20, 195, 142, 0.35)',
                      opacity,
                      textShadow: active && progress > 0.5 ? '0 0 24px rgba(20, 195, 142, 0.45)' : 'none'
                    }}
                  >
                    {word}
                  </span>
                );
              }

              return (
                <span
                  key={`${sIdx}-${wIdx}`}
                  className="inline-block mr-[0.3em] transition-all duration-300"
                  style={{
                    color: active ? '#ffffff' : 'rgba(238, 238, 238, 0.25)',
                    opacity,
                    textShadow: active && progress > 0.6 ? '0 0 24px rgba(255, 255, 255, 0.25)' : 'none'
                  }}
                >
                  {word}
                </span>
              );
            });
          })}
        </h3>

        <p className="font-sans text-xs sm:text-sm md:text-lg text-text-content leading-relaxed pt-2">
          {descWords.map((word, idx) => {
            const wordThreshold = (idx / descWords.length) * 0.8;
            const active = progress >= wordThreshold;
            const opacity = Math.min(Math.max((progress - wordThreshold) * 5 + 0.25, 0.25), 1);

            return (
              <span
                key={idx}
                className="inline-block mr-[0.3em] transition-all duration-200 font-normal"
                style={{
                  color: active ? 'rgba(238, 238, 238, 0.95)' : 'rgba(238, 238, 238, 0.25)',
                  opacity
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>

      <div className={`flex items-center justify-center ${isRight ? 'order-1 pr-3 sm:pr-6 md:pr-8 lg:pr-14' : 'order-2 pl-3 sm:pl-6 md:pl-8 lg:pl-14'}`}>
        <div
          className="w-full max-w-xs lg:max-w-sm h-52 lg:h-64 flex items-center justify-center transition-all duration-500 overflow-hidden"
          style={{
            opacity: 0.25 + 0.75 * progress,
            transform: `scale(${0.92 + 0.08 * progress})`
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={step.svg}
            alt={`Step ${step.number} illustration`}
            className="max-h-full max-w-full object-contain filter drop-shadow-sm transition-transform duration-300"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProcessSteps() {
  const containerRef = useRef(null);
  const [pathProgress, setPathProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.85;
      const totalScrollable = rect.height + windowHeight * 0.35;
      const current = start - rect.top;
      const progress = Math.min(Math.max(current / totalScrollable, 0), 1);

      setPathProgress(progress);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const steps = [
    {
      number: '01',
      svg: '/svgs/undraw_researching_49yy.svg',
      headlineSegments: [
        { text: "You're on the job.", highlight: false },
        { text: ' Someone nearby searches Google.', highlight: true }
      ],
      description: 'Hands full, phone in your pocket. You are not thinking about marketing. Nearby, someone needs what you do, and they need it today.'
    },
    {
      number: '02',
      svg: '/svgs/undraw_ideas-flow_lwpa.svg',
      headlineSegments: [
        { text: 'They find your listing', highlight: true },
        { text: ' on Google Maps.', highlight: false }
      ],
      description: 'Your photos, hours and reviews make it easy for them to choose you and tap to call.'
    },
    {
      number: '03',
      svg: '/svgs/undraw_focused-dev_gqoa.svg',
      headlineSegments: [
        { text: 'They open your website.', highlight: false },
        { text: ' Your chatbot answers.', highlight: true }
      ],
      description: 'Your site loads fast on their phone and shows your real work. The chatbot answers questions about your service area, rough pricing and availability while you work.'
    },
    {
      number: '04',
      svg: '/svgs/undraw_accomplishments_tb6k.svg',
      headlineSegments: [
        { text: 'A quote request lands', highlight: false },
        { text: ' on your phone.', highlight: true }
      ],
      description: 'You get their name, number and what they need, without stopping the job.'
    }
  ];

  return (
    <section id="process" className="relative w-full bg-black z-10">
      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-text-content leading-tight">
            Work All Day. <br className="hidden sm:inline" />
            <span className="text-primary-color">Wake Up to Jobs.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-content/70 leading-relaxed">
            Here is what a normal morning looks like once your website, Google listing and chatbot are working for you.
          </p>
        </div>

        <div ref={containerRef} className="relative">
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-12 sm:w-16 md:w-28 lg:w-36 pointer-events-none z-0">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 1100"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <filter id="process-dot-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <mask
                  id="process-reveal-mask"
                  maskUnits="userSpaceOnUse"
                  maskContentUnits="userSpaceOnUse"
                  x="-50"
                  y="-50"
                  width="200"
                  height="1200"
                >
                  <path
                    d="M 50 10 C 25 180, 75 320, 50 480 C 25 640, 75 780, 50 940 C 30 1020, 60 1070, 50 1100"
                    stroke="#ffffff"
                    strokeWidth="40"
                    strokeLinecap="round"
                    fill="none"
                    pathLength="1200"
                    strokeDasharray="1200"
                    strokeDashoffset={Math.max(1200 - pathProgress * 1350, 0)}
                    style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
                  />
                </mask>
              </defs>
              <path
                d="M 50 10 C 25 180, 75 320, 50 480 C 25 640, 75 780, 50 940 C 30 1020, 60 1070, 50 1100"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="2.5"
                strokeDasharray="4 12"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 50 10 C 25 180, 75 320, 50 480 C 25 640, 75 780, 50 940 C 30 1020, 60 1070, 50 1100"
                stroke="#14C38E"
                strokeWidth="3.5"
                strokeDasharray="4 12"
                strokeLinecap="round"
                fill="none"
                mask="url(#process-reveal-mask)"
                filter="url(#process-dot-glow)"
              />
            </svg>
          </div>

          <div className="space-y-6 sm:space-y-12">
            {steps.map((step, idx) => (
              <FlowingProcessStep key={step.number} step={step} index={idx} />
            ))}
          </div>
        </div>

        <div className="mt-20 p-8 sm:p-10 rounded-3xl bg-base-b border border-base-c flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 shadow-xl relative z-10">
          <div className="space-y-1.5 text-center lg:text-left max-w-xl">
            <h4 className="font-heading text-lg sm:text-xl font-bold text-text-content">
              Prefer a quick walkthrough before committing?
            </h4>
            <p className="font-sans text-xs sm:text-sm text-text-content/70">
              We&apos;ll show you live client results and our exact sprint schedule in 15 minutes.
            </p>
          </div>

          <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/svgs/undraw_visual-explanation_vd4l.svg"
              alt="Walkthrough demonstration illustration"
              className="max-h-full max-w-full object-contain filter drop-shadow-sm scale-140 transition-transform duration-300"
              loading="lazy"
            />
          </div>

          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded-full bg-primary-color hover:bg-primary-color/90 text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shrink-0 shadow-md hover:scale-105 cursor-pointer"
          >
            Book 15-Min Walkthrough
          </Link>
        </div>
      </div>
    </section>
  );
}