import React from 'react';
import AboutIntro from '../../components/about/AboutIntro';
import TestimonialsSection from '../../components/common/TestimonialsSection';
import ProcessSteps from '../../components/process/ProcessSteps';
import ImpactStats from '../../components/common/ImpactStats';
import AboutPoliciesSection from '../../components/about/AboutPoliciesSection';
import Faq from '../../components/common/Faq';
import ContactCta from '../../components/common/ContactCta';

export const metadata = {
  title: "About Us",
  description: "Learn about Araa Soft's engineering standards, zero vendor lock-in guarantee, 100% intellectual property code ownership, and transparent sprint milestones.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Araa Soft | Custom Web Development, Local SEO & AI Automation / About Us",
    description: "Discover Araa Soft's engineering standards, zero vendor lock-in guarantee, 100% intellectual property code ownership, and transparent sprint-based deliverables.",
    url: "https://araasoft.com/about",
  },
  twitter: {
    title: "Araa Soft | Custom Web Development, Local SEO & AI Automation / About Us",
    description: "Learn about Araa Soft's engineering standards, zero vendor lock-in guarantee, and 100% code ownership.",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <AboutIntro />
      <TestimonialsSection />
      <ProcessSteps />
      <ImpactStats />
      <AboutPoliciesSection />
      <Faq
        title="About Working With Us"
        subtitle="Frequently asked questions regarding our contracts, deliverables, and team dynamics."
      />
      <ContactCta />
    </div>
  );
}
