import { createBrowserRouter } from 'react-router-dom';
import CadastrarPage from '@/pages/cadastrar/ui/CadastrarPage';
import EsqueceuSenhaPage from '@/pages/esqueceu-senha/ui/EsqueceuSenhaPage';
import HomePage from '@/pages/home/ui/HomePage';
import LoginPage from '@/pages/login/ui/LoginPage';
import PagPontosPage from '@/pages/pag-pontos/ui/PagPontosPage';
import PerfilPage from '@/pages/perfil/ui/PerfilPage';
import RankingPage from '@/pages/ranking/ui/RankingPage';
import RedefinirSenhaPage from '@/pages/redefinir-senha/ui/RedefinirSenhaPage';
import { GuestRoute, ProtectedRoute } from './protected-route';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  {
    path: '/login',
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: '/cadastrar',
    element: (
      <GuestRoute>
        <CadastrarPage />
      </GuestRoute>
    ),
  },
  { path: '/login/esqueceu-senha', element: <EsqueceuSenhaPage /> },
  { path: '/login/redefinir-senha', element: <RedefinirSenhaPage /> },
  {
    path: '/perfil',
    element: (
      <ProtectedRoute>
        <PerfilPage />
      </ProtectedRoute>
    ),
  },
  { path: '/ranking', element: <RankingPage /> },
  {
    path: '/pag-pontos',
    element: (
      <ProtectedRoute>
        <PagPontosPage />
      </ProtectedRoute>
    ),
  },
]);
