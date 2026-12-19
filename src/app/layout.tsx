import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Noto_Sans_Khmer } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKhmer = Noto_Sans_Khmer({
  variable: "--font-noto-khmer",
  subsets: ["khmer"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nokor Labs — Simplicity in Infrastructure",
    template: "%s · Nokor Labs",
  },
  description:
    "Self-hosted, open-source identity, CI/CD, and zero-knowledge security tools crafted for modern engineering teams. Built in Phnom Penh, Cambodia.",
  keywords: [
    "Nokor Labs",
    "open source",
    "self-hosted",
    "AngkorGate",
    "CheyBuild",
    "Bonteay",
    "IAM",
    "WebAuthn",
    "CI/CD",
    "DevOps",
    "Cambodia",
  ],
  authors: [{ name: "Nokor Labs", url: "https://github.com/nokorlabs" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Nokor Labs — Simplicity in Infrastructure",
    description:
      "Open-source DevOps, security, and cloud infrastructure. Self-hosted IAM, visual CI/CD, and zero-knowledge vaults.",
    siteName: "Nokor Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nokor Labs — Simplicity in Infrastructure",
    description:
      "Self-hosted, open-source identity, CI/CD, and security tools crafted for modern engineering teams.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070B14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${notoSansKhmer.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#070B14] text-slate-50 flex flex-col selection:bg-amber-500/25 selection:text-amber-200">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
