export interface PontosData {
  id: number;
  name?: string | null;
  email?: string;
  image?: string | null;
  pontos_total: number;
  pontos_acumulados: number;
  pontos_gastos: number;
  nivel: number | string;
}
