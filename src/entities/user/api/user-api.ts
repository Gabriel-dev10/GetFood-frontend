import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';
import type { PontosData } from '../model/types';

export const userApi = {
  getPontos: async (): Promise<PontosData> => {
    const res = await httpClient.get<PontosData>(endpoints.user.pontos);
    return res.data;
  },
  updateProfile: async (input: { name: string; email: string }) => {
    const res = await httpClient.patch<{ message: string; user: { id: number; name: string | null; email: string } }>(
      endpoints.user.update,
      input,
    );
    return res.data;
  },
  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await httpClient.post<{ url: string; success: true }>(endpoints.user.avatar, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
