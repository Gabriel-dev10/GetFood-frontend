import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/providers/auth-provider';
import { conquistaApi } from '../api/conquista-api';
import type { Conquista } from './types';

export function useConquistas(initialData?: Conquista[]) {
  const { user } = useAuth();
  return useQuery<Conquista[]>({
    queryKey: ['conquistas', user?.id],
    queryFn: async () => {
      try {
        await conquistaApi.desbloquear();
      } catch {
        // best-effort; don't block list fetch
      }
      return conquistaApi.list();
    },
    enabled: !!user || !!initialData,
    staleTime: 60_000,
    initialData,
  });
}
