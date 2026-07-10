import {
  useQuery,
  type UseQueryOptions,
  type QueryKey,
} from '@tanstack/react-query';
import { apiGet } from '@/services/api/client';

export function useAdminQuery<TData>(
  queryKey: QueryKey,
  url: string,
  params?: Record<string, unknown>,
  options?: Omit<UseQueryOptions<TData, Error, TData, QueryKey>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<TData, Error>({
    queryKey,
    queryFn: () => apiGet<TData>(url, params),
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    ...options,
  });
}
