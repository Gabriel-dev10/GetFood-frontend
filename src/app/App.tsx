import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './providers/auth-provider';
import { QueryProvider } from './providers/query-provider';
import { router } from './router/routes';

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryProvider>
  );
}
