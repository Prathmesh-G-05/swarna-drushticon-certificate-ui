import { History } from "lucide-react";

export function DownloadHistoryHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Download History</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Track and review participant certificate downloads.
        </p>
      </div>

      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <History className="size-5" />
      </div>
    </div>
  );
}
