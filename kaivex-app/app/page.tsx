import { AboutSection } from "@/components/site/about-section";
import { ContactSection } from "@/components/site/contact-section";
import { Hero } from "@/components/site/hero";
import { ProcessSection } from "@/components/site/process-section";
import { RevealEffects } from "@/components/site/reveal-effects";
import { ServicesSection } from "@/components/site/services-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { SolutionsModalProvider } from "@/components/site/solutions-modal";

export default function Home() {
  return (
    <SolutionsModalProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteNav />

      <main id="main">
        <Hero />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <RevealEffects />
    </SolutionsModalProvider>
  );
}
