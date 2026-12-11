// Dibujo del mapa del viaje y del diagrama de secuencia, como texto SVG.
// Sin DOM: se usa al compilar (primer pintado) y en el navegador (cada vez que cambia el escenario o el paso).
import { nombreActor, type Actor, type Nodo, type Paso, type Viaje } from '../motor/red';

export type Forma = 'ancho' | 'alto';

interface Lugar { x: number; y: number; nombre: string; sub: string; abr: string; etiqueta: 'abajo' | 'arriba' | 'derecha' }
interface Plano { w: number; h: number; lugares: Record<Nodo, Lugar>; bus: number }

const BASE: Record<Nodo, Pick<Lugar, 'nombre' | 'sub' | 'abr'>> = {
  nav: { nombre: 'Tu navegador', sub: 'Chrome, Firefox…', abr: 'TÚ' },
  router: { nombre: 'Tu router', sub: 'Wi-Fi de casa', abr: 'LAN' },
  isp: { nombre: 'Tu proveedor', sub: 'y su resolvedor DNS', abr: 'ISP' },
  internet: { nombre: 'Internet', sub: 'routers y cables', abr: 'NET' },
  srv: { nombre: 'El servidor', sub: 'ejemplo.pe', abr: 'SRV' },
  raiz: { nombre: 'Raíz', sub: 'DNS', abr: '.' },
  tld: { nombre: 'TLD .pe', sub: 'DNS', abr: '.pe' },
  aut: { nombre: 'Autoritativo', sub: 'DNS de ejemplo.pe', abr: 'NS' },
};
const L = (n: Nodo, x: number, y: number, etiqueta: Lugar['etiqueta'] = 'abajo'): [Nodo, Lugar] => [n, { ...BASE[n], x, y, etiqueta }];

/** Dos planos del mismo mapa: horizontal para pantallas anchas y vertical para el teléfono */
export const PLANOS: Record<Forma, Plano> = {
  ancho: {
    w: 900, h: 360, bus: 175,
    lugares: Object.fromEntries([
      L('nav', 70, 270), L('router', 220, 270), L('isp', 375, 270), L('internet', 560, 270), L('srv', 815, 270),
      L('raiz', 300, 80, 'arriba'), L('tld', 450, 80, 'arriba'), L('aut', 600, 80, 'arriba'),
    ]) as Record<Nodo, Lugar>,
  },
  alto: {
    w: 360, h: 640, bus: 192,
    lugares: Object.fromEntries([
      L('srv', 80, 70), L('internet', 80, 210), L('isp', 80, 350), L('router', 80, 470), L('nav', 80, 580),
      L('aut', 282, 150), L('tld', 282, 290), L('raiz', 282, 430),
    ]) as Record<Nodo, Lugar>,
  },
};

const ANCHO_CAJA = 104, ALTO_CAJA = 40;

/** Puntos de un enlace entre dos nodos, en ángulo recto (por el «bus» si no están alineados) */
export function enlace(forma: Forma, a: Nodo, b: Nodo): [number, number][] {
  const p = PLANOS[forma], A = p.lugares[a], B = p.lugares[b];
  if (A.x === B.x || A.y === B.y) return [[A.x, A.y], [B.x, B.y]];
  return forma === 'ancho'
    ? [[A.x, A.y], [A.x, p.bus], [B.x, p.bus], [B.x, B.y]]
    : [[A.x, A.y], [p.bus, A.y], [p.bus, B.y], [B.x, B.y]];
}

/** Recorrido en el mapa de un camino de nodos, como atributo d de un path */
export function recorrido(forma: Forma, camino: Nodo[]): string {
  if (camino.length < 2) { const n = PLANOS[forma].lugares[camino[0]]; return `M${n.x},${n.y}`; }
  const pts: [number, number][] = [];
  for (let i = 0; i < camino.length - 1; i++) {
    const tramo = enlace(forma, camino[i], camino[i + 1]);
    pts.push(...(i === 0 ? tramo : tramo.slice(1)));
  }
  return pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
}

const ENLACES: [Nodo, Nodo][] = [['nav', 'router'], ['router', 'isp'], ['isp', 'internet'], ['internet', 'srv'], ['isp', 'raiz'], ['isp', 'tld'], ['isp', 'aut']];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** El mapa sin el paquete: enlaces, nodos y cotas. Los nodos llevan data-nodo para encenderlos. */
export function dibujarMapa(forma: Forma): string {
  const p = PLANOS[forma];
  const enlaces = ENLACES.map(([a, b]) => `<path class="m-enlace" data-enlace="${a}-${b}" d="${recorrido(forma, [a, b])}"/>`).join('');
  const nodos = (Object.entries(p.lugares) as [Nodo, Lugar][]).map(([n, l]) => {
    const yNombre = l.etiqueta === 'arriba' ? -ALTO_CAJA / 2 - 22 : ALTO_CAJA / 2 + 18;
    return `<g class="m-nodo" data-nodo="${n}" transform="translate(${l.x},${l.y})">`
      + `<rect x="${-ANCHO_CAJA / 2}" y="${-ALTO_CAJA / 2}" width="${ANCHO_CAJA}" height="${ALTO_CAJA}" rx="4"/>`
      + `<text class="m-abr" y="5">${esc(l.abr)}</text>`
      + `<text class="m-nombre" y="${yNombre}">${esc(l.nombre)}</text>`
      + `<text class="m-sub" y="${yNombre + 15}">${esc(l.sub)}</text></g>`;
  }).join('');
  const cota = forma === 'ancho'
    ? '<path class="m-cota" d="M70,330 V340 M815,330 V340 M70,335 H815"/><text class="m-cota-t" x="442" y="352">DE TU CASA AL SERVIDOR</text>'
    : '<path class="m-cota" d="M18,70 H8 M18,580 H8 M13,70 V580"/>';
  return `<svg class="m-svg" viewBox="0 0 ${p.w} ${p.h}" role="img" aria-label="Mapa del viaje: tu navegador, tu router, tu proveedor con su resolvedor DNS, internet y el servidor; arriba, los servidores DNS raíz, TLD y autoritativo.">`
    + `<g class="m-fondo">${cota}${enlaces}</g><path class="m-ruta" d=""/>${nodos}`
    + `<path class="m-paquete" d="M0,-9 L9,0 L0,9 L-9,0 Z" transform="translate(${p.lugares.nav.x},${p.lugares.nav.y})"/></svg>`;
}

// ── Diagrama de secuencia ──
const COLUMNAS: Actor[] = ['nav', 'res', 'raiz', 'tld', 'aut', 'srv'];
const X: Record<Actor, number> = { nav: 110, res: 270, raiz: 410, tld: 530, aut: 650, srv: 815 };
const CABECERA: Record<Actor, string> = { nav: 'Navegador', res: 'Resolvedor', raiz: 'Raíz', tld: 'TLD .pe', aut: 'Autoritativo', srv: 'Servidor' };
const FILA = 34, TOPE = 46;

/** La secuencia completa del viaje; las filas después de `actual` quedan atenuadas */
export function dibujarSecuencia(v: Viaje, actual: number): string {
  const usados = new Set(v.pasos.flatMap((p) => [p.de, p.a]));
  const h = TOPE + v.pasos.length * FILA + 16;
  const cab = COLUMNAS.map((c) => `<g class="s-col${usados.has(c) ? '' : ' s-apagada'}"><text class="s-cab" x="${X[c]}" y="22">${CABECERA[c]}</text><line class="s-vida" x1="${X[c]}" x2="${X[c]}" y1="32" y2="${h - 8}"/></g>`).join('');
  const filas = v.pasos.map((p, i) => fila(p, i, actual)).join('');
  return `<svg class="s-svg" viewBox="0 0 900 ${h}" role="img" aria-label="Diagrama de secuencia: cada flecha es un mensaje entre tu navegador, los servidores DNS y el servidor, en orden de tiempo.">`
    + `<text class="s-eje" x="6" y="22">ms</text>${cab}${filas}</svg>`;
}

function fila(p: Paso, i: number, actual: number): string {
  const y = TOPE + i * FILA + FILA / 2;
  const estado = i < actual ? 's-hecha' : i === actual ? 's-actual' : 's-futura';
  const tiempo = `<text class="s-t" x="6" y="${y + 4}">${p.t}</text>`;
  if (p.de === p.a) {
    const x = X[p.de];
    return `<g class="s-fila ${estado}" data-fila="${i}">${tiempo}<rect class="s-local" x="${x - 62}" y="${y - 11}" width="124" height="22" rx="11"/><text class="s-msg s-msg-local" x="${x}" y="${y + 4}">${esc(p.mensaje)}</text></g>`;
  }
  const x1 = X[p.de], x2 = X[p.a], dir = x2 > x1 ? 1 : -1;
  const punta = `M${x2},${y} l${-dir * 8},-5 v10 z`;
  return `<g class="s-fila ${estado}" data-fila="${i}">${tiempo}<line class="s-flecha" x1="${x1}" x2="${x2 - dir * 6}" y1="${y}" y2="${y}"/><path class="s-punta" d="${punta}"/>`
    + `<text class="s-msg" x="${(x1 + x2) / 2}" y="${y - 6}">${esc(p.mensaje)}</text></g>`;
}

export const actorDe = nombreActor;
