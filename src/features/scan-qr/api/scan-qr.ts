import { endpoints } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/http-client';

export interface ScanQrResult {
  success: boolean;
  message: string;
  pontosGanhos: number;
  pontosTotal: number;
  novoNivel: number;
  usuario: {
    id: number;
    name: string | null;
    pontos_total: number;
    pontos_acumulados: number;
    nivel: number;
  };
}

export async function scanQr(codigoQR: string): Promise<ScanQrResult> {
  const res = await httpClient.post<ScanQrResult>(endpoints.qr.scan, { codigoQR });
  return res.data;
}

export async function getQrHistorico() {
  const res = await httpClient.get(endpoints.qr.historico);
  return res.data;
}
