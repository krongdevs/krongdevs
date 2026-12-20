export type AdminTheme = "classic" | "studio";

export const ADMIN_THEME_COOKIE = "krongdevs-admin-theme";
export const ADMIN_THEME_STORAGE_KEY = "krongdevs:admin-theme";
export const DEFAULT_ADMIN_THEME: AdminTheme = "classic";

export function parseAdminTheme(value: string | undefined | null): AdminTheme {
  if (value === "studio" || value === "classic") {
    return value;
  }
  return DEFAULT_ADMIN_THEME;
}

export const ADMIN_THEME_OPTIONS: Array<{
  id: AdminTheme;
  label: string;
  description: string;
}> = [
  {
    id: "classic",
    label: "Classic",
    description: "Dark navy & gold infrastructure console",
  },
  {
    id: "studio",
    label: "Studio",
    description: "High-contrast monochrome bento workspace",
  },
];
