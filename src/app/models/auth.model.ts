import { ApiResponse } from './response.model';

export enum UserRole {
  ADMIN = 'ADMIN',
  VOTER = 'VOTER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  state: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

interface AuthResponseData {
  accessToken: string;
  user: User;
}

export interface AuthResponse extends ApiResponse<AuthResponseData> {
  
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  state: string;
  role?: UserRole;
  adminRegistrationCode?: string;
}

