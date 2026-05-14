#!/usr/bin/env bun
import { existsSync } from 'fs';
import { rm, cp } from 'fs/promises';
import path from 'path';
import tailwind from 'bun-plugin-tailwind';

const ansi = (input: string) => Bun.color(input, 'ansi') ?? '';
const reset = '\x1b[0m';
const bold = '\x1b[1m';
const dim = '\x1b[2m';
const green = ansi('green');
const red = ansi('#D00A11');
const yellow = ansi('yellow');
const brown = ansi('#4E2010');
const gold = ansi('#C9A882');

const formatFileSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(2)} ${units[unitIndex]}`;
};

const isProduction = process.argv.includes('--production');
const outdir = path.join(process.cwd(), 'dist');
const basePath = (process.env.REACT_APP_BASE_PATH || '').replace(/\/$/, '');
const publicPath = `${basePath}/`;
const separator = `${dim} ------------------------------------------${reset}`;

console.log(`
${bold} ☕  ${brown}.GetFood${reset} ${gold}/ GBC Coffee${reset} - BUILD
${separator}
`);

console.log(`🚀 Iniciando build ${isProduction ? `${green}producao${reset}` : `${yellow}development${reset}`}...\n`);

if (existsSync(outdir)) {
  console.log(`🗑️  Limpando build anterior em ${outdir}`);
  await rm(outdir, { recursive: true, force: true });
}

const start = performance.now();

const result = await Bun.build({
  entrypoints: [path.resolve('public/index.html')],
  outdir,
  splitting: false,
  minify: isProduction,
  target: 'browser',
  sourcemap: isProduction ? 'none' : 'linked',
  publicPath,
  plugins: [tailwind],
  env: 'REACT_APP_*',
  define: {
    'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development'),
  },
});

const end = performance.now();

if (!result.success) {
  console.error(`\n${red}❌ Build falhou:${reset}\n`);
  for (const log of result.logs) {
    console.error(`  ${log.message}`);
  }
  process.exit(1);
}

const outputTable = result.outputs.map(output => ({
  Arquivo: path.relative(process.cwd(), output.path),
  Tipo: output.kind,
  Tamanho: formatFileSize(output.size),
}));

console.log('');
console.table(outputTable);

const publicDir = path.join(process.cwd(), 'public');
const staticDirs = ['Img', 'uploads'];

for (const dir of staticDirs) {
  const sourceDir = path.join(publicDir, dir);
  const destDir = path.join(outdir, dir);
  
  if (existsSync(sourceDir)) {
    try {
      await cp(sourceDir, destDir, { recursive: true, force: true });
      console.log(`📁 Copiado: ${dir}/ → dist/${dir}/`);
    } catch (err) {
      console.warn(`⚠️  Não foi possível copiar ${dir}: ${err}`);
    }
  }
}

const buildTime = (end - start).toFixed(0);
const totalSize = formatFileSize(result.outputs.reduce((sum, o) => sum + o.size, 0));

console.log(`
${separator}
 ✅ ${green}Build concluido${reset} em ${bold}${buildTime}ms${reset}
 📦 ${result.outputs.length} arquivos (${totalSize})
${separator}
`);
