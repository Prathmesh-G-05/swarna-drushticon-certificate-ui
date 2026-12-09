import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { ParticipantImportSummary as ParticipantImportSummaryType } from "@/services/participant-import.service";

interface ImportSummaryProps {
  summary: ParticipantImportSummaryType;
}

export function ImportSummary({ summary }: ImportSummaryProps) {
  const summaryItems = [
    {
      label: "Total Records",
      value: summary.totalRows,
    },
    {
      label: "New Participants",
      value: summary.newRows,
    },
    {
      label: "Merge Candidates",
      value: summary.mergeCandidates,
    },
    {
      label: "Conflicts",
      value: summary.conflicts,
    },
    {
      label: "Duplicates",
      value: summary.duplicates,
    },
    {
      label: "Invalid Records",
      value: summary.invalidRows,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Summary</CardTitle>

        <CardDescription>
          Summary of the uploaded spreadsheet validation.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaryItems.map((item) => (
            <div key={item.label} className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>

              <p className="mt-2 text-2xl font-bold tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
