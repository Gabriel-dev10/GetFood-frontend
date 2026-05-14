import { useQuery } from '@tanstack/react-query';
import { rankingApi } from '../api/ranking-api';
import type { RankingData } from './types';

export function useRanking(initialData?: RankingData) {
  return useQuery<RankingData>({
    queryKey: ['ranking'],
    queryFn: () => rankingApi.get(),
    staleTime: 2 * 60_000,
    initialData,
  });
}
