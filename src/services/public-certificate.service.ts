import api from "@/lib/api";

export interface CertificateLookupResponse {
  participantName: string;
  eligibleCertificates: {
    conference: boolean;
    workshop: boolean;
  };
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const lookupPublicCertificates = async (
  mobile: string,
): Promise<CertificateLookupResponse> => {
  const response = await api.get<ApiResponse<CertificateLookupResponse>>(
    "/public-certificates/lookup",
    {
      params: { mobile },
    },
  );

  return response.data.data;
};

export const downloadPublicCertificate = async (
  mobile: string,
  certificateType: "CONFERENCE" | "WORKSHOP",
): Promise<Blob> => {
  const response = await api.post(
    "/public-certificates/download",
    {
      mobile,
      certificateType,
    },
    {
      responseType: "blob",
    },
  );

  return response.data as Blob;
};
