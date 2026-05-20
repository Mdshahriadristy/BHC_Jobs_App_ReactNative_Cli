// ─── Industry ────────────────────────────────────────────────────────────────
export interface Industry {
  id: number;
  name: string;
  image: string;
  total_jobs?: number;
}

// ─── Job ─────────────────────────────────────────────────────────────────────
export interface Job {
  id: number;
  title: string;
  image: string;
  company_name?: string;
  company?: string;
  location?: string;
  salary?: string;
  job_type?: string;
  experience?: string;
  posted_at?: string;
  description?: string;
}

// ─── Company ─────────────────────────────────────────────────────────────────
export interface Company {
  id: number;
  name: string;
  image: string;
  location?: string;
  industry?: string;
  total_jobs?: number;
  description?: string;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export interface RegisterPayload {
  name: string;
  phone: string;
  password: string;
  password_confirmation: string;
}

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface OtpPayload {
  phone: string;
  otp: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  otp?: string;
  data?: any;
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export type RootStackParamList = {
  Landing: undefined;
  Login: undefined;
  Register: undefined;
  OtpVerify: { phone: string };
};
