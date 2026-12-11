// Corrige los ejercicios en el navegador y guarda los resueltos en el progreso.
import { marcarEjercicio, resueltos } from './progreso';
import { viajar, EscenarioInvalido, type Escenario } from '../lib/motor/red';
import { cumple, type Objetivo } from '../lib/motor/objetivos';

export const ejercicioResuelto = (id: string) => resueltos().has(id);

export function iniciarEjercicios() {
  document.querySelectorAll<HTMLElement>('[data-ejercicio]:not([data-listo])').forEach((ej) => {
    ej.dataset.listo = '';
    const id = ej.dataset.ejercicio!;
    if (ejercicioResuelto(id)) ej.classList.add('resuelto');
    pistas(ej);
    if (ej.dataset.tipo === 'opciones') opciones(ej, id);
    else if (ej.dataset.tipo === 'ordena') ordena(ej, id);
    else if (ej.dataset.tipo === 'paquete') paquete(ej, id);
    else if (ej.dataset.tipo === 'mision') mision(ej, id);
    else if (ej.dataset.tipo === 'escribe') escribe(ej, id);
  });
}

function resolver(ej: HTMLElement, id: string) {
  ej.classList.add('resuelto');
  marcarEjercicio(id);
}

function mostrar(ej: HTMLElement, bien: boolean, texto: string, conExplicacion = bien) {
  const r = ej.querySelector<HTMLElement>('[data-resultado]')!;
  const v = ej.querySelector<HTMLElement>('[data-veredicto]')!;
  r.hidden = false;
  v.textContent = texto;
  v.className = `ej-veredicto ${bien ? 'bien' : 'mal'}`;
  const ex = ej.querySelector<HTMLElement>('[data-explicacion]');
  if (ex) ex.hidden = !conExplicacion;
}

/** Pistas: se piden de a una */
function pistas(ej: HTMLElement) {
  const boton = ej.querySelector<HTMLButtonElement>('[data-pedir-pista]');
  if (!boton) return;
  const lista = [...ej.querySelectorAll<HTMLElement>('[data-pista]')];
  boton.addEventListener('click', () => {
    const sig = lista.find((p) => p.hidden);
    if (sig) sig.hidden = false;
    if (!lista.some((p) => p.hidden)) boton.hidden = true;
    else boton.textContent = 'Otra pista';
  });
}

function opciones(ej: HTMLElement, id: string) {
  const correcta = Number(ej.dataset.correcta);
  const botones = [...ej.querySelectorAll<HTMLButtonElement>('[data-opcion]')];
  botones.forEach((b) => b.addEventListener('click', () => {
    const bien = Number(b.dataset.opcion) === correcta;
    b.classList.add(bien ? 'acierto' : 'fallo');
    if (bien) {
      botones.forEach((x) => { x.disabled = true; });
      resolver(ej, id);
      mostrar(ej, true, '¡Correcto!');
    } else {
      b.disabled = true;
      mostrar(ej, false, 'No es esa. Prueba con otra; si dudas, pide una pista.');
    }
  }));
}

/** Ordena: arrastrar (mouse o dedo) o mover con los botones ↑ ↓ (teclado) */
function ordena(ej: HTMLElement, id: string) {
  const lista = ej.querySelector<HTMLOListElement>('[data-lista]')!;
  const items = () => [...lista.querySelectorAll<HTMLLIElement>('li')];
  lista.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mover]');
    if (!b) return;
    const li = b.closest('li')!;
    if (b.dataset.mover === 'arriba' && li.previousElementSibling) li.previousElementSibling.before(li);
    else if (b.dataset.mover === 'abajo' && li.nextElementSibling) li.nextElementSibling.after(li);
    b.focus();
  });
  // Arrastre con pointer events (sirve igual para mouse y para el dedo)
  let arrastrado: HTMLLIElement | null = null;
  lista.addEventListener('pointerdown', (e) => {
    const asa = (e.target as HTMLElement).closest('[data-asa]');
    if (!asa || ej.classList.contains('resuelto')) return;
    arrastrado = asa.closest('li');
    arrastrado?.classList.add('arrastrando');
    lista.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  lista.addEventListener('pointermove', (e) => {
    if (!arrastrado) return;
    const debajo = items().find((li) => li !== arrastrado && e.clientY < li.getBoundingClientRect().top + li.offsetHeight / 2);
    if (debajo) debajo.before(arrastrado); else lista.append(arrastrado);
  });
  const soltar = () => { arrastrado?.classList.remove('arrastrando'); arrastrado = null; };
  lista.addEventListener('pointerup', soltar);
  lista.addEventListener('pointercancel', soltar);

  ej.querySelector('[data-comprobar]')!.addEventListener('click', () => {
    const orden = items().map((li) => Number(li.dataset.pos));
    const bien = orden.every((p, i) => p === i);
    items().forEach((li, i) => li.classList.toggle('mal-puesto', Number(li.dataset.pos) !== i));
    if (bien) {
      resolver(ej, id);
      lista.querySelectorAll<HTMLButtonElement>('button').forEach((b) => { b.disabled = true; });
      mostrar(ej, true, '¡Correcto! Ese es el orden.');
    } else {
      const ok = orden.filter((p, i) => p === i).length;
      mostrar(ej, false, `Todavía no: ${ok} de ${orden.length} están en su lugar (los marcados en rojo no).`);
    }
  });
}

/** Sé el paquete: en cada parada, hacer clic en el nodo al que va el paquete */
function paquete(ej: HTMLElement, id: string) {
  const rondas = JSON.parse(ej.dataset.rondas!) as { desde: string; hasta: string; lleva: string }[];
  const enunciado = ej.querySelector<HTMLElement>('[data-ronda]')!;
  const cuenta = ej.querySelector<HTMLElement>('[data-ronda-n]')!;
  let k = 0;
  const pintar = () => {
    ej.querySelectorAll('.m-nodo').forEach((n) => n.classList.remove('activo', 'origen', 'fallo'));
    if (k >= rondas.length) return;
    const r = rondas[k];
    ej.querySelectorAll(`[data-nodo="${r.desde}"]`).forEach((n) => n.classList.add('origen'));
    ej.querySelectorAll<SVGGElement>('.m-paquete').forEach((p) => {
      const nodo = p.ownerSVGElement!.querySelector<SVGGElement>(`[data-nodo="${r.desde}"]`)!;
      p.setAttribute('transform', nodo.getAttribute('transform')!);
    });
    enunciado.innerHTML = `El paquete está en <b>${nombre(ej, r.desde)}</b> y lleva <code>${r.lleva}</code>. ¿A dónde va ahora?`;
    cuenta.textContent = `Paso ${k + 1} de ${rondas.length}`;
  };
  ej.querySelectorAll<SVGGElement>('.m-nodo').forEach((n) => {
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    n.setAttribute('aria-label', nombre(ej, n.dataset.nodo!));
    const elegir = () => {
      if (k >= rondas.length) return;
      if (n.dataset.nodo === rondas[k].hasta) {
        k++;
        if (k === rondas.length) {
          resolver(ej, id);
          enunciado.innerHTML = '¡Llegaste! Hiciste el viaje completo del paquete.';
          cuenta.textContent = '';
          pintar();
          mostrar(ej, true, '¡Correcto!');
        } else { pintar(); mostrar(ej, true, '¡Bien! Sigue.', false); }
      } else {
        n.classList.add('fallo');
        mostrar(ej, false, `No: ${nombre(ej, n.dataset.nodo!)} no es el siguiente. Piensa a quién le habla.`, false);
      }
    };
    n.addEventListener('click', elegir);
    n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
  });
  if (ej.classList.contains('resuelto')) k = rondas.length;
  if (k < rondas.length) pintar(); else { enunciado.innerHTML = '¡Llegaste! Hiciste el viaje completo del paquete.'; }
}
const nombre = (ej: HTMLElement, nodo: string) => ej.querySelector(`[data-nodo="${nodo}"] .m-nombre`)?.textContent ?? nodo;

/** Escribe: se compara con las respuestas válidas, sin espacios de más (y sin mayúsculas, salvo con data-exacto) */
function escribe(ej: HTMLElement, id: string) {
  const validas = JSON.parse(ej.dataset.respuestas!) as string[];
  const exacto = ej.dataset.exacto !== undefined;
  const limpiar = (t: string) => { const x = t.trim().replace(/\s+/g, ' '); return exacto ? x : x.toLowerCase(); };
  const campo = ej.querySelector<HTMLInputElement>('[data-campo]')!;
  if (ej.classList.contains('resuelto')) { campo.value = validas[0]; campo.disabled = true; }
  ej.querySelector('[data-form]')!.addEventListener('submit', (e) => {
    e.preventDefault();
    if (ej.classList.contains('resuelto')) return;
    const r = limpiar(campo.value);
    if (!r) { mostrar(ej, false, 'Escribe algo antes de comprobar.', false); return; }
    if (validas.some((v) => limpiar(v) === r)) {
      campo.disabled = true; resolver(ej, id); mostrar(ej, true, '¡Correcto!');
    } else mostrar(ej, false, 'Todavía no. Revisa lo que escribiste; si dudas, pide una pista.', false);
  });
}

/** Misión: cambiar los interruptores hasta cumplir todos los objetivos */
function mision(ej: HTMLElement, id: string) {
  let esc = JSON.parse(ej.dataset.escenario!) as Escenario;
  const objetivos = JSON.parse(ej.dataset.objetivos!) as Objetivo[];
  const total = ej.querySelector<HTMLElement>('[data-mision-total]')!;
  const items = [...ej.querySelectorAll<HTMLElement>('[data-objetivo]')];
  const leer = (v: string): unknown => (v === 'true' ? true : v === 'false' ? false : v);
  const pintar = () => {
    const v = viajar(esc);
    total.textContent = `${v.total} ms`;
    items.forEach((li, i) => li.classList.toggle('cumplido', cumple(v, objetivos[i])));
    ej.querySelectorAll<HTMLElement>('[data-int]').forEach((g) => {
      const k = g.dataset.int as keyof Escenario;
      g.querySelectorAll<HTMLButtonElement>('[data-val]').forEach((b) => {
        b.setAttribute('aria-checked', String(String(esc[k]) === b.dataset.val));
        b.disabled = ej.classList.contains('resuelto') || (k === 'transporte' && b.dataset.val === 'quic' && !esc.https);
      });
    });
    return v;
  };
  ej.querySelectorAll<HTMLElement>('[data-int]').forEach((g) => g.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-val]');
    if (!b || b.disabled) return;
    let nuevo = { ...esc, [g.dataset.int!]: leer(b.dataset.val!) } as Escenario;
    if (!nuevo.https && nuevo.transporte === 'quic') nuevo = { ...nuevo, transporte: 'tcp' };
    try { viajar(nuevo); esc = nuevo; } catch (err) { if (!(err instanceof EscenarioInvalido)) throw err; }
    pintar();
  }));
  ej.querySelector('[data-comprobar]')!.addEventListener('click', () => {
    const v = pintar();
    const faltan = objetivos.filter((o) => !cumple(v, o)).length;
    if (!faltan) { resolver(ej, id); pintar(); mostrar(ej, true, '¡Misión cumplida!'); }
    else mostrar(ej, false, `Todavía no: ${faltan === 1 ? 'falta un objetivo' : `faltan ${faltan} objetivos`}. Mira los que no tienen ✓.`, false);
  });
  pintar();
}
