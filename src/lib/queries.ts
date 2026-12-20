import { prisma } from "@/lib/prisma";
import {
  DEFAULT_SHOWCASE_LAYOUT,
  showcaseLayoutSchema,
  type ShowcaseLayoutInput,
} from "@/lib/validation";
import type {
  KrongProject,
  ProjectIconKey,
  ProjectStatus,
} from "@/data/projects";
import type { TeamMember } from "@/data/team";
import type {
  EcosystemItem,
  FaqItem,
  FeaturePillar,
} from "@/data/site";

export interface DynamicProject extends KrongProject {
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface DynamicTeamMember extends TeamMember {
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface DynamicFeaturePillar extends FeaturePillar {
  key: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface DynamicEcosystemItem extends EcosystemItem {
  key: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface DynamicFaqItem extends FaqItem {
  id: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface SiteDataBundle {
  projects: DynamicProject[];
  teamMembers: DynamicTeamMember[];
  featurePillars: DynamicFeaturePillar[];
  ecosystemItems: DynamicEcosystemItem[];
  faqs: DynamicFaqItem[];
  showcaseLayout: ShowcaseLayoutInput;
}

export async function getProjects(): Promise<DynamicProject[]> {
  const rows = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    khmerName: row.khmerName ?? undefined,
    category: row.category,
    filterTag: row.filterTag,
    icon: row.icon as ProjectIconKey,
    tagline: row.tagline,
    description: row.description,
    featured: row.featured,
    status: row.status as ProjectStatus,
    stack: row.stack,
    features: row.features,
    websiteUrl: row.websiteUrl ?? undefined,
    githubUrl: row.githubUrl,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getTeamMembers(): Promise<DynamicTeamMember[]> {
  const rows = await prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    handle: row.handle,
    role: row.role,
    bio: row.bio,
    location: row.location ?? undefined,
    avatarUrl: row.avatarUrl ?? undefined,
    githubUrl: row.githubUrl,
    focusAreas: row.focusAreas,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getFeaturePillars(): Promise<DynamicFeaturePillar[]> {
  const rows = await prisma.featurePillar.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    key: row.key,
    title: row.title,
    description: row.description,
    iconName: row.iconName as FeaturePillar["iconName"],
    meta: row.meta,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getEcosystemItems(): Promise<DynamicEcosystemItem[]> {
  const rows = await prisma.ecosystemItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    key: row.key,
    label: row.label,
    badge: row.badge,
    iconName: row.iconName as EcosystemItem["iconName"],
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getFaqItems(): Promise<DynamicFaqItem[]> {
  const rows = await prisma.faqItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getShowcaseLayout(): Promise<ShowcaseLayoutInput> {
  const rows = await prisma.$queryRaw<ShowcaseLayoutInput[]>`
    SELECT
      "layoutMode",
      "gridColumns",
      "cardStyle",
      "showFeaturedBanner",
      "showFilters",
      "showSearch",
      "showStack",
      "showFeatures",
      "maxFeatures"
    FROM "ShowcaseLayout"
    WHERE "id" = 'default'
    LIMIT 1
  `;

  if (!rows[0]) {
    return DEFAULT_SHOWCASE_LAYOUT;
  }

  const parsed = showcaseLayoutSchema.safeParse(rows[0]);
  return parsed.success ? parsed.data : DEFAULT_SHOWCASE_LAYOUT;
}

export async function saveShowcaseLayout(
  input: ShowcaseLayoutInput
): Promise<ShowcaseLayoutInput> {
  await prisma.$executeRaw`
    INSERT INTO "ShowcaseLayout" (
      "id",
      "layoutMode",
      "gridColumns",
      "cardStyle",
      "showFeaturedBanner",
      "showFilters",
      "showSearch",
      "showStack",
      "showFeatures",
      "maxFeatures",
      "updatedAt"
    ) VALUES (
      'default',
      ${input.layoutMode},
      ${input.gridColumns},
      ${input.cardStyle},
      ${input.showFeaturedBanner},
      ${input.showFilters},
      ${input.showSearch},
      ${input.showStack},
      ${input.showFeatures},
      ${input.maxFeatures},
      NOW()
    )
    ON CONFLICT ("id") DO UPDATE SET
      "layoutMode" = EXCLUDED."layoutMode",
      "gridColumns" = EXCLUDED."gridColumns",
      "cardStyle" = EXCLUDED."cardStyle",
      "showFeaturedBanner" = EXCLUDED."showFeaturedBanner",
      "showFilters" = EXCLUDED."showFilters",
      "showSearch" = EXCLUDED."showSearch",
      "showStack" = EXCLUDED."showStack",
      "showFeatures" = EXCLUDED."showFeatures",
      "maxFeatures" = EXCLUDED."maxFeatures",
      "updatedAt" = NOW()
  `;

  return input;
}

export async function getSiteDataBundle(): Promise<SiteDataBundle> {
  const [
    projects,
    teamMembers,
    featurePillars,
    ecosystemItems,
    faqs,
    showcaseLayout,
  ] = await Promise.all([
    getProjects(),
    getTeamMembers(),
    getFeaturePillars(),
    getEcosystemItems(),
    getFaqItems(),
    getShowcaseLayout(),
  ]);

  return {
    projects,
    teamMembers,
    featurePillars,
    ecosystemItems,
    faqs,
    showcaseLayout,
  };
}
