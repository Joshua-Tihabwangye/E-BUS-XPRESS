import { useAdminQuery } from './useAdminQuery';
import { useAdminMutation } from './useAdminMutation';
import { ENDPOINTS } from '@/services/api/endpoints';
import { queryKeys } from '@/services/api/keys';
import type { PaginatedResponse, ListParams } from '@/services/api/types';

export interface BusListItem {
  id: string;
  registration: string;
  capacity: number;
  accessibilityFeatures?: string[];
  status: string;
  depot?: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
}

export function useBuses(params: ListParams = {}) {
  return useAdminQuery<PaginatedResponse<BusListItem>>(
    queryKeys.buses.all(params),
    ENDPOINTS.buses.list,
    params,
  );
}

export function useBus(id: string) {
  return useAdminQuery<BusListItem>(queryKeys.buses.detail(id), ENDPOINTS.buses.detail(id));
}

export interface CreateBusInput {
  registration: string;
  depotId?: string;
  capacity: number;
  accessibilityFeatures?: string[];
  status?: string;
}

export interface UpdateBusInput {
  id: string;
  depotId?: string;
  capacity?: number;
  accessibilityFeatures?: string[];
  status?: string;
}

export function useCreateBus() {
  return useAdminMutation<BusListItem, CreateBusInput>(
    'post',
    ENDPOINTS.buses.list,
    {},
    () => [[queryKeys.buses.all()]],
  );
}

export function useUpdateBus() {
  return useAdminMutation<BusListItem, UpdateBusInput>(
    'patch',
    (input) => ENDPOINTS.buses.detail(input.id),
    {},
    (input) => [[queryKeys.buses.all()], [queryKeys.buses.detail(input.id)]],

  );
}

export function useDeleteBus() {
  return useAdminMutation<void, { id: string }>(
    'delete',
    (input) => ENDPOINTS.buses.detail(input.id),
    {},
    () => [[queryKeys.buses.all()]],
  );
}
