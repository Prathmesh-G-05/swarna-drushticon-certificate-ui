import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CertificatesHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Certificates
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage certificate types, eligibility and templates.
        </p>
      </div>

      <Button disabled>
        <Plus className="mr-2 size-4" />
        Add Certificate
      </Button>
    </div>
  );
}