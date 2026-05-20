import { BASE_URL, ENDPOINTS } from '../constants/api';
import {
  Industry,
  Job,
  Company,
  RegisterPayload,
  LoginPayload,
  OtpPayload,
  AuthResponse,
} from '../types';

// Generic Fetch Helper
const request = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const url = `${BASE_URL}${endpoint}`;
  const defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.message || `HTTP Error: ${response.status}`);
  }

  return response.json();
};

//  Industry API
export const fetchIndustries = async (): Promise<Industry[]> => {
  const data = await request<any>(ENDPOINTS.GET_INDUSTRIES);
  // Handle both wrapped and unwrapped responses
  return Array.isArray(data) ? data : data?.data ?? data?.industries ?? [];
};

// Job API
export const fetchJobs = async (): Promise<Job[]> => {
  const data = await request<any>(ENDPOINTS.GET_JOBS);
  return Array.isArray(data) ? data : data?.data ?? data?.jobs ?? [];
};

//  Company API
export const fetchCompanies = async (): Promise<Company[]> => {
  const data = await request<any>(ENDPOINTS.GET_COMPANIES);
  return Array.isArray(data) ? data : data?.data ?? data?.companies ?? [];
};

// Register API
export const registerUser = async (
  payload: RegisterPayload,
): Promise<AuthResponse> => {
  return request<AuthResponse>(ENDPOINTS.REGISTER, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

// OTP Verify API
export const verifyOtp = async (payload: OtpPayload): Promise<AuthResponse> => {
  return request<AuthResponse>(ENDPOINTS.PHONE_VERIFY, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

//  Login API
export const loginUser = async (
  payload: LoginPayload,
): Promise<AuthResponse> => {
  return request<AuthResponse>(ENDPOINTS.LOGIN, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};
