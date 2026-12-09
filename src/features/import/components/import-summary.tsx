import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const summaryItems = [
  {
    label: "Total Records",
    value: "—",
  },
  {
    label: "New Participants",
    value: "—",
  },
  {
    label: "Existing Records",
    value: "—",
  },
  {
    label: "Invalid Records",
    value: "—",
  },
];

export function ImportSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Summary</CardTitle>

        <CardDescription>
          Summary of the uploaded spreadsheet validation.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryItems.map((item) => (
            <div key={item.label} className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>

              <p className="mt-2 text-2xl font-bold tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Summary values will appear after Excel validation is connected.
        </p>
      </CardContent>
    </Card>
  );
}
