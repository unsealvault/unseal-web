import ComposeFocus from "@/components/compose-focus";
import EncryptionPage from "@/components/encryptionPage";
import FaqSection from "@/components/faq-accordion";
import UnsealHero from "@/components/hero-banner";
import HowItWorks from "@/components/how-it-works";
import PricingSection from "@/components/pricing-section";
import PublicLettersTeaser from "@/components/public-letters-teaser";
import QuoteBanner from "@/components/quote-banner";  

export default function HomePage() {
  return (
    <div>
      <ComposeFocus />
      <section className="relative">
        <UnsealHero />
        <PublicLettersTeaser />
        <EncryptionPage />
        <HowItWorks />
        <PricingSection /> 
        <FaqSection />
        <QuoteBanner />
      </section>
    </div>
  );
}