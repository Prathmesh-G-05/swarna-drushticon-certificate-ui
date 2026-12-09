import { Bell } from "lucide-react";

export function AdminHeader() {
  return (
    <header className="flex h-20 items-center justify-between border-b bg-card px-5 md:px-8">
      <div>
        <p className="text-sm text-muted-foreground">Admin Panel</p>
        <h2 className="text-lg font-semibold">Certificate Management</h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-10 items-center justify-center rounded-full border hover:bg-accent"
        >
          <Bell className="size-5 text-muted-foreground" />
        </button>

        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium">Administrator</p>
          <p className="text-xs text-muted-foreground">Admin Account</p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground">
          A
        </div>
      </div>
    </header>
  );
}
