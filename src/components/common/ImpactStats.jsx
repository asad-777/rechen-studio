import React from 'react';
import MagicBento from '../ui/MagicBento';

const impactTiles = [
  {
    id: 'direct-response',
    label: 'Direct response',
    figure: '1 tap',
    title: 'From Maps to a call',
    text: 'Photos, hours and reviews beside a direct way to reach you.',
    colSpan: 2,
  },
  {
    id: 'mobile',
    label: 'Your work, up front',
    figure: 'On their screen',
    title: 'Made for mobile',
    text: 'Fast pages put your projects in front of customers wherever they are.',
    image: '/home-cto/pic3.jpg',
    colSpan: 2,
    rowSpan: 2,
  },
  {
    id: 'local',
    label: 'Local discovery',
    figure: 'Maps',
    title: 'Be found nearby',
    text: 'Show up when nearby customers search for your services.',
    colSpan: 2,
  },
  {
    id: 'chatbot',
    label: 'Always useful',
    figure: 'Answers',
    title: 'While you work',
    text: 'The chatbot handles service area, pricing and availability.',
    colSpan: 2,
  },
  {
    id: 'lead',
    label: 'Lead delivery',
    figure: 'Quote',
    title: 'Requests to your phone',
    text: 'Name, number and what they need, without stopping the job.',
    colSpan: 1,
  },
  {
    id: 'ownership',
    label: 'Your business. Your assets.',
    figure: 'All yours',
    title: 'No lock-in',
    text: 'Your website, listing and content stay yours.',
    colSpan: 1,
  },
];

const renderTile = (tile) => {
  const compact = tile.colSpan === 1;

  return (
    <div className="relative flex h-full w-full flex-col justify-between text-left">
      {tile.image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.25)_35%,rgba(0,0,0,0.85)_100%)]"
        />
      )}

      <div className="relative">
        <p
          className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] ${
            tile.image ? 'text-white/85' : 'text-primary-color/85'
          }`}
        >
          {tile.label}
        </p>
        <h3 className="mt-1.5 font-heading text-base font-semibold leading-tight text-text-content sm:text-lg">
          {tile.title}
        </h3>
      </div>

      <div className="relative mt-3">
        <span
          className={`block font-heading font-medium leading-none text-text-content ${
            compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          {tile.figure}
        </span>
        <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-text-content/65 sm:text-xs">
          {tile.text}
        </p>
      </div>
    </div>
  );
};

const items = impactTiles.map((tile) => ({
  ...tile,
  content: renderTile(tile),
}));

export default function ImpactStats() {
  return (
    <section className="relative w-full overflow-hidden border-b border-base-c bg-black py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary-color sm:text-sm">
              Built to bring in work
            </p>
            <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight text-text-content sm:text-4xl">
              Every part works harder.
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-text-content/70">
            A connected online presence that helps nearby customers find you, trust your work and get in touch.
          </p>
        </div>

        <MagicBento
          items={items}
          columns={6}
          rowHeight={220}
          gap={16}
          radius={16}
          theme="dark"
          glowColor="#ABF993"
          disableAnimations
          enableBorderGlow={false}
          enableSpotlight={false}
          enableStars={false}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect={false}
          intro={false}
          textAutoHide={false}
          style={{
            '--mb-surface': 'linear-gradient(180deg, rgba(26, 26, 26, 0.92) 0%, rgba(8, 8, 8, 0.96) 100%)',
            '--mb-edge': 'rgba(255, 255, 255, 0.07)',
            '--mb-highlight': 'rgba(255, 255, 255, 0.05)',
            '--mb-shadow': '0 24px 48px -32px rgba(0, 0, 0, 0.9)',
            '--mb-ink': '#eeeeee',
            '--mb-muted': 'rgba(238, 238, 238, 0.65)',
            '--mb-faint': 'rgba(238, 238, 238, 0.3)',
            '--mb-line': 'rgba(238, 238, 238, 0.1)',
            '--mb-spot-alpha': 0.06,
            '--mb-glow-alpha': 0.7,
          }}
        />
      </div>
    </section>
  );
}
