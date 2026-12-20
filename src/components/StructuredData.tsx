import type { KrongProject } from "@/data/projects";
import { siteConfig, type FaqItem } from "@/data/site";
import type { TeamMember } from "@/data/team";

export function StructuredData({
  projects,
  teamMembers,
  faqs,
}: {
  projects: KrongProject[];
  teamMembers: TeamMember[];
  faqs: FaqItem[];
}) {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: siteConfig.name,
        alternateName: ["krongdevs", "ក្រុងដេវស៍"],
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/krongdevs-logo.png`,
          width: 512,
          height: 512,
        },
        description: siteConfig.description,
        foundingLocation: {
          "@type": "Place",
          name: siteConfig.location,
        },
        member: teamMembers.map((m) => ({
          "@type": "Person",
          name: m.name,
          alternateName: `@${m.handle}`,
          jobTitle: m.role,
          url: m.githubUrl,
          sameAs: [m.githubUrl],
        })),
        sameAs: [siteConfig.githubOrgUrl, siteConfig.communityUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: `${siteConfig.name} — ${siteConfig.tagline}`,
        description: siteConfig.description,
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/#webpage`,
        url: baseUrl,
        name: `${siteConfig.name} — ${siteConfig.tagline}`,
        description: siteConfig.description,
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
        about: {
          "@id": `${baseUrl}/#organization`,
        },
        mainEntity: {
          "@id": `${baseUrl}/#projects`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/#projects`,
        name: "KrongDevs Open-Source Projects",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.khmerName
              ? `${project.name} (${project.khmerName})`
              : project.name,
            applicationCategory: project.category,
            operatingSystem: "Linux, Docker, Kubernetes",
            description: `${project.tagline} ${project.description}`,
            url: project.websiteUrl ?? project.githubUrl,
            sameAs: project.githubUrl,
            license: siteConfig.licenseUrl,
            featureList: project.features.join("; "),
            author: {
              "@id": `${baseUrl}/#organization`,
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
