// Genera las imágenes para compartir en redes (1200×630, JPEG) de cada página del sitio compilado.
// Uso: npm run build && npm run og   (necesita Microsoft Edge o Chrome instalado)
// Lee de dist/ el título, la descripción, la sección y el color de cada página, llena la plantilla
// scripts/og/plantilla.html, le saca una captura con el navegador sin ventana y la guarda en
// public/og/<ruta>.jpg. Base.astro usa esa imagen si existe; si no, la de la portada.
// Vuelve a correrlo cuando agregues lecciones o cambies títulos, y sube las imágenes al repositorio.
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const RAIZ = path.resolve(import.meta.dirname, '..');
const DIST = path.join(RAIZ, 'dist');
const SALIDA = path.join(RAIZ, 'public', 'og');
const NAVEGADORES = [
  process.env.NAVEGADOR,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/microsoft-edge',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const COLORES = { 'var(--l1)': '#ff4fd8', 'var(--l2)': '#3ef0ff', 'var(--l3)': '#ffe45c' };

if (!existsSync(DIST)) { console.error('Primero compila el sitio: npm run build'); process.exit(1); }
const exe = NAVEGADORES.find((x) => existsSync(x));
if (!exe) { console.error('No encontré Edge ni Chrome. Indica la ruta con la variable NAVEGADOR.'); process.exit(1); }

// Páginas: todos los .html de dist salvo la 404
const paginas = [];
const recorrer = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) { if (!['pagefind', '_astro', 'og'].includes(e.name)) recorrer(p); }
  else if (e.name.endsWith('.html') && e.name !== '404.html') paginas.push(p);
});
recorrer(DIST);

const meta = (html, prop) => html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`))?.[1] ?? '';
const desescapar = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const datos = paginas.map((archivo) => {
  const html = readFileSync(archivo, 'utf8');
  const rel = path.relative(DIST, archivo).replace(/\\/g, '/').replace(/\.html$/, '');
  const titulo = desescapar(meta(html, 'og:title')).replace(/ · domina\.web$/, '');
  const color = html.match(/<html[^>]*style="--linea:([^"]+)"/)?.[1] ?? 'var(--l1)';
  const linea = html.match(/data-pagefind-filter="linea:([^"]+)"/)?.[1] ?? '';
  const seccion = desescapar(html.match(/data-pagefind-meta="seccion:([^"]+)"/)?.[1] ?? '');
  return {
    salida: path.join(SALIDA, `${rel === 'index' ? 'inicio' : rel}.jpg`),
    titulo: rel === 'index' ? '¿Qué pasa cuando pulsas Enter?' : titulo,
    descripcion: desescapar(meta(html, 'og:description')),
    seccion: rel === 'index' ? 'Curso gratuito · De Enter al píxel' : linea && linea !== 'Para el camino' ? `${linea} · ${seccion}` : seccion || 'La web por dentro',
    color: COLORES[color] ?? color,
  };
});

// Navegador sin ventana, manejado por su protocolo de depuración
const perfil = path.join(tmpdir(), 'domina-web-og');
const PUERTO = 9344;
const proc = spawn(exe, ['--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let destino;
for (let i = 0; i < 100 && !destino; i++) {
  try { destino = (await (await fetch(`http://127.0.0.1:${PUERTO}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  if (!destino) await esperar(150);
}
const ws = new WebSocket(destino.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let n = 0; const pendientes = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  const p = pendientes.get(m.id);
  if (p) { pendientes.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
});
const cmd = (method, params = {}) => new Promise((res, rej) => { const id = ++n; pendientes.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });

try {
  await cmd('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await cmd('Page.navigate', { url: `file:///${path.join(RAIZ, 'scripts', 'og', 'plantilla.html').replace(/\\/g, '/')}` });
  await esperar(800);
  rmSync(SALIDA, { recursive: true, force: true });
  for (const d of datos) {
    const r = await cmd('Runtime.evaluate', { expression: `llenar(${JSON.stringify(d)})`, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(`Plantilla: ${r.exceptionDetails.text}`);
    const { data } = await cmd('Page.captureScreenshot', { format: 'png' });
    mkdirSync(path.dirname(d.salida), { recursive: true });
    await sharp(Buffer.from(data, 'base64')).jpeg({ quality: 82, mozjpeg: true }).toFile(d.salida);
  }
  console.log(`${datos.length} imágenes en public/og/`);
} finally {
  ws.close();
  proc.kill();
}
