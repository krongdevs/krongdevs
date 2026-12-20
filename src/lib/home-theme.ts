export type HomeTheme = "classic" | "framed";

export const HOME_THEME_COOKIE = "krongdevs-home-theme-v2";
export const HOME_THEME_STORAGE_KEY = "krongdevs:home-theme:v2";
export const DEFAULT_HOME_THEME: HomeTheme = "framed";

export function parseHomeTheme(value: string | undefined | null): HomeTheme {
  if (value === "framed" || value === "classic") {
    return value;
  }
  return DEFAULT_HOME_THEME;
}

export const HOME_THEME_OPTIONS: Array<{
  id: HomeTheme;
  label: string;
  description: string;
}> = [
  {
    id: "classic",
    label: "Classic",
    description: "Dark 3D infrastructure grid & WebGL backdrop",
  },
  {
    id: "framed",
    label: "Framed",
    description: "Architectural cutout hero in KrongDevs midnight & amber palette",
  },
];
