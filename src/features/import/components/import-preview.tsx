import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { ParticipantImportPreviewRow } from "@/services/participant-import.service";

interface ImportPreviewProps {
  rows: ParticipantImportPreviewRow[];
  onConfirm: () => void;
  confirming: boolean;
}

const statusConfig = {
  new: {
    label: "New",
    variant: "default" as const,
  },
  merge_candidate: {
    label: "Merge Candidate",
    variant: "secondary" as const,
  },
  conflict: {
    label: "Conflict",
    variant: "destructive" as const,
  },
  duplicate: {
    label: "Duplicate",
    variant: "outline" as const,
  },
  invalid: {
    label: "Invalid",
    variant: "destructive" as const,
  },
};

export function ImportPreview({
  rows,
  onConfirm,
  confirming,
}: ImportPreviewProps) {
  const confirmableRows = rows.filter(
    (row) => row.status === "new" || row.status === "merge_candidate",
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Preview</CardTitle>

        <CardDescription>
          Review participant records before confirming the import.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Row</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Participation</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No participant records found in this Excel file.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => {
                  const status = statusConfig[row.status];

                  return (
                    <TableRow key={row.rowNumber}>
                      <TableCell>{row.rowNumber}</TableCell>

                      <TableCell className="font-medium">
                        {row.name || "—"}
                      </TableCell>

                      <TableCell>{row.mobile || "—"}</TableCell>

                      <TableCell>{row.category || "—"}</TableCell>

                      <TableCell>{row.participation || "—"}</TableCell>

                      <TableCell>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </TableCell>

                      <TableCell className="max-w-[250px] whitespace-normal text-sm text-muted-foreground">
                        {row.message || "—"}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {confirmableRows.length} records ready for import.
          </p>

          <Button
            onClick={onConfirm}
            disabled={confirming || confirmableRows.length === 0}
          >
            {confirming ? "Importing..." : "Confirm Import"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
