// Confere o HTML gerado pelo build: cada página do sitemap precisa existir, ter título,
// descrição, canonical igual ao endereço do sitemap, Open Graph, um só <h1> e dados
// estruturados válidos. Também confere se toda página gerada está no sitemap e avisa
// sobre marcadores "[A PREENCHER]" que ficaram visíveis.
// Uso: npm run build && node scripts/conferir-seo.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PASTA = 'dist/comandai-site/browser';
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const enderecos = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const erros = [];
const avisos = [];

const pegar = (html, re) => html.match(re)?.[1] ?? '';
const semTags = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
/** Marcadores como [RAZÃO SOCIAL] ou [00.000.000/0000-00] que sobraram no texto ou nos dados estruturados. */
const marcadores = (texto) => [...new Set(texto.match(/\[[A-ZÀ-Ú0-9@][A-ZÀ-Ú0-9@ ,.:/-]{2,}\]/g) ?? [])];

const titulos = new Map();
const descricoes = new Map();

for (const url of enderecos) {
  const caminho = new URL(url).pathname;
  const arquivo = join(PASTA, caminho === '/' ? 'index.html' : `${caminho.slice(1)}/index.html`);
  if (!existsSync(arquivo)) { erros.push(`${caminho}: página não foi gerada (${arquivo})`); continue; }
  const html = readFileSync(arquivo, 'utf8');
  const titulo = pegar(html, /<title>(.*?)<\/title>/s);
  const descricao = pegar(html, /<meta name="description" content="(.*?)"/);
  const canonical = pegar(html, /<link rel="canonical" href="(.*?)"/);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;

  if (!titulo || titulo.length > 65) erros.push(`${caminho}: título ausente ou com mais de 65 caracteres (${titulo.length})`);
  if (descricao.length < 70 || descricao.length > 160) erros.push(`${caminho}: descrição com ${descricao.length} caracteres (ideal: 70 a 160)`);
  if (canonical !== url) erros.push(`${caminho}: canonical "${canonical}" diferente do sitemap "${url}"`);
  if (!html.includes('property="og:image"')) erros.push(`${caminho}: sem og:image`);
  if (pegar(html, /<meta property="og:url" content="(.*?)"/) !== url) erros.push(`${caminho}: og:url diferente do endereço da página`);
  if (h1 !== 1) erros.push(`${caminho}: ${h1} títulos <h1> (precisa de exatamente 1)`);
  if (/name="robots" content="noindex/.test(html)) erros.push(`${caminho}: marcada como noindex, mas está no sitemap`);
  if (!/<html[^>]*lang="pt-BR"/.test(html)) erros.push(`${caminho}: <html> sem lang="pt-BR"`);

  // título e descrição repetidos entre páginas confundem o Google
  if (titulos.has(titulo)) erros.push(`${caminho}: mesmo título de ${titulos.get(titulo)}`);
  if (descricoes.has(descricao)) erros.push(`${caminho}: mesma descrição de ${descricoes.get(descricao)}`);
  titulos.set(titulo, caminho);
  descricoes.set(descricao, caminho);

  // dados estruturados: JSON válido e sem marcador a preencher
  const blocos = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!blocos.length) erros.push(`${caminho}: sem dados estruturados (JSON-LD)`);
  for (const bloco of blocos) {
    try { JSON.parse(bloco); } catch (e) { erros.push(`${caminho}: dados estruturados com JSON inválido (${e.message})`); }
    for (const m of marcadores(bloco)) erros.push(`${caminho}: marcador ${m} dentro dos dados estruturados (vai para o Google)`);
  }

  // imagens sem texto alternativo
  for (const img of html.match(/<img[^>]*>/g) ?? []) if (!/\salt="/.test(img)) erros.push(`${caminho}: imagem sem alt: ${img.slice(0, 80)}`);

  for (const m of marcadores(semTags(html))) avisos.push(`${caminho}: marcador ${m} visível na página`);
  console.log(`✔ ${caminho.padEnd(16)} ${titulo} (${titulo.length}/${descricao.length})`);
}

// toda página gerada (e indexável) precisa estar no sitemap
const noSitemap = new Set(enderecos.map((u) => new URL(u).pathname));
for (const nome of existsSync(PASTA) ? readdirSync(PASTA) : []) {
  const indice = join(PASTA, nome, 'index.html');
  if (!statSync(join(PASTA, nome)).isDirectory() || !existsSync(indice)) continue;
  const noindex = /name="robots" content="noindex/.test(readFileSync(indice, 'utf8'));
  if (!noindex && !noSitemap.has(`/${nome}`)) erros.push(`/${nome}: página gerada, mas fora do public/sitemap.xml`);
}

const pagina404 = join(PASTA, '404/index.html');
if (!existsSync(pagina404) || !/name="robots" content="noindex/.test(readFileSync(pagina404, 'utf8'))) {
  erros.push('/404: precisa existir e estar marcada como noindex');
}

const robots = existsSync(join(PASTA, 'robots.txt')) ? readFileSync(join(PASTA, 'robots.txt'), 'utf8') : '';
if (!/^Sitemap:\s*https:\/\/\S+\/sitemap\.xml/m.test(robots)) erros.push('robots.txt: sem a linha "Sitemap:"');
if (/^Disallow:\s*\/\s*$/m.test(robots)) erros.push('robots.txt: "Disallow: /" bloqueia o site inteiro');

if (avisos.length) console.warn(`\n⚠ ${avisos.length} pendência(s) antes de publicar (preencha em site.ts / privacidade):\n- ${avisos.join('\n- ')}`);
if (erros.length) {
  console.error(`\n✘ ${erros.length} problema(s) de SEO:\n- ${erros.join('\n- ')}`);
  process.exit(1);
}
console.log(`\nTudo certo: ${enderecos.length} páginas conferidas.`);
