import api from "@/lib/api";

export type ImportRowStatus =
  | "new"
  | "merge_candidate"
  | "conflict"
  | "duplicate"
  | "invalid";

export interface ParticipantImportSummary {
  totalRows: number;
  newRows: number;
  mergeCandidates: number;
  conflicts: number;
  duplicates: number;
  invalidRows: number;
}

export interface ParticipantImportPreviewRow {
  rowNumber: number;
  name: string | null;
  mobile: string | null;
  normalizedMobile: string | null;
  category: string | null;
  participation: string | null;
  status: ImportRowStatus;
  message: string | null;
  participantId: string | null;
}

export interface ParticipantImportPreview {
  batchId: string;
  fileName: string;
  summary: ParticipantImportSummary;
  rows: ParticipantImportPreviewRow[];
}

export interface ParticipantImportResult {
  batchId: string;
  status: string;
  totalRows: number;
  importedRows: number;
  mergedRows: number;
  skippedRows: number;
  conflictRows: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Upload Excel and generate preview.
export const previewParticipantImport = async (
  file: File,
): Promise<ParticipantImportPreview> => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post<ApiResponse<ParticipantImportPreview>>(
    "/participant-imports/preview",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data.data;
};

// Confirm Excel import.
export const confirmParticipantImport = async (
  batchId: string,
): Promise<ParticipantImportResult> => {
  const response = await api.post<ApiResponse<ParticipantImportResult>>(
    `/participant-imports/${batchId}/confirm`,
  );

  return response.data.data;
};
