// Motor de red simulado: a partir de un escenario (qué hay en las cachés, si es HTTPS, el protocolo,
// el tipo de conexión) calcula el viaje completo de una página, mensaje por mensaje, con sus milisegundos.
// TypeScript puro, sin DOM: lo usan el mapa, la secuencia, la cascada, los ejercicios y las pruebas.
// Crece con el temario: implementa solo lo que piden los tramos publicados.

/** Lugares del mapa */
export type Nodo = 'nav' | 'router' | 'isp' | 'internet' | 'raiz' | 'tld' | 'aut' | 'srv';
/** Columnas del diagrama de secuencia (quién habla con quién) */
export type Actor = 'nav' | 'res' | 'raiz' | 'tld' | 'aut' | 'srv';
/** Las 10 paradas del viaje (tramo 1) */
export type Parada = 'enter' | 'url' | 'cache' | 'dns' | 'red' | 'tcp' | 'tls' | 'http' | 'servidor' | 'pixel';
export type Fase = 'navegador' | 'dns' | 'conexion' | 'cifrado' | 'peticion' | 'espera' | 'descarga' | 'dibujo';

export interface Escenario {
  /** Qué sabe ya alguien de la IP: nadie (resolución completa), el resolvedor o el propio navegador */
  dns: 'vacia' | 'resolvedor' | 'navegador';
  /** La página ya está guardada en la caché del navegador y sigue fresca */
  cacheNavegador: boolean;
  https: boolean;
  /** tcp: HTTP/1.1 o HTTP/2 sobre TCP (+TLS). quic: HTTP/3 sobre QUIC, que solo existe con HTTPS */
  transporte: 'tcp' | 'quic';
  /** Tu conexión a internet: cambia la latencia del primer tramo y la velocidad de descarga */
  red: 'fibra' | 'movil' | 'satelite';
  /** Tamaño del HTML en KB */
  pesoKB: number;
}

export const ESCENARIO_BASE: Escenario = { dns: 'vacia', cacheNavegador: false, https: true, transporte: 'tcp', red: 'fibra', pesoKB: 60 };

export interface Paso {
  /** Quién manda el mensaje y a quién (iguales si es trabajo local) */
  de: Actor;
  a: Actor;
  /** Camino en el mapa, de nodo en nodo */
  camino: Nodo[];
  /** Nombre corto del mensaje (va en la flecha de la secuencia) */
  mensaje: string;
  /** Qué lleva el paquete (va en el panel) */
  lleva: string;
  /** Frase que explica el paso (HTML simple) */
  texto: string;
  /** Milisegundos que tarda este paso */
  ms: number;
  /** Milisegundos acumulados al terminar el paso */
  t: number;
  parada: Parada;
  fase: Fase;
}

export interface Viaje { pasos: Paso[]; total: number; escenario: Escenario }

/** Latencias de un solo sentido, en ms. Aproximadas, para comparar escenarios, no para medir. */
export const RED = {
  fibra: { acceso: 4, bajada: 100 },
  movil: { acceso: 25, bajada: 20 },
  satelite: { acceso: 300, bajada: 25 },
} as const;
/** Del proveedor a cada servidor (un sentido) */
const DISTANCIA = { res: 1, raiz: 12, tld: 15, aut: 18, srv: 22 } as const;

const NOMBRE: Record<Actor, string> = { nav: 'tu navegador', res: 'el resolvedor de tu proveedor', raiz: 'un servidor raíz', tld: 'el servidor de <code>.pe</code>', aut: 'el servidor autoritativo de <code>ejemplo.pe</code>', srv: 'el servidor de la web' };
export const nombreActor = (a: Actor) => NOMBRE[a];

const IDA_SRV: Nodo[] = ['nav', 'router', 'isp', 'internet', 'srv'];
const VUELTA_SRV: Nodo[] = ['srv', 'internet', 'isp', 'router', 'nav'];

export class EscenarioInvalido extends Error {}

/** Comprueba que el escenario tenga sentido; si no, lanza con el motivo */
export function validar(e: Escenario): void {
  if (e.transporte === 'quic' && !e.https) throw new EscenarioInvalido('HTTP/3 (QUIC) siempre va cifrado: no existe sin HTTPS.');
  if (!(e.pesoKB > 0 && e.pesoKB <= 20000)) throw new EscenarioInvalido('El peso de la página tiene que estar entre 1 KB y 20 MB.');
}

/** Calcula el viaje completo de una página para un escenario */
export function viajar(parcial: Partial<Escenario> = {}): Viaje {
  const e: Escenario = { ...ESCENARIO_BASE, ...parcial };
  validar(e);
  const { acceso, bajada } = RED[e.red];
  const pasos: Paso[] = [];
  let t = 0;
  const paso = (p: Omit<Paso, 't'>) => { t += p.ms; pasos.push({ ...p, t }); };
  const ida = acceso + DISTANCIA.srv;

  paso({ de: 'nav', a: 'nav', camino: ['nav'], parada: 'url', fase: 'navegador', ms: 1, mensaje: 'Lee la URL', lleva: 'www.ejemplo.pe',
    texto: 'Pulsas Enter. Tu navegador mira lo que escribiste: ¿es una dirección o una búsqueda? Es una dirección, <code>https://www.ejemplo.pe/</code>.' });
  paso({ de: 'nav', a: 'nav', camino: ['nav'], parada: 'cache', fase: 'navegador', ms: 1, mensaje: '¿Ya la tengo?', lleva: '—',
    texto: e.cacheNavegador
      ? 'Antes de salir, revisa su caché: <b>la página ya está guardada y sigue fresca</b>. No hace falta salir a internet.'
      : 'Antes de salir, revisa su caché: la página no está guardada (o ya caducó). Hay que ir a buscarla.' });

  if (!e.cacheNavegador) {
    // DNS: del nombre a la IP
    if (e.dns === 'navegador') {
      paso({ de: 'nav', a: 'nav', camino: ['nav'], parada: 'dns', fase: 'dns', ms: 0, mensaje: 'IP en caché', lleva: '93.184.215.14',
        texto: 'Tu navegador visitó este sitio hace poco y <b>aún recuerda su IP</b>: se salta toda la consulta DNS.' });
    } else {
      paso({ de: 'nav', a: 'res', camino: ['nav', 'router', 'isp'], parada: 'dns', fase: 'dns', ms: acceso + DISTANCIA.res, mensaje: 'Consulta DNS', lleva: '¿IP de www.ejemplo.pe?',
        texto: 'Tu navegador conoce el nombre, pero los paquetes viajan con números (IP). Le pregunta al <b>resolvedor DNS</b> de tu proveedor, pasando por tu router.' });
      if (e.dns === 'vacia') {
        for (const [quien, respuesta, explica] of [
          ['raiz', 'Pregunta a .pe', 'No sabe la respuesta. Empieza por arriba: un <b>servidor raíz</b>, que no conoce la IP pero sabe quién maneja <code>.pe</code>.'],
          ['tld', 'Pregunta a ejemplo.pe', 'El servidor de <code>.pe</code> tampoco tiene la IP, pero sabe qué servidor es el <b>autoritativo</b> de <code>ejemplo.pe</code>.'],
          ['aut', 'A 93.184.215.14', 'El autoritativo es el que manda sobre <code>ejemplo.pe</code>: <b>él sí tiene la IP</b>.'],
        ] as const) {
          const d = DISTANCIA[quien];
          paso({ de: 'res', a: quien, camino: ['isp', quien], parada: 'dns', fase: 'dns', ms: d, mensaje: '¿www.ejemplo.pe?', lleva: '¿IP de www.ejemplo.pe?',
            texto: `El resolvedor le pregunta a ${NOMBRE[quien]}.` });
          paso({ de: quien, a: 'res', camino: [quien, 'isp'], parada: 'dns', fase: 'dns', ms: d, mensaje: respuesta, lleva: respuesta, texto: explica });
        }
      }
      paso({ de: 'res', a: 'nav', camino: ['isp', 'router', 'nav'], parada: 'dns', fase: 'dns', ms: acceso + DISTANCIA.res, mensaje: 'A 93.184.215.14', lleva: 'www.ejemplo.pe = 93.184.215.14',
        texto: e.dns === 'vacia'
          ? 'El resolvedor guarda la respuesta en su caché (para el próximo que pregunte) y se la devuelve a tu navegador.'
          : 'El resolvedor <b>ya tenía la respuesta en su caché</b> porque alguien la pidió hace poco: contesta al instante, sin preguntar a nadie más.' });
    }

    // Conexión y cifrado
    if (e.transporte === 'quic') {
      paso({ de: 'nav', a: 'srv', camino: IDA_SRV, parada: 'tls', fase: 'cifrado', ms: ida, mensaje: 'QUIC Initial', lleva: 'Hola + claves (QUIC + TLS 1.3)',
        texto: 'Con HTTP/3, el saludo de la conexión y el del cifrado van <b>juntos en un solo mensaje</b>, sobre UDP. El paquete cruza tu router, tu proveedor e internet.' });
      paso({ de: 'srv', a: 'nav', camino: VUELTA_SRV, parada: 'tls', fase: 'cifrado', ms: ida, mensaje: 'Handshake', lleva: 'Hola + certificado + claves',
        texto: 'El servidor responde con su certificado y su parte de las claves. Con <b>una sola ida y vuelta</b> ya hay conexión cifrada.' });
    } else {
      paso({ de: 'nav', a: 'srv', camino: IDA_SRV, parada: 'tcp', fase: 'conexion', ms: ida, mensaje: 'SYN', lleva: 'SYN: ¿hablamos?',
        texto: 'Ya con la IP, tu navegador abre una conexión <b>TCP</b>: manda un <b>SYN</b>, el primer paso del saludo de tres pasos.' });
      paso({ de: 'srv', a: 'nav', camino: VUELTA_SRV, parada: 'tcp', fase: 'conexion', ms: ida, mensaje: 'SYN-ACK', lleva: 'SYN-ACK: sí, hablemos',
        texto: 'El servidor acepta con un <b>SYN-ACK</b>. Al recibirlo, tu navegador da la conexión por abierta: el ACK final sale pegado al mensaje siguiente.' });
      if (e.https) {
        paso({ de: 'nav', a: 'srv', camino: IDA_SRV, parada: 'tls', fase: 'cifrado', ms: ida, mensaje: 'ClientHello', lleva: 'ACK + ClientHello (TLS 1.3)',
          texto: 'Ahora el cifrado: <b>TLS</b>. Tu navegador propone cómo cifrar y manda su parte de las claves.' });
        paso({ de: 'srv', a: 'nav', camino: VUELTA_SRV, parada: 'tls', fase: 'cifrado', ms: ida, mensaje: 'ServerHello', lleva: 'ServerHello + certificado + Finished',
          texto: 'El servidor elige, manda su <b>certificado</b> (para probar que es <code>ejemplo.pe</code> de verdad) y su parte de las claves. Tu navegador revisa el certificado: aparece el candado.' });
      }
    }

    // La petición y la respuesta
    paso({ de: 'nav', a: 'srv', camino: IDA_SRV, parada: 'http', fase: 'peticion', ms: ida, mensaje: 'GET /', lleva: e.https ? 'GET / (cifrado)' : 'GET / (a la vista de todos)',
      texto: e.https
        ? 'Por fin, la petición <b>HTTP</b>: «dame la página <code>/</code>». Viaja cifrada: quien la intercepte solo ve ruido.'
        : 'La petición <b>HTTP</b>: «dame la página <code>/</code>». Sin HTTPS viaja <b>sin cifrar</b>: cualquiera en el camino puede leerla y cambiarla.' });
    paso({ de: 'srv', a: 'srv', camino: ['srv'], parada: 'servidor', fase: 'espera', ms: 40, mensaje: 'Arma la respuesta', lleva: '—',
      texto: 'El <b>servidor</b> recibe la petición, busca o arma la página (a veces consultando una base de datos) y prepara la respuesta.' });
    const descarga = Math.round((e.pesoKB * 8) / bajada);
    paso({ de: 'srv', a: 'nav', camino: VUELTA_SRV, parada: 'http', fase: 'descarga', ms: ida + descarga, mensaje: '200 OK', lleva: `200 OK + HTML (${e.pesoKB} KB)`,
      texto: `Vuelve la respuesta: <b>200 OK</b> y el HTML. Los ${e.pesoKB} KB no caben en un solo paquete: llegan en muchos pedazos, que suman ${descarga} ms de descarga.` });
  }

  paso({ de: 'nav', a: 'nav', camino: ['nav'], parada: 'pixel', fase: 'dibujo', ms: 60, mensaje: 'Dibuja', lleva: 'HTML → píxeles',
    texto: 'Tu navegador lee el HTML, arma la página y la <b>pinta en la pantalla</b>. Fin del viaje: del Enter al píxel.' });

  return { pasos, total: t, escenario: e };
}

/** Milisegundos de cada fase, para la cascada */
export function porFase(v: Viaje): { fase: Fase; desde: number; hasta: number }[] {
  const out: { fase: Fase; desde: number; hasta: number }[] = [];
  for (const p of v.pasos) {
    const ultima = out.at(-1);
    if (ultima && ultima.fase === p.fase) ultima.hasta = p.t;
    else out.push({ fase: p.fase, desde: p.t - p.ms, hasta: p.t });
  }
  return out.filter((f) => f.hasta > f.desde);
}

/** Cuántas idas y vueltas completas hace el navegador con el servidor antes de recibir el primer byte */
export function idasYVueltas(v: Viaje): number {
  return v.pasos.filter((p) => p.de === 'nav' && p.a === 'srv').length;
}
