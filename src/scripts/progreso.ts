// Progreso del alumno en localStorage: lecciones visitadas, lecciones marcadas como leídas
// (con el check del final de cada lección; son las que cuentan en los contadores) y ejercicios resueltos.
// Si el navegador no deja guardar (modo privado estricto), todo sigue funcionando sin recordar.

export const CLAVE = 'domina-web:progreso:v1';

interface Progreso { visitadas: string[]; ejercicios: string[]; leidas: string[] }

function leer(): Progreso {
  try {
    const p = JSON.parse(localStorage.getItem(CLAVE) ?? 'null');
    if (p && Array.isArray(p.visitadas) && Array.isArray(p.ejercicios)) return { ...p, leidas: Array.isArray(p.leidas) ? p.leidas : [] };
  } catch { /* sin almacenamiento o datos corruptos: empezamos de cero */ }
  return { visitadas: [], ejercicios: [], leidas: [] };
}

function guardar(p: Progreso) {
  try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch { /* sin almacenamiento */ }
}

export function marcarVisitada(ruta: string) {
  const p = leer();
  if (!p.visitadas.includes(ruta)) { p.visitadas.push(ruta); guardar(p); }
  document.dispatchEvent(new CustomEvent('domina:progreso'));
}

export function marcarEjercicio(id: string) {
  const p = leer();
  if (!p.ejercicios.includes(id)) { p.ejercicios.push(id); guardar(p); }
  document.dispatchEvent(new CustomEvent('domina:progreso'));
}

/** Marca o desmarca una lección como leída (el check del final de la lección) */
export function marcarLeida(ruta: string, leida: boolean) {
  const p = leer();
  p.leidas = p.leidas.filter((r) => r !== ruta);
  if (leida) p.leidas.push(ruta);
  guardar(p);
  document.dispatchEvent(new CustomEvent('domina:progreso'));
}

export const visitadas = () => new Set(leer().visitadas);
export const leidas = () => new Set(leer().leidas);
export const resueltos = () => new Set(leer().ejercicios);

/** Empieza de cero: borra lecciones visitadas y leídas, y ejercicios resueltos */
export function borrarProgreso() {
  guardar({ visitadas: [], ejercicios: [], leidas: [] });
  document.dispatchEvent(new CustomEvent('domina:progreso'));
}
