import api from "@/lib/api";

export interface DownloadHistoryParticipant {
  id: string;
  name: string;
  mobile: string;
  email: string | null;
  category: string;
}

export interface DownloadHistoryRecord {
  id: string;
  participantId: string;
  certificateType: "CONFERENCE" | "WORKSHOP";
  downloadedAt: string;
  participant: DownloadHistoryParticipant;
}

export interface DownloadHistoryPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface DownloadHistoryParams {
  page?: number;
  limit?: number;
  search?: string;
  certificateType?: "CONFERENCE" | "WORKSHOP";
}

export interface DownloadHistoryResponse {
  downloadLogs: DownloadHistoryRecord[];
  pagination: DownloadHistoryPagination;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const getDownloadHistory = async (
  params: DownloadHistoryParams = {},
): Promise<DownloadHistoryResponse> => {
  const response = await api.get<ApiResponse<DownloadHistoryResponse>>(
    "/admin/download-history",
    { params },
  );

  return response.data.data;
};
