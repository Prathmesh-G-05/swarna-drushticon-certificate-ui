
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  getParticipants,
  deleteParticipant,
  type Participant,
  type ParticipantPagination,
} from "@/services/participant.service";

import { ParticipantsHeader } from "./participants-header";
import { ParticipantsToolbar } from "./participants-toolbar";
import { ParticipantsTable } from "./participants-table";
import { ParticipantFormDialog } from "./participant-form-dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const initialPagination: ParticipantPagination = {
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function ParticipantsContent() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [pagination, setPagination] =
    useState<ParticipantPagination>(initialPagination);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [selectedParticipant, setSelectedParticipant] =
    useState<Participant | null>(null);

  const [deleteTarget, setDeleteTarget] =
    useState<Participant | null>(null);

  const [isDeleting, setIsDeleting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    const loadParticipants = async () => {
      try {
        const result = await getParticipants({
          page,
          limit: 10,
          search: search.trim() || undefined,
          category: category === "all" ? undefined : category,
        });

        if (isActive) {
          setParticipants(result.participants);
          setPagination(result.pagination);
        }
      } catch {
        if (isActive) {
          toast.error("Unable to fetch participants.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadParticipants();

    return () => {
      isActive = false;
    };
  }, [page, search, category, refreshKey]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
    setLoading(true);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
    setLoading(true);
  };

  const handleRefresh = () => {
    setLoading(true);
    setPage(1);
    setRefreshKey((current) => current + 1);
  };

  const handleEdit = (participant: Participant) => {
    setSelectedParticipant(participant);
  };

  const handleEditClose = (open: boolean) => {
    if (!open) {
      setSelectedParticipant(null);
    }
  };

  const handleDelete = (participant: Participant) => {
    setDeleteTarget(participant);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || isDeleting) {
      return;
    }

    try {
      setIsDeleting(true);

      await deleteParticipant(deleteTarget.id);

      toast.success("Participant deleted successfully.");

      setDeleteTarget(null);
      handleRefresh();
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof error.response === "object" &&
        error.response !== null &&
        "data" in error.response &&
        typeof error.response.data === "object" &&
        error.response.data !== null &&
        "message" in error.response.data &&
        typeof error.response.data.message === "string"
          ? error.response.data.message
          : "Unable to delete participant.";

      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <ParticipantsHeader
        onAddParticipant={() => setIsAddDialogOpen(true)}
      />

      <ParticipantsToolbar
        search={search}
        category={category}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />

      <ParticipantsTable
        participants={participants}
        pagination={pagination}
        loading={loading}
        onPageChange={(nextPage) => {
          setLoading(true);
          setPage(nextPage);
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ParticipantFormDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSuccess={handleRefresh}
      />

      <ParticipantFormDialog
        key={selectedParticipant?.id ?? "no-participant"}
        open={Boolean(selectedParticipant)}
        onOpenChange={handleEditClose}
        onSuccess={handleRefresh}
        participant={selectedParticipant}
      />

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setDeleteTarget(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Participant?</AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{deleteTarget?.name}</strong>?
              This participant will be removed from the active participant
              list.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              variant="destructive"
              disabled={isDeleting}
              onClick={handleConfirmDelete}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
