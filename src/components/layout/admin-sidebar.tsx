import {
  Award,
  FileSpreadsheet,
  History,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Participants",
    href: "/admin/participants",
    icon: Users,
  },
  {
    title: "Certificates",
    href: "/admin/certificates",
    icon: Award,
  },
  {
    title: "Import Excel",
    href: "/admin/import",
    icon: FileSpreadsheet,
  },
  {
    title: "Download History",
    href: "/admin/download-history",
    icon: History,
  },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex h-20 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Award className="size-6" />
        </div>

        <div>
          <h1 className="font-semibold tracking-wide">Swarna Drushticon</h1>
          <p className="text-xs text-sidebar-foreground/65">
            Certificate Portal
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
          Main Menu
        </p>

        {navigationItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                index === 0
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="size-5" />
              {item.title}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <a
          href="/admin/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent"
        >
          <Settings className="size-5" />
          Settings
        </a>
      </div>
    </aside>
  );
}
