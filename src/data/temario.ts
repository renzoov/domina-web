// Temario (docs/temario.md). Tres líneas; cada una se divide en tramos (secciones) y cada tramo en lecciones.
// Cada lección tendrá su página en /<linea>/<tramo>/<leccion>; el reto que cierra el tramo, en /<linea>/<tramo>/fin-del-tramo.

export interface Leccion { slug: string; titulo: string }
export interface Tramo { n: number; slug: string; titulo: string; opcional?: boolean; lecciones: Leccion[] }
export interface Linea {
  slug: 'viaje' | 'infraestructura' | 'protocolos';
  titulo: string;
  /** Color de la línea: el selector, el menú y su temario se tiñen de él */
  color: string;
  /** Frase corta para la portada */
  lema: string;
  /** Qué recorre la línea, para la cabecera de su temario */
  texto: string;
  tramos: Tramo[];
}

export const SLUG_RETO = 'fin-del-tramo';
export const TITULO_RETO = 'Fin del tramo';

/** Convierte un título en slug: minúsculas, sin tildes ni signos, con guiones */
export function aSlug(texto: string): string {
  return texto
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/ñ/g, 'n')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Un tramo a partir de su título y sus lecciones (separadas por « · »). El slug se puede fijar a mano. */
function tramo(n: number, slug: string, titulo: string, lecciones: string, opcional = false): Tramo {
  return { n, slug, titulo, opcional, lecciones: lecciones.split(' · ').map((t) => ({ slug: aSlug(t), titulo: t })) };
}

export const LINEAS: Linea[] = [
  {
    slug: 'viaje', titulo: 'El viaje', color: '#ff4fd8', lema: 'De Enter al píxel',
    texto: 'El recorrido completo, en orden: lo que hace tu navegador antes de salir, cómo encuentra el servidor, cómo se conecta y cómo dibuja la respuesta.',
    tramos: [
      tramo(0, 'antes-de-empezar', 'Antes de empezar', 'Internet no es la web · Cliente y servidor · Bits, bytes y velocidades · Una historia corta: de ARPANET a hoy', true),
      tramo(1, 'el-mapa-del-viaje', 'El mapa del viaje', 'Lo que pasa al pulsar Enter, en 10 paradas · Latencia y ancho de banda · Capas: el modelo TCP/IP · Encapsulación: sobres dentro de sobres · Tus herramientas: la pestaña Network'),
      tramo(2, 'antes-de-salir', 'Antes de salir: el navegador piensa', 'Anatomía de una URL · ¿Búsqueda o dirección? · Caracteres raros: percent-encoding y punycode · HSTS · ¿Ya lo tengo? Las cachés del navegador'),
      tramo(3, 'dns', 'DNS: del nombre a la IP', 'Para qué existe el DNS · La jerarquía: raíz, TLD y autoritativo · El resolvedor recursivo, paso a paso · Cachés en cascada y TTL · Tipos de registro · DNS cifrado: DoH, DoT y DoQ · DNSSEC · Dominios: quién manda'),
      tramo(4, 'tu-red-local', 'Tu red local', 'Tu IP privada y tu router · DHCP · MAC y ARP: el último metro · Wi-Fi y cable · NAT · IPv4 e IPv6 · Puertos y sockets'),
      tramo(5, 'cruzar-internet', 'Cruzar internet', 'Paquetes · Routers y tablas de rutas · Sistemas autónomos y BGP · IXP y peering · Cables submarinos, fibra y satélites · ping y traceroute · Pérdida, jitter y MTU'),
      tramo(6, 'tcp', 'TCP: abrir la conexión', 'Por qué hace falta una conexión · El saludo de tres pasos · Confirmaciones y retransmisión · Ventanas y control de flujo · Congestión: CUBIC y BBR · Bloqueo en cabeza de línea · keep-alive y FIN · UDP'),
      tramo(7, 'tls', 'TLS: el candado', "Por qué cifrar · Criptografía en tres ideas · Certificados y cadena de confianza · Let's Encrypt y ACME · El handshake de TLS 1.3 · SNI y ECH · Certificados cada vez más cortos · Criptografía post-cuántica · Errores de certificado"),
      tramo(8, 'http', 'HTTP: la conversación', 'Petición y respuesta · Métodos · Códigos de estado · Cabeceras · Tipos de contenido · Compresión: gzip, Brotli y zstd · Redirecciones · Cookies · HTTP/1.1, 2 y 3 en una página'),
      tramo(9, 'el-servidor', 'Del otro lado: el servidor', 'Qué es un servidor web · Virtual hosts · Estáticos y dinámicos · La aplicación y la base de datos · Serverless y edge · Logs'),
      tramo(10, 'del-byte-al-pixel', 'De vuelta: del byte al píxel', 'El HTML llega · preload, preconnect y 103 Early Hints · Ruta crítica de renderizado · Core Web Vitals · Leer una cascada (waterfall)'),
    ],
  },
  {
    slug: 'infraestructura', titulo: 'Infraestructura', color: '#3ef0ff', lema: 'Las piezas del camino',
    texto: 'Cachés, proxies, CDN, balanceadores y escudos: lo que el viaje cruza sin que lo veas, y por qué la web es rápida.',
    tramos: [
      tramo(11, 'cache', 'Caché a fondo', 'Por qué cachear · Todas las cachés del camino · Cache-Control · ETag, Last-Modified y 304 · stale-while-revalidate · Vary y la clave de caché · Cachés particionadas · Invalidar y purgar'),
      tramo(12, 'proxies', 'Proxies', 'Qué es un intermediario · Proxy directo · Proxy inverso · Proxy transparente · Túneles: CONNECT · Proxy, VPN y Tor · Private Relay, MASQUE y Oblivious HTTP'),
      tramo(13, 'cdn', 'CDN', 'Qué problema resuelve · PoP y edge · Anycast y DNS geográfico · Hit, miss y origin shield · Cómputo en el edge · Optimizar imágenes en el camino'),
      tramo(14, 'balanceo', 'Balanceo y escalado', 'Arriba o hacia los lados · Balanceador L4 y L7 · Algoritmos · Health checks · Sesiones pegajosas · Balanceo global (GSLB) · Alta disponibilidad y failover'),
      tramo(15, 'puertas-y-escudos', 'Puertas y escudos', 'Firewall · WAF · API gateway · Rate limiting · DDoS · Bots buenos y malos'),
      tramo(16, 'donde-vive-un-sitio', 'Dónde vive un sitio', 'Hosting, VPS y nube · Data centers por dentro · Contenedores en una página · Sitios estáticos · Serverless'),
      tramo(17, 'cuando-algo-falla', 'Cuando algo falla', '¿4xx o 5xx? ¿De quién es la culpa? · Timeouts · Diagnosticar por capas · Logs, métricas y trazas · Caídas famosas'),
    ],
  },
  {
    slug: 'protocolos', titulo: 'Protocolos', color: '#ffe45c', lema: 'Las reglas de la conversación',
    texto: 'Cada protocolo por dentro: HTTP/1.1, 2 y 3, QUIC, tiempo real, APIs, seguridad del navegador y los que no son web.',
    tramos: [
      tramo(18, 'http-1-1', 'HTTP/1.1 a fondo', 'Un protocolo de texto · Conexiones persistentes y pipelining · Chunked y streaming · Los trucos de la época'),
      tramo(19, 'http-2', 'HTTP/2', 'Frames y streams · Multiplexación · HPACK · Prioridades · La historia de Server Push'),
      tramo(20, 'quic-y-http-3', 'QUIC y HTTP/3', 'Por qué sobre UDP · Handshake integrado con TLS · Adiós al bloqueo en cabeza de línea · Migración de conexión · QPACK · Alt-Svc y el registro HTTPS'),
      tramo(21, 'tiempo-real', 'Tiempo real', 'Polling y long polling · Server-Sent Events · WebSocket · WebRTC · WebTransport'),
      tramo(22, 'apis', 'APIs', 'REST · GraphQL · gRPC · Webhooks · JSON y otros formatos'),
      tramo(23, 'seguridad-en-el-navegador', 'Seguridad en el navegador', 'Same-origin policy · CORS · Cookies seguras · Content Security Policy · XSS, CSRF y clickjacking · Sesiones, tokens, OAuth y passkeys'),
      tramo(24, 'otros-protocolos', 'Otros protocolos de internet', 'Correo: SMTP, IMAP y DMARC · SSH y SFTP · NTP · Video: HLS y DASH · P2P · MQTT'),
      tramo(25, 'quien-gobierna-internet', 'Quién gobierna internet', 'IETF y los RFC · W3C y WHATWG · ICANN, IANA y LACNIC · Neutralidad de red y censura', true),
    ],
  },
];

/** Recorrido de una línea en orden (lecciones y, al final de cada tramo, su reto), para las vecinas */
export function recorrido(l: Linea): { ruta: string; titulo: string; tramo: Tramo; reto: boolean }[] {
  return l.tramos.flatMap((t) => [
    ...t.lecciones.map((x) => ({ ruta: ruta(l.slug, t.slug, x.slug), titulo: x.titulo, tramo: t, reto: false })),
    { ruta: ruta(l.slug, t.slug, SLUG_RETO), titulo: TITULO_RETO, tramo: t, reto: true },
  ]);
}

export const ruta = (linea: string, tramo: string, leccion?: string) => `/${linea}/${tramo}${leccion ? `/${leccion}` : ''}`;
export const totalLecciones = (l: Linea) => l.tramos.reduce((n, t) => n + t.lecciones.length, 0);
export const lineaDe = (slug: string | undefined) => LINEAS.find((l) => l.slug === slug);

/** Páginas de consulta, al pie del menú lateral: cada una con su color y su ícono de línea (trazos de un SVG de 24×24) */
export const APOYO = [
  { ruta: '/mapa', titulo: 'Mapa del viaje', color: '#3ef0ff', icono: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>' },
  { ruta: '/socorro', titulo: 'Socorro: mi web no carga', color: '#ff7a8e', icono: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>' },
  { ruta: '/puertos-y-codigos', titulo: 'Puertos y códigos', color: '#ffe45c', icono: '<rect x="4" y="7" width="16" height="11" rx="2"/><path d="M8 7V4M16 7V4M8 12h8"/>' },
  { ruta: '/glosario', titulo: 'Glosario', color: '#5cf2a6', icono: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11"/>' },
  { ruta: '/creadores', titulo: 'Creadores', color: '#c56cf0', icono: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 016 4.8"/>' },
  { ruta: '/progreso', titulo: 'Mi progreso', color: '#ff4fd8', icono: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>' },
  { ruta: '/buscar', titulo: 'Buscador', color: '#3ef0ff', icono: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>' },
];
