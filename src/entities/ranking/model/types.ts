export interface RankingUserXP {
  id: number;
  name: string | null;
  image: string | null;
  pontos_acumulados: number;
  nivel: number;
}

export interface RankingUserGastos {
  id: number;
  name: string | null;
  image: string | null;
  pontos_gastos: number;
  nivel: number;
}

export interface RankingUserConquistas {
  id: number;
  name: string | null;
  image: string | null;
  nivel: number;
  total_conquistas: number;
  ultima_conquista_time: number;
}

export interface RankingData {
  xp: RankingUserXP[];
  gastos: RankingUserGastos[];
  conquistas: RankingUserConquistas[];
}
