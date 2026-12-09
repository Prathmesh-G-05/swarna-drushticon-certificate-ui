"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  getDownloadHistory,
  type DownloadHistoryRecord,
  type DownloadHistoryPagination,
} from "@/services/download-history.service";

import { DownloadHistoryHeader } from "./download-history-header";
import { DownloadHistoryToolbar } from "./download-history-toolbar";
import { DownloadHistoryTable } from "./download-history-table";
import { DownloadHistoryPagination as HistoryPagination } from "./download-history-pagination";

const initialPagination: DownloadHistoryPagination = {
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function DownloadHistoryContent() {
  const [records, setRecords] = useState<DownloadHistoryRecord[]>([]);
  const [pagination, setPagination] =
    useState<DownloadHistoryPagination>(initialPagination);

  const [search, setSearch] = useState("");
  const [certificateType, setCertificateType] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadDownloadHistory = async () => {
      try {
        const result = await getDownloadHistory({
          page,
          limit: 10,
          search: search.trim() || undefined,
          certificateType:
            certificateType === "all"
              ? undefined
              : (certificateType as "CONFERENCE" | "WORKSHOP"),
        });

        if (isActive) {
          setRecords(result.downloadLogs);
          setPagination(result.pagination);
        }
      } catch {
        if (isActive) {
          toast.error("Unable to fetch download history.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadDownloadHistory();

    return () => {
      isActive = false;
    };
  }, [page, search, certificateType]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
    setLoading(true);
  };

  const handleCertificateTypeChange = (value: string) => {
    setCertificateType(value);
    setPage(1);
    setLoading(true);
  };

  return (
    <div className="space-y-8">
      <DownloadHistoryHeader />

      <DownloadHistoryToolbar
        search={search}
        certificateType={certificateType}
        onSearchChange={handleSearchChange}
        onCertificateTypeChange={handleCertificateTypeChange}
      />

      <DownloadHistoryTable records={records} loading={loading} />

      <HistoryPagination
        pagination={pagination}
        onPageChange={(nextPage) => {
          setLoading(true);
          setPage(nextPage);
        }}
      />
    </div>
  );
}
