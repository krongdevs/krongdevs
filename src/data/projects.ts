export type ProjectStatus = "Active" | "Beta" | "In Development";

export type ProjectIconKey =
  | "fingerprint"
  | "workflow"
  | "lock"
  | "shield"
  | "terminal"
  | "cpu"
  | "globe"
  | "database";

export interface NokorProject {
  id: string;
  slug: string;
  name: string;
  khmerName?: string;
  category: string;
  /** Short label used in the category filter pills */
  filterTag: string;
  icon: ProjectIconKey;
  tagline: string;
  description: string;
  featured?: boolean;
  status: ProjectStatus;
  stack: string[];
  features: string[];
  websiteUrl?: string;
  githubUrl: string;
}

/**
 * Add new Nokor Labs open-source projects here.
 * Cards, category filter pills, and grid columns adapt automatically.
 */
export const projects: NokorProject[] = [
  {
    id: "angkorgate",
    slug: "angkorgate",
    name: "AngkorGate",
    category: "Identity & Access Management (IAM)",
    filterTag: "Identity",
    icon: "fingerprint",
    tagline: "One Gateway. Every Identity.",
    description:
      "Open-source IAM platform built for modern authentication, single sign-on, and fine-grained access control.",
    featured: true,
    status: "Active",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    features: [
      "OAuth 2.0, OIDC & centralized SSO",
      "Passkeys / WebAuthn (FIDO2) & MFA/TOTP",
      "Fine-grained RBAC & session control",
      "Self-service /account security portal",
    ],
    websiteUrl: "https://angkorgate.nokorlabs.org",
    githubUrl: "https://github.com/nokorlabs/angkorgate",
  },
  {
    id: "cheybuild",
    slug: "cheybuild",
    name: "CheyBuild",
    category: "CI/CD Automation",
    filterTag: "CI/CD",
    icon: "workflow",
    tagline: "Build with Victory.",
    description:
      "No-code drag-and-drop visual CI/CD pipeline builder that generates production-ready Jenkinsfile configurations.",
    featured: false,
    status: "Active",
    stack: ["Visual Builder", "Jenkins", "Docker"],
    features: [
      "Drag-and-drop visual pipeline canvas",
      "Production-ready Jenkinsfile generation",
      "Reusable Docker build & deploy stages",
    ],
    websiteUrl: "https://cheybuild.nokorlabs.org",
    githubUrl: "https://github.com/nokorlabs/cheybuild",
  },
  {
    id: "bonteay",
    slug: "bonteay",
    name: "Bonteay",
    khmerName: "បន្ទាយ",
    category: "Zero-Knowledge Security",
    filterTag: "Security",
    icon: "lock",
    tagline: "Your Digital Fortress.",
    description:
      "Open-source password and secrets manager inspired by Keeper, built for secure team and personal vaults.",
    featured: false,
    status: "In Development",
    stack: ["Zero-Knowledge", "AES-256-GCM", "Argon2id"],
    features: [
      "Client-side zero-knowledge vault encryption",
      "Team & personal credential sharing",
      "Self-hosted sovereign secrets storage",
    ],
    websiteUrl: "https://bonteay.nokorlabs.org",
    githubUrl: "https://github.com/nokorlabs/bonteay",
  },
];
