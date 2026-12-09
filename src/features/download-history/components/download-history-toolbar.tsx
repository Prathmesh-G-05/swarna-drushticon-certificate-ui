import { Search, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function DownloadHistoryToolbar() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search by participant name or mobile..."
          className="pl-9"
          disabled
        />
      </div>

      <Button variant="outline" disabled>
        <SlidersHorizontal className="mr-2 size-4" />
        Certificate Type
      </Button>
    </div>
  );
}