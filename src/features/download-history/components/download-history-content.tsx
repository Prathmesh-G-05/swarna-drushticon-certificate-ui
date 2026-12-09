import { DownloadHistoryHeader } from "./download-history-header";
import { DownloadHistoryToolbar } from "./download-history-toolbar";
import { DownloadHistoryTable } from "./download-history-table";
import { DownloadHistoryPagination } from "./download-history-pagination";

export function DownloadHistoryContent() {
  return (
    <div className="space-y-8">
      <DownloadHistoryHeader />

      <DownloadHistoryToolbar />

      <DownloadHistoryTable />

      <DownloadHistoryPagination />
    </div>
  );
}
