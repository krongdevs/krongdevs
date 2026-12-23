import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Noto_Sans_Khmer } from "next/font/google";
import { AngkorGateProvider } from "@angkorgate/nextjs";
import { ColorModeProvider } from "@/components/ColorModeContext";
import {
  ANGKORGATE_COOKIE_PREFIX,
  ANGKORGATE_OIDC_SCOPE,
  DEFAULT_ANGKORGATE_CLIENT_ID,
  DEFAULT_ANGKORGATE_CONSOLE_URL,
  DEFAULT_ANGKORGATE_URL,
} from "@/lib/auth";
import { COLOR_MODE_INIT_SCRIPT } from "@/lib/color-mode";
import { siteConfig } from "@/data/site";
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
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description:
    "Self-hosted, open-source identity (AngkorGate), CI/CD (CheyBuild), and zero-knowledge security (Bonteay) tools crafted for modern engineering teams. Built in Phnom Penh, Cambodia.",
  applicationName: siteConfig.name,
  category: "Developer Tools",
  keywords: [
    "KrongDevs",
    "krongdevs",
    "open source infrastructure",
    "self-hosted DevOps",
    "AngkorGate",
    "CheyBuild",
    "Bonteay",
    "បន្ទាយ",
    "open source IAM",
    "WebAuthn FIDO2",
    "visual CI/CD Jenkinsfile",
    "zero-knowledge password manager",
    "Cambodia open source",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.githubOrgUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "32x32" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Open-source DevOps, identity, CI/CD, and zero-knowledge security infrastructure. Built in Phnom Penh, Cambodia.",
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KrongDevs — Simplicity in Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Self-hosted, open-source identity, CI/CD, and security tools crafted for modern engineering teams.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#070B14" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${notoSansKhmer.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_MODE_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col selection:bg-amber-500/25 selection:text-amber-900 dark:selection:text-amber-200">
        <ColorModeProvider>
          <AngkorGateProvider
            clientId={
              process.env.NEXT_PUBLIC_ANGKORGATE_CLIENT_ID ||
              DEFAULT_ANGKORGATE_CLIENT_ID
            }
            baseUrl={
              process.env.NEXT_PUBLIC_ANGKORGATE_URL ||
              DEFAULT_ANGKORGATE_URL
            }
            consoleUrl={
              process.env.NEXT_PUBLIC_ANGKORGATE_CONSOLE_URL ||
              DEFAULT_ANGKORGATE_CONSOLE_URL
            }
            scope={
              process.env.NEXT_PUBLIC_ANGKORGATE_SCOPE ||
              ANGKORGATE_OIDC_SCOPE
            }
            cookiePrefix={ANGKORGATE_COOKIE_PREFIX}
          >
            {children}
          </AngkorGateProvider>
        </ColorModeProvider>
      </body>
    </html>
  );
}
