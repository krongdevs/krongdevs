import type * as React from "react";
import {
  Boxes,
  FolderGit2,
  HelpCircle,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  Users,
} from "lucide-react";

export type AdminTabId =
  | "overview"
  | "projects"
  | "layout"
  | "team"
  | "pillars"
  | "ecosystem"
  | "faqs";

export type AdminCrudTabId = Exclude<AdminTabId, "overview" | "layout">;

export const ADMIN_NAV_ITEMS: Array<{
  id: AdminTabId;
  label: string;
  endpoint?: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", endpoint: "/api/projects", icon: FolderGit2 },
  { id: "layout", label: "Layout", endpoint: "/api/layout", icon: LayoutTemplate },
  { id: "team", label: "Team", endpoint: "/api/team", icon: Users },
  { id: "pillars", label: "Pillars", endpoint: "/api/pillars", icon: Layers },
  { id: "ecosystem", label: "Ecosystem", endpoint: "/api/ecosystem", icon: Boxes },
  { id: "faqs", label: "FAQs", endpoint: "/api/faqs", icon: HelpCircle },
];

export const ADMIN_CRUD_TABS: Array<{
  id: AdminCrudTabId;
  label: string;
  singular: string;
  endpoint: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "projects", label: "Projects", singular: "Project", endpoint: "/api/projects", icon: FolderGit2 },
  { id: "team", label: "Team", singular: "Member", endpoint: "/api/team", icon: Users },
  { id: "pillars", label: "Pillars", singular: "Pillar", endpoint: "/api/pillars", icon: Layers },
  { id: "ecosystem", label: "Ecosystem", singular: "Item", endpoint: "/api/ecosystem", icon: Boxes },
  { id: "faqs", label: "FAQs", singular: "FAQ", endpoint: "/api/faqs", icon: HelpCircle },
];
