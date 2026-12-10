
"use client";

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

import type {
  Participant,
  ParticipantPagination,
} from "@/services/participant.service";

import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface ParticipantsTableProps {
  participants: Participant[];
  pagination: ParticipantPagination;
  loading: boolean;
  onPageChange: (page: number) => void;
  onEdit: (participant: Participant) => void;
  onDelete: (participant: Participant) => void;
}

const getCertificateType = (participant: Participant): string => {
  if (
    participant.conferenceEligible &&
    participant.workshopEligible
  ) {
    return "Both";
  }

  if (participant.conferenceEligible) {
    return "Conference";
  }

  if (participant.workshopEligible) {
    return "Workshop";
  }

  return "—";
};

export function ParticipantsTable({
  participants,
  pagination,
  loading,
  onPageChange,
  onEdit,
  onDelete,
}: ParticipantsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All Participants</CardTitle>

        <CardDescription>
          View and manage registered participants. Total: {pagination.total}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Mobile</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Certificate Type</TableHead>
              <TableHead>Presentation Title</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  Loading participants...
                </TableCell>
              </TableRow>
            ) : participants.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  No participants available.
                </TableCell>
              </TableRow>
            ) : (
              participants.map((participant) => (
                <TableRow key={participant.id}>
                  <TableCell className="font-medium">
                    {participant.name}
                  </TableCell>

                  <TableCell>{participant.mobile}</TableCell>

                  <TableCell>{participant.email || "—"}</TableCell>

                  <TableCell>{participant.category}</TableCell>

                  <TableCell>
                    {getCertificateType(participant)}
                  </TableCell>

                  <TableCell className="max-w-[250px] truncate">
                    {participant.presentationTitle || "—"}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onEdit(participant)}
                        title="Edit participant"
                      >
                        <Pencil className="size-4" />
                      </Button>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onDelete(participant)}
                        title="Delete participant"
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={loading || !pagination.hasPreviousPage}
              onClick={() => onPageChange(pagination.page - 1)}
            >
              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={loading || !pagination.hasNextPage}
              onClick={() => onPageChange(pagination.page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
