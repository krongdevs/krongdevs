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

export const siteConfig = {
  name: "Nokor Labs",
  wordmark: {
    prefix: "nokor",
    suffix: "labs",
  },
  tagline: "Simplicity in Infrastructure.",
  description:
    "Self-hosted, open-source identity, CI/CD, and security tools crafted for modern engineering teams.",
  location: "Phnom Penh, Cambodia",
  copyrightYear: 2026,
  license: "MIT License",
  githubOrgUrl: "https://github.com/nokorlabs",
  communityUrl: "https://github.com/orgs/nokorlabs/discussions",
  starCount: "1.4k",
  navItems: [
    { label: "Projects", href: "#projects" },
    { label: "Why Nokor", href: "#why-nokor" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Community", href: "#community" },
  ] satisfies NavItem[],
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
      "Transparent codebases, clean architectures, and community-driven roadmaps under github.com/nokorlabs.",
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
    label: "ghcr.io/nokorlabs/*",
    badge: "Container Registry",
    iconName: "container",
  },
  {
    id: "npm",
    label: "@nokorlabs/*",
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
