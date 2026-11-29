import React from "react";
import Script from "next/script";
import Hero from "../components/home/Hero";
import BrandsMarquee from "../components/home/BrandsMarquee";
import AffiliationCarousel from "../components/home/AffiliationCarousel";
import ImpactStats from "../components/common/ImpactStats";
import ProblemStatement from "../components/home/ProblemStatement";
import WhoWeHelp from "../components/home/WhoWeHelp";
import ServicesOverview from "../components/common/ServicesOverview";
import ProcessSteps from "../components/process/ProcessSteps";
import TestimonialsSection from "../components/common/TestimonialsSection";
import FoundersSection from "../components/home/FoundersSection";
import Faq from "../components/common/Faq";
import ContactCta from "../components/common/ContactCta";
import TargetCursor from "../components/common/TargetCursor";
import HomeInteractionTracker from "../components/analytics/HomeInteractionTracker";
import HomeClientWrapper from "../components/home/HomeClientWrapper";
import SchemaMarkup from "../components/seo/SchemaMarkup";
import { faqsData } from "../data/faqsData";

export default function Home() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <HomeClientWrapper>
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        cursorColor="#14C38E"
      />
      <HomeInteractionTracker />
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-home" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
      <Hero />

      {/* <AffiliationCarousel /> */}
      <ServicesOverview />
      <ProblemStatement />

      <TestimonialsSection />

      {/* <WhoWeHelp /> */}

      <ProcessSteps />
      <ImpactStats />
      <BrandsMarquee />

      {/* <FoundersSection /> */}

      <Faq />

      <ContactCta />
      <SchemaMarkup
        schemaData={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqsData.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
    </HomeClientWrapper>
  );
}
// asad was here