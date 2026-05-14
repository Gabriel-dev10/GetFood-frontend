import { useQuery } from '@tanstack/react-query';
import { recompensaApi } from '../api/recompensa-api';
import type { Recompensa } from './types';

export function useRecompensas(initialData?: Recompensa[]) {
  return useQuery<Recompensa[]>({
    queryKey: ['recompensas'],
    queryFn: () => recompensaApi.list(),
    staleTime: 5 * 60_000,
    initialData,
  });
}
