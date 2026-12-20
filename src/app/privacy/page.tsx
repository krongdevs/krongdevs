import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How KrongDevs handles information on krongdevs.org and our commitment to privacy across our self-hosted, open-source software.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy Policy · ${siteConfig.name}`,
    description:
      "Privacy policy for KrongDevs (krongdevs.org) and our open-source, self-hosted DevOps and security tools.",
    url: "/privacy",
    type: "website",
  },
};

const LAST_UPDATED = "December 20, 2026";

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p>
          <strong>{siteConfig.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
          &ldquo;us&rdquo;) is an open-source software engineering lab based in{" "}
          {siteConfig.location}. We respect your privacy and design both our website (
          <code>{siteConfig.siteUrl}</code>) and our open-source tools around data
          minimization and user sovereignty.
        </p>
        <p>
          This Privacy Policy explains what limited information is processed when you
          visit our website, interact with our open-source repositories, or self-host
          KrongDevs projects such as <strong>AngkorGate</strong>,{" "}
          <strong>CheyBuild</strong>, and <strong>Bonteay (បន្ទាយ)</strong>.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: (
      <>
        <p>
          Our public website does not require account registration, does not run
          advertising networks, and does not sell or rent personal information. We only
          handle minimal data necessary to operate the site:
        </p>
        <ul>
          <li>
            <strong>Preference Storage &amp; Cookies:</strong> We store your interface
            preferences—such as light/dark color mode and homepage theme layout (
            <code>framed</code> or <code>classic</code>)—in your browser using local
            storage and functional cookies. These are strictly used to remember your
            display settings across visits and are not used for cross-site tracking.
          </li>
          <li>
            <strong>Standard Server &amp; Hosting Logs:</strong> When you access our
            website, our hosting infrastructure may automatically record basic technical
            metadata (such as IP address, browser type, referring URL, and request
            timestamp) solely for security, rate limiting, and operational reliability.
          </li>
          <li>
            <strong>Content You Voluntarily Share:</strong> If you open an issue, pull
            request, or discussion on GitHub, or contact us through community channels,
            the information you submit (such as your username, profile, and message) is
            processed on that platform under its own privacy policy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "self-hosted-software",
    title: "Self-Hosted Open-Source Software",
    content: (
      <>
        <p>
          When you deploy KrongDevs projects (including <strong>AngkorGate</strong>,{" "}
          <strong>CheyBuild</strong>, or <strong>Bonteay</strong>) on your own Docker,
          Kubernetes, or bare-metal infrastructure:
        </p>
        <ul>
          <li>
            <strong>Your Data Stays Yours:</strong> All user accounts, credentials,
            pipelines, secrets, logs, and databases are stored exclusively on the
            infrastructure controlled by you or your organization.
          </li>
          <li>
            <strong>No Hidden Telemetry:</strong> We do not collect your end-users&apos;
            personal data, passwords, vault contents, or pipeline definitions from
            self-hosted instances.
          </li>
          <li>
            <strong>Operator Responsibility:</strong> Because you control the deployment,
            you are the data controller for any personal information processed inside
            your self-hosted instance and are responsible for configuring TLS, backups,
            access controls, and compliance with applicable laws.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services & Links",
    content: (
      <>
        <p>
          Our website links to external platforms and loads assets that may be subject to
          third-party privacy policies:
        </p>
        <ul>
          <li>
            <strong>GitHub &amp; Container Registries:</strong> Links to our source code,
            issue trackers, community discussions, and container images (
            <code>github.com/krongdevs</code> and <code>ghcr.io/krongdevs/*</code>) are
            governed by GitHub&apos;s Privacy Statement.
          </li>
          <li>
            <strong>External Documentation &amp; Project Sites:</strong> Visiting
            project subdomains or third-party websites linked from KrongDevs is subject
            to those sites&apos; respective privacy policies.
          </li>
        </ul>
        <p>
          We encourage you to review the privacy policies of any external service you
          interact with.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Security & Retention",
    content: (
      <>
        <p>
          We apply modern security practices to protect our website and public
          infrastructure, including HTTPS encryption, minimal data collection, and
          strict access controls for administrative tools.
        </p>
        <p>
          Browser preference cookies remain on your device until you clear them or change
          your settings. Operational server logs are retained only for as long as needed
          for security auditing and troubleshooting.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your Choices & Rights",
    content: (
      <>
        <p>Depending on your location, you may have rights regarding your personal data:</p>
        <ul>
          <li>
            <strong>Clear Preferences:</strong> You can delete functional cookies or
            reset theme preferences anytime via your browser settings.
          </li>
          <li>
            <strong>Public Contributions:</strong> You may edit or delete issues,
            comments, and discussions you posted directly on GitHub.
          </li>
          <li>
            <strong>Privacy Inquiries:</strong> To request information about any data
            we may hold or ask a privacy question, please reach out through our{" "}
            <a
              href={siteConfig.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Community Discussions
            </a>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "changes",
    title: "Updates to This Policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy as our projects, website features, or legal
          requirements evolve. When we do, we will revise the &ldquo;Last updated&rdquo;
          date at the top of this page. Continued use of the website after an update
          means you acknowledge the revised policy.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have questions or concerns about this Privacy Policy, please open a
          discussion or contact the maintainers via our organization on GitHub:
        </p>
        <ul>
          <li>
            Organization:{" "}
            <a
              href={siteConfig.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/krongdevs
            </a>
          </li>
          <li>
            Community Discussions:{" "}
            <a
              href={siteConfig.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/orgs/krongdevs/discussions
            </a>
          </li>
          <li>Location: {siteConfig.location}</li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal · Privacy"
      title="Privacy Policy"
      subtitle="Transparent, minimal data practices built for open-source developers and self-hosted infrastructure."
      lastUpdated={LAST_UPDATED}
      activePage="privacy"
      sections={sections}
    />
  );
}
