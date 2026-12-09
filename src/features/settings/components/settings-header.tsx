import { Settings } from "lucide-react";

export function SettingsHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage application preferences and certificate configurations.
        </p>
      </div>

      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Settings className="size-5" />
      </div>
    </div>
  );
}
