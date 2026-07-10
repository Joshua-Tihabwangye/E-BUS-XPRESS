import type { RoleKey } from '@/types/domain';

export interface LoginResponse {
  userId: string;
  email: string;
  name: string;
  roles: RoleKey[];
  permissions: string[];
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AdminProfile {
  id: string;
  email: string;
  name: string;
  department?: string;
  roles: RoleKey[];
  permissions: string[];
  lastLoginAt?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
  };
}

export interface ListParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  [key: string]: unknown;
}
