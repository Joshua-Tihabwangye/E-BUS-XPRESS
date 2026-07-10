import {
  useMutation,
  type UseMutationOptions,
  useQueryClient,
} from '@tanstack/react-query';
import { apiPost, apiPatch, apiDelete } from '@/services/api/client';

type MutationMethod = 'post' | 'patch' | 'delete';

export function useAdminMutation<
  TData = unknown,
  TVariables = unknown,
  TContext = unknown,
>(
  method: MutationMethod,
  url: string | ((variables: TVariables) => string),
  options: UseMutationOptions<TData, Error, TVariables, TContext> = {},
  invalidateKeys?: (variables: TVariables) => readonly unknown[][],
) {
  const queryClient = useQueryClient();

  const mutationFn = async (variables: TVariables): Promise<TData> => {
    const endpoint = typeof url === 'function' ? url(variables) : url;
    switch (method) {
      case 'post':
        return apiPost<TData>(endpoint, variables);
      case 'patch':
        return apiPatch<TData>(endpoint, variables);
      case 'delete':
        return apiDelete<TData>(endpoint);
      default:
        throw new Error(`Unsupported mutation method: ${method}`);
    }
  };

  return useMutation({
    mutationFn,
    onSuccess: (data, variables, context, mutationFunctionContext) => {
      if (invalidateKeys) {
        const keys = invalidateKeys(variables);
        keys.forEach((key) => queryClient.invalidateQueries({ queryKey: key }));
      }
      options.onSuccess?.(data, variables, context, mutationFunctionContext);
    },
    onError: options.onError,
    onSettled: options.onSettled,
    onMutate: options.onMutate,
    retry: options.retry,
    retryDelay: options.retryDelay,
    mutationKey: options.mutationKey,
  });
}
