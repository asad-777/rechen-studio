import React from 'react';
import ContactIntro from '../../components/contact/ContactIntro';
import Consultation from '../../components/contact/Consultation';
import Faq from '../../components/common/Faq';

export const metadata = {
  title: "Contact",
  description: "Get in touch with Araa Soft. Book a strategy discovery call to audit your trade business website, discuss custom web application engineering, and boost local Google rankings.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Araa Soft | Custom Web Development, Local SEO & AI Automation / Contact",
    description: "Book a strategy discovery call to audit your website, discuss custom web app engineering, local SEO rankings, and automated lead workflows.",
    url: "https://araasoft.com/contact-us",
  },
  twitter: {
    title: "Araa Soft | Custom Web Development, Local SEO & AI Automation / Contact",
    description: "Get in touch with Araa Soft. Book a discovery call to audit your trade website and local Google rankings.",
  },
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <ContactIntro />
      <Consultation />
      <Faq
        title="Scoping & Onboarding FAQ"
        subtitle="Common questions regarding kickoff timelines, pricing models, and lead setup."
      />
    </div>
  );
}
