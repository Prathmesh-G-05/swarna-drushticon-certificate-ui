import api, { clearAccessToken, setAccessToken } from "@/lib/api";

export interface Admin {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    admin: Admin;
    accessToken: string;
  };
}

interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    admin: Admin;
  };
}

interface LogoutResponse {
  success: boolean;
  message: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export const loginAdmin = async (
  credentials: LoginCredentials,
): Promise<Admin> => {
  const response = await api.post<LoginResponse>("/admin/login", credentials);

  const { admin, accessToken } = response.data.data;

  setAccessToken(accessToken);

  return admin;
};

export const getAdminProfile = async (): Promise<Admin> => {
  const response = await api.get<ProfileResponse>("/admin/me");

  return response.data.data.admin;
};

export const logoutAdmin = async (): Promise<void> => {
  try {
    await api.post<LogoutResponse>("/admin/logout");
  } finally {
    clearAccessToken();
  }
};
