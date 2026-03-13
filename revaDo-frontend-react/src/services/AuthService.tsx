import apiClient from "../api/client";
import type { AuthResponse } from "../data/AuthResponse";
import type { LoginRequest } from "../data/LoginRequest";
import type { PageResponse } from "../data/PageResponse";
import type { RegisterRequest } from "../data/RegisterRequest";
import type { UserResponse } from "../data/RegisterResponse";
import type { UserDetails } from "../data/UserDetails";


export const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(
    "/auth/authenticate",
    credentials
  );

  return response.data;
};

export const logout = async (): Promise<void> => {
  try {
    await apiClient.post("/auth/logout");
  } catch (error) {
    console.error("Logout request failed", error);
  }

  localStorage.removeItem("accessToken");
};

export const register = async (
  register: RegisterRequest
): Promise<UserResponse> => {
  const response = await apiClient.post<UserResponse>(
    "/auth/register",
    register
  );

  return response.data;
};

export const getCurrentUser = async (userId:string): Promise<UserDetails> => {
  const response = await apiClient.get<UserDetails>(`/user/${userId}`);
  return response.data;
}

export const getAllUser = async (page = 0): Promise<PageResponse<UserDetails>> => {
  const response = await apiClient.get<PageResponse<UserDetails>>(
    `/admin/users?page=${page}`
  );
  return response.data;
};

export const changeRole = async (userId:string) : Promise<void> =>{
  await apiClient.put(`/admin/${userId}/change-role`);
}
