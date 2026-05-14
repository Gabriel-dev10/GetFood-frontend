/// <reference types="bun" />

import path from 'node:path';
import homepage from './public/index.html';

function preferredPort(): number {
  const raw = Bun.env.PORT ?? process.env.PORT;
  if (raw === undefined || raw === '') return 5173;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 && n < 65536 ? Math.floor(n) : 5173;
}

function isAddrInUse(e: unknown): boolean {
  if (typeof e !== 'object' || e === null) return false;
  const code = (e as { code?: string }).code;
  const errno = (e as { errno?: number }).errno;
  return code === 'EADDRINUSE' || errno === -98;
}

async function serveFromPublic(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const filePath = path.join(process.cwd(), 'public', url.pathname);
  const file = Bun.file(filePath);
  if (await file.exists()) {
    return new Response(file);
  }
  return new Response('Not Found', { status: 404 });
}

const startPort = preferredPort();
let server!: ReturnType<typeof Bun.serve>;

for (let offset = 0; offset < 32; offset++) {
  const port = startPort + offset;
  try {
    server = Bun.serve({
      port,
      hostname: '0.0.0.0',
      routes: {
        '/favicon.ico': serveFromPublic,
        '/Img/*': serveFromPublic,
        '/uploads/*': serveFromPublic,
        '/*': homepage,
      },
      development: {
        hmr: true,
        console: true,
      },
    });
    if (offset > 0) {
      console.warn(`[dev] Porta ${startPort} em uso; subindo em ${port} (${offset} tentativa(s)).`);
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

const nodeEnv = Bun.env.NODE_ENV || 'development';
const now = new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
const apiUrl = Bun.env.REACT_APP_URL_API || 'http://localhost:3050';
const separator = `${dim} ------------------------------------------${reset}`;

console.log(`
${bold} ☕  ${brown}.GetFood${reset} ${gold}/ GBC Coffee${reset} - FRONTEND
${separator}
 🚀 Status: ${green}Rodando${reset} (${nodeEnv})
 📅 Data:   ${now}
${separator}

${bold} ⚙️  CONFIG:${reset}
 ${green}[OK]${reset} HMR:         Ativo (Bun nativo)
 ${green}[OK]${reset} API:         ${apiUrl}

${bold} 🌐 ACESSO:${reset}
 ➜ Local:   http://localhost:${server.port}
 ➜ Rede:    ${server.url}

${separator}
${dim} [INFO] Dev server iniciado na porta ${server.port}...${reset}
`);
