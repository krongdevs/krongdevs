import { PrismaClient } from "@prisma/client";
import { projects } from "../src/data/projects";
import { teamMembers } from "../src/data/team";
import {
  ecosystemItems,
  featurePillars,
  siteConfig,
} from "../src/data/site";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding KrongDevs database...");

  for (const [index, project] of projects.entries()) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: {
        slug: project.slug,
        name: project.name,
        khmerName: project.khmerName ?? null,
        category: project.category,
        filterTag: project.filterTag,
        icon: project.icon,
        tagline: project.tagline,
        description: project.description,
        featured: Boolean(project.featured),
        status: project.status,
        stack: project.stack,
        features: project.features,
        websiteUrl: project.websiteUrl ?? null,
        githubUrl: project.githubUrl,
        sortOrder: index,
      },
    });
  }

  for (const [index, member] of teamMembers.entries()) {
    await prisma.teamMember.upsert({
      where: { handle: member.handle },
      update: {},
      create: {
        name: member.name,
        handle: member.handle,
        role: member.role,
        bio: member.bio,
        location: member.location ?? null,
        avatarUrl: member.avatarUrl ?? null,
        githubUrl: member.githubUrl,
        focusAreas: member.focusAreas,
        sortOrder: index,
      },
    });
  }

  for (const [index, pillar] of featurePillars.entries()) {
    await prisma.featurePillar.upsert({
      where: { key: pillar.id },
      update: {},
      create: {
        key: pillar.id,
        title: pillar.title,
        description: pillar.description,
        iconName: pillar.iconName,
        meta: pillar.meta,
        sortOrder: index,
      },
    });
  }

  for (const [index, item] of ecosystemItems.entries()) {
    await prisma.ecosystemItem.upsert({
      where: { key: item.id },
      update: {},
      create: {
        key: item.id,
        label: item.label,
        badge: item.badge,
        iconName: item.iconName,
        sortOrder: index,
      },
    });
  }

  for (const [index, faq] of siteConfig.faqs.entries()) {
    await prisma.faqItem.upsert({
      where: { question: faq.question },
      update: {},
      create: {
        question: faq.question,
        answer: faq.answer,
        sortOrder: index,
      },
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
