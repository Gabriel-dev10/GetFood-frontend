import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';
import type { RankingData } from '../model/types';

export const rankingApi = {
  get: async (): Promise<RankingData> => {
    const res = await httpClient.get<RankingData>(endpoints.ranking);
    return res.data;
  },
};
