// Objetivos de las misiones: se comprueba el resultado del viaje, no el camino para llegar a él.
import { idasYVueltas, type Viaje } from './red';

export type Objetivo =
  | { tipo: 'totalMax'; ms: number }
  | { tipo: 'cifrado' }
  | { tipo: 'idasYVueltasMax'; n: number }
  | { tipo: 'sinPreguntarDns' }
  | { tipo: 'dnsMax'; ms: number };

export function describir(o: Objetivo): string {
  switch (o.tipo) {
    case 'totalMax': return `Que la página esté en pantalla en menos de ${o.ms} ms`;
    case 'cifrado': return 'Que nadie en el camino pueda leer la petición (HTTPS)';
    case 'idasYVueltasMax': return `Como mucho ${o.n} ${o.n === 1 ? 'ida y vuelta' : 'idas y vueltas'} con el servidor`;
    case 'sinPreguntarDns': return 'Que no salga ninguna consulta DNS';
    case 'dnsMax': return `Que averiguar la IP tome menos de ${o.ms} ms`;
  }
}

export function cumple(v: Viaje, o: Objetivo): boolean {
  switch (o.tipo) {
    case 'totalMax': return v.total < o.ms;
    case 'cifrado': return v.escenario.https || v.escenario.cacheNavegador;
    case 'idasYVueltasMax': return idasYVueltas(v) <= o.n;
    case 'sinPreguntarDns': return !v.pasos.some((p) => p.de === 'nav' && p.a === 'res');
    case 'dnsMax': return v.pasos.filter((p) => p.fase === 'dns').reduce((a, p) => a + p.ms, 0) < o.ms;
  }
}
