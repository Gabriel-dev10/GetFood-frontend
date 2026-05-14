import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/providers/auth-provider';
import { recompensaApi } from '../api/recompensa-api';
import type { RecompensaResgatada } from './types';

export function useRecompensasResgatadas(initialData?: RecompensaResgatada[]) {
  const { user } = useAuth();
  return useQuery<RecompensaResgatada[]>({
    queryKey: ['recompensas-resgatadas', user?.id],
    queryFn: () => recompensaApi.resgatadas(),
    enabled: !!user || !!initialData,
    staleTime: 30_000,
    initialData,
  });
}
