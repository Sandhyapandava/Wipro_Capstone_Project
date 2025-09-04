export interface User {
  id?: number;
  username: string;
  email: string;
  role: UserRole;
  otpVerified: boolean;
  // Additional properties used in components
  status?: string;
  lastLogin?: Date;
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  EMPLOYEE = 'EMPLOYEE',
  ADMIN = 'ADMIN'
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  role: UserRole;
}

export interface OtpRequest {
  username: string;
  otp: string;
}

export interface AuthResponse {
  message: string;
  token: string | null;
}
