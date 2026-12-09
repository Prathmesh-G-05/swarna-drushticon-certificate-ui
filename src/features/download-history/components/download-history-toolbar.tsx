"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";

interface DownloadHistoryToolbarProps {
  search: string;
  certificateType: string;
  onSearchChange: (value: string) => void;
  onCertificateTypeChange: (value: string) => void;
}

export function DownloadHistoryToolbar({
  search,
  certificateType,
  onSearchChange,
  onCertificateTypeChange,
}: DownloadHistoryToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search by participant name or mobile..."
          className="pl-9"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal className="size-4 text-muted-foreground" />

        <select
          value={certificateType}
          onChange={(event) => onCertificateTypeChange(event.target.value)}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none"
        >
          <option value="all">All Certificates</option>
          <option value="CONFERENCE">Conference</option>
          <option value="WORKSHOP">Workshop</option>
        </select>
      </div>
    </div>
  );
}
