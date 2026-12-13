// Quién creó cada cosa. Lo leen la franja «Quién lo creó» de cada lección, la portada y la página de creadores.
// Regla: solo nombres con fuente. Si algo lo hizo un comité o una empresa y no hay una persona clara, va en «grupo»
// y no se inventa a nadie. Las lecciones sin un creador identificable (latencia, cachés en general…) no tienen ficha.

export interface Persona {
  nombre: string;
  /** Dónde estaba cuando hizo su aporte principal */
  donde?: string;
  /** Su aporte y su año para la página de creadores. Obligatorio para quien solo aparece en «tambien»;
   *  a los autores principales se les deduce de su ficha, salvo que su verbo no se entienda fuera de la lección. */
  anio?: string;
  aporte?: string;
}

export const PERSONAS = {
  // Antes de la web
  licklider: { nombre: 'J. C. R. Licklider', donde: 'ARPA', anio: '1963', aporte: 'Imaginó una «red intergaláctica» de computadoras' },
  baran: { nombre: 'Paul Baran', donde: 'RAND' },
  davies: { nombre: 'Donald Davies', donde: 'NPL, Reino Unido' },
  roberts: { nombre: 'Larry Roberts', donde: 'ARPA' },
  kleinrock: { nombre: 'Leonard Kleinrock', donde: 'UCLA' },
  heart: { nombre: 'Frank Heart', donde: 'BBN' },
  crocker: { nombre: 'Steve Crocker', donde: 'UCLA' },
  pouzin: { nombre: 'Louis Pouzin', donde: 'CYCLADES, Francia', anio: '1972', aporte: 'Creó CYCLADES, la red de datagramas que inspiró TCP/IP' },
  cerf: { nombre: 'Vint Cerf', donde: 'Stanford' },
  kahn: { nombre: 'Bob Kahn', donde: 'ARPA' },
  postel: { nombre: 'Jon Postel', donde: 'ISI, Universidad del Sur de California' },
  zimmermann: { nombre: 'Hubert Zimmermann', donde: 'ISO', anio: '1980', aporte: 'Describió el modelo OSI de siete capas' },
  tomlinson: { nombre: 'Ray Tomlinson', donde: 'BBN' },
  // La web
  bernersLee: { nombre: 'Tim Berners-Lee', donde: 'CERN' },
  cailliau: { nombre: 'Robert Cailliau', donde: 'CERN' },
  andreessen: { nombre: 'Marc Andreessen', donde: 'NCSA', anio: '1993', aporte: 'Creó Mosaic, el primer navegador popular, con Eric Bina' },
  bina: { nombre: 'Eric Bina', donde: 'NCSA', anio: '1993', aporte: 'Creó Mosaic, el primer navegador popular, con Marc Andreessen' },
  mccool: { nombre: 'Rob McCool', donde: 'NCSA' },
  lie: { nombre: 'Håkon Wium Lie', donde: 'CERN' },
  bos: { nombre: 'Bert Bos', anio: '1994', aporte: 'Diseñó CSS junto a Håkon Wium Lie' },
  eich: { nombre: 'Brendan Eich', donde: 'Netscape', anio: '1995', aporte: 'Creó JavaScript en Netscape' },
  montulli: { nombre: 'Lou Montulli', donde: 'Netscape' },
  fielding: { nombre: 'Roy Fielding', donde: 'UC Irvine' },
  frystyk: { nombre: 'Henrik Frystyk Nielsen', donde: 'W3C' },
  gettys: { nombre: 'Jim Gettys', anio: '1997', aporte: 'Coeditó HTTP/1.1' },
  mogul: { nombre: 'Jeff Mogul', donde: 'DEC' },
  hewitt: { nombre: 'Joe Hewitt' },
  // DNS y nombres
  mockapetris: { nombre: 'Paul Mockapetris', donde: 'ISI' },
  feinler: { nombre: 'Elizabeth «Jake» Feinler', donde: 'NIC de SRI' },
  costello: { nombre: 'Adam Costello' },
  hodges: { nombre: 'Jeff Hodges' },
  cjackson: { nombre: 'Collin Jackson' },
  barth: { nombre: 'Adam Barth' },
  hoffman: { nombre: 'Paul Hoffman' },
  mcmanus: { nombre: 'Patrick McManus', donde: 'Mozilla' },
  // Red local y rutas
  droms: { nombre: 'Ralph Droms', donde: 'Universidad Bucknell' },
  plummer: { nombre: 'David Plummer', donde: 'MIT' },
  metcalfe: { nombre: 'Bob Metcalfe', donde: 'Xerox PARC' },
  boggs: { nombre: 'David Boggs', donde: 'Xerox PARC' },
  hayes: { nombre: 'Vic Hayes', donde: 'IEEE 802.11', anio: '1997', aporte: 'Presidió el comité que creó el Wi-Fi (IEEE 802.11)' },
  egevang: { nombre: 'Kjeld Egevang' },
  francis: { nombre: 'Paul Francis' },
  deering: { nombre: 'Steve Deering' },
  hinden: { nombre: 'Bob Hinden' },
  rekhter: { nombre: 'Yakov Rekhter', donde: 'IBM' },
  lougheed: { nombre: 'Kirk Lougheed', donde: 'Cisco' },
  bosack: { nombre: 'Len Bosack', donde: 'Cisco', anio: '1989', aporte: 'Esbozó BGP en «dos servilletas» con Lougheed y Rekhter' },
  kao: { nombre: 'Charles Kao' },
  muuss: { nombre: 'Mike Muuss', donde: 'Ballistic Research Laboratory' },
  jacobson: { nombre: 'Van Jacobson', donde: 'Lawrence Berkeley Laboratory' },
  // Transporte
  dreed: { nombre: 'David P. Reed', donde: 'MIT' },
  rhee: { nombre: 'Injong Rhee', anio: '2008', aporte: 'Creó CUBIC, el control de congestión de Linux' },
  lxu: { nombre: 'Lisong Xu', anio: '2008', aporte: 'Creó CUBIC, el control de congestión de Linux' },
  sha: { nombre: 'Sangtae Ha', anio: '2008', aporte: 'Creó CUBIC, el control de congestión de Linux' },
  cardwell: { nombre: 'Neal Cardwell', donde: 'Google', anio: '2016', aporte: 'Creó BBR, el control de congestión de Google' },
  ycheng: { nombre: 'Yuchung Cheng', donde: 'Google', anio: '2016', aporte: 'Creó BBR, el control de congestión de Google' },
  // Cifrado
  diffie: { nombre: 'Whitfield Diffie' },
  hellman: { nombre: 'Martin Hellman' },
  merkle: { nombre: 'Ralph Merkle', anio: '1974', aporte: 'Imaginó el intercambio de claves en público' },
  rivest: { nombre: 'Ron Rivest', donde: 'MIT', anio: '1977', aporte: 'Creó RSA con Shamir y Adleman' },
  shamir: { nombre: 'Adi Shamir', donde: 'MIT', anio: '1977', aporte: 'Creó RSA con Rivest y Adleman' },
  adleman: { nombre: 'Leonard Adleman', donde: 'MIT', anio: '1977', aporte: 'Creó RSA con Rivest y Shamir' },
  elgamal: { nombre: 'Taher Elgamal', donde: 'Netscape' },
  kocher: { nombre: 'Paul Kocher', anio: '1996', aporte: 'Rediseñó SSL 3.0, la base de TLS' },
  rescorla: { nombre: 'Eric Rescorla', donde: 'Mozilla' },
  aas: { nombre: 'Josh Aas', donde: 'Mozilla' },
  halderman: { nombre: 'J. Alex Halderman', donde: 'Universidad de Míchigan' },
  eckersley: { nombre: 'Peter Eckersley', donde: 'EFF' },
  shor: { nombre: 'Peter Shor', donde: 'Bell Labs', anio: '1994', aporte: 'Descubrió cómo un ordenador cuántico podría romper RSA' },
  // HTTP y servidores
  gailly: { nombre: 'Jean-loup Gailly' },
  adler: { nombre: 'Mark Adler' },
  katz: { nombre: 'Phil Katz', anio: '1990', aporte: 'Diseñó DEFLATE, la compresión de ZIP que también usa gzip' },
  alakuijala: { nombre: 'Jyrki Alakuijala', donde: 'Google', anio: '2015', aporte: 'Creó Brotli en Google' },
  szabadka: { nombre: 'Zoltán Szabadka', donde: 'Google', anio: '2015', aporte: 'Creó Brotli en Google' },
  collet: { nombre: 'Yann Collet', donde: 'Facebook', anio: '2016', aporte: 'Creó zstd (Zstandard)' },
  borenstein: { nombre: 'Nathaniel Borenstein' },
  freed: { nombre: 'Ned Freed' },
  sysoev: { nombre: 'Igor Sysoev', anio: '2004', aporte: 'Creó nginx' },
  codd: { nombre: 'Edgar F. Codd', donde: 'IBM' },
  allman: { nombre: 'Eric Allman', donde: 'UC Berkeley' },
  oku: { nombre: 'Kazuho Oku', donde: 'Fastly' },
  // Infraestructura
  nottingham: { nombre: 'Mark Nottingham' },
  luotonen: { nombre: 'Ari Luotonen', donde: 'CERN' },
  syverson: { nombre: 'Paul Syverson', donde: 'Laboratorio de Investigación Naval de EE. UU.' },
  mreed: { nombre: 'Michael Reed', donde: 'Laboratorio de Investigación Naval de EE. UU.' },
  goldschlag: { nombre: 'David Goldschlag', donde: 'Laboratorio de Investigación Naval de EE. UU.' },
  dingledine: { nombre: 'Roger Dingledine', anio: '2002', aporte: 'Construyó Tor' },
  mathewson: { nombre: 'Nick Mathewson', anio: '2002', aporte: 'Construyó Tor' },
  thomson: { nombre: 'Martin Thomson', donde: 'Mozilla' },
  cwood: { nombre: 'Christopher A. Wood', donde: 'Cloudflare' },
  leighton: { nombre: 'Tom Leighton', donde: 'MIT' },
  lewin: { nombre: 'Danny Lewin', donde: 'MIT' },
  partridge: { nombre: 'Craig Partridge', donde: 'BBN' },
  karger: { nombre: 'David Karger', donde: 'MIT' },
  shwed: { nombre: 'Gil Shwed', donde: 'Check Point' },
  koster: { nombre: 'Martijn Koster' },
  vonahn: { nombre: 'Luis von Ahn', donde: 'Carnegie Mellon', anio: '2003', aporte: 'Creó el CAPTCHA' },
  blum: { nombre: 'Manuel Blum', donde: 'Carnegie Mellon', anio: '2003', aporte: 'Creó el CAPTCHA' },
  hykes: { nombre: 'Solomon Hykes', donde: 'dotCloud' },
  beda: { nombre: 'Joe Beda', donde: 'Google', anio: '2014', aporte: 'Creó Kubernetes en Google' },
  burns: { nombre: 'Brendan Burns', donde: 'Google', anio: '2014', aporte: 'Creó Kubernetes en Google' },
  mcluckie: { nombre: 'Craig McLuckie', donde: 'Google', anio: '2014', aporte: 'Creó Kubernetes en Google' },
  sigelman: { nombre: 'Ben Sigelman', donde: 'Google' },
  // Protocolos
  belshe: { nombre: 'Mike Belshe', donde: 'Google' },
  peon: { nombre: 'Roberto Peon', donde: 'Google' },
  ruellan: { nombre: 'Hervé Ruellan', donde: 'Canon' },
  roskind: { nombre: 'Jim Roskind', donde: 'Google' },
  iyengar: { nombre: 'Jana Iyengar', donde: 'Fastly', anio: '2021', aporte: 'Coeditó QUIC, el estándar del IETF' },
  sturner: { nombre: 'Sean Turner' },
  krasic: { nombre: 'Charles Krasic' },
  mbishop: { nombre: 'Mike Bishop', donde: 'Akamai' },
  frindell: { nombre: 'Alan Frindell', donde: 'Facebook' },
  reschke: { nombre: 'Julian Reschke' },
  arussell: { nombre: 'Alex Russell' },
  hickson: { nombre: 'Ian Hickson' },
  mcarter: { nombre: 'Michael Carter' },
  fette: { nombre: 'Ian Fette', donde: 'Google', anio: '2011', aporte: 'Escribió el estándar de WebSocket' },
  melnikov: { nombre: 'Alexey Melnikov', anio: '2011', aporte: 'Escribió el estándar de WebSocket' },
  uberti: { nombre: 'Justin Uberti', donde: 'Google' },
  lachapelle: { nombre: 'Serge Lachapelle', donde: 'Google' },
  byron: { nombre: 'Lee Byron', donde: 'Facebook' },
  schafer: { nombre: 'Dan Schafer', donde: 'Facebook' },
  schrock: { nombre: 'Nick Schrock', donde: 'Facebook' },
  lindsay: { nombre: 'Jeff Lindsay' },
  crockford: { nombre: 'Douglas Crockford' },
  oshry: { nombre: 'Matt Oshry', donde: 'Tellme Networks' },
  porter: { nombre: 'Brad Porter', donde: 'Tellme Networks' },
  bodell: { nombre: 'Michael Bodell', donde: 'Tellme Networks' },
  vanKesteren: { nombre: 'Anne van Kesteren', anio: '2014', aporte: 'Editó la especificación de CORS en el W3C' },
  west: { nombre: 'Mike West', donde: 'Google' },
  sterne: { nombre: 'Brandon Sterne', donde: 'Mozilla' },
  rhansen: { nombre: 'Robert Hansen' },
  grossman: { nombre: 'Jeremiah Grossman' },
  bcook: { nombre: 'Blaine Cook', donde: 'Twitter' },
  messina: { nombre: 'Chris Messina' },
  recordon: { nombre: 'David Recordon' },
  halff: { nombre: 'Larry Halff' },
  hardt: { nombre: 'Dick Hardt', anio: '2012', aporte: 'Editó OAuth 2.0' },
  crispin: { nombre: 'Mark Crispin', donde: 'Stanford', anio: '1986', aporte: 'Creó IMAP' },
  ylonen: { nombre: 'Tatu Ylönen', donde: 'Universidad Tecnológica de Helsinki' },
  mills: { nombre: 'David L. Mills', donde: 'Universidad de Delaware' },
  pantos: { nombre: 'Roger Pantos', donde: 'Apple' },
  bcohen: { nombre: 'Bram Cohen' },
  fanning: { nombre: 'Shawn Fanning', anio: '1999', aporte: 'Creó Napster' },
  stanfordClark: { nombre: 'Andy Stanford-Clark', donde: 'IBM' },
  nipper: { nombre: 'Arlen Nipper', donde: 'Arcom' },
  wu: { nombre: 'Tim Wu', donde: 'Universidad de Virginia' },
} satisfies Record<string, Persona>;

export type IdPersona = keyof typeof PERSONAS;

export interface Fuente { texto: string; url: string }

export interface Ficha {
  /** «Lo creó», «Lo propuso», «Le puso el nombre»… va antes de los nombres */
  verbo: string;
  /** Qué se creó, cuando el verbo lo deja implícito («Lo creó») y el título de la lección no sirve para nombrarlo.
   *  Lo usa la página de creadores: «Creó HTTP/1.0». Si falta, se usa el título de la lección. */
  que?: string;
  /** Autores principales (pueden faltar si solo hay un grupo) */
  quienes: IdPersona[];
  /** Organismo, empresa o equipo: «Netscape», «IETF», «Google» */
  grupo?: string;
  /** Otras personas que se nombran en la nota; aparecen también en la página de creadores */
  tambien?: IdPersona[];
  /** Año del aporte: «1983» o «1973 · 1997» */
  anio: string;
  /** Una o dos frases en HTML simple (se permite <b>) */
  nota: string;
  fuentes: Fuente[];
}

const rfc = (n: number): Fuente => ({ texto: `RFC ${n}`, url: `https://www.rfc-editor.org/rfc/rfc${n}` });
const wiki = (pagina: string, texto = 'Wikipedia'): Fuente => ({ texto, url: `https://en.wikipedia.org/wiki/${pagina}` });

/** Ficha de cada lección, por su ruta (/linea/tramo/leccion) */
export const AUTORES: Record<string, Ficha> = {
  // ───────── Línea 1 · El viaje ─────────
  // 0 · Antes de empezar
  '/viaje/antes-de-empezar/internet-no-es-la-web': {
    verbo: 'Inventaron la web', quienes: ['bernersLee', 'cailliau'], tambien: ['cerf', 'kahn'], anio: '1989',
    nota: 'Berners-Lee propuso la web en el CERN en 1989 y Cailliau se sumó a darle forma. Internet ya existía: su base, <b>TCP/IP</b>, es de Vint Cerf y Bob Kahn (1974).',
    fuentes: [{ texto: 'CERN: el nacimiento de la web', url: 'https://home.cern/science/computing/birth-web' }],
  },
  '/viaje/antes-de-empezar/una-historia-corta-de-arpanet-a-hoy': {
    verbo: 'Pusieron en marcha ARPANET', quienes: ['roberts', 'kleinrock'], grupo: 'BBN', tambien: ['licklider', 'baran', 'davies', 'heart', 'pouzin'], anio: '1969',
    nota: 'Roberts dirigió el proyecto, el equipo de Frank Heart en BBN construyó las máquinas de red y desde el laboratorio de Kleinrock salió el primer mensaje, «LO», el 29 de octubre de 1969. La idea venía de Licklider; los paquetes, de Baran y Davies.',
    fuentes: [wiki('ARPANET'), wiki('Leonard_Kleinrock', 'Leonard Kleinrock (Wikipedia)')],
  },
  // 1 · El mapa del viaje
  '/viaje/el-mapa-del-viaje/capas-el-modelo-tcp-ip': {
    verbo: 'Diseñaron TCP/IP', quienes: ['cerf', 'kahn'], tambien: ['zimmermann'], anio: '1974',
    nota: 'Su artículo <i>A Protocol for Packet Network Intercommunication</i> es el origen de las capas de internet. El modelo OSI de siete capas llegó en 1980, en un artículo de Hubert Zimmermann para la ISO.',
    fuentes: [wiki('Internet_protocol_suite'), { texto: 'Zimmermann, IEEE Trans. on Communications, 1980', url: 'https://ieeexplore.ieee.org/document/1094702' }],
  },
  '/viaje/el-mapa-del-viaje/tus-herramientas-la-pestana-network': {
    verbo: 'Lo creó', que: 'Firebug', quienes: ['hewitt'], anio: '2006',
    nota: 'Las herramientas de desarrollo de hoy descienden de <b>Firebug</b>, la extensión de Firefox que Joe Hewitt publicó en 2006 y que ya mostraba la red petición por petición.',
    fuentes: [wiki('Firebug_(software)')],
  },
  // 2 · Antes de salir
  '/viaje/antes-de-salir/anatomia-de-una-url': {
    verbo: 'La inventó', que: 'la URL', quienes: ['bernersLee'], anio: '1994',
    nota: 'La URL nació con la web. Berners-Lee la dejó por escrito en el RFC 1738, junto con Larry Masinter y Mark McCahill.',
    fuentes: [rfc(1738)],
  },
  '/viaje/antes-de-salir/caracteres-raros-percent-encoding-y-punycode': {
    verbo: 'Creó Punycode', quienes: ['costello'], anio: '2003',
    nota: 'Punycode es la codificación que permite escribir dominios con ñ, tildes u otros alfabetos usando solo letras ASCII.',
    fuentes: [rfc(3492)],
  },
  '/viaje/antes-de-salir/hsts': {
    verbo: 'Lo crearon', quienes: ['hodges', 'cjackson', 'barth'], anio: '2012',
    nota: 'Nació de <b>ForceHTTPS</b>, una propuesta de Jackson y Barth de 2008, y se publicó como estándar en 2012.',
    fuentes: [rfc(6797)],
  },
  // 3 · DNS
  '/viaje/dns/para-que-existe-el-dns': {
    verbo: 'Lo inventó', que: 'el DNS', quienes: ['mockapetris'], tambien: ['postel', 'feinler'], anio: '1983',
    nota: 'Mockapetris lo diseñó en 1983, a pedido de Jon Postel, para reemplazar <b>HOSTS.TXT</b>: la lista de máquinas de la red que el equipo de Feinler mantenía a mano.',
    fuentes: [rfc(882), rfc(883)],
  },
  '/viaje/dns/la-jerarquia-raiz-tld-y-autoritativo': {
    verbo: 'Eligió los nombres .com, .edu y .org', quienes: ['feinler'], grupo: 'NIC de SRI', anio: '1984',
    nota: 'Su equipo del Network Information Center propuso los dominios de primer nivel genéricos y, durante años, asignó los nombres a mano.',
    fuentes: [{ texto: 'Computer History Museum', url: 'https://computerhistory.org/profile/elizabeth-jake-feinler/' }, rfc(920)],
  },
  '/viaje/dns/tipos-de-registro': {
    verbo: 'Los definió', que: 'los registros del DNS', quienes: ['mockapetris'], anio: '1987',
    nota: 'Los registros A, NS, CNAME, MX y TXT están en la versión del DNS que se sigue usando hoy, la de 1987.',
    fuentes: [rfc(1034), rfc(1035)],
  },
  '/viaje/dns/dns-cifrado-doh-dot-y-doq': {
    verbo: 'Crearon DoH', quienes: ['hoffman', 'mcmanus'], grupo: 'IETF', anio: '2018',
    nota: 'DNS sobre HTTPS es de 2018. Antes, en 2016, el IETF había publicado DNS sobre TLS (DoT) y en 2022 llegó DNS sobre QUIC (DoQ).',
    fuentes: [rfc(8484), rfc(7858), rfc(9250)],
  },
  '/viaje/dns/dnssec': {
    verbo: 'Lo estandarizó', quienes: [], grupo: 'IETF', anio: '2005',
    nota: 'DNSSEC no tiene un solo autor: es el resultado de más de una década de trabajo en el IETF. Su versión actual se publicó en 2005.',
    fuentes: [rfc(4033)],
  },
  '/viaje/dns/dominios-quien-manda': {
    verbo: 'Administró los nombres y números', quienes: ['postel'], grupo: 'IANA', anio: '1988',
    nota: 'Hasta su muerte en 1998, Postel fue en la práctica la IANA: repartía los bloques de IP y delegaba los dominios. Ese mismo año se creó ICANN.',
    fuentes: [wiki('Jon_Postel', 'Jon Postel (Wikipedia)')],
  },
  // 4 · Tu red local
  '/viaje/tu-red-local/tu-ip-privada-y-tu-router': {
    verbo: 'Reservaron las IP privadas', quienes: ['rekhter'], anio: '1996',
    nota: 'Los rangos 10.x, 172.16.x y 192.168.x quedaron reservados para redes privadas en el RFC 1918, de Rekhter y otros cuatro autores.',
    fuentes: [rfc(1918)],
  },
  '/viaje/tu-red-local/dhcp': {
    verbo: 'Lo creó', quienes: ['droms'], anio: '1993',
    nota: 'DHCP amplió <b>BOOTP</b>, el protocolo de 1985 de Bill Croft y John Gilmore con el que una máquina pedía su configuración al encenderse.',
    fuentes: [rfc(1531), rfc(951)],
  },
  '/viaje/tu-red-local/mac-y-arp-el-ultimo-metro': {
    verbo: 'Creó ARP', quienes: ['plummer'], tambien: ['metcalfe'], anio: '1982',
    nota: 'ARP traduce una IP a una dirección MAC. Las direcciones MAC vienen de Ethernet, de Bob Metcalfe.',
    fuentes: [rfc(826)],
  },
  '/viaje/tu-red-local/wi-fi-y-cable': {
    verbo: 'Inventaron Ethernet', quienes: ['metcalfe', 'boggs'], tambien: ['hayes'], anio: '1973 · 1997',
    nota: 'Ethernet nació en Xerox PARC en 1973. El Wi-Fi es el estándar <b>IEEE 802.11</b> de 1997; Vic Hayes presidió el comité durante diez años y lo llaman «el padre del Wi-Fi».',
    fuentes: [wiki('Ethernet'), wiki('Vic_Hayes', 'Vic Hayes (Wikipedia)')],
  },
  '/viaje/tu-red-local/nat': {
    verbo: 'Lo describieron', quienes: ['egevang', 'francis'], anio: '1994',
    nota: 'NAT nació como un parche temporal mientras llegaba IPv6. Treinta años después, sigue en casi todos los routers.',
    fuentes: [rfc(1631)],
  },
  '/viaje/tu-red-local/ipv4-e-ipv6': {
    verbo: 'Diseñaron IPv6', quienes: ['deering', 'hinden'], tambien: ['postel'], anio: '1995',
    nota: 'IPv4 quedó por escrito en 1981 en el RFC 791, editado por Jon Postel. IPv6 se publicó en 1995 para resolver la falta de direcciones.',
    fuentes: [rfc(791), rfc(1883)],
  },
  '/viaje/tu-red-local/puertos-y-sockets': {
    verbo: 'Llevaba la lista de puertos', quienes: ['postel'], grupo: 'Universidad de California en Berkeley', anio: '1983',
    nota: 'Los sockets que usa casi todo el software llegaron con el Unix de Berkeley (BSD 4.2) en 1983. Qué número le toca a cada servicio lo anotaba Postel.',
    fuentes: [wiki('Berkeley_sockets'), rfc(1700)],
  },
  // 5 · Cruzar internet
  '/viaje/cruzar-internet/paquetes': {
    verbo: 'Inventaron la conmutación de paquetes', quienes: ['baran', 'davies'], anio: '1964 · 1965',
    nota: 'Cada uno llegó a la idea por su lado: Baran en Estados Unidos y Davies en el Reino Unido. Davies le puso el nombre de <b>paquete</b>.',
    fuentes: [wiki('Packet_switching')],
  },
  '/viaje/cruzar-internet/routers-y-tablas-de-rutas': {
    verbo: 'Construyó los primeros routers', quienes: ['heart'], grupo: 'BBN', anio: '1969',
    nota: 'Los primeros routers de la historia fueron los <b>IMP</b> de ARPANET, que construyó el equipo de Frank Heart en BBN.',
    fuentes: [wiki('Interface_Message_Processor')],
  },
  '/viaje/cruzar-internet/sistemas-autonomos-y-bgp': {
    verbo: 'Lo crearon', que: 'BGP', quienes: ['lougheed', 'rekhter'], tambien: ['bosack'], anio: '1989',
    nota: 'Lo esbozaron en un almuerzo de una reunión del IETF, con Len Bosack, y por eso lo apodan «el protocolo de las dos servilletas».',
    fuentes: [rfc(1105), { texto: 'Cisco: The Two-Napkin Protocol', url: 'https://www.cisco.com/c/r/weare/amazing-stories/amazing-things/two-napkin.html' }],
  },
  '/viaje/cruzar-internet/cables-submarinos-fibra-y-satelites': {
    verbo: 'Propuso la fibra óptica', quienes: ['kao'], anio: '1966',
    nota: 'Kao demostró que el vidrio, si era lo bastante puro, podía llevar luz a largas distancias. Recibió el Nobel de Física en 2009.',
    fuentes: [wiki('Charles_K._Kao', 'Charles Kao (Wikipedia)')],
  },
  '/viaje/cruzar-internet/ping-y-traceroute': {
    verbo: 'Los crearon', quienes: ['muuss', 'jacobson'], anio: '1983 · 1987',
    nota: 'Muuss escribió <b>ping</b> en una noche, en diciembre de 1983, para entender una falla de su red. Jacobson escribió <b>traceroute</b> en 1987.',
    fuentes: [wiki('Mike_Muuss', 'Mike Muuss (Wikipedia)'), wiki('Traceroute')],
  },
  '/viaje/cruzar-internet/perdida-jitter-y-mtu': {
    verbo: 'Crearon el descubrimiento de MTU', quienes: ['mogul', 'deering'], anio: '1990',
    nota: 'La técnica para averiguar el paquete más grande que cabe en todo el camino (Path MTU Discovery) se publicó en 1990.',
    fuentes: [rfc(1191)],
  },
  // 6 · TCP
  '/viaje/tcp/por-que-hace-falta-una-conexion': {
    verbo: 'Diseñaron TCP', quienes: ['cerf', 'kahn'], anio: '1974',
    nota: 'Al principio TCP era un solo protocolo que lo hacía todo. En 1978 se partió en dos: IP para mover los paquetes y TCP para la conexión.',
    fuentes: [wiki('Transmission_Control_Protocol'), rfc(793)],
  },
  '/viaje/tcp/congestion-cubic-y-bbr': {
    verbo: 'Creó el control de congestión', quienes: ['jacobson'], tambien: ['rhee', 'lxu', 'sha', 'cardwell', 'ycheng'], anio: '1988',
    nota: 'Después de los colapsos de 1986, Jacobson propuso el arranque lento. <b>CUBIC</b> es de Rhee, Xu y Ha (2008); <b>BBR</b>, de Cardwell, Cheng y su equipo en Google (2016).',
    fuentes: [wiki('Van_Jacobson', 'Van Jacobson (Wikipedia)'), rfc(9438)],
  },
  '/viaje/tcp/udp': {
    verbo: 'Lo diseñó', quienes: ['dreed'], anio: '1980',
    nota: 'UDP salió de la misma discusión en la que TCP e IP se separaron. Reed también es coautor del principio <b>extremo a extremo</b>.',
    fuentes: [rfc(768), wiki('David_P._Reed', 'David P. Reed (Wikipedia)')],
  },
  // 7 · TLS
  '/viaje/tls/por-que-cifrar': {
    verbo: 'Creó SSL', quienes: ['elgamal'], grupo: 'Netscape', tambien: ['kocher'], anio: '1995',
    nota: 'Elgamal dirigió SSL en Netscape y lo llaman «el padre de SSL». La versión 3.0, la base de TLS, la rediseñó Paul Kocher en 1996.',
    fuentes: [wiki('Taher_Elgamal', 'Taher Elgamal (Wikipedia)'), rfc(6101)],
  },
  '/viaje/tls/criptografia-en-tres-ideas': {
    verbo: 'Inventaron la clave pública', quienes: ['diffie', 'hellman'], tambien: ['merkle', 'rivest', 'shamir', 'adleman'], anio: '1976',
    nota: 'Partieron de ideas de Merkle. En 1977 Rivest, Shamir y Adleman crearon <b>RSA</b>. En el Reino Unido, Cocks, Ellis y Williamson lo habían descubierto antes en el GCHQ, pero fue secreto hasta 1997.',
    fuentes: [wiki('Diffie–Hellman_key_exchange'), wiki('RSA_cryptosystem', 'RSA (Wikipedia)')],
  },
  '/viaje/tls/certificados-y-cadena-de-confianza': {
    verbo: 'Lo estandarizó', que: 'X.509', quienes: [], grupo: 'UIT (estándar X.509)', anio: '1988',
    nota: 'El formato de los certificados que usa la web es <b>X.509</b>, un estándar de la Unión Internacional de Telecomunicaciones de 1988, adaptado a internet por el IETF.',
    fuentes: [wiki('X.509'), rfc(5280)],
  },
  '/viaje/tls/let-s-encrypt-y-acme': {
    verbo: 'Lo fundaron', que: "Let's Encrypt", quienes: ['aas', 'rescorla', 'halderman', 'eckersley'], grupo: 'ISRG', anio: '2013',
    nota: 'Dos equipos, uno en Mozilla y otro entre la EFF y la Universidad de Míchigan, trabajaban en lo mismo y se unieron en 2013. Let\'s Encrypt se anunció en 2014.',
    fuentes: [{ texto: 'Let\'s Encrypt: anuncio de 2014', url: 'https://letsencrypt.org/2014/11/18/announcing-lets-encrypt.html' }, rfc(8555)],
  },
  '/viaje/tls/el-handshake-de-tls-1-3': {
    verbo: 'Lo escribió', que: 'TLS 1.3', quienes: ['rescorla'], grupo: 'IETF', anio: '2018',
    nota: 'TLS 1.3 tardó cuatro años y 28 borradores. Rescorla fue su editor.',
    fuentes: [rfc(8446)],
  },
  '/viaje/tls/criptografia-post-cuantica': {
    verbo: 'Descubrió la amenaza', quienes: ['shor'], grupo: 'equipo CRYSTALS · NIST', anio: '1994 · 2024',
    nota: 'El algoritmo de Shor muestra que un ordenador cuántico podría romper RSA. La defensa, <b>ML-KEM</b> (antes Kyber), es del equipo CRYSTALS y el NIST la aprobó en 2024.',
    fuentes: [wiki("Shor's_algorithm", 'Algoritmo de Shor (Wikipedia)'), { texto: 'NIST FIPS 203', url: 'https://csrc.nist.gov/pubs/fips/203/final' }],
  },
  // 8 · HTTP
  '/viaje/http/peticion-y-respuesta': {
    verbo: 'Lo inventó', que: 'HTTP', quienes: ['bernersLee'], anio: '1991',
    nota: 'La primera versión de HTTP tenía un solo método, GET, y devolvía HTML sin cabeceras.',
    fuentes: [{ texto: 'W3C: HTTP/0.9', url: 'https://www.w3.org/Protocols/HTTP/AsImplemented.html' }],
  },
  '/viaje/http/metodos': {
    verbo: 'Lo escribieron', que: 'HTTP/1.0', quienes: ['bernersLee', 'fielding', 'frystyk'], anio: '1996',
    nota: 'HTTP/1.0 dejó por escrito los métodos, las cabeceras y los códigos de estado que los navegadores ya usaban.',
    fuentes: [rfc(1945)],
  },
  '/viaje/http/codigos-de-estado': {
    verbo: 'Los escribieron', que: 'los códigos de estado de HTTP/1.0', quienes: ['bernersLee', 'fielding', 'frystyk'], anio: '1996',
    nota: 'Los grupos 2xx, 3xx, 4xx y 5xx quedaron fijados en HTTP/1.0.',
    fuentes: [rfc(1945)],
  },
  '/viaje/http/tipos-de-contenido': {
    verbo: 'Crearon MIME', quienes: ['borenstein', 'freed'], anio: '1992',
    nota: 'Los tipos de contenido (<code>text/html</code>, <code>image/png</code>…) nacieron para adjuntar archivos al correo, y HTTP los adoptó.',
    fuentes: [rfc(1341)],
  },
  '/viaje/http/compresion-gzip-brotli-y-zstd': {
    verbo: 'Crearon gzip', quienes: ['gailly', 'adler'], tambien: ['katz', 'alakuijala', 'szabadka', 'collet'], anio: '1992',
    nota: 'gzip usa DEFLATE, de Phil Katz. <b>Brotli</b> es de Alakuijala y Szabadka en Google; <b>zstd</b>, de Yann Collet en Facebook.',
    fuentes: [wiki('Gzip'), rfc(7932), rfc(8878)],
  },
  '/viaje/http/cookies': {
    verbo: 'Las inventó', que: 'las cookies', quienes: ['montulli'], grupo: 'Netscape', anio: '1994',
    nota: 'Montulli las creó para que una tienda en línea recordara el carrito de compras.',
    fuentes: [wiki('Lou_Montulli', 'Lou Montulli (Wikipedia)')],
  },
  '/viaje/http/http-1-1-2-y-3-en-una-pagina': {
    verbo: 'Inventó HTTP', quienes: ['bernersLee'], tambien: ['fielding', 'belshe', 'peon', 'roskind'], anio: '1991',
    nota: 'HTTP/1.1 lo editó Roy Fielding. HTTP/2 nace de <b>SPDY</b>, de Belshe y Peon en Google. HTTP/3 corre sobre <b>QUIC</b>, que diseñó Jim Roskind.',
    fuentes: [rfc(9110)],
  },
  // 9 · El servidor
  '/viaje/el-servidor/que-es-un-servidor-web': {
    verbo: 'Escribió el primer servidor web', quienes: ['bernersLee'], tambien: ['mccool', 'sysoev'], anio: '1990',
    nota: 'El primero fue el <b>CERN httpd</b>. Después vinieron NCSA httpd, de Rob McCool, de donde salió <b>Apache</b> en 1995, y <b>nginx</b>, de Igor Sysoev, en 2004.',
    fuentes: [wiki('CERN_httpd'), wiki('Nginx')],
  },
  '/viaje/el-servidor/estaticos-y-dinamicos': {
    verbo: 'Creó CGI', quienes: ['mccool'], grupo: 'NCSA', anio: '1993',
    nota: 'CGI fue la primera forma de que un servidor web ejecutara un programa para generar la página al momento.',
    fuentes: [wiki('Common_Gateway_Interface'), rfc(3875)],
  },
  '/viaje/el-servidor/la-aplicacion-y-la-base-de-datos': {
    verbo: 'Inventó el modelo relacional', quienes: ['codd'], anio: '1970',
    nota: 'Las tablas, filas y relaciones de casi todas las bases de datos salen de un artículo de Codd en IBM.',
    fuentes: [wiki('Edgar_F._Codd', 'Edgar F. Codd (Wikipedia)')],
  },
  '/viaje/el-servidor/logs': {
    verbo: 'Creó syslog', quienes: ['allman'], anio: '1980',
    nota: 'Allman lo escribió para Sendmail en los años 80 y se volvió la forma estándar de guardar registros en Unix.',
    fuentes: [wiki('Syslog'), rfc(5424)],
  },
  // 10 · Del byte al píxel
  '/viaje/del-byte-al-pixel/el-html-llega': {
    verbo: 'Inventó HTML', quienes: ['bernersLee'], tambien: ['andreessen', 'bina'], anio: '1991',
    nota: 'En 1993, <b>Mosaic</b>, de Andreessen y Bina, fue el primer navegador popular que mostraba imágenes dentro del texto.',
    fuentes: [wiki('HTML'), wiki('Mosaic_(web_browser)', 'Mosaic (Wikipedia)')],
  },
  '/viaje/del-byte-al-pixel/preload-preconnect-y-103-early-hints': {
    verbo: 'Propuso 103 Early Hints', quienes: ['oku'], anio: '2017',
    nota: 'El código 103 deja que el servidor avise qué recursos va a necesitar la página antes de terminar de prepararla.',
    fuentes: [rfc(8297)],
  },
  '/viaje/del-byte-al-pixel/ruta-critica-de-renderizado': {
    verbo: 'Propuso CSS', quienes: ['lie'], tambien: ['bos', 'eich'], anio: '1994',
    nota: 'Lie propuso las hojas de estilo en el CERN y Bert Bos se sumó. JavaScript, el otro bloqueador clásico, lo creó Brendan Eich en Netscape en 1995.',
    fuentes: [wiki('CSS'), wiki('Brendan_Eich', 'Brendan Eich (Wikipedia)')],
  },
  '/viaje/del-byte-al-pixel/core-web-vitals': {
    verbo: 'Las definió', que: 'las Core Web Vitals', quienes: [], grupo: 'Google', anio: '2020',
    nota: 'Las Core Web Vitals son las métricas que propuso el equipo de Chrome en 2020 para medir la experiencia real de carga.',
    fuentes: [{ texto: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' }],
  },

  // ───────── Línea 2 · Infraestructura ─────────
  '/infraestructura/cache/cache-control': {
    verbo: 'Lo escribieron', que: 'HTTP/1.1', quienes: ['fielding'], tambien: ['gettys', 'mogul', 'frystyk', 'bernersLee'], anio: '1997',
    nota: 'Cache-Control, ETag y la revalidación llegaron con HTTP/1.1, de Fielding, Gettys, Mogul, Frystyk y Berners-Lee.',
    fuentes: [rfc(2068), rfc(9111)],
  },
  '/infraestructura/cache/stale-while-revalidate': {
    verbo: 'Lo propuso', quienes: ['nottingham'], anio: '2010',
    nota: 'Nottingham, que pasó años presidiendo el grupo de HTTP en el IETF, propuso servir lo viejo mientras se pide lo nuevo.',
    fuentes: [rfc(5861)],
  },
  '/infraestructura/proxies/proxy-directo': {
    verbo: 'Escribió el primer proxy web', quienes: ['luotonen'], grupo: 'CERN', anio: '1994',
    nota: 'Luotonen le agregó al CERN httpd la capacidad de hacer de intermediario y de guardar copias de las páginas.',
    fuentes: [wiki('CERN_httpd')],
  },
  '/infraestructura/proxies/tuneles-connect': {
    verbo: 'Describió CONNECT', quienes: ['luotonen'], anio: '1998',
    nota: 'Su borrador explicaba cómo atravesar un proxy con una conexión cifrada sin que el proxy pudiera leerla.',
    fuentes: [{ texto: 'Borrador de Luotonen, 1998', url: 'https://datatracker.ietf.org/doc/html/draft-luotonen-web-proxy-tunneling-01' }],
  },
  '/infraestructura/proxies/proxy-vpn-y-tor': {
    verbo: 'Inventaron el enrutamiento cebolla', quienes: ['syverson', 'mreed', 'goldschlag'], tambien: ['dingledine', 'mathewson'], anio: '1995',
    nota: 'Lo inventaron en el Laboratorio de Investigación Naval de EE. UU. En 2002, Dingledine y Mathewson se sumaron a Syverson para construir <b>Tor</b>.',
    fuentes: [{ texto: 'Tor Project: historia', url: 'https://www.torproject.org/about/history/' }],
  },
  '/infraestructura/proxies/private-relay-masque-y-oblivious-http': {
    verbo: 'Escribieron Oblivious HTTP', quienes: ['thomson', 'cwood'], grupo: 'IETF', anio: '2024',
    nota: 'Oblivious HTTP reparte lo que sabes entre dos intermediarios para que ninguno vea a la vez quién eres y qué pides.',
    fuentes: [rfc(9458)],
  },
  '/infraestructura/cdn/que-problema-resuelve': {
    verbo: 'Fundaron Akamai', quienes: ['leighton', 'lewin'], anio: '1998',
    nota: 'Leighton, profesor del MIT, y Lewin, su estudiante, convirtieron una investigación sobre repartir la carga en la primera gran CDN. Lewin murió en los atentados del 11 de septiembre de 2001.',
    fuentes: [wiki('Akamai_Technologies', 'Akamai (Wikipedia)'), wiki('Daniel_Lewin', 'Danny Lewin (Wikipedia)')],
  },
  '/infraestructura/cdn/anycast-y-dns-geografico': {
    verbo: 'Describió anycast', quienes: ['partridge'], anio: '1993',
    nota: 'Anycast, una misma IP anunciada desde muchos lugares, se describió en el RFC 1546, de Partridge, Mendez y Milliken.',
    fuentes: [rfc(1546)],
  },
  '/infraestructura/balanceo/algoritmos': {
    verbo: 'Inventaron el hashing consistente', quienes: ['karger', 'leighton', 'lewin'], anio: '1997',
    nota: 'Es la técnica que reparte peticiones entre servidores sin barajar todo cuando uno entra o sale. De ese artículo del MIT nació Akamai.',
    fuentes: [wiki('Consistent_hashing')],
  },
  '/infraestructura/puertas-y-escudos/firewall': {
    verbo: 'Inventó la inspección con estado', quienes: ['shwed'], grupo: 'Check Point', anio: '1993',
    nota: 'Ya había filtros de paquetes desde finales de los 80. Shwed patentó los firewalls que recuerdan cada conexión; su <b>FireWall-1</b> salió en 1994.',
    fuentes: [wiki('Gil_Shwed', 'Gil Shwed (Wikipedia)')],
  },
  '/infraestructura/puertas-y-escudos/bots-buenos-y-malos': {
    verbo: 'Creó robots.txt', quienes: ['koster'], tambien: ['vonahn', 'blum'], anio: '1994',
    nota: 'robots.txt nació como un acuerdo informal entre buscadores. Para frenar a los bots malos, von Ahn y Blum crearon el <b>CAPTCHA</b> en 2003.',
    fuentes: [wiki('Robots.txt'), rfc(9309), wiki('CAPTCHA')],
  },
  '/infraestructura/donde-vive-un-sitio/contenedores-en-una-pagina': {
    verbo: 'Creó Docker', quienes: ['hykes'], tambien: ['beda', 'burns', 'mcluckie'], anio: '2013',
    nota: 'Docker popularizó los contenedores en 2013. Al año siguiente, Beda, Burns y McLuckie lanzaron <b>Kubernetes</b> en Google.',
    fuentes: [wiki('Docker_(software)', 'Docker (Wikipedia)'), wiki('Kubernetes')],
  },
  '/infraestructura/donde-vive-un-sitio/serverless': {
    verbo: 'Lo popularizó', quienes: [], grupo: 'Amazon (AWS Lambda)', anio: '2014',
    nota: 'La idea de pagar solo por cada ejecución de una función se hizo masiva con AWS Lambda, en 2014.',
    fuentes: [wiki('AWS_Lambda')],
  },
  '/infraestructura/cuando-algo-falla/logs-metricas-y-trazas': {
    verbo: 'Describió Dapper', quienes: ['sigelman'], grupo: 'Google', anio: '2010',
    nota: 'El artículo sobre <b>Dapper</b>, el sistema de trazas de Google, es la base del rastreo distribuido actual.',
    fuentes: [{ texto: 'Google Research: Dapper', url: 'https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/' }],
  },

  // ───────── Línea 3 · Protocolos ─────────
  '/protocolos/http-1-1/un-protocolo-de-texto': {
    verbo: 'Lo inventó', que: 'HTTP', quienes: ['bernersLee'], anio: '1991',
    nota: 'HTTP se diseñó para que una persona pudiera escribirlo a mano en una terminal, y por eso es texto.',
    fuentes: [{ texto: 'W3C: HTTP/0.9', url: 'https://www.w3.org/Protocols/HTTP/AsImplemented.html' }],
  },
  '/protocolos/http-1-1/conexiones-persistentes-y-pipelining': {
    verbo: 'Escribió HTTP/1.1', quienes: ['fielding'], tambien: ['gettys', 'mogul', 'frystyk', 'bernersLee'], anio: '1997',
    nota: 'Las conexiones persistentes, el pipelining y el envío por partes (<i>chunked</i>) llegaron con HTTP/1.1.',
    fuentes: [rfc(2068), rfc(9112)],
  },
  '/protocolos/http-2/frames-y-streams': {
    verbo: 'Crearon SPDY', quienes: ['belshe', 'peon'], grupo: 'Google', tambien: ['thomson'], anio: '2009',
    nota: 'SPDY fue el experimento de Google que se convirtió en HTTP/2. El estándar, de 2015, lo editaron Belshe, Peon y Thomson.',
    fuentes: [wiki('SPDY'), rfc(7540)],
  },
  '/protocolos/http-2/hpack': {
    verbo: 'Lo crearon', quienes: ['peon', 'ruellan'], anio: '2015',
    nota: 'HPACK comprime las cabeceras sin las fallas de seguridad que tenía la compresión de SPDY.',
    fuentes: [rfc(7541)],
  },
  '/protocolos/quic-y-http-3/por-que-sobre-udp': {
    verbo: 'Diseñó QUIC', quienes: ['roskind'], grupo: 'Google', tambien: ['iyengar', 'thomson'], anio: '2012',
    nota: 'Roskind escribió el diseño original en Google en 2012. El estándar del IETF, de 2021, lo editaron Iyengar y Thomson.',
    fuentes: [{ texto: 'Diseño original de Roskind', url: 'https://docs.google.com/document/d/1RNHkx_VvKWyWg6Lr8SZ-saqsQx7rFV-ev2jRFUoVD34' }, rfc(9000)],
  },
  '/protocolos/quic-y-http-3/handshake-integrado-con-tls': {
    verbo: 'Lo escribieron', que: 'QUIC sobre TLS', quienes: ['thomson', 'sturner'], anio: '2021',
    nota: 'Su documento explica cómo QUIC usa TLS 1.3 para cifrar desde el primer paquete.',
    fuentes: [rfc(9001)],
  },
  '/protocolos/quic-y-http-3/qpack': {
    verbo: 'Lo crearon', quienes: ['krasic', 'mbishop', 'frindell'], anio: '2022',
    nota: 'QPACK es HPACK adaptado para que una cabecera perdida no frene a los demás streams.',
    fuentes: [rfc(9204)],
  },
  '/protocolos/quic-y-http-3/alt-svc-y-el-registro-https': {
    verbo: 'Crearon Alt-Svc', quienes: ['nottingham', 'mcmanus', 'reschke'], anio: '2016',
    nota: 'Alt-Svc avisa que el mismo sitio está en otro protocolo o puerto. El registro HTTPS del DNS llegó en 2023.',
    fuentes: [rfc(7838), rfc(9460)],
  },
  '/protocolos/tiempo-real/polling-y-long-polling': {
    verbo: 'Le puso el nombre «Comet»', quienes: ['arussell'], anio: '2006',
    nota: 'Russell bautizó así el truco de dejar una petición abierta para que el servidor pudiera empujar datos. Es un juego de palabras con Ajax.',
    fuentes: [{ texto: 'Artículo original de Russell', url: 'https://infrequently.org/2006/03/comet-low-latency-data-for-the-browser/' }],
  },
  '/protocolos/tiempo-real/server-sent-events': {
    verbo: 'Lo especificó', quienes: ['hickson'], grupo: 'WHATWG', anio: '2004',
    nota: 'Hickson lo escribió dentro de la especificación de HTML del WHATWG.',
    fuentes: [wiki('Server-sent_events')],
  },
  '/protocolos/tiempo-real/websocket': {
    verbo: 'Lo crearon', quienes: ['hickson', 'mcarter'], tambien: ['fette', 'melnikov'], anio: '2008',
    nota: 'El nombre salió de una conversación en la lista de correo y el canal IRC del WHATWG. El estándar del IETF, de 2011, es de Fette y Melnikov.',
    fuentes: [{ texto: 'Lista del WHATWG, junio de 2008', url: 'https://lists.w3.org/Archives/Public/public-whatwg-archive/2008Jun/0186.html' }, rfc(6455)],
  },
  '/protocolos/tiempo-real/webrtc': {
    verbo: 'Lo lideraron en Google', quienes: ['uberti', 'lachapelle'], grupo: 'Google', anio: '2011',
    nota: 'Google compró GIPS, una empresa de audio y video, y en 2011 liberó su tecnología como WebRTC. Después el W3C y el IETF lo estandarizaron.',
    fuentes: [{ texto: 'WebRTC for the Curious: historia', url: 'https://webrtcforthecurious.com/docs/10-history-of-webrtc/' }],
  },
  '/protocolos/apis/rest': {
    verbo: 'Lo describió', quienes: ['fielding'], anio: '2000',
    nota: 'REST es el capítulo 5 de su tesis doctoral. Fielding había sido uno de los autores de HTTP/1.1.',
    fuentes: [{ texto: 'Tesis de Fielding', url: 'https://ics.uci.edu/~fielding/pubs/dissertation/top.htm' }],
  },
  '/protocolos/apis/graphql': {
    verbo: 'Lo crearon', quienes: ['byron', 'schafer', 'schrock'], grupo: 'Facebook', anio: '2012',
    nota: 'Lo crearon para la aplicación móvil de Facebook y lo publicaron como proyecto abierto en 2015.',
    fuentes: [wiki('GraphQL')],
  },
  '/protocolos/apis/grpc': {
    verbo: 'Lo liberó', que: 'gRPC', quienes: [], grupo: 'Google', anio: '2015',
    nota: 'gRPC es la versión abierta de <b>Stubby</b>, el sistema interno con el que se comunicaban los servicios de Google.',
    fuentes: [wiki('GRPC', 'gRPC (Wikipedia)')],
  },
  '/protocolos/apis/webhooks': {
    verbo: 'Le puso el nombre', que: 'los webhooks', quienes: ['lindsay'], anio: '2007',
    nota: 'Lindsay los definió como «callbacks definidos por el usuario, hechos con HTTP POST».',
    fuentes: [wiki('Webhook')],
  },
  '/protocolos/apis/json-y-otros-formatos': {
    verbo: 'Lo descubrió', que: 'JSON', quienes: ['crockford'], anio: '2001',
    nota: 'Crockford dice que no lo inventó, que lo <b>descubrió</b>: ya estaba dentro de JavaScript, y él le dio nombre y reglas.',
    fuentes: [{ texto: 'json.org', url: 'https://www.json.org/' }, rfc(8259)],
  },
  '/protocolos/seguridad-en-el-navegador/same-origin-policy': {
    verbo: 'La introdujo', quienes: [], grupo: 'Netscape', anio: '1995',
    nota: 'La política del mismo origen llegó con JavaScript, en Netscape Navigator 2.0.',
    fuentes: [wiki('Same-origin_policy')],
  },
  '/protocolos/seguridad-en-el-navegador/cors': {
    verbo: 'Lo propusieron', quienes: ['oshry', 'porter', 'bodell'], tambien: ['vanKesteren'], anio: '2004',
    nota: 'La idea nació para VoiceXML. Después el W3C la llevó al navegador, con Anne van Kesteren como editor.',
    fuentes: [wiki('Cross-origin_resource_sharing')],
  },
  '/protocolos/seguridad-en-el-navegador/cookies-seguras': {
    verbo: 'Propuso SameSite', quienes: ['west'], grupo: 'Google', anio: '2016',
    nota: 'El atributo SameSite, que frena el envío de cookies desde otros sitios, nació en un borrador de West.',
    fuentes: [{ texto: 'Borrador de SameSite', url: 'https://datatracker.ietf.org/doc/html/draft-west-first-party-cookies' }],
  },
  '/protocolos/seguridad-en-el-navegador/content-security-policy': {
    verbo: 'La desarrolló', quienes: ['sterne'], grupo: 'Mozilla', tambien: ['rhansen'], anio: '2009',
    nota: 'Partió de una idea de Robert Hansen. Firefox 4 la incluyó en 2011 y ese año el W3C empezó el estándar.',
    fuentes: [{ texto: 'Blog de seguridad de Mozilla', url: 'https://blog.mozilla.org/security/2013/06/11/content-security-policy-1-0-lands-in-firefox/' }],
  },
  '/protocolos/seguridad-en-el-navegador/xss-csrf-y-clickjacking': {
    verbo: 'Bautizaron el clickjacking', quienes: ['grossman', 'rhansen'], anio: '2008',
    nota: 'Lo presentaron en 2008: una página invisible encima de otra para que hagas clic donde no crees.',
    fuentes: [wiki('Clickjacking')],
  },
  '/protocolos/seguridad-en-el-navegador/sesiones-tokens-oauth-y-passkeys': {
    verbo: 'Crearon OAuth', quienes: ['bcook', 'messina', 'recordon', 'halff'], tambien: ['hardt'], anio: '2007',
    nota: 'OAuth nació en 2007 para iniciar sesión en un sitio sin darle tu contraseña. OAuth 2.0, de 2012, lo editó Dick Hardt.',
    fuentes: [wiki('OAuth'), rfc(6749)],
  },
  '/protocolos/otros-protocolos/correo-smtp-imap-y-dmarc': {
    verbo: 'Envió el primer correo en red', quienes: ['tomlinson'], tambien: ['postel', 'crispin'], anio: '1971',
    nota: 'Tomlinson eligió la <b>@</b> para separar usuario y máquina. SMTP es de Jon Postel (1982) e IMAP, de Mark Crispin (1986).',
    fuentes: [wiki('Ray_Tomlinson', 'Ray Tomlinson (Wikipedia)'), rfc(821)],
  },
  '/protocolos/otros-protocolos/ssh-y-sftp': {
    verbo: 'Lo creó', que: 'SSH', quienes: ['ylonen'], anio: '1995',
    nota: 'Lo escribió después de que alguien robara contraseñas en la red de su universidad. Pidió el puerto 22, entre FTP (21) y Telnet (23).',
    fuentes: [wiki('Tatu_Ylönen', 'Tatu Ylönen (Wikipedia)'), rfc(4251)],
  },
  '/protocolos/otros-protocolos/ntp': {
    verbo: 'Lo creó', quienes: ['mills'], anio: '1985',
    nota: 'Lo llamaban «el padre del tiempo». Mantuvo NTP durante casi cuarenta años; murió en 2024.',
    fuentes: [rfc(958), wiki('David_L._Mills', 'David L. Mills (Wikipedia)')],
  },
  '/protocolos/otros-protocolos/video-hls-y-dash': {
    verbo: 'Creó HLS', quienes: ['pantos'], grupo: 'Apple', anio: '2009',
    nota: 'HLS parte el video en trozos pequeños que viajan como archivos HTTP comunes. <b>DASH</b>, la alternativa abierta, es un estándar de MPEG de 2012.',
    fuentes: [rfc(8216)],
  },
  '/protocolos/otros-protocolos/p2p': {
    verbo: 'Creó BitTorrent', quienes: ['bcohen'], tambien: ['fanning'], anio: '2001',
    nota: 'Antes, en 1999, Napster, de Shawn Fanning, había mostrado a millones de personas el intercambio de archivos entre pares.',
    fuentes: [wiki('BitTorrent'), wiki('Napster')],
  },
  '/protocolos/otros-protocolos/mqtt': {
    verbo: 'Lo crearon', quienes: ['stanfordClark', 'nipper'], anio: '1999',
    nota: 'Lo diseñaron para vigilar oleoductos por satélite, donde cada byte costaba caro.',
    fuentes: [wiki('MQTT')],
  },
  '/protocolos/quien-gobierna-internet/ietf-y-los-rfc': {
    verbo: 'Escribió el RFC 1', quienes: ['crocker'], tambien: ['postel'], anio: '1969',
    nota: 'Crocker los llamó «Request for Comments» para que nadie sintiera que imponía reglas. Jon Postel fue su editor durante casi 30 años.',
    fuentes: [rfc(1)],
  },
  '/protocolos/quien-gobierna-internet/w3c-y-whatwg': {
    verbo: 'Fundó el W3C', quienes: ['bernersLee'], tambien: ['hickson'], anio: '1994',
    nota: 'En 2004, Apple, Mozilla y Opera crearon el <b>WHATWG</b>, con Ian Hickson como editor de HTML.',
    fuentes: [wiki('World_Wide_Web_Consortium', 'W3C (Wikipedia)'), wiki('WHATWG')],
  },
  '/protocolos/quien-gobierna-internet/icann-iana-y-lacnic': {
    verbo: 'Fue la IANA', quienes: ['postel'], grupo: 'ICANN · LACNIC', anio: '1988',
    nota: 'ICANN nació en 1998 para heredar su trabajo. <b>LACNIC</b>, el registro de América Latina y el Caribe, funciona desde 2002 en Montevideo.',
    fuentes: [wiki('Jon_Postel', 'Jon Postel (Wikipedia)'), { texto: 'LACNIC', url: 'https://www.lacnic.net/' }],
  },
  '/protocolos/quien-gobierna-internet/neutralidad-de-red-y-censura': {
    verbo: 'Le puso el nombre', que: 'la neutralidad de red', quienes: ['wu'], anio: '2003',
    nota: 'El término viene de su artículo <i>Network Neutrality, Broadband Discrimination</i>.',
    fuentes: [wiki('Tim_Wu', 'Tim Wu (Wikipedia)')],
  },
};

/** Nombres de una ficha listos para mostrar: «A», «A y B», «A, B y C» */
export function nombresDe(f: Ficha): string {
  const n = f.quienes.map((id) => PERSONAS[id].nombre);
  return n.length < 2 ? (n[0] ?? '') : `${n.slice(0, -1).join(', ')} y ${n.at(-1)}`;
}

/** Hitos de la portada («Nadie la inventó solo»): quién, cuándo, qué hizo y la lección donde se cuenta */
export interface Hito { quienes: IdPersona[]; anio: string; que: string; ruta: string }

export const HITOS: Hito[] = [
  { quienes: ['baran', 'davies'], anio: '1964', que: 'Partir los mensajes en paquetes', ruta: '/viaje/cruzar-internet/paquetes' },
  { quienes: ['kleinrock'], anio: '1969', que: 'Primer mensaje de ARPANET: «LO»', ruta: '/viaje/antes-de-empezar/una-historia-corta-de-arpanet-a-hoy' },
  { quienes: ['crocker'], anio: '1969', que: 'Escribe el RFC 1', ruta: '/protocolos/quien-gobierna-internet/ietf-y-los-rfc' },
  { quienes: ['cerf', 'kahn'], anio: '1974', que: 'Diseñan TCP/IP', ruta: '/viaje/tcp/por-que-hace-falta-una-conexion' },
  { quienes: ['mockapetris'], anio: '1983', que: 'Inventa el DNS', ruta: '/viaje/dns/para-que-existe-el-dns' },
  { quienes: ['feinler'], anio: '1984', que: 'Elige .com, .edu y .org', ruta: '/viaje/dns/la-jerarquia-raiz-tld-y-autoritativo' },
  { quienes: ['bernersLee'], anio: '1989', que: 'Propone la web', ruta: '/viaje/antes-de-empezar/internet-no-es-la-web' },
  { quienes: ['elgamal'], anio: '1995', que: 'Crea SSL, el candado', ruta: '/viaje/tls/por-que-cifrar' },
  { quienes: ['roskind'], anio: '2012', que: 'Diseña QUIC, la base de HTTP/3', ruta: '/protocolos/quic-y-http-3/por-que-sobre-udp' },
];

/** «A», «A y B», «A, B y C» a partir de ids de personas */
export const nombresDeIds = (ids: IdPersona[]): string => nombresDe({ quienes: ids } as Ficha);
