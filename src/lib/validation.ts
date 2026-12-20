import { z } from "zod";

export const PROJECT_STATUSES = ["Active", "Beta", "In Development"] as const;
export const PROJECT_ICONS = [
  "fingerprint",
  "workflow",
  "lock",
  "shield",
  "terminal",
  "cpu",
  "globe",
  "database",
] as const;

export const PILLAR_ICONS = ["server", "git-branch", "shield-check"] as const;
export const ECOSYSTEM_ICONS = [
  "container",
  "package",
  "blocks",
  "layers",
] as const;

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http:// or https:// URL" }
  );

const optionalAvatarSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a relative path (/...) or http(s) URL" }
  );

const requiredUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required")
  .refine(
    (val) => {
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http:// or https:// URL" }
  );

const optionalTextSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null));

const stringListSchema = z
  .array(z.string().trim().min(1))
  .default([])
  .transform((items) => items.filter(Boolean));

export const projectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug must be at least 2 characters")
    .max(64, "Slug is too long")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  name: z.string().trim().min(1, "Project name is required").max(80),
  khmerName: optionalTextSchema,
  category: z.string().trim().min(1, "Category is required").max(100),
  filterTag: z.string().trim().min(1, "Filter tag is required").max(40),
  icon: z.enum(PROJECT_ICONS).default("shield"),
  tagline: z.string().trim().min(1, "Tagline is required").max(140),
  description: z.string().trim().min(1, "Description is required").max(600),
  featured: z.boolean().default(false),
  status: z.enum(PROJECT_STATUSES).default("Active"),
  stack: stringListSchema,
  features: stringListSchema,
  websiteUrl: optionalUrlSchema,
  githubUrl: requiredUrlSchema,
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const projectPatchSchema = projectInputSchema.partial();

export const teamMemberInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  handle: z
    .string()
    .trim()
    .min(1, "GitHub handle is required")
    .max(40)
    .regex(/^[a-zA-Z0-9-]+$/, "Handle can only contain letters, numbers, and hyphens"),
  role: z.string().trim().min(1, "Role is required").max(120),
  bio: z.string().trim().min(1, "Bio is required").max(500),
  location: optionalTextSchema,
  avatarUrl: optionalAvatarSchema,
  githubUrl: requiredUrlSchema,
  focusAreas: stringListSchema,
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const teamMemberPatchSchema = teamMemberInputSchema.partial();

export const pillarInputSchema = z.object({
  key: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  title: z.string().trim().min(1, "Title is required").max(100),
  description: z.string().trim().min(1, "Description is required").max(400),
  iconName: z.enum(PILLAR_ICONS).default("server"),
  meta: z.string().trim().min(1, "Meta line is required").max(120),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const pillarPatchSchema = pillarInputSchema.partial();

export const ecosystemInputSchema = z.object({
  key: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  label: z.string().trim().min(1, "Label is required").max(100),
  badge: z.string().trim().min(1, "Badge is required").max(60),
  iconName: z.enum(ECOSYSTEM_ICONS).default("container"),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const ecosystemPatchSchema = ecosystemInputSchema.partial();

export const faqInputSchema = z.object({
  question: z.string().trim().min(3, "Question is required").max(220),
  answer: z.string().trim().min(5, "Answer is required").max(1200),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const faqPatchSchema = faqInputSchema.partial();

export const LAYOUT_MODES = [
  "bento",
  "grid",
  "list",
  "spotlight",
  "magazine",
  "timeline",
  "deck",
] as const;
export const GRID_COLUMNS = ["auto", "1", "2", "3"] as const;
export const CARD_STYLES = ["detailed", "compact"] as const;

export const showcaseLayoutSchema = z.object({
  layoutMode: z.enum(LAYOUT_MODES).default("bento"),
  gridColumns: z.enum(GRID_COLUMNS).default("auto"),
  cardStyle: z.enum(CARD_STYLES).default("detailed"),
  showFeaturedBanner: z.boolean().default(true),
  showFilters: z.boolean().default(true),
  showSearch: z.boolean().default(false),
  showStack: z.boolean().default(true),
  showFeatures: z.boolean().default(true),
  maxFeatures: z.number().int().min(1).max(8).default(4),
});

export type ShowcaseLayoutInput = z.infer<typeof showcaseLayoutSchema>;

export const DEFAULT_SHOWCASE_LAYOUT: ShowcaseLayoutInput = {
  layoutMode: "bento",
  gridColumns: "auto",
  cardStyle: "detailed",
  showFeaturedBanner: true,
  showFilters: true,
  showSearch: false,
  showStack: true,
  showFeatures: true,
  maxFeatures: 4,
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getZodErrorMessage(error: z.ZodError): string {
  return error.issues
    .map((issue) =>
      issue.path.length > 0
        ? `${issue.path.join(".")}: ${issue.message}`
        : issue.message
    )
    .join(" · ");
}
