export interface NavItem {
  label: string;
  href: string;
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  iconName: "server" | "git-branch" | "shield-check";
  meta: string;
}

export interface EcosystemItem {
  id: string;
  label: string;
  badge: string;
  iconName: "container" | "package" | "blocks" | "layers";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  name: "KrongDevs",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://krongdevs.org",
  wordmark: {
    prefix: "krong",
    suffix: "devs",
  },
  tagline: "Simplicity in Infrastructure.",
  description:
    "Self-hosted, open-source identity, CI/CD, and security tools crafted for modern engineering teams.",
  location: "Phnom Penh, Cambodia",
  copyrightYear: 2026,
  license: "MIT License",
  licenseUrl: "https://opensource.org/licenses/MIT",
  githubOrgUrl: "https://github.com/krongdevs",
  communityUrl: "https://github.com/orgs/krongdevs/discussions",
  navItems: [
    { label: "Projects", href: "#projects" },
    { label: "Why KrongDevs", href: "#why-krongdevs" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Team", href: "#team" },
    { label: "Community", href: "#community" },
  ] satisfies NavItem[],
  faqs: [
    {
      question: "What is KrongDevs?",
      answer:
        "KrongDevs (github.com/krongdevs) is an open-source software engineering lab based in Phnom Penh, Cambodia. It builds self-hosted DevOps, identity, CI/CD, and security infrastructure combining modern engineering with Khmer heritage naming.",
    },
    {
      question: "What open-source projects does KrongDevs build?",
      answer:
        "KrongDevs develops AngkorGate (open-source IAM with OAuth 2.0, OIDC, Passkeys/WebAuthn, and RBAC), CheyBuild (a no-code visual CI/CD builder generating production Jenkinsfiles), and Bonteay / បន្ទាយ (a zero-knowledge password and secrets manager).",
    },
    {
      question: "Can KrongDevs tools be self-hosted in production?",
      answer:
        "Yes. Every KrongDevs project is engineered for sovereign self-hosting via Docker, Docker Compose, Kubernetes (k3s/Helm), or bare metal with zero vendor lock-in.",
    },
    {
      question: "How are KrongDevs projects licensed?",
      answer:
        "KrongDevs open-source projects are released under the permissive MIT License, making them free to inspect, self-host, modify, and use in both personal and commercial environments.",
    },
  ] satisfies FaqItem[],
};

export const featurePillars: FeaturePillar[] = [
  {
    id: "self-host",
    title: "Self-Host Anywhere",
    description:
      "Deploy effortlessly via Docker, Kubernetes (k3s/Helm), or bare metal with zero vendor lock-in.",
    iconName: "server",
    meta: "docker · k3s · helm · bare-metal",
  },
  {
    id: "open-default",
    title: "Open by Default",
    description:
      "Transparent codebases, clean architectures, and community-driven roadmaps under github.com/krongdevs.",
    iconName: "git-branch",
    meta: "mit licensed · open source",
  },
  {
    id: "security-first",
    title: "Security First",
    description:
      "Built around modern standards like WebAuthn, RBAC, and zero-knowledge principles.",
    iconName: "shield-check",
    meta: "fido2 · rbac · zero-knowledge",
  },
];

export const ecosystemItems: EcosystemItem[] = [
  {
    id: "ghcr",
    label: "ghcr.io/krongdevs/*",
    badge: "Container Registry",
    iconName: "container",
  },
  {
    id: "npm",
    label: "@krongdevs/*",
    badge: "Open Packages",
    iconName: "package",
  },
  {
    id: "helm",
    label: "Kubernetes / Helm Ready",
    badge: "Cloud Native",
    iconName: "blocks",
  },
  {
    id: "compose",
    label: "Docker Compose",
    badge: "Self-Hosted",
    iconName: "layers",
  },
];
