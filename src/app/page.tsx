import { BackgroundLayer } from "@/components/background-layer";
import { Navbar } from "@/components/navbar";
import { PixelHero } from "@/components/pixel-hero";
import { ExperienceSection } from "@/components/experience-section";
import { HorizontalKarya } from "@/components/horizontal-karya";
import { HeroDiagram } from "@/components/hero-diagram";
import { Footer } from "@/components/footer";
import { PixelDitherLoader } from "@/components/pixel-dither-loader";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-transparent">
      {/* Fast 1-Bit Pixel Dither Avatar Loader (Click or Esc to skip) */}
      <PixelDitherLoader />

      {/* Global Background Sunset Pixel Sky Layer */}
      <BackgroundLayer />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1">
          {/* 16-Bit Pixel Hero & System Properties Summary */}
          <PixelHero />

          {/* 01 // Work Experience (Jepreto & Bethsaida), Education & Skills */}
          <ExperienceSection />

          {/* 02 // Selected Projects & Case Studies (Horizontal Sticky Roll Showcase) */}
          <section id="karya" className="w-full">
            <HorizontalKarya projects={projects} />
          </section>

          {/* 03 // Interactive System Architecture Diagram */}
          <section
            id="arsitektur"
            className="py-8 sm:py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full"
          >
            <HeroDiagram />
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
