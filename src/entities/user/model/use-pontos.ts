import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/providers/auth-provider';
import { userApi } from '../api/user-api';
import type { PontosData } from './types';

export function usePontos(initialData?: PontosData | null) {
  const { user } = useAuth();
  return useQuery<PontosData>({
    queryKey: ['pontos', user?.id],
    queryFn: () => userApi.getPontos(),
    enabled: !!user || !!initialData,
    staleTime: 30_000,
    initialData: initialData || undefined,
  });
}
