import { AnnouncementBanner } from "@/components/landing/announcement-banner";
import { SiteNav } from "@/components/landing/site-nav";
import { Hero } from "@/components/landing/hero";
import { TrustSection } from "@/components/landing/trust-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { AgentsSection } from "@/components/landing/agents-section";
import { ComplementsSection } from "@/components/landing/complements-section";
import { PacksSection } from "@/components/landing/packs-section";
import { ProcessSection } from "@/components/landing/process-section";
import { DiagnosisForm } from "@/components/landing/diagnosis-form";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <>
      <AnnouncementBanner />
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <HowItWorks />
        <AgentsSection />
        <ComplementsSection />
        <PacksSection />
        <ProcessSection />
        <DiagnosisForm />
      </main>
      <Footer />
    </>
  );
}
