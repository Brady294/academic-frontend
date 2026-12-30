import api from "@/lib/axios";
import {
  AuthResponse,
  RegisterData,
  LoginData,
} from "@/types/auth";

// Register a new user
export const registerUser = async (
  data: RegisterData
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    "/auth/register",
    data
  );

  return response.data;
};

// Verify user email
export const verifyEmail = async (
  email: string,
  code: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/verify-email",
    { email, code }
  );

  return response.data;
};

// Resend email verification code
export const resendVerificationCode = async (
  email: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/resend-verification",
    { email }
  );

  return response.data;
};

// Login with email and password
export const loginUser = async (
  data: LoginData
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    data
  );

  return response.data;
};

// Login with Google
export const googleLogin = async (
  credential: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    "/auth/google",
    { credential }
  );

  return response.data;
};

// Refresh authentication token
export const refreshToken = async (
  token: string
): Promise<{
  accessToken: string;
  refreshToken: string;
}> => {
  const response = await api.post<{
    accessToken: string;
    refreshToken: string;
  }>("/auth/refresh", {
    refreshToken: token,
  });

  return response.data;
};

// Request password reset
export const forgotPassword = async (
  email: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/forgot-password",
    { email }
  );

  return response.data;
};

// Reset password
export const resetPassword = async (
  token: string,
  password: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/reset-password",
    { token, password }
  );

  return response.data;
};

// Logout user
export const logoutUser = async (
  token: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/logout",
    {
      refreshToken: token,
    }
  );

  return response.data;
};s