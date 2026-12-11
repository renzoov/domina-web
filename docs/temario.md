# domina-web: propuesta de temario (borrador v1)

Propuesta del 2026-12-11, para discutir con grill-me. Nada está decidido todavía.

## Libros usados como guía (solo orden y cobertura: no se copia nada)

| Libro | Año | Para qué sirve aquí |
|---|---|---|
| Kurose y Ross, *Computer Networking*, 9.ª ed. (Pearson) | 2025 | Columna vertebral: capas, aplicación, transporte, red, enlace, seguridad. Su sección 6.7 («Un día en la vida de una petición web») es justo la idea de la línea 1 |
| Tanenbaum, *Redes de Computadoras*, 5.ª ed. (Pearson, en español) | 2011 | Terminología en español; capa física, CDN y P2P (cap. 7) |
| Gourley y Totty, *HTTP: The Definitive Guide* (O'Reilly) | 2002 | HTTP, proxies, cachés, gateways y túneles, cookies, autenticación, hosting, redirección y balanceo. Muy viejo en versiones y cabeceras |
| Grigorik, *High Performance Browser Networking* (O'Reilly) | 2013 | Latencia y ancho de banda, TCP/UDP/TLS para la web, HTTP/1.x y 2, XHR, SSE, WebSocket y WebRTC |
| Pollard, *HTTP/2 in Action* (Manning) | 2019 | HTTP/2 a fondo, HPACK, y QUIC/HTTP3 en su versión previa al estándar |
| Kozierok, *The TCP/IP Guide* (No Starch) | 2005 | Referencia de IP, ARP, DHCP, NAT, ICMP, DNS, TCP, UDP, correo y FTP |
| Stevens y Fall, *TCP/IP Illustrated, Vol. 1*, 2.ª ed. | 2011 | Detalle de TCP (retransmisión, ventanas, congestión), NAT y firewalls, DNS |
| *Web Security* (CRC) · *Web Security for Developers* (No Starch) | — | Seguridad del navegador: XSS, CSRF, clickjacking, sesiones |
| *Introduction to Computer Networks and Cybersecurity* (CRC) · *Crypto 101* | — | Firewalls, IDS, VPN, criptografía explicada sin matemáticas |
| *Web Performance in Action* · *Building Scalable Web Sites* · *Understanding Compression* | — | Rendimiento, escalado y compresión |

## Lo que los libros no tienen o tienen desfasado (se escribe desde investigación propia)

- **HTTP/3 y QUIC estandarizados** (RFC 9000 de 2021 y RFC 9114 de 2022), la semántica de HTTP reescrita (RFC 9110–9112) y la adopción actual (HTTP/3 ≈ 21 % de las peticiones en Cloudflare en 2025, ≈ 36 % de los sitios según W3Techs).
- **Server Push retirado** de los navegadores; en su lugar **103 Early Hints** y las prioridades de RFC 9218.
- **TLS 1.3** como base (1-RTT y 0-RTT), **ECH** (Encrypted Client Hello, RFC 9849 de marzo de 2026) y **intercambio de claves post-cuántico** (X25519MLKEM768, activo por defecto en Chrome y Firefox).
- **Certificados más cortos**: máximo de 200 días desde marzo de 2026, 100 días en 2027 y 47 días en 2029 (CA/B Forum, ballot SC-081). ACME y Let's Encrypt.
- **DNS moderno**: DoH, DoT, DoQ y registros HTTPS/SVCB (RFC 9460).
- **Compresión**: Brotli y Zstandard, además de gzip.
- **Privacidad**: cookies `SameSite`, particionado de caché y de almacenamiento, CHIPS. Chrome no eliminó las cookies de terceros (decisión de abril de 2025). Además, iCloud Private Relay, MASQUE y Oblivious HTTP.
- **Rendimiento actual**: Core Web Vitals con **INP** (reemplazó a FID en 2024), bfcache y Speculation Rules.
- **Edge computing**, serverless, Anycast, IPv6 hoy, satélites LEO (Starlink) y WebTransport.
- **Caídas reales como casos de estudio** (Facebook y BGP en 2021, grandes caídas de CDN y de nube).

---

## Línea 1 · El viaje (de Enter al píxel)

El recorrido cronológico. Cada sección es una parada del viaje, y el mapa del viaje la recuerda siempre.

| # | Sección | Lecciones |
|---|---|---|
| 0 | Antes de empezar *(opcional)* | Internet no es la web · Cliente y servidor · Bits, bytes y velocidades (Mbps frente a MB/s) · Una historia corta: de ARPANET a hoy |
| 1 | El mapa del viaje | Lo que pasa al pulsar Enter, en 10 paradas · Latencia y ancho de banda · Capas: el modelo TCP/IP (y OSI, para entenderte con otros) · Encapsulación: sobres dentro de sobres · Tus herramientas para mirar: la pestaña Network de DevTools |
| 2 | Antes de salir: el navegador piensa | Anatomía de una URL · ¿Búsqueda o dirección? La barra del navegador · Caracteres raros: percent-encoding y dominios con ñ (punycode) · HSTS: cuando http se vuelve https sin salir · ¿Ya lo tengo? Las cachés del navegador (memoria, disco, service worker, bfcache) |
| 3 | DNS: del nombre a la IP | Para qué existe el DNS · La jerarquía: raíz, TLD y autoritativo · El resolvedor recursivo, paso a paso · Cachés en cascada y TTL (navegador, sistema, archivo hosts, router, proveedor) · Tipos de registro: A, AAAA, CNAME, MX, TXT, NS y HTTPS · DNS cifrado: DoH, DoT y DoQ · DNSSEC · Dominios: registradores, ICANN y quién manda |
| 4 | Tu red local | Tu IP privada y tu router · DHCP: cómo consigues una IP · MAC y ARP: el último metro · Wi-Fi y cable · NAT: muchos dispositivos, una IP pública · IPv4 e IPv6 · Puertos y sockets |
| 5 | Cruzar internet | Paquetes: por qué la información viaja en pedazos · Routers y tablas de rutas · Proveedores, sistemas autónomos y BGP · Puntos de intercambio (IXP) y peering · Cables submarinos, fibra y satélites · ping, ICMP y traceroute: ver la ruta · Pérdida, jitter y MTU |
| 6 | TCP: abrir la conexión | Por qué hace falta una conexión · El saludo de tres pasos · Confirmaciones y retransmisión · Ventanas y control de flujo · Congestión: slow start, CUBIC y BBR · Bloqueo en cabeza de línea · Mantener o cerrar: keep-alive y FIN · UDP: el hermano sin ceremonias |
| 7 | TLS: el candado | Por qué cifrar · Criptografía en tres ideas: simétrica, asimétrica y hash · Certificados y la cadena de confianza · Autoridades, Let's Encrypt y ACME · El handshake de TLS 1.3 (y 0-RTT) · SNI y Encrypted Client Hello · Certificados cada vez más cortos · Criptografía post-cuántica · Qué significan los errores de certificado |
| 8 | HTTP: la conversación | Petición y respuesta · Métodos · Códigos de estado · Cabeceras · Tipos de contenido (MIME) · Compresión: gzip, Brotli y zstd · Redirecciones · Cookies: memoria en un protocolo sin memoria · HTTP/1.1, 2 y 3 en una página |
| 9 | Del otro lado: el servidor | Qué es un servidor web (Nginx, Apache, Caddy) · Varios sitios en una IP: virtual hosts · Archivos estáticos y páginas dinámicas · La aplicación y la base de datos · Serverless y edge · Logs: el diario del servidor |
| 10 | De vuelta: del byte al píxel | El HTML llega: parseo y subrecursos · Prioridades: preload, preconnect y 103 Early Hints · Ruta crítica de renderizado (enlace a domina-js y domina-html) · Core Web Vitals: LCP, INP y CLS · El viaje completo cronometrado: leer una cascada (waterfall) |

## Línea 2 · La infraestructura del camino

Las piezas que el viaje cruza sin que las veas.

| # | Sección | Lecciones |
|---|---|---|
| 11 | Caché a fondo | Por qué cachear · Todas las cachés del camino (navegador, service worker, proxy, CDN, proxy inverso, aplicación, base de datos y DNS) · Cache-Control: max-age, s-maxage, no-cache y no-store · Validación: ETag, Last-Modified y 304 · stale-while-revalidate · Vary y la clave de caché · Cachés particionadas · Invalidar y purgar: el problema difícil |
| 12 | Proxies | Qué es un intermediario · Proxy directo (de empresa o escuela) · Proxy inverso · Proxy transparente · Túneles: CONNECT · Proxy, VPN y Tor: no son lo mismo · Proxies de privacidad: Private Relay, MASQUE y Oblivious HTTP |
| 13 | CDN | Qué problema resuelve · PoP y edge · Cómo te lleva al más cercano: Anycast y DNS geográfico · Hit, miss y origin shield · Contenido dinámico y cómputo en el edge · Optimizar imágenes en el camino |
| 14 | Balanceo y escalado | Escalar hacia arriba o hacia los lados · Balanceador L4 y L7 · Algoritmos: round robin, menos conexiones y hash · Health checks · Sesiones pegajosas · Balanceo global (GSLB) · Alta disponibilidad y failover |
| 15 | Puertas y escudos | Firewall · WAF · API gateway · Límites de peticiones (rate limiting) · DDoS: cómo se defiende internet · Bots buenos y malos (incluidos los crawlers de IA) |
| 16 | Dónde vive un sitio | Hosting compartido, VPS y nube · Data centers por dentro · Contenedores en una página · Sitios estáticos (el caso de domina-web en Cloudflare Pages) · Serverless |
| 17 | Cuando algo falla | Leer un error: 4xx o 5xx, ¿de quién es la culpa? · Timeouts · Diagnosticar por capas · Observabilidad: logs, métricas y trazas · Caídas famosas y lo que enseñan |

## Línea 3 · Los protocolos

Cada protocolo por dentro, con su historia y por qué existe.

| # | Sección | Lecciones |
|---|---|---|
| 18 | HTTP/1.1 a fondo | Un protocolo de texto · Conexiones persistentes y pipelining · Chunked y streaming · Los trucos de la época: sprites, concatenación y sharding |
| 19 | HTTP/2 | Binario: frames y streams · Multiplexación · HPACK · Prioridades · La historia de Server Push |
| 20 | QUIC y HTTP/3 | Por qué sobre UDP · Handshake integrado con TLS · Adiós al bloqueo en cabeza de línea · Migración de conexión (del Wi-Fi a los datos móviles) · QPACK · Cómo sabe el navegador que hay HTTP/3: Alt-Svc y el registro HTTPS |
| 21 | Tiempo real | Polling y long polling · Server-Sent Events · WebSocket · WebRTC: STUN, TURN e ICE · WebTransport |
| 22 | APIs | REST · GraphQL · gRPC · Webhooks · JSON y otros formatos |
| 23 | Seguridad en el navegador | Same-origin policy · CORS · Cookies seguras: Secure, HttpOnly, SameSite y CHIPS · Content Security Policy · Los ataques clásicos: XSS, CSRF y clickjacking · Autenticación: sesiones, tokens, OAuth y passkeys |
| 24 | Otros protocolos de internet | Correo: SMTP, IMAP, SPF, DKIM y DMARC · SSH y SFTP · NTP: la hora de internet · Video: HLS y DASH · P2P · MQTT y el internet de las cosas |
| 25 | Quién gobierna internet *(opcional)* | IETF y los RFC · W3C y WHATWG · ICANN, IANA y los registros regionales (LACNIC) · Neutralidad de red y censura |

## Páginas para el camino (como en las webs hermanas)

Glosario · Mi progreso · Buscador · **Mapa del viaje** (el recorrido completo interactivo, con cada parada enlazada a su sección) · **Socorro, mi web no carga** (síntomas → capa → causa) · **Puertos y códigos** (referencia de puertos, códigos de estado y cabeceras).

## Cifras aproximadas

26 secciones (11 en el viaje, 7 en infraestructura y 8 en protocolos), unas 160 lecciones y un reto al cierre de cada sección. Las secciones 0 y 25 son opcionales.
