// Access rules that decide nothing on their own — no database, no session.
// Kept free of imports so they can be tested directly, and so the reasoning
// behind a lockout guard is readable without reading the SQL around it.

export type StaffRole = "staff" | "office_manager" | "admin";

export function isStaffRole(role: string): role is StaffRole {
  return role === "staff" || role === "office_manager" || role === "admin";
}

/**
 * Whether moving one person from `currentRole` to `nextRole` would leave the
 * studio with no admin at all.
 *
 * Granting access is an upsert, so handing someone the `staff` role is also
 * how an existing admin gets demoted. Checking only the resulting state misses
 * that: the dangerous moment is the transition, and getting it wrong locks
 * every future access request out of the one screen that can approve it.
 *
 * `otherAdminCount` must exclude the person being changed.
 */
export function demotesLastAdmin(input: {
  currentRole: StaffRole | null;
  nextRole: StaffRole;
  otherAdminCount: number;
}): boolean {
  const { currentRole, nextRole, otherAdminCount } = input;
  if (otherAdminCount > 0) return false;
  return currentRole === "admin" && nextRole !== "admin";
}

/**
 * Whether re-granting a role would demote someone who is already an admin.
 *
 * `grantStaff` is an upsert, so choosing "staff" for an existing admin is a
 * demotion wearing a grant's clothes. That is not what the grant form is for:
 * demotion is a separate, deliberate decision (revoke, or an explicit demote),
 * and it should never be reachable by re-filling a form whose purpose is to
 * give access. This is the hole the `demotesLastAdmin` guard only half-closed
 * — it blocked demoting the *last* admin, but any other admin could still be
 * silently demoted by re-submitting the grant form.
 */
export function grantDemotesAdmin(input: {
  currentRole: StaffRole | null;
  nextRole: StaffRole;
}): boolean {
  const { currentRole, nextRole } = input;
  return currentRole === "admin" && nextRole !== "admin";
}

/**
 * The refusal when inviting someone who can already walk in.
 *
 * An invitation is a promise of the `staff` role held until it is accepted.
 * Someone already on the list needs no promise — and inviting them would set
 * up an accept that silently re-grants what a revoke may have deliberately
 * taken away.
 */
export function inviteRefusal(input: { alreadyStaff: boolean }): string | null {
  if (!input.alreadyStaff) return null;
  return "That address is already on the studio access list.";
}

/**
 * The role an accepted invitation resolves to.
 *
 * Never lowers what is already held: the invitation only ever promises
 * `staff`, so accepting is `staff` for a new person and a no-op for anyone
 * the boss has already promoted — an accept must not demote an admin back to
 * staff just because an invitation was still open when they were granted.
 */
export function roleAfterAccept(currentRole: StaffRole | null): StaffRole {
  return currentRole ?? "staff";
}

export type StaffPermission =
  | "projects"
  | "enquiries"
  | "calendar"
  | "communications"
  | "payments";

export type StaffPermissions = Record<StaffPermission, boolean>;

export const STAFF_PERMISSION_OPTIONS: {
  key: StaffPermission;
  label: string;
  hint: string;
}[] = [
  { key: "projects", label: "Projects", hint: "View assigned/active builds, milestones & evidence" },
  { key: "enquiries", label: "New leads", hint: "Review and follow up on incoming enquiries" },
  { key: "calendar", label: "Calendar", hint: "Shared studio schedule, calls & site visits" },
  { key: "communications", label: "Client updates", hint: "Project message threads with clients" },
  { key: "payments", label: "Payments (view)", hint: "Read per-client project payment status" },
];

export function presetStaffPermissions(role: StaffRole): StaffPermissions {
  if (role === "admin") {
    return {
      projects: true,
      enquiries: true,
      calendar: true,
      communications: true,
      payments: true,
    };
  }
  if (role === "office_manager") {
    return {
      projects: true,
      enquiries: true,
      calendar: true,
      communications: true,
      payments: false,
    };
  }
  return {
    projects: true,
    enquiries: false,
    calendar: true,
    communications: true,
    payments: false,
  };
}

export function resolveStaffPermissions(
  role: StaffRole | null,
  raw: unknown,
): StaffPermissions {
  if (!role) {
    return {
      projects: false,
      enquiries: false,
      calendar: false,
      communications: false,
      payments: false,
    };
  }
  if (role === "admin") return presetStaffPermissions("admin");
  const defaults = presetStaffPermissions(role);
  if (!raw || typeof raw !== "object") return defaults;
  const obj = raw as Record<string, unknown>;
  const hasAnyKey = STAFF_PERMISSION_OPTIONS.some((o) => typeof obj[o.key] === "boolean");
  if (!hasAnyKey) return defaults;
  return {
    projects: typeof obj.projects === "boolean" ? obj.projects : defaults.projects,
    enquiries: typeof obj.enquiries === "boolean" ? obj.enquiries : defaults.enquiries,
    calendar: typeof obj.calendar === "boolean" ? obj.calendar : defaults.calendar,
    communications:
      typeof obj.communications === "boolean" ? obj.communications : defaults.communications,
    payments: typeof obj.payments === "boolean" ? obj.payments : defaults.payments,
  };
}

export function inviteRoleAfterAccept(
  currentRole: StaffRole | null,
  intendedRole: StaffRole = "staff",
): StaffRole {
  if (!currentRole) return intendedRole;
  if (currentRole === "admin") return "admin";
  if (currentRole === "office_manager" && intendedRole === "staff") return "office_manager";
  return intendedRole;
}
