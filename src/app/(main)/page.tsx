import Hero from "./hero";
import WhyDifferent from "./why-different";
import HowItWorks from "./how-it-works";
import AboutTutor from "./about";
import Faq from "./faq";
import LessonSample from "./lesson-sample";
import Contact from "./contact";
import { LocalBusinessJsonLd } from "@/shared/seo/local-business-jsonld";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <LocalBusinessJsonLd />
      <Hero />
      <WhyDifferent />
      <HowItWorks />
      {/* Group sessions are paused for now; restore these sections if that offer returns.
      <CalendarSection />
      <LocalClasses />
      */}
      <LessonSample />
      <AboutTutor />
      <Faq />
      <Contact />
    </main>
  );
}
