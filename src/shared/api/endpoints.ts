export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    deleteAccount: '/auth/me',
  },
  user: {
    pontos: '/usuarios/pontos',
    update: '/usuarios/me',
    avatar: '/usuarios/avatar',
  },
  recompensas: {
    list: '/recompensas',
  },
  resgates: {
    me: '/resgates/me',
    create: '/resgates',
    utilizar: (id: number) => `/resgates/${id}/utilizar`,
  },
  qr: {
    scan: '/qr/scan',
    historico: '/qr/scan/historico',
  },
  conquistas: {
    list: '/conquistas',
    desbloquear: '/conquistas/desbloquear',
  },
  ranking: '/ranking',
  images: (path: string): string => `/images/${path}`,
} as const;
