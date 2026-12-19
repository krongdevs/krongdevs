export type ProjectStatus = "Active" | "Beta" | "In Development";

export interface NokorProject {
  id: string;
  slug: string;
  name: string;
  khmerName?: string;
  category: string;
  tagline: string;
  description: string;
  featured?: boolean;
  status: ProjectStatus;
  stack: string[];
  githubUrl: string;
  docsAnchor: string;
  imagePull?: string;
  highlights: string[];
  quickstartCommand: string;
  architectureNote: string;
}

export const projects: NokorProject[] = [
  {
    id: "angkorgate",
    slug: "angkorgate",
    name: "AngkorGate",
    category: "Identity & Access Management (IAM)",
    tagline: "One Gateway. Every Identity.",
    description:
      "Open-source IAM platform with OAuth 2.0, OIDC, SSO, Passkeys/WebAuthn (FIDO2), MFA/TOTP, RBAC, and a self-service /account portal.",
    featured: true,
    status: "Active",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com/nokorlabs/angkorgate",
    docsAnchor: "#docs",
    imagePull: "ghcr.io/nokorlabs/angkorgate:latest",
    highlights: [
      "OAuth 2.0 / OIDC Authorization Server with PKCE",
      "Passkeys & WebAuthn (FIDO2) passwordless login",
      "Granular RBAC policies & session introspection",
      "Built-in self-service /account security portal",
    ],
    quickstartCommand: "docker pull ghcr.io/nokorlabs/angkorgate:latest",
    architectureNote:
      "Stateless edge JWT validation backed by Redis session revocation and PostgreSQL multi-tenant schema isolation.",
  },
  {
    id: "cheybuild",
    slug: "cheybuild",
    name: "CheyBuild",
    category: "CI/CD Automation",
    tagline: "Build with Victory.",
    description:
      "No-code drag-and-drop visual CI/CD pipeline builder that generates production-ready Jenkinsfile configurations.",
    featured: false,
    status: "Active",
    stack: ["Visual Builder", "Jenkins", "Docker"],
    githubUrl: "https://github.com/nokorlabs/cheybuild",
    docsAnchor: "#docs",
    imagePull: "ghcr.io/nokorlabs/cheybuild:latest",
    highlights: [
      "Node-graph pipeline canvas with live stage validation",
      "Deterministic declarative Jenkinsfile AST compiler",
      "Pre-wired Docker buildx, Trivy scan & deploy blocks",
    ],
    quickstartCommand: "docker pull ghcr.io/nokorlabs/cheybuild:latest",
    architectureNote:
      "Compiles visual DAG graphs directly into clean, idiomatic declarative Groovy Jenkinsfiles with zero lock-in.",
  },
  {
    id: "bonteay",
    slug: "bonteay",
    name: "Bonteay",
    khmerName: "បន្ទាយ",
    category: "Zero-Knowledge Security",
    tagline: "Your Digital Fortress.",
    description:
      "Open-source password and secrets manager inspired by Keeper, built for secure team and personal vaults.",
    featured: false,
    status: "In Development",
    stack: ["Zero-Knowledge", "AES-256-GCM", "Argon2id"],
    githubUrl: "https://github.com/nokorlabs/bonteay",
    docsAnchor: "#docs",
    imagePull: "ghcr.io/nokorlabs/bonteay:edge",
    highlights: [
      "Client-side vault encryption before any byte leaves device",
      "Shared team folders with envelope key wrapping",
      "Audit trail & emergency break-glass access policies",
    ],
    quickstartCommand: "git clone https://github.com/nokorlabs/bonteay.git",
    architectureNote:
      "Server stores only authenticated ciphertext blobs; master key derivation remains strictly in client memory.",
  },
];
