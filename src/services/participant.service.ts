import api from "@/lib/api";

export interface Participant {
  id: string;
  name: string;
  mobile: string;
  email: string | null;
  category: string;
  conferenceEligible: boolean;
  workshopEligible: boolean;
  presentationTitle: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ParticipantListParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  certificateType?: "CONFERENCE" | "WORKSHOP";
}

export interface ParticipantPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
export interface ParticipantStatistics {
  totalMembers: number;
  conferenceEligible: number;
  workshopEligible: number;
}

export interface ParticipantListResponse {
  participants: Participant[];
  pagination: ParticipantPagination;
  statistics: ParticipantStatistics;
}

export interface CreateParticipantInput {
  name: string;
  mobile: string;
  email?: string | null;
  category: string;
  conferenceEligible: boolean;
  workshopEligible: boolean;
  presentationTitle?: string | null;
}

export type UpdateParticipantInput = Partial<CreateParticipantInput>;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const getParticipants = async (
  params: ParticipantListParams = {},
): Promise<ParticipantListResponse> => {
  const response = await api.get<ApiResponse<ParticipantListResponse>>(
    "/participants",
    { params },
  );

  return response.data.data;
};

export const createParticipant = async (
  input: CreateParticipantInput,
): Promise<Participant> => {
  const response = await api.post<ApiResponse<{ participant: Participant }>>(
    "/participants",
    input,
  );

  return response.data.data.participant;
};

export const updateParticipant = async (
  id: string,
  input: UpdateParticipantInput,
): Promise<Participant> => {
  const response = await api.patch<ApiResponse<{ participant: Participant }>>(
    `/participants/${id}`,
    input,
  );

  return response.data.data.participant;
};

export const deleteParticipant = async (id: string): Promise<Participant> => {
  const response = await api.delete<ApiResponse<{ participant: Participant }>>(
    `/participants/${id}`,
  );

  return response.data.data.participant;
};
