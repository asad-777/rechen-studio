import React from "react";

const stats = [
  { value: "14", label: "Custom Websites Built" },
  { value: "17", label: "Ai360 Transformations Done" },
  { value: "37", label: "Businesses Helped" },
];

const testimonials = [
  {
    name: "Dan Whitcombe",
    company: "Whitcombe Plumbing",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "Ai360 is great, now i am on chatgpt and google, top of the search in my town. Thanks to Mathew and Araasoft.",
  },
  {
    name: "Marcus Bell",
    company: "Bell Electrical",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    quote:
      "Been live 2 month. 36 enquiries and 17 jobs booked. The old site took me two 6 months to get the same results.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative w-full border-b border-base-c bg-black py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-text-content sm:text-4xl">
          See what our customers say about us<span className="text-primary-color">.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-14 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
          <div className="space-y-14">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name}>
                <blockquote className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-1 -top-7 select-none font-sans text-6xl leading-none text-primary-color/60 sm:text-7xl"
                  >
                    &ldquo;
                  </span>
                  <p className="pl-8 font-sans text-lg leading-relaxed text-text-content sm:text-xl lg:text-2xl">
                    {testimonial.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 pl-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={testimonial.avatar}
                    alt=""
                    width="48"
                    height="48"
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-heading text-base font-semibold text-text-content">
                      {testimonial.name}
                    </p>
                    <p className="font-sans text-sm text-text-content/60">
                      {testimonial.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <dl className="grid grid-cols-3 gap-6 lg:block lg:space-y-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1.5 font-sans  text-text-content/80 text-2xl">
                  {stat.label}
                </dt>
                <dd className="font-heading text-3xl font-semibold leading-none tracking-tight tabular-nums text-text-content align-center sm:text-5xl">
                  {stat.value}+
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
