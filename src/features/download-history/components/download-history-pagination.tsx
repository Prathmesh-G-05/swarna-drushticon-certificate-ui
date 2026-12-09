import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DownloadHistoryPagination() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">No records to display</p>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft className="mr-1 size-4" />
          Previous
        </Button>

        <span className="text-sm text-muted-foreground">Page — of —</span>

        <Button variant="outline" size="sm" disabled>
          Next
          <ChevronRight className="ml-1 size-4" />
        </Button>
      </div>
    </div>
  );
}
