"use client";

import { useEffect, useState } from "react";
import { Users, Award, BookOpen } from "lucide-react";
import { toast } from "sonner";

import {
  getParticipants,
  deleteParticipant,
  type Participant,
  type ParticipantPagination,
  type ParticipantStatistics,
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

const initialStatistics: ParticipantStatistics = {
  totalMembers: 0,
  conferenceEligible: 0,
  workshopEligible: 0,
};

export function ParticipantsContent() {
  const [participants, setParticipants] = useState<Participant[]>([]);

  const [pagination, setPagination] =
    useState<ParticipantPagination>(initialPagination);

  const [statistics, setStatistics] =
    useState<ParticipantStatistics>(initialStatistics);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [selectedParticipant, setSelectedParticipant] =
    useState<Participant | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Participant | null>(null);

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
          setStatistics(result.statistics);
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
      <ParticipantsHeader onAddParticipant={() => setIsAddDialogOpen(true)} />

      {/* Participant Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {/* Total Members */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Total Members
              </p>

              <p className="mt-2 text-2xl font-bold">
                {loading
                  ? "—"
                  : statistics.totalMembers.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-5" />
            </div>
          </div>
        </div>

        {/* Conference Eligible */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Conference Eligible
              </p>

              <p className="mt-2 text-2xl font-bold">
                {loading
                  ? "—"
                  : statistics.conferenceEligible.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex size-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
              <Award className="size-5" />
            </div>
          </div>
        </div>

        {/* Workshop Eligible */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Workshop Eligible
              </p>

              <p className="mt-2 text-2xl font-bold">
                {loading
                  ? "—"
                  : statistics.workshopEligible.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex size-11 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
              <BookOpen className="size-5" />
            </div>
          </div>
        </div>
      </div>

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
              <strong>{deleteTarget?.name}</strong>? This participant will be
              removed from the active participant list.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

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
