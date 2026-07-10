import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import { queryKeys } from '@/services/api/keys';
import type { AdminProfile } from '@/services/api/types';

export function useAdminMe(options?: { enabled?: boolean }) {
  return useQuery<AdminProfile, Error>({
    queryKey: queryKeys.auth.me,
    queryFn: () => apiGet<AdminProfile>(ENDPOINTS.admin.me),
    staleTime: 5 * 60_000,
    ...options,
  });
}
