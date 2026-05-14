export const HORARIOS_FUNCIONAMENTO: Record<string, string> = {
  Segunda: '07:00 às 22:00',
  Terça: '07:00 às 22:00',
  Quarta: '07:00 às 22:00',
  Quinta: '07:00 às 22:00',
  Sexta: '07:00 às 22:00',
  Sábado: '07:00 às 13:00',
  Domingo: 'Fechado',
};

export const GBC_INFO = {
  nome: 'GBC Coffee',
  descricao: 'Cafeteria & Lanchonete',
  instagramUrl: 'https://www.instagram.com/gbccoffee?igsh=dmY2bGV5YjF2a3Bo',
  endereco: {
    linha1: 'Av. Roberto Silveira, 2082',
    linha2: 'Flamengo, Maricá - RJ',
    complemento: 'Dentro da faculdade',
  },
  logo: '/Img/logogbc.png',
} as const;

export const VALIDADE_GERAL_RECOMPENSAS = '26/08/2026';

export const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024;
