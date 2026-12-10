import type { Metadata } from "next";
import { BASE_URL } from "@/shared/seo/business";
import Hero from "./hero";
import WhyDifferent from "./why-different";
import HowItWorks from "./how-it-works";
import KidsClasses from "./kids-classes";
import Pricing from "./pricing";
import AboutTutor from "./about";
import Faq from "./faq";
import { LocalBusinessJsonLd } from "@/shared/seo/local-business-jsonld";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <LocalBusinessJsonLd />
      <Hero />
      <WhyDifferent />
      <HowItWorks />
      <KidsClasses />
      <Pricing />
      <AboutTutor />
      <Faq />
    </main>
  );
}
