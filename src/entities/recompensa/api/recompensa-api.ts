import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';
import type { Recompensa, RecompensaResgatada } from '../model/types';

export const recompensaApi = {
  list: async (): Promise<Recompensa[]> => {
    const res = await httpClient.get<Recompensa[]>(endpoints.recompensas.list);
    return res.data;
  },
  resgatadas: async (): Promise<RecompensaResgatada[]> => {
    const res = await httpClient.get<RecompensaResgatada[]>(endpoints.resgates.me);
    return res.data;
  },
  resgatar: async (recompensaId: number) => {
    const res = await httpClient.post<{
      message: string;
      pontosRestantes: number;
      codigoOffline: string;
    }>(endpoints.resgates.create, { recompensaId });
    return res.data;
  },
  utilizar: async (resgateId: number) => {
    const res = await httpClient.patch<{ success: true; message: string }>(endpoints.resgates.utilizar(resgateId));
    return res.data;
  },
};
