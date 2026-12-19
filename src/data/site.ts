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

export interface EcosystemTarget {
  id: string;
  label: string;
  badge: string;
  summary: string;
  snippetLabel: string;
  snippet: string;
  iconName: "container" | "package" | "blocks" | "terminal";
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
  heroCommand: "docker pull ghcr.io/nokorlabs/angkorgate:latest",
  navItems: [
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Docs", href: "#docs" },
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
    meta: "mit licensed · public rfcs",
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

export const ecosystemTargets: EcosystemTarget[] = [
  {
    id: "ghcr",
    label: "ghcr.io/nokorlabs/*",
    badge: "OCI Registry",
    summary: "Signed multi-arch container images (amd64 & arm64) published automatically on every release tag.",
    snippetLabel: "Container Pull",
    snippet: "docker pull ghcr.io/nokorlabs/angkorgate:latest",
    iconName: "container",
  },
  {
    id: "npm",
    label: "@nokorlabs/*",
    badge: "SDK & Packages",
    summary: "Strictly typed TypeScript SDKs, OIDC middleware, and cryptographic client primitives.",
    snippetLabel: "Package Install",
    snippet: "pnpm add @nokorlabs/sdk",
    iconName: "package",
  },
  {
    id: "helm",
    label: "Kubernetes / Helm Ready",
    badge: "Cloud Native",
    summary: "Production Helm charts tuned for k3s and managed Kubernetes with readiness probes and HPA.",
    snippetLabel: "Helm Install",
    snippet: "helm install angkorgate oci://ghcr.io/nokorlabs/charts/angkorgate",
    iconName: "blocks",
  },
  {
    id: "compose",
    label: "Docker Compose",
    badge: "Quickstart",
    summary: "Single-command local and homelab stacks with PostgreSQL, Redis, and TLS reverse proxy.",
    snippetLabel: "Compose Up",
    snippet: "curl -fsSL https://nokorlabs.org/compose.yml -o compose.yml && docker compose up -d",
    iconName: "terminal",
  },
];
