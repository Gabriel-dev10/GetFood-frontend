export interface Conquista {
  id: number;
  titulo: string;
  descricao: string;
  icone: string;
  pontos_necessarios: number;
  qr_scans_necessarios?: number | null;
  resgates_necessarios?: number | null;
  desbloqueada: boolean;
  data_desbloqueio?: Date | string | null;
}
