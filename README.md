# GetFood React (FSD)

Frontend SPA do **.GetFood / GBC Coffee**, separado do backend para escalar para múltiplos restaurantes parceiros.

Stack:

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **TanStack Query v5** (server state)
- **React Router DOM v7** (roteamento)
- **Axios** (HTTP, com `withCredentials` para autenticação por cookie)
- **Zod** (validação)
- **Framer Motion** + **Lucide** + **react-icons** + **Swiper**
- **@zxing/browser** (leitor de QR)
- **Bun** (runtime / package manager)

## Arquitetura — Feature-Sliced Design

```
src/
├── app/                # Entry, providers, router, estilos
├── pages/              # Route components (1 por rota)
├── widgets/            # Blocos compostos reutilizáveis (footer, nav-bottom)
├── features/           # Casos de uso UI (login, scan, resgate, …)
├── entities/           # Modelos de domínio (user, recompensa, conquista, ranking)
└── shared/             # Utilidades, tipos, design system, http-client
```

**Regra de imports descendente:** `app → pages → widgets → features → entities → shared`. Camadas inferiores nunca importam superiores. Slices irmãos não se importam entre si.

## Pré-requisitos

- Bun ≥ 1.1
- Backend rodando em `http://localhost:3001` (ver `getfood-nest`)

## Setup

```bash
cd getfood-react
bun install
cp .env.example .env   # ajuste VITE_API_URL se o backend não estiver em :3001
bun run dev
```

A aplicação sobe em `http://localhost:5173`.

## Variáveis de ambiente

| Variável        | Descrição                                  |
|-----------------|---------------------------------------------|
| `VITE_API_URL`  | URL base da API NestJS (default `:3001`)   |

## Scripts

| Comando            | O que faz                                |
|--------------------|------------------------------------------|
| `bun run dev`      | Servidor Vite com HMR (porta 5173)       |
| `bun run build`    | Type-check + bundle de produção (`dist/`)|
| `bun run preview`  | Servir o build localmente               |
| `bun test`         | Roda testes unitários (Bun test)         |
| `bun run check:fix`| Lint + format (Biome) com auto-fix       |
| `bun run tsc`      | Type-check sem emitir                    |

## Rotas

| Rota                        | Acesso     |
|-----------------------------|------------|
| `/`                         | Pública    |
| `/login`                    | Guest only |
| `/cadastrar`                | Guest only |
| `/login/esqueceu-senha`     | Pública    |
| `/login/redefinir-senha`    | Pública    |
| `/perfil`                   | Protegida  |
| `/ranking`                  | Pública    |
| `/pag-pontos`               | Protegida  |

`<ProtectedRoute>` redireciona para `/login` se não autenticado; `<GuestRoute>` redireciona para `/` se já autenticado.

## Autenticação

JWT em **HTTP-only cookie** (`access_token`) emitido pelo NestJS. O frontend nunca toca o token diretamente.

- `AuthProvider` chama `GET /auth/me` no mount; resultado vai para um Context.
- Hook `useAuth()` expõe `{ user, isAuthenticated, isLoading, login, logout, refresh }`.
- Axios envia `withCredentials: true` em toda request; um interceptor redireciona para `/login` em 401.

## Mapeamento conceitual (Next.js antigo → React FSD)

| Antes (Next.js)                  | Agora (React + FSD)                          |
|----------------------------------|-----------------------------------------------|
| `useSession()`                   | `useAuth()` em `app/providers/auth-provider`  |
| `signIn('credentials')`          | `useAuth().login(email, senha)`               |
| `signOut()`                      | `useAuth().logout()`                          |
| `next/link Link`                 | `react-router-dom Link`                       |
| `next/navigation useRouter`      | `react-router-dom useNavigate / useLocation`  |
| `useSearchParams`                | `react-router-dom useSearchParams`            |
| `next/image Image`               | `<img>` simples                               |
| Server actions (`next-safe-action`) | Mutations TanStack Query → endpoints REST   |
| API routes em `app/api/**`       | Endpoints REST no NestJS (`getfood-nest`)     |
| `getServerSession`               | `useQuery(['auth','me'])` no client           |

## Verificação rápida

1. `bun install` e suba o backend NestJS (`getfood-nest`).
2. `bun run dev`.
3. Em `http://localhost:5173`, faça login com um usuário do banco existente — o cookie é setado, `/auth/me` retorna o user, `/perfil` carrega.
4. Vá para `/pag-pontos`, scaneie um QR Code real, resgate uma recompensa.
5. `bun test` deve passar (validators).

## Convenções

- Lint/format: **Biome** (`bun run check:fix`).
- Quote style: single quotes (TS/TSX), double quotes (JSX attrs).
- Trailing commas: always.
- Indent: 2 espaços.
