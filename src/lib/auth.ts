export const ANGKORGATE_COOKIE_PREFIX = "krongdevs_oidc";
export const ANGKORGATE_OIDC_SCOPE =
  "openid profile email roles permissions offline_access";

export const DEFAULT_ANGKORGATE_URL = "https://id-angkorgate.krongdevs.org";
export const DEFAULT_ANGKORGATE_CONSOLE_URL =
  "https://auth-angkorgate.krongdevs.org";
export const DEFAULT_ANGKORGATE_CLIENT_ID = "krongdevs";

/**
 * KrongDevs IAM roles configured in AngkorGate Console under client `krongdevs`
 * (Option A: App-Local Roles).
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

/**
 * Granular permissions for AngkorGate Centralized RBAC mode (Option B).
 * Both roles and permissions are accepted uniformly via OR-based helpers.
 */
export const KRONGDEVS_PERMISSIONS = {
  ADMIN_READ: "krongdevs:admin:read",
  CONTENT_WRITE: "krongdevs:content:write",
  CONTENT_DELETE: "krongdevs:content:delete",
  LAYOUT_WRITE: "krongdevs:layout:write",
} as const;

export type KrongDevsPermission =
  (typeof KRONGDEVS_PERMISSIONS)[keyof typeof KRONGDEVS_PERMISSIONS];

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

export const ADMIN_ACCESS_PERMISSIONS: KrongDevsPermission[] = [
  KRONGDEVS_PERMISSIONS.ADMIN_READ,
  KRONGDEVS_PERMISSIONS.CONTENT_WRITE,
  KRONGDEVS_PERMISSIONS.CONTENT_DELETE,
  KRONGDEVS_PERMISSIONS.LAYOUT_WRITE,
];

export const ADMIN_WRITE_PERMISSIONS: KrongDevsPermission[] = [
  KRONGDEVS_PERMISSIONS.CONTENT_WRITE,
  KRONGDEVS_PERMISSIONS.LAYOUT_WRITE,
];

export const ADMIN_DELETE_PERMISSIONS: KrongDevsPermission[] = [
  KRONGDEVS_PERMISSIONS.CONTENT_DELETE,
];

export interface RbacChecker {
  hasAnyRole: (roles: string[]) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
}

export function hasAdminAccess(rbac: RbacChecker): boolean {
  return (
    rbac.hasAnyRole(ADMIN_ACCESS_ROLES) ||
    rbac.hasAnyPermission(ADMIN_ACCESS_PERMISSIONS)
  );
}

export function hasAdminWriteAccess(rbac: RbacChecker): boolean {
  return (
    rbac.hasAnyRole(ADMIN_WRITE_ROLES) ||
    rbac.hasAnyPermission(ADMIN_WRITE_PERMISSIONS)
  );
}

export function hasAdminDeleteAccess(rbac: RbacChecker): boolean {
  return (
    rbac.hasAnyRole(ADMIN_DELETE_ROLES) ||
    rbac.hasAnyPermission(ADMIN_DELETE_PERMISSIONS)
  );
}
