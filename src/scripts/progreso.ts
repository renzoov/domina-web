// Progreso del alumno en localStorage: lecciones visitadas y ejercicios resueltos.
// Si el navegador no deja guardar (modo privado estricto), todo sigue funcionando sin recordar.

export const CLAVE = 'domina-web:progreso:v1';

interface Progreso { visitadas: string[]; ejercicios: string[] }

function leer(): Progreso {
  try {
    const p = JSON.parse(localStorage.getItem(CLAVE) ?? 'null');
    if (p && Array.isArray(p.visitadas) && Array.isArray(p.ejercicios)) return p;
  } catch { /* sin almacenamiento o datos corruptos: empezamos de cero */ }
  return { visitadas: [], ejercicios: [] };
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

export const visitadas = () => new Set(leer().visitadas);
export const resueltos = () => new Set(leer().ejercicios);

/** Empieza de cero: borra lecciones visitadas y ejercicios resueltos */
export function borrarProgreso() {
  guardar({ visitadas: [], ejercicios: [] });
  document.dispatchEvent(new CustomEvent('domina:progreso'));
}
