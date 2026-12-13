// Búsqueda por frase. Pagefind solo devuelve páginas que tienen TODAS las palabras, así que una
// pregunta como «diferencia entre tcp y udp» se queda casi sin resultados si alguna palabra es rara.
// Si la frase entera da pocos, se buscan sus palabras importantes por separado y se agregan las
// páginas que tienen más de ellas, después de las que tienen la frase completa.

export interface ResultadoPF<D = unknown> { id: string; score: number; data(): Promise<D> }
export interface BuscadorPF<D = unknown> {
  search(q: string, o?: Record<string, unknown>): Promise<{ results: ResultadoPF<D>[] } | null>;
}

const POCOS = 5;
const VACIAS = new Set(
  ('a al algo como cómo con cual cuál cuales cuáles cuando cuándo de del donde dónde e el ella en entre es esa ese eso esta este esto ' +
    'hay la las le lo los mas más me mi mis muy no o para pero por porque qué que quien quién se sea ser si sí sin sobre son su sus ' +
    'te tu tú un una uno unos unas y ya hace hacer sirve funciona es están está diferencia diferencias')
    .split(' '),
);

/** Palabras que cuentan de una frase: sin artículos, preposiciones ni muletillas de pregunta */
export const palabrasClave = (texto: string) =>
  [...new Set(texto.toLowerCase().split(/[^\p{L}\p{N}.\-/]+/u).filter((p) => p.length > 1 && !VACIAS.has(p)))];

export async function ampliar<D>(pf: BuscadorPF<D>, texto: string, base: ResultadoPF<D>[], opciones: Record<string, unknown> = {}) {
  const palabras = palabrasClave(texto);
  if (base.length >= POCOS || palabras.length < 2) return base;
  const tandas = await Promise.all(palabras.map((p) => pf.search(p, opciones)));
  const ya = new Set(base.map((r) => r.id));
  const cuenta = new Map<string, { r: ResultadoPF<D>; n: number; score: number }>();
  for (const t of tandas) {
    for (const r of t?.results ?? []) {
      if (ya.has(r.id)) continue;
      const c = cuenta.get(r.id);
      if (c) { c.n++; c.score += r.score; } else cuenta.set(r.id, { r, n: 1, score: r.score });
    }
  }
  // Con tres palabras o más, al menos dos tienen que estar en la página: una sola trae demasiado ruido
  const minimo = palabras.length >= 3 ? 2 : 1;
  const extra = [...cuenta.values()].filter((c) => c.n >= minimo).sort((a, b) => b.n - a.n || b.score - a.score).map((c) => c.r);
  return [...base, ...extra];
}
