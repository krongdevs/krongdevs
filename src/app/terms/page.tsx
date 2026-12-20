import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing your use of the KrongDevs website and our MIT-licensed open-source software projects.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms & Conditions · ${siteConfig.name}`,
    description:
      "Terms and conditions for KrongDevs (krongdevs.org) and our open-source DevOps, IAM, and security tools.",
    url: "/terms",
    type: "website",
  },
};

const LAST_UPDATED = "December 20, 2026";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to <strong>{siteConfig.name}</strong>. By accessing or using our
          website (<code>{siteConfig.siteUrl}</code>), documentation, or community links,
          you agree to be bound by these Terms &amp; Conditions. If you do not agree with
          any part of these terms, please discontinue using the website.
        </p>
        <p>
          Specific open-source software repositories published under{" "}
          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/krongdevs
          </a>{" "}
          are additionally governed by their respective license files.
        </p>
      </>
    ),
  },
  {
    id: "open-source-license",
    title: "Open-Source Licensing",
    content: (
      <>
        <p>
          Unless explicitly stated otherwise in a specific repository, KrongDevs
          open-source projects—including <strong>AngkorGate</strong>,{" "}
          <strong>CheyBuild</strong>, and <strong>Bonteay (បន្ទាយ)</strong>—are released
          under the{" "}
          <a
            href={siteConfig.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {siteConfig.license}
          </a>
          .
        </p>
        <ul>
          <li>
            You are free to use, copy, modify, merge, publish, distribute, sublicense,
            and sell copies of MIT-licensed software, subject to including the original
            copyright and permission notice.
          </li>
          <li>
            In the event of any conflict between these Terms &amp; Conditions and a
            repository&apos;s <code>LICENSE</code> file, the repository&apos;s license
            governs your use of that source code.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    content: (
      <>
        <p>When using our website or interacting with KrongDevs community spaces, you agree not to:</p>
        <ul>
          <li>
            Attempt to disrupt, overload, probe, or gain unauthorized access to our
            website, APIs, administrative routes, or hosting infrastructure.
          </li>
          <li>
            Use our website, brand, or open-source tools to engage in unlawful activity,
            distribute malware, or infringe the rights of others.
          </li>
          <li>
            Misrepresent yourself as an official maintainer, sponsor, or authorized
            representative of {siteConfig.name}.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "self-hosted-responsibilities",
    title: "Self-Hosted Deployments",
    content: (
      <>
        <p>
          KrongDevs builds self-hosted infrastructure software intended to be deployed on
          your own environment. When operating a self-hosted instance, you are solely
          responsible for:
        </p>
        <ul>
          <li>
            Securely configuring servers, TLS certificates, secrets, firewall rules, and
            access permissions.
          </li>
          <li>
            Maintaining regular backups, applying security updates, and monitoring your
            deployment.
          </li>
          <li>
            Complying with all applicable privacy, security, and industry regulations for
            your users and workloads.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Branding & Intellectual Property",
    content: (
      <>
        <p>
          While our project source code is openly licensed, the{" "}
          <strong>{siteConfig.name}</strong> name, logo mark, wordmark, and visual brand
          assets (as well as project names such as AngkorGate, CheyBuild, and Bonteay)
          remain the property of {siteConfig.name}.
        </p>
        <p>
          You may accurately reference our projects to describe your use of our software
          or link to our repositories, provided you do not imply official endorsement or
          confuse users about the origin of modified forks.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-Party Links & Dependencies",
    content: (
      <>
        <p>
          Our website and software may link to or integrate with third-party platforms,
          open-source packages, and container registries (such as GitHub, npm, Docker
          Hub, or <code>ghcr.io</code>). We do not control and are not responsible for
          the availability, content, or policies of third-party services.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    content: (
      <>
        <p>
          Our website and open-source software are provided{" "}
          <strong>&ldquo;as is&rdquo;</strong> and{" "}
          <strong>&ldquo;as available&rdquo;</strong>, without warranty of any kind,
          express or implied, including but not limited to warranties of merchantability,
          fitness for a particular purpose, and non-infringement.
        </p>
        <p>
          Some projects (such as those labeled <em>In Development</em>) may undergo
          breaking changes prior to stable releases. Always evaluate and test software
          thoroughly before deploying to critical production systems.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          To the fullest extent permitted by applicable law, {siteConfig.name}, its
          founders, maintainers, and contributors shall not be liable for any direct,
          indirect, incidental, special, consequential, or punitive damages—including
          loss of data, profits, or service downtime—arising from or related to your use
          of our website or open-source software.
        </p>
      </>
    ),
  },
  {
    id: "changes-and-contact",
    title: "Changes & Contact",
    content: (
      <>
        <p>
          We reserve the right to update these Terms &amp; Conditions at any time by
          posting a revised version on this page with an updated &ldquo;Last
          updated&rdquo; date. Your continued use of the website constitutes acceptance of
          the updated terms.
        </p>
        <p>
          Questions regarding these terms or licensing may be directed to our maintainers
          through{" "}
          <a
            href={siteConfig.communityUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Community Discussions
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      badge="Legal · Terms"
      title="Terms & Conditions"
      subtitle="Clear terms governing our website, community spaces, and MIT-licensed open-source infrastructure."
      lastUpdated={LAST_UPDATED}
      activePage="terms"
      sections={sections}
    />
  );
}
