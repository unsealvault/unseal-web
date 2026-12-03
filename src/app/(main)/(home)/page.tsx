import EncryptionPage from "@/components/encryptionPage";
import FaqSection from "@/components/faq-accordion";
import UnsealHero from "@/components/hero-banner";
import HowItWorks from "@/components/how-it-works";
import PricingSection from "@/components/pricing-section";
import PublicVaultTeaser from "@/components/public-vault-teaser";
import QuoteBanner from "@/components/quote-banner";  

export default function HomePage() {
  return (
    <main>
      <section className="relative">
        <UnsealHero />
        <HowItWorks />
        <EncryptionPage />
        <PublicVaultTeaser />
        <FaqSection />
        <QuoteBanner />
        <PricingSection /> 
      </section>
    </main>
  );
}