import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';

export async function deleteAccount(password: string): Promise<{ message: string }> {
  const res = await httpClient.delete<{ message: string }>(endpoints.auth.deleteAccount, {
    data: { password },
  });
  return res.data;
}
