import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Overview of participants and certificate activities.
        </p>
      </div>

      <Button disabled>
        <Download className="mr-2 size-4" />
        Export Report
      </Button>
    </div>
  );
}
