
import api from "@/lib/axios";
import {
  AuthResponse,
  RegisterData,
  LoginData,
} from "@/types/auth";

interface RegisterResponse {
  message: string;
  email: string;
  requiresVerification: boolean;
}

// Register a new user
export const registerUser = async (
  data: RegisterData
): Promise<RegisterResponse> => {
  const name = `${data.firstName} ${data.lastName}`.trim();

  const response = await api.post<RegisterResponse>(
    "/auth/register",
    {
      name,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    }
  );

  return response.data;
};

// Verify email
export const verifyEmail = async (
  email: string,
  code: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    "/auth/verify-email",
    { email, code }
  );

  return response.data;
};

// Resend verification code
export const resendVerificationCode = async (
  email: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/resend-code",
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

// Refresh access token
export const refreshToken = async (
  token: string
): Promise<{ accessToken: string }> => {
  const response = await api.post<{ accessToken: string }>(
    "/auth/refresh",
    { refreshToken: token }
  );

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
  password: string,
  confirmPassword?: string
): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>(
    "/auth/reset-password",
    {
      token,
      password,
      confirmPassword: confirmPassword ?? password,
    }
  );

  return response.data;
};

// Logout user
export const logoutUser = async (
  token?: string
): Promise<{ message: string }> => {
  // Local logout is handled by AuthContext.
  // Only call the backend if a token is explicitly supplied.
  if (!token) {
    return { message: "Logged out successfully." };
  }

  const response = await api.post<{ message: string }>(
    "/auth/logout",
    { refreshToken: token }
  );

  return response.data;
};
s