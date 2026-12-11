import { Hero } from "@/components/Hero";
import { Chapter1 } from "@/components/Chapter1";
import { Chapter2 } from "@/components/Chapter2";
import { Chapter3 } from "@/components/Chapter3";
import { CapabilityMap } from "@/components/CapabilityMap";
import { RecognitionSection } from "@/components/RecognitionSection";
import { ImpactDashboard } from "@/components/ImpactDashboard";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ChapterRail } from "@/components/ChapterRail";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-background">
      <div className="blueprint-grid" aria-hidden="true" />
      <SmoothScroll />
      <Navbar />

      <main id="content" className="relative z-10 flex-1 overflow-x-clip">
        <ChapterRail />
        <Hero />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <CapabilityMap />
        <RecognitionSection />
        <ImpactDashboard />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
