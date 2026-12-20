export const DEFAULT_ADMIN_PATH = "/kd-console-9m4p";

export function getAdminPath(): string {
  const raw = process.env.ADMIN_PATH?.trim();
  if (!raw) return DEFAULT_ADMIN_PATH;
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const normalized = withSlash.replace(/\/+$/, "");
  return normalized || DEFAULT_ADMIN_PATH;
}
