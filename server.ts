/// <reference types="bun" />

import { existsSync } from 'node:fs';
import path from 'node:path';

function preferredPort(): number {
  const raw = Bun.env.PORT ?? process.env.PORT;
  if (raw === undefined || raw === '') return 3000;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 && n < 65536 ? Math.floor(n) : 3000;
}

function isAddrInUse(e: unknown): boolean {
  if (typeof e !== 'object' || e === null) return false;
  const code = (e as { code?: string }).code;
  const errno = (e as { errno?: number }).errno;
  return code === 'EADDRINUSE' || errno === -98;
}

const DIST_DIR = path.join(import.meta.dir, 'dist');

if (!existsSync(DIST_DIR)) {
  console.error('❌ dist/ não encontrado. Execute "bun run build" primeiro.');
  process.exit(1);
}

const indexHtmlPath = path.join(DIST_DIR, 'index.html');
if (!existsSync(indexHtmlPath)) {
  console.error('❌ dist/index.html não encontrado. Execute "bun run build" primeiro.');
  process.exit(1);
}

const staticRoutes: Record<string, Response> = {};
const glob = new Bun.Glob('**/*');

for await (const relativePath of glob.scan({ cwd: DIST_DIR, onlyFiles: true })) {
  const filePath = path.join(DIST_DIR, relativePath);
  const file = Bun.file(filePath);
  if (file.size === 0) continue;

  const route = `/${relativePath.replace(/\\/g, '/')}`;
  const headers: Record<string, string> = {};

  // Assets com hash no nome (bundler-output) recebem cache imutável de 1 ano.
  if (/\.[a-f0-9]{8,}\.\w+$/i.test(relativePath)) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    headers['Cache-Control'] = 'no-cache';
  }

  headers['Content-Type'] = file.type;
  staticRoutes[route] = new Response(Bun.file(filePath), { headers });
}

const fileCount = Object.keys(staticRoutes).length;

// SPA fallback: qualquer rota não estática volta para o index.html bundleado
staticRoutes['/*'] = new Response(Bun.file(indexHtmlPath), {
  headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  },
});

const startPort = preferredPort();
let server!: ReturnType<typeof Bun.serve>;

for (let offset = 0; offset < 32; offset++) {
  const port = startPort + offset;
  try {
    server = Bun.serve({
      port,
      hostname: '0.0.0.0',
      routes: staticRoutes,
    });
    if (offset > 0) {
      console.warn(`[server] Porta ${startPort} em uso; subindo em ${port} (${offset} tentativa(s)).`);
    }
    break;
  } catch (e) {
    if (!isAddrInUse(e) || offset === 31) {
      throw e;
    }
  }
}

const ansi = (input: string) => Bun.color(input, 'ansi') ?? '';
const reset = '\x1b[0m';
const bold = '\x1b[1m';
const dim = '\x1b[2m';
const green = ansi('green');
const brown = ansi('#4E2010');
const gold = ansi('#C9A882');

const now = new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
const nodeEnv = Bun.env.NODE_ENV || 'production';
const apiUrl = Bun.env.REACT_APP_URL_API || 'não configurado';
const separator = `${dim} ------------------------------------------${reset}`;

console.log(`
${bold} ☕  ${brown}.GetFood${reset} ${gold}/ GBC Coffee${reset} - FRONTEND (static)
${separator}
 🚀 Status: ${green}Rodando${reset} (${nodeEnv})
 📅 Data:   ${now}
${separator}

${bold} ⚙️  CONFIG:${reset}
 ${green}[OK]${reset} Arquivos: ${fileCount} rotas mapeadas (lazy I/O)
 ${green}[OK]${reset} Cache:    Assets com hash imutáveis (1 ano)
 ${green}[OK]${reset} SPA:      Fallback para index.html em rotas desconhecidas
 ${green}[OK]${reset} API:      ${apiUrl}

${bold} 🌐 ACESSO:${reset}
 ➜ Local:   ${server.url}

${separator}
${dim} [INFO] Servidor estático iniciado na porta ${server.port}...${reset}
`);
