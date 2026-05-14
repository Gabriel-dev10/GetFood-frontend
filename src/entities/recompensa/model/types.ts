export interface Recompensa {
  id: number;
  titulo: string;
  descricao?: string | null;
  pontos: number;
  ativo: boolean | null;
}

export interface RecompensaResgatada {
  id: number;
  titulo: string;
  descricao?: string | null;
  pontos_gastos: number;
  data_resgate: string;
  data_validade?: string | null;
  utilizado: boolean | null;
  codigo_offline?: string | null;
}
