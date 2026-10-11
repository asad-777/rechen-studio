import React from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import TrackedLink from './TrackedLink';

export default function ServicesOverview() {
  const services = [
    {
      title: "Custom Coded Websites",
      svg: "/svgs/undraw_system-interface_jffo.svg",
      highlights: ["Insane Mobile Load Times", "Targeted Zip-Code Landing Pages", "Booking Funnels & Lead Generation"],
      colSpan: "md:col-span-2 lg:col-span-1"
    },
    {
      title: "Local & Ai SEO ",
      svg: "/svgs/undraw_growth-analytics_vzjz.svg",
      highlights: ["Google Buisness Optimization", "Long Short Keyword Ranking", "Faq, Schema Markups & AIO"],
      colSpan: "md:col-span-1"
    },
    {
  title: "AI Chatbots & Integrations",
  svg: "/svgs/undraw_printing-invoices_g6c9.svg",
  highlights: ["Latest AI Tech Integration", "24/7 AI Customer Support", "AI Insights and Analytics"],
  colSpan: "md:col-span-1"
    }
  ];

  return (
    <section id="services" className="relative w-full bg-black z-10">
      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      <div className="flex flex-col lg:flex-row items-center text-center lg:items-end lg:text-left justify-between gap-8 mb-16">
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-text-content tracking-tight leading-tight">
            What we bring to the table            
          </h2>
        </div>

        <TrackedLink
          href="/services"
          action="services_overview_click"
          actionData={{ action: 'see_all_services' }}
          className="cursor-target w-fit inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-base-b hover:bg-base-c border border-base-c text-text-content font-mono text-sm font-bold uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer"
        >
          <span>See All Service</span>
          <ArrowUpRight weight="bold" className="w-4 h-4 text-primary-color" />
        </TrackedLink>
      </div>

      <div className="grid lg:grid-cols-3 grid-cols-1 gap-2">
        {services.map((service, idx) => {
          return (
            <div
              key={idx}
              className={`group relative p-8 sm:p-9 flex flex-col justify-start overflow-hidden  space-y-6 `}
            >
              {/* Top Accent line */}
              
              <div>
                <div className="h-36 w-full flex items-center justify-center overflow-hidden text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.svg}
                    alt={`${service.title} illustration`}
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-heading text-xl pt-6 sm:text-3xl font-bold text-text-content text-center">
                  {service.title}
                </h3>
              </div>

              {/* Bullet highlights */}
              <div className="pt-4 border-t border-base-c/60 space-y-2.5">
                <ul className="space-y-2 flex flex-col items-center lg:items-start">
                  {service.highlights.map((item, i) => (
                    <li key={i} className="flex items-center text-start gap-2.5 text-base font-smooch text-text-content/90">
                      <span>◈ {item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
