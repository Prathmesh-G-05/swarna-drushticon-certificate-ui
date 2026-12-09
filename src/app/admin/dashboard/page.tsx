import { Award, Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome to Dashboard
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage participants, certificates and imports from one place.
          </p>
        </div>

        <Button disabled>
          <Download className="mr-2 size-4" />
          Export Participants
        </Button>
      </div>

      <div className="rounded-xl border border-dashed bg-card px-6 py-16 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <Award className="size-7" />
        </div>

        <h3 className="text-lg font-semibold">Your dashboard starts here</h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          The dashboard layout is ready. Participant statistics, certificate
          management and import functionality will be connected in upcoming
          steps.
        </p>
      </div>
    </>
  );
}
