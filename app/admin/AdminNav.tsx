/**
 * The staff console's sections, in the order the sidebar lists them. The shell (AdminShell.tsx) draws them; this file holds only the
 * data, so a new section is one line here. The icon names are lucide-react components.
 */
export type AdminSection = "command" | "overview" | "leads" | "accounts" | "mou" | "qr" | "documents" | "audit" | "media" | "admissions" | "applications" | "cadets" | "schools";

export type SectionIcon = "command" | "overview" | "leads" | "accounts" | "mou" | "qr" | "documents" | "audit" | "media";

export const ADMIN_GROUPS: readonly { label: string; items: readonly { key: AdminSection; href: string; label: string; icon: SectionIcon; hint: string; hubAdmin?: true }[] }[] = [
  {
    label: "Workspace",
    items: [
      { key: "command", href: "/admin/command", label: "Command Center", icon: "command", hint: "Every operation on one screen", hubAdmin: true },
      { key: "overview", href: "/admin", label: "Overview", icon: "overview", hint: "Live figures and activity" },
      { key: "leads", href: "/admin/enquiries", label: "Enquiries", icon: "leads", hint: "Every website enquiry" },
      { key: "accounts", href: "/admin/accounts", label: "Accounts", icon: "accounts", hint: "Members awaiting review" },
      { key: "mou", href: "/admin/mou", label: "MOU requests", icon: "mou", hint: "School board agreements" },
      { key: "qr", href: "/admin/qr", label: "QR captures", icon: "qr", hint: "Scans from flyers and hubs" },
    ],
  },
  {
    label: "Admissions",
    items: [
      { key: "admissions", href: "/admin/admissions", label: "Admissions", icon: "overview", hint: "Registration at a glance" },
      { key: "applications", href: "/admin/applications", label: "Applications", icon: "leads", hint: "Review, approve, enrol" },
      { key: "cadets", href: "/admin/cadets", label: "Cadets", icon: "accounts", hint: "Enrolments and children" },
      { key: "schools", href: "/admin/schools", label: "Schools", icon: "mou", hint: "School applications and hubs" },
    ],
  },
  {
    label: "Records",
    items: [
      { key: "documents", href: "/admin/documents", label: "Documents", icon: "documents", hint: "Generated MOU drafts" },
      { key: "audit", href: "/admin/audit", label: "Audit log", icon: "audit", hint: "Who changed what" },
      { key: "media", href: "/admin/media", label: "Website images", icon: "media", hint: "Stills, video and models" },
    ],
  },
];

export const ADMIN_SECTIONS = ADMIN_GROUPS.flatMap((g) => g.items);

/**
 * The groups a person sees. A hub administrator sees only the sections marked `hubAdmin` (today: the Command Center for
 * their own hub). This only tidies the menu: every page checks the role on the server, and the database decides the rows.
 */
export function visibleGroups(hubOnly: boolean) {
  if (!hubOnly) return ADMIN_GROUPS;
  return ADMIN_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.hubAdmin) })).filter((g) => g.items.length > 0);
}
export const sectionTitle = (key: AdminSection) => ADMIN_SECTIONS.find((s) => s.key === key)?.label ?? "Staff console";
