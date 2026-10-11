import React from 'react';
import Image from 'next/image';

const impactTiles = [
  {
    label: 'Direct response',
    figure: '1 tap',
    title: 'From Maps to a call',
    text: 'Photos, hours and reviews beside a direct way to reach you.',
    style: 'bg-primary-color text-black lg:col-span-2',
  },
  {
    label: 'Your work, up front',
    figure: 'On their screen',
    title: 'Made for mobile',
    text: 'Fast pages put your projects in front of customers wherever they are.',
    image: '/home-cto/pic3.jpg',
    style: 'text-white lg:col-span-2 lg:row-span-2',
  },
  {
    label: 'Local discovery',
    figure: 'Maps',
    title: 'Be found nearby',
    text: 'Show up when nearby customers search for your services.',
    style: 'bg-primary-color/70 text-black lg:col-span-2',
  },
  {
    label: 'Always useful',
    figure: 'Answers',
    title: 'While you work',
    text: 'The chatbot handles service area, pricing and availability.',
    style: 'bg-primary-color/35 text-white lg:col-span-2',
  },
  {
    label: 'Lead delivery',
    figure: 'Quote',
    title: 'Requests to your phone',
    text: 'Name, number and what they need, without stopping the job.',
    style: 'bg-primary-color/20 text-white lg:col-span-1',
  },
  {
    label: 'Your business. Your assets.',
    figure: 'All yours',
    title: 'No lock-in',
    text: 'Your website, listing and content stay yours.',
    style: 'bg-primary-color/20 text-white lg:col-span-1',
  },
];

export default function ImpactStats() {
  return (
    <section className="relative w-full overflow-hidden border-b border-base-c bg-black py-12 sm:py-16 lg:h-screen lg:max-h-screen lg:py-8">
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:h-full lg:min-h-0 lg:px-8">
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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-6 lg:grid-rows-2 lg:gap-4">
          {impactTiles.map((tile) => (
            <article
              key={tile.label}
              className={`relative flex min-h-52 flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 lg:min-h-0 ${tile.style}`}
            >
              {tile.image && (
                <>
                  <Image
                    src={tile.image}
                    alt="A customer using a mobile device"
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-primary-color/20" />
                </>
              )}
              <div className="relative z-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-wide opacity-70">
                  {tile.label}
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold leading-snug sm:text-xl">
                  {tile.title}
                </h3>
              </div>

              <div className="relative z-10">
                <p className="font-heading text-4xl font-medium leading-none sm:text-5xl">
                  {tile.figure}
                </p>
                <p className="mt-2 max-w-sm font-sans text-xs leading-relaxed opacity-80 sm:text-sm">
                  {tile.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}