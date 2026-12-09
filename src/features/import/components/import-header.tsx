import { FileSpreadsheet } from "lucide-react";

export function ImportHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Excel Import</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Import participant records using an Excel spreadsheet.
        </p>
      </div>

      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <FileSpreadsheet className="size-5" />
      </div>
    </div>
  );
}
