Build a modern, high-craft open-source organization website for "Nokor Labs" (github.com/nokorlabs) using Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, and Lucide icons.

### Visual Identity & Modern Aesthetic
- Aesthetic: Clean, developer-first dark mode inspired by Vercel, Linear, and Supabase.
- Color Palette: Deep slate/navy background (#070B14) with subtle grid lines and radial ambient glows, crisp white/slate typography (#F8FAFC / #94A3B8), and signature gold accents (#F59E0B / #FBBF24) matching the Nokor Labs brand mark.
- Typography: Clean sans-serif (Geist or Inter) paired with monospace (JetBrains Mono) for CLI commands, container image paths, and tech tags.
- Motion & Polish: Subtle glassmorphism cards, hairline borders (border-white/10), hover spotlight effects, smooth scroll, and crisp Framer Motion micro-interactions.

### Brand Context
Nokor Labs is an open-source engineering lab building self-hosted DevOps, security, and cloud infrastructure—combining modern engineering with subtle Khmer heritage naming.

### Page Structure & Sections
1. **Sticky Navbar**
   - Left: Minimalist "N" + Khmer Prasat spire geometric SVG logo placeholder + "nokorlabs" wordmark (white "nokor", gold "labs").
   - Center: Links (`Projects`, `Stack`, `Docs`, `Community`).
   - Right: GitHub icon button with live-style star count badge and a "Get Started" CTA button.

2. **Hero Section**
   - Subtle pill badge: "Open-Source Infrastructure · MIT Licensed".
   - Headline: "Simplicity in Infrastructure."
   - Subheadline: "Self-hosted, open-source identity, CI/CD, and security tools crafted for modern engineering teams."
   - Primary CTA: "Explore Projects" (scrolls to projects). Secondary CTA: "View on GitHub".
   - Interactive terminal / copyable command snippet below the buttons: `docker pull ghcr.io/nokorlabs/angkorgate:latest` with a copy button and toast feedback.

3. **Featured Projects Bento Grid**
   Display the 3 flagship open-source projects in a modern bento grid with interactive hover states, tech-stack badges, status pills, and "GitHub" / "Docs" links:
   - **AngkorGate** (Featured large card)
     - Category: Identity & Access Management (IAM)
     - Tagline: "One Gateway. Every Identity."
     - Description: Open-source IAM platform with OAuth 2.0, OIDC, SSO, Passkeys/WebAuthn (FIDO2), MFA/TOTP, RBAC, and a self-service `/account` portal.
     - Stack: Next.js, NestJS, PostgreSQL, Redis.
   - **CheyBuild**
     - Category: CI/CD Automation
     - Tagline: "Build with Victory."
     - Description: No-code drag-and-drop visual CI/CD pipeline builder that generates production-ready Jenkinsfile configurations.
     - Stack: Visual Builder, Jenkins, Docker.
   - **Bonteay (បន្ទាយ)**
     - Category: Zero-Knowledge Security
     - Tagline: "Your Digital Fortress."
     - Description: Open-source password and secrets manager inspired by Keeper, built for secure team and personal vaults.
     - Status badge: "In Development".

4. **Why Nokor Labs (3-Column Feature Strip)**
   - **Self-Host Anywhere**: Deploy effortlessly via Docker, Kubernetes (k3s/Helm), or bare metal with zero vendor lock-in.
   - **Open by Default**: Transparent codebases, clean architectures, and community-driven roadmaps under `github.com/nokorlabs`.
   - **Security First**: Built around modern standards like WebAuthn, RBAC, and zero-knowledge principles.

5. **Interactive Ecosystem / Architecture Strip**
   - Clean horizontal row showing the registry and ecosystem: `ghcr.io/nokorlabs/*`, `@nokorlabs/*`, Kubernetes/Helm ready, and Docker Compose.

6. **Community & Open-Source Call to Action**
   - Centered sleek card inviting developers to star repos, open issues, or contribute, with buttons for "Contribute on GitHub" and "Join Community".

7. **Minimal Footer**
   - Nokor Labs logo, short bio ("Open-source DevOps, security, and cloud infrastructure. Built in Phnom Penh, Cambodia."), quick links to AngkorGate, CheyBuild, Bonteay, GitHub, and license note.

### Technical Requirements
- Mobile-first, fully responsive across desktop, tablet, and mobile.
- Clean component structure (`src/components/...`) with reusable data arrays so adding future Nokor Labs projects is easy.
- Use crisp inline SVG for the geometric "N" + spire logo placeholder so it scales perfectly in light/dark contexts.
- Ensure high contrast, proper semantic HTML, and zero external broken image dependencies.