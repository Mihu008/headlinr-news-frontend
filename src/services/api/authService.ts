import apiClient, { getApiError } from './apiClient';
import { API_ENDPOINTS } from '../../config/api';
import type { RegisterRequest, LoginRequest, AuthResponse, ValidateTokenResponse } from '../../types/api';

export const authService = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data;
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, data);
    return response.data;
  },

  async verifyEmail(token: string): Promise<{ message: string }> {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, null, {
      params: { token },
    });
    return response.data;
  },

  async validateToken(): Promise<ValidateTokenResponse> {
    const token = localStorage.getItem('auth_token');
    if (!token) return { valid: false };

    const response = await apiClient.post<ValidateTokenResponse>(API_ENDPOINTS.AUTH.VALIDATE_TOKEN, null, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export { getApiError };
