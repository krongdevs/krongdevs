import { Background3D } from "@/components/Background3D";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsBentoGrid } from "@/components/ProjectsBentoGrid";
import { WhyKrongDevs } from "@/components/WhyKrongDevs";
import { EcosystemStrip } from "@/components/EcosystemStrip";
import { TeamSection } from "@/components/TeamSection";
import { FaqSection } from "@/components/FaqSection";
import { CommunityCta } from "@/components/CommunityCta";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#070B14] text-slate-50">
      <StructuredData />

      {/* Interactive WebGL 3D infrastructure background */}
      <Background3D />

      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-krong-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />

      <Navbar />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <ProjectsBentoGrid />
        <WhyKrongDevs />
        <EcosystemStrip />
        <TeamSection />
        <FaqSection />
        <CommunityCta />
      </main>

      <Footer />
    </div>
  );
}
