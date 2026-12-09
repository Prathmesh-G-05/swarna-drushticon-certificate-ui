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

import type { DownloadHistoryRecord } from "@/services/download-history.service";

interface DownloadHistoryTableProps {
  records: DownloadHistoryRecord[];
  loading: boolean;
}

export function DownloadHistoryTable({
  records,
  loading,
}: DownloadHistoryTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Download Records</CardTitle>

        <CardDescription>
          View the history of generated and downloaded certificates.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Participant</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Certificate Type</TableHead>
                <TableHead>Download Date</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    Loading download records...
                  </TableCell>
                </TableRow>
              ) : records.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No download records available.
                  </TableCell>
                </TableRow>
              ) : (
                records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">
                      {record.participant.name}
                    </TableCell>

                    <TableCell>{record.participant.mobile}</TableCell>

                    <TableCell>
                      {record.certificateType === "CONFERENCE"
                        ? "Conference"
                        : "Workshop"}
                    </TableCell>

                    <TableCell>
                      {new Date(record.downloadedAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
