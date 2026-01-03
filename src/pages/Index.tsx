import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import DeliverablesSection from "@/components/landing/DeliverablesSection";
import ManagementHighlight from "@/components/landing/ManagementHighlight";
import PricingSection from "@/components/landing/PricingSection";
import ProcessTimeline from "@/components/landing/ProcessTimeline";
import TrustSection from "@/components/landing/TrustSection";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTA from "@/components/landing/FinalCTA";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";
import Footer from "@/components/landing/Footer";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import TrackingScripts from "@/components/TrackingScripts";
import ScrollReveal from "@/components/landing/ScrollReveal";
import SocialProofNotifications from "@/components/landing/SocialProofNotifications";
import BackToTop from "@/components/landing/BackToTop";
import ScrollProgressIndicator from "@/components/landing/ScrollProgressIndicator";
import { usePageLayout, DEFAULT_SECTIONS, PageSection } from "@/hooks/usePageLayout";

const SECTION_COMPONENTS: Record<string, React.FC> = {
  hero: HeroSection,
  problem: ProblemSection,
  deliverables: DeliverablesSection,
  management: ManagementHighlight,
  pricing: PricingSection,
  process: ProcessTimeline,
  trust: TrustSection,
  faq: FAQSection,
  finalcta: FinalCTA,
};

const Index = () => {
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get("preview") === "true";
  const isEditor = searchParams.get("editor") === "true";
  const sectionsParam = searchParams.get("sections");
  
  const { data: savedSections } = usePageLayout();
  const [orderedSections, setOrderedSections] = useState<PageSection[]>(DEFAULT_SECTIONS);

  useEffect(() => {
    if (isPreview && sectionsParam) {
      // In preview mode, use sections from URL params
      const sectionIds = sectionsParam.split(",");
      const ordered = sectionIds
        .map((id, index) => {
          const section = DEFAULT_SECTIONS.find((s) => s.id === id);
          return section ? { ...section, order: index, enabled: true } : null;
        })
        .filter(Boolean) as PageSection[];
      setOrderedSections(ordered);
    } else if (savedSections) {
      // In live mode, use saved sections from database
      setOrderedSections(savedSections);
    }
  }, [isPreview, sectionsParam, savedSections]);

  // Listen for highlight messages from parent
  useEffect(() => {
    if (!isEditor) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === "HIGHLIGHT_SECTION") {
        const sectionId = event.data.sectionId;
        // Remove previous highlights
        document.querySelectorAll("[data-section-id]").forEach((el) => {
          el.classList.remove("ring-2", "ring-primary", "ring-offset-2");
        });
        // Add highlight to selected section
        if (sectionId) {
          const element = document.querySelector(`[data-section-id="${sectionId}"]`);
          if (element) {
            element.classList.add("ring-2", "ring-primary", "ring-offset-2");
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [isEditor]);

  const handleSectionClick = (sectionId: string) => {
    if (isEditor && window.parent !== window) {
      window.parent.postMessage({ type: "SECTION_CLICKED", sectionId }, "*");
    }
  };

  const enabledSections = orderedSections
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-background">
      {!isPreview && <ScrollProgressIndicator />}
      {!isPreview && <TrackingScripts />}
      <Header />
      <main className="pt-16">
        {enabledSections.map((section, index) => {
          const Component = SECTION_COMPONENTS[section.type];
          if (!Component) return null;

          const sectionElement = (
            <div
              key={section.id}
              data-section-id={section.id}
              onClick={() => handleSectionClick(section.id)}
              className={isEditor ? "cursor-pointer transition-all hover:ring-2 hover:ring-primary/50" : ""}
            >
              <Component />
            </div>
          );

          // Skip scroll reveal in preview/editor mode for faster loading
          if (isPreview || isEditor) {
            return sectionElement;
          }

          return (
            <ScrollReveal key={section.id} delay={index > 0 ? 100 : 0}>
              {sectionElement}
            </ScrollReveal>
          );
        })}
      </main>
      <Footer />
      {!isPreview && (
        <>
          <StickyMobileCTA />
          <WhatsAppButton />
          <SocialProofNotifications />
          <BackToTop />
        </>
      )}
    </div>
  );
};

export default Index;
