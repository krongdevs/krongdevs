"use client";

import * as React from "react";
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
import { FramedHomePage } from "@/components/framed/FramedHomePage";
import {
  HomeThemeProvider,
  useHomeTheme,
} from "@/components/HomeThemeContext";
import type { HomeTheme } from "@/lib/home-theme";
import type { SiteDataBundle } from "@/lib/queries";

function HomeThemeView({ data }: { data: SiteDataBundle }) {
  const { theme } = useHomeTheme();

  if (theme === "framed") {
    return <FramedHomePage data={data} />;
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070B14] dark:text-slate-50">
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
        <ProjectsBentoGrid
          projects={data.projects}
          layout={data.showcaseLayout}
        />
        <WhyKrongDevs featurePillars={data.featurePillars} />
        <EcosystemStrip ecosystemItems={data.ecosystemItems} />
        <TeamSection teamMembers={data.teamMembers} />
        <FaqSection faqs={data.faqs} />
        <CommunityCta />
      </main>

      <Footer projects={data.projects} />
    </div>
  );
}

export function HomePageShell({
  data,
  initialTheme,
}: {
  data: SiteDataBundle;
  initialTheme: HomeTheme;
}) {
  return (
    <HomeThemeProvider initialTheme={initialTheme}>
      <HomeThemeView data={data} />
    </HomeThemeProvider>
  );
}
