import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';
import type { Conquista } from '../model/types';

export const conquistaApi = {
  list: async (): Promise<Conquista[]> => {
    const res = await httpClient.get<Conquista[]>(endpoints.conquistas.list);
    return res.data;
  },
  desbloquear: async (): Promise<{ success: true }> => {
    const res = await httpClient.post<{ success: true }>(endpoints.conquistas.desbloquear);
    return res.data;
  },
};
