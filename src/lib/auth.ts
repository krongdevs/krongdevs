export const ANGKORGATE_COOKIE_PREFIX = "krongdevs_oidc";

export const DEFAULT_ANGKORGATE_URL = "https://id-angkorgate.krongdevs.org";
export const DEFAULT_ANGKORGATE_CONSOLE_URL =
  "https://auth-angkorgate.krongdevs.org";
export const DEFAULT_ANGKORGATE_CLIENT_ID = "krongdevs";

/**
 * KrongDevs IAM roles configured in AngkorGate Console under client `krongdevs`.
 *
 * - KRONGDEVS_SUPER_ADMIN: Full administrative & destructive control
 * - KRONGDEVS_ADMIN: Full CMS access (create, edit, delete, and layout designer)
 * - KRONGDEVS_EDITOR: Content editor access (create & edit records and layout; delete restricted)
 */
export const KRONGDEVS_ROLES = {
  SUPER_ADMIN: "KRONGDEVS_SUPER_ADMIN",
  ADMIN: "KRONGDEVS_ADMIN",
  EDITOR: "KRONGDEVS_EDITOR",
} as const;

export type KrongDevsRole =
  (typeof KRONGDEVS_ROLES)[keyof typeof KRONGDEVS_ROLES];

export const ADMIN_ACCESS_ROLES: KrongDevsRole[] = [
  KRONGDEVS_ROLES.SUPER_ADMIN,
  KRONGDEVS_ROLES.ADMIN,
  KRONGDEVS_ROLES.EDITOR,
];

export const ADMIN_WRITE_ROLES: KrongDevsRole[] = [
  KRONGDEVS_ROLES.SUPER_ADMIN,
  KRONGDEVS_ROLES.ADMIN,
  KRONGDEVS_ROLES.EDITOR,
];

export const ADMIN_DELETE_ROLES: KrongDevsRole[] = [
  KRONGDEVS_ROLES.SUPER_ADMIN,
  KRONGDEVS_ROLES.ADMIN,
];
