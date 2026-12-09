import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { DownloadHistoryPagination as PaginationData } from "@/services/download-history.service";

interface DownloadHistoryPaginationProps {
  pagination: PaginationData;
  onPageChange: (nextPage: number) => void;
}

export function DownloadHistoryPagination({
  pagination,
  onPageChange,
}: DownloadHistoryPaginationProps) {
  const { total, page, totalPages, hasNextPage, hasPreviousPage } = pagination;

  const startRecord = total === 0 ? 0 : (page - 1) * pagination.limit + 1;
  const endRecord = Math.min(page * pagination.limit, total);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        Showing {startRecord}–{endRecord} of {total} records
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="mr-1 size-4" />
          Previous
        </Button>

        <span className="text-sm text-muted-foreground">
          Page {total === 0 ? 0 : page} of {totalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={!hasNextPage}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="ml-1 size-4" />
        </Button>
      </div>
    </div>
  );
}
